import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { fetchSeoReport, pathsForContent, seoPanelConfigured, startSeoCrawl, type SeoContentKind } from "@/lib/seo-panel";

export const dynamic = "force-dynamic";

const KINDS: SeoContentKind[] = ["service", "category", "project", "blog", "sector", "industry"];

/** Düzenleme formundaki SEO kutusu: bir kaydın yollarının son tarama sonucu. */
export async function GET(request: NextRequest) {
    // Okuma istekleri middleware'de korunmuyor; oturumu burada kontrol et.
    if (!(await getToken({ req: request }))) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
    if (!seoPanelConfigured()) return NextResponse.json({ configured: false });

    const kind = request.nextUrl.searchParams.get("kind") as SeoContentKind | null;
    const id = request.nextUrl.searchParams.get("id");
    if (!kind || !KINDS.includes(kind) || !id) return NextResponse.json({ error: "kind ve id gerekli" }, { status: 400 });

    try {
        const paths = await pathsForContent(kind, id);
        if (!paths.length) return NextResponse.json({ configured: true, latest: null, pages: [] });
        const report = await fetchSeoReport(paths);
        return NextResponse.json({ configured: true, latest: report.latest, running: report.running, pages: report.pages });
    } catch (error) {
        return NextResponse.json({ configured: true, error: error instanceof Error ? error.message : "SEO verisi alınamadı" }, { status: 502 });
    }
}

/** "Şimdi tara" düğmesi. Yazma isteği olduğu için middleware zaten oturum ister. */
export async function POST(request: NextRequest) {
    if (!(await getToken({ req: request }))) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
    try {
        return NextResponse.json(await startSeoCrawl());
    } catch (error) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Tarama başlatılamadı" }, { status: 502 });
    }
}
