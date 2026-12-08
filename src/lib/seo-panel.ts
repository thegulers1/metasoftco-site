/**
 * SEO & GEO verisi Muhasebe uygulamasındaki haftalık taramadan gelir; site
 * yalnızca okur. SEO_API_URL Muhasebe'nin adresi, SEO_API_KEY oradaki
 * SEO_API_KEY ile aynı değerdir. İstekler sunucuda yapılır, anahtar tarayıcıya gitmez.
 */
import { prisma } from "@/lib/db";

export type SeoSeverity = "critical" | "warning" | "info";

export interface SeoRunSummary {
    id: string;
    startedAt: string;
    finishedAt: string | null;
    pagesCrawled: number;
    score: number | null;
    scoreTechnical: number | null;
    scoreContent: number | null;
    scoreGeo: number | null;
    issueCounts: { critical?: number; warning?: number; info?: number } | null;
}

export interface SeoIssueGroup {
    code: string;
    title: string;
    fix: string;
    category: "technical" | "content" | "geo";
    severity: SeoSeverity;
    count: number;
    items: { path: string | null; detail: string | null }[];
}

export interface SeoPageIssue {
    code: string;
    severity: SeoSeverity;
    title: string;
    fix: string;
    detail: string | null;
}

export interface SeoPageData {
    path: string;
    url: string;
    statusCode: number | null;
    title: string | null;
    metaDescription: string | null;
    h1: string | null;
    wordCount: number | null;
    imagesTotal: number;
    imagesNoAlt: number;
    schemaTypes: string[];
    loadMs: number | null;
    inlinks: number;
    indexable: boolean;
    issues: SeoPageIssue[];
}

export interface SeoReport {
    running: { id: string; startedAt: string } | null;
    latest: SeoRunSummary | null;
    previous: SeoRunSummary | null;
    history: { startedAt: string; score: number | null }[];
    issues: SeoIssueGroup[];
    pages: SeoPageData[];
}

export function seoPanelConfigured() {
    return Boolean(process.env.SEO_API_URL && process.env.SEO_API_KEY);
}

async function seoApi(method: "GET" | "POST", query = "") {
    const base = process.env.SEO_API_URL?.replace(/\/$/, "");
    const key = process.env.SEO_API_KEY;
    if (!base || !key) throw new Error("SEO_API_URL ve SEO_API_KEY tanımlı değil.");
    const res = await fetch(`${base}/api/seo/external${query}`, {
        method,
        headers: { Authorization: `Bearer ${key}` },
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`SEO servisi ${res.status} döndü.`);
    return res.json();
}

export async function fetchSeoReport(paths: string[] = []): Promise<SeoReport> {
    const query = paths.length ? `?paths=${encodeURIComponent(paths.join(","))}` : "";
    return seoApi("GET", query);
}

export async function startSeoCrawl(): Promise<{ runId: string; alreadyRunning: boolean }> {
    return seoApi("POST");
}

/** Karşılaştırma için yol: çözülmüş, sonda / yok. */
export function normalizePath(path: string) {
    let p = path;
    try {
        p = decodeURI(new URL(path, "https://x").pathname);
    } catch {
        /* olduğu gibi kullan */
    }
    p = p.replace(/\/+$/, "");
    return p || "/";
}

export type SeoContentKind = "service" | "category" | "project" | "blog" | "sector" | "industry";

export interface SeoEditTarget {
    kind: SeoContentKind;
    id: string;
    label: string;
    editHref: string;
}

const EDIT_HREF: Record<SeoContentKind, (id: string) => string> = {
    service: (id) => `/editpanel/services/${id}/edit`,
    category: (id) => `/editpanel/services/categories/${id}/edit`,
    project: (id) => `/editpanel/projects/${id}/edit`,
    blog: (id) => `/editpanel/blog/${id}/edit`,
    sector: (id) => `/editpanel/sektorel-cozumler/${id}/edit`,
    industry: (id) => `/editpanel/sektorel-yazilim/${id}/edit`,
};

/**
 * Sitedeki her içerik kaydının yayındaki yollarını (TR ve EN) çıkarır.
 * Yollar sitemap.ts'teki kalıplarla aynıdır.
 */
async function contentPaths(): Promise<{ target: SeoEditTarget; paths: string[] }[]> {
    const [categories, services, projects, posts, sectors, industries] = await Promise.all([
        prisma.serviceCategory.findMany({ select: { id: true, name: true, slug: true, slug_en: true } }),
        prisma.service.findMany({ select: { id: true, title: true, slug: true, slug_en: true, category: { select: { slug: true, slug_en: true } } } }),
        prisma.project.findMany({ select: { id: true, title: true, slug: true, slug_en: true } }),
        prisma.blogPost.findMany({ select: { id: true, title: true, slug: true, slug_en: true } }),
        prisma.sectorPage.findMany({ select: { id: true, title: true, slug: true, slug_en: true } }),
        prisma.industryPage.findMany({ select: { id: true, name: true, slug: true, slug_en: true } }),
    ]);
    const t = (kind: SeoContentKind, id: string, label: string): SeoEditTarget => ({ kind, id, label, editHref: EDIT_HREF[kind](id) });
    const en = (slug: string | null | undefined, path: (s: string) => string) => (slug ? [path(slug)] : []);

    return [
        ...categories.map((c) => ({
            target: t("category", c.id, c.name),
            paths: [`/hizmetler/${c.slug}`, ...en(c.slug_en, (s) => `/en/services/${s}`)],
        })),
        ...services.map((s) => ({
            target: t("service", s.id, s.title),
            paths: [
                `/hizmetler/${s.category.slug}/${s.slug}`,
                `/urunler/${s.slug}`,
                ...(s.slug_en && s.category.slug_en ? [`/en/services/${s.category.slug_en}/${s.slug_en}`] : []),
                ...en(s.slug_en, (x) => `/en/products/${x}`),
            ],
        })),
        ...projects.map((p) => ({
            target: t("project", p.id, p.title),
            paths: [`/projeler/${p.slug}`, ...en(p.slug_en, (s) => `/en/projects/${s}`)],
        })),
        ...posts.map((p) => ({
            target: t("blog", p.id, p.title),
            paths: [`/blog/${p.slug}`, ...en(p.slug_en, (s) => `/en/blog/${s}`)],
        })),
        ...sectors.map((p) => ({
            target: t("sector", p.id, p.title),
            paths: [
                `/sektorel-cozumler/${p.slug}`,
                `/hizmetler/${p.slug}`,
                ...en(p.slug_en, (s) => `/en/sector-solutions/${s}`),
                ...en(p.slug_en, (s) => `/en/services/${s}`),
            ],
        })),
        ...industries.map((p) => ({
            target: t("industry", p.id, p.name),
            paths: [`/sektorel-etkinlik-cozumleri/${p.slug}`, ...en(p.slug_en, (s) => `/en/industry-event-solutions/${s}`)],
        })),
    ];
}

/** Yol → düzenleme formu. Eşleşmeyen yollar (kodla yazılmış sayfalar) haritada yoktur. */
export async function buildEditIndex() {
    const index = new Map<string, SeoEditTarget>();
    for (const { target, paths } of await contentPaths()) {
        for (const path of paths) {
            const key = normalizePath(path);
            if (!index.has(key)) index.set(key, target);
        }
    }
    return index;
}

/** Bir kaydın yayındaki tüm yolları. */
export async function pathsForContent(kind: SeoContentKind, id: string) {
    const entry = (await contentPaths()).find((e) => e.target.kind === kind && e.target.id === id);
    return entry ? entry.paths.map(normalizePath) : [];
}
