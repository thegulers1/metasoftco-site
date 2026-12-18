import { randomUUID } from "node:crypto";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import QRCode from "qrcode";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const capacity = 100;
const byteLimit = 256 * 1024;
const duration = 2 * 60 * 60 * 1000;
type Photo = { bytes: Uint8Array<ArrayBuffer>; slot: number | null };
type Session = { guest: string; expires: number; photos: Map<string, Photo>; slots: number[] };
const shared = globalThis as typeof globalThis & { mosaicPilotSessions?: Map<string, Session> };
const sessions = shared.mosaicPilotSessions ??= new Map();
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

function json(body: unknown, status = 200) {
    return Response.json(body, { status, headers });
}
type Context = { params: Promise<{ parts?: string[] }> };

function prune() {
    for (const [id, session] of sessions) if (session.expires <= Date.now()) sessions.delete(id);
}

const expiryTimer = setInterval(prune, 60_000);
expiryTimer.unref();

async function isStaff(request: NextRequest) {
    return Boolean(await getToken({ req: request }));
}

export async function GET(request: NextRequest, context: Context) {
    prune();
    const [id, action, photoId] = (await context.params).parts ?? [];
    const session = sessions.get(id);
    if (!session) return json({ error: "Oturum bulunamadı." }, 404);
    if (action === "wall") {
        return json([...session.photos].flatMap(([photo, data]) => data.slot === null ? [] : [{ photo, slot: data.slot }]));
    }
    if (action === "pending") {
        if (!await isStaff(request)) return json({ error: "Oturum açın." }, 401);
        return json([...session.photos].filter(([, photo]) => photo.slot === null).map(([photo]) => photo));
    }
    if (action === "qr") {
        const url = new URL("/demo/mozaik-duvari/qr-pilot.html", process.env.NODE_ENV === "production" ? siteConfig.url : request.nextUrl.origin);
        url.searchParams.set("session", id);
        url.searchParams.set("guest", session.guest);
        const svg = await QRCode.toString(url.href, { type: "svg", margin: 3, errorCorrectionLevel: "M" });
        return new Response(svg, { headers: { ...headers, "Content-Type": "image/svg+xml" } });
    }
    if (action === "photo") {
        const photo = session.photos.get(photoId);
        if (photo && (photo.slot !== null || await isStaff(request))) {
            return new Response(photo.bytes, { headers: { ...headers, "Content-Type": "image/jpeg" } });
        }
    }
    return json({ error: "Bulunamadı." }, 404);
}

async function readJpeg(request: NextRequest) {
    if (request.headers.get("content-type") !== "image/jpeg" || !request.body) return null;
    const reader = request.body.getReader();
    const bytes = new Uint8Array(byteLimit);
    let used = 0;
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (used + value.length > byteLimit) {
                await reader.cancel();
                return null;
            }
            bytes.set(value, used);
            used += value.length;
        }
    } finally {
        reader.releaseLock();
    }
    if (used < 5 || bytes[0] !== 255 || bytes[1] !== 216 || bytes[used - 2] !== 255 || bytes[used - 1] !== 217) return null;
    return bytes.slice(0, used);
}

export async function POST(request: NextRequest, context: Context) {
    prune();
    const [id, action, value] = (await context.params).parts ?? [];
    if (action !== "upload" && request.headers.get("x-mosaic-pilot") !== "1") return json({ error: "Geçersiz istek." }, 403);
    if (id === "start") {
        if (!await isStaff(request)) return json({ error: "Önce site yönetimine giriş yapın." }, 401);
        if (sessions.size >= 4) return json({ error: "Açık pilot oturumu sınırına ulaşıldı." }, 429);
        const sessionId = randomUUID();
        const slots = Array.from({ length: capacity }, (_, i) => i);
        for (let i = slots.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [slots[i], slots[j]] = [slots[j], slots[i]];
        }
        sessions.set(sessionId, { guest: randomUUID(), expires: Date.now() + duration, photos: new Map(), slots });
        return json({ session: sessionId }, 201);
    }
    const session = sessions.get(id);
    if (!session) return json({ error: "Oturum bulunamadı veya süresi doldu." }, 404);
    if (action === "upload") {
        if (request.headers.get("x-mosaic-guest") !== session.guest) return json({ error: "Geçersiz gönderim bağlantısı." }, 403);
        if (session.photos.size >= capacity) return json({ error: "Mozaik dolu." }, 409);
        const bytes = await readJpeg(request);
        if (!bytes) return json({ error: "Fotoğraf okunamadı veya dosya çok büyük." }, 400);
        if (session.photos.size >= capacity) return json({ error: "Mozaik dolu." }, 409);
        session.photos.set(randomUUID(), { bytes, slot: null });
        return json({ ok: true }, 201);
    }
    if (!await isStaff(request)) return json({ error: "Oturum açın." }, 401);
    if (action === "close") {
        sessions.delete(id);
        return json({ ok: true });
    }
    const photo = session.photos.get(value);
    if (!photo || photo.slot !== null) return json({ error: "Bekleyen fotoğraf bulunamadı." }, 404);
    if (action === "approve") {
        const slot = session.slots.pop();
        if (slot === undefined) return json({ error: "Mozaik dolu." }, 409);
        photo.slot = slot;
    } else if (action === "discard") {
        session.photos.delete(value);
    } else return json({ error: "Bulunamadı." }, 404);
    return json({ ok: true });
}
