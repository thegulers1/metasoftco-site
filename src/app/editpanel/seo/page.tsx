import Link from "next/link";
import { buildEditIndex, fetchSeoReport, seoPanelConfigured, type SeoIssueGroup, type SeoReport, type SeoSeverity } from "@/lib/seo-panel";
import SeoRunButton from "./SeoRunButton";

export const dynamic = "force-dynamic";

const SEVERITY: Record<SeoSeverity, { label: string; className: string }> = {
    critical: { label: "Kritik", className: "bg-red-50 text-red-700" },
    warning: { label: "Uyarı", className: "bg-amber-50 text-amber-700" },
    info: { label: "Bilgi", className: "bg-black/5 text-black/60" },
};
const CATEGORY: Record<SeoIssueGroup["category"], string> = { technical: "Teknik", content: "İçerik", geo: "GEO (AI)" };
const FILTERS = [
    { key: "all", label: "Tümü" },
    { key: "critical", label: "Kritik" },
    { key: "warning", label: "Uyarı" },
    { key: "info", label: "Bilgi" },
] as const;

const fmtDate = (value: string) => new Date(value).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "medium", timeStyle: "short" });

function ScoreCard({ label, value, previous }: { label: string; value: number | null; previous?: number | null }) {
    const diff = value != null && previous != null ? value - previous : null;
    const tone = value == null ? "text-black" : value >= 90 ? "text-emerald-700" : value >= 70 ? "text-amber-700" : "text-red-700";
    return (
        <div className="bg-white rounded-xl border border-black/10 p-5">
            <p className="text-xs text-black/50">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${tone}`}>{value ?? "–"}</p>
            {diff != null && diff !== 0 && (
                <p className={`text-[11px] mt-1 ${diff > 0 ? "text-emerald-700" : "text-red-700"}`}>
                    {diff > 0 ? "+" : ""}
                    {diff} önceki taramaya göre
                </p>
            )}
        </div>
    );
}

function Sparkline({ history }: { history: SeoReport["history"] }) {
    const points = history.filter((h) => h.score != null);
    if (points.length < 2) return null;
    const min = Math.min(...points.map((p) => p.score!), 80) - 2;
    const w = 220;
    const h = 40;
    const d = points
        .map((p, i) => `${i ? "L" : "M"}${((i / (points.length - 1)) * w).toFixed(1)},${(h - ((p.score! - min) / (100 - min)) * h).toFixed(1)}`)
        .join(" ");
    return (
        <svg width={w} height={h} className="overflow-visible" aria-label="Genel skor geçmişi">
            <path d={d} fill="none" stroke="currentColor" strokeWidth={2} className="text-black/70" />
        </svg>
    );
}

export default async function SeoPage({ searchParams }: { searchParams: Promise<{ seviye?: string }> }) {
    const { seviye = "all" } = await searchParams;

    if (!seoPanelConfigured()) {
        return (
            <div className="space-y-4">
                <h1 className="text-2xl font-bold text-black">SEO & GEO</h1>
                <div className="bg-white rounded-xl border border-black/10 p-6 text-sm text-black/70 space-y-2">
                    <p>Bağlantı kurulmadı. Sunucu ortamına iki değişken eklenmeli:</p>
                    <p className="font-mono text-xs bg-black/5 rounded p-3">SEO_API_URL=https://(muhasebe adresi)<br />SEO_API_KEY=(Muhasebe&apos;deki SEO_API_KEY ile aynı)</p>
                </div>
            </div>
        );
    }

    let report: SeoReport;
    let index: Awaited<ReturnType<typeof buildEditIndex>>;
    try {
        [report, index] = await Promise.all([fetchSeoReport(), buildEditIndex()]);
    } catch (error) {
        return (
            <div className="space-y-4">
                <h1 className="text-2xl font-bold text-black">SEO & GEO</h1>
                <div className="bg-white rounded-xl border border-red-200 p-6 text-sm text-red-700">
                    SEO verisi alınamadı: {error instanceof Error ? error.message : "bilinmeyen hata"}
                </div>
            </div>
        );
    }

    const { latest, previous, running } = report;
    const issues = seviye === "all" ? report.issues : report.issues.filter((i) => i.severity === seviye);
    const counts = latest?.issueCounts ?? {};

    return (
        <div className="space-y-8">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-black">SEO & GEO</h1>
                    <p className="text-sm text-black/50 mt-1">Site her pazartesi 03:00&apos;te taranır. Google ve AI arama motorlarına hazır olma durumu.</p>
                    {latest && (
                        <p className="text-xs text-black/50 mt-2">
                            Son tarama: {fmtDate(latest.startedAt)} · {latest.pagesCrawled} sayfa
                            {running && " · şu an yeni tarama sürüyor"}
                        </p>
                    )}
                </div>
                <SeoRunButton running={Boolean(running)} />
            </div>

            {!latest ? (
                <div className="bg-white rounded-xl border border-black/10 p-6 text-sm text-black/60">
                    Henüz tamamlanmış tarama yok. &quot;Şimdi tara&quot; ile ilk taramayı başlatın.
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <ScoreCard label="Genel skor" value={latest.score} previous={previous?.score} />
                        <ScoreCard label="Teknik" value={latest.scoreTechnical} previous={previous?.scoreTechnical} />
                        <ScoreCard label="İçerik" value={latest.scoreContent} previous={previous?.scoreContent} />
                        <ScoreCard label="GEO (AI görünürlüğü)" value={latest.scoreGeo} previous={previous?.scoreGeo} />
                    </div>

                    <div className="bg-white rounded-xl border border-black/10 p-5 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex gap-6 text-sm">
                            <span><b className="text-red-700">{counts.critical ?? 0}</b> kritik</span>
                            <span><b className="text-amber-700">{counts.warning ?? 0}</b> uyarı</span>
                            <span><b className="text-black/60">{counts.info ?? 0}</b> bilgi</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-black/50">
                            Skor geçmişi
                            <Sparkline history={report.history} />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-black">Düzeltilecekler</h2>
                            <div className="flex gap-2">
                                {FILTERS.map((f) => (
                                    <Link
                                        key={f.key}
                                        href={f.key === "all" ? "/editpanel/seo" : `/editpanel/seo?seviye=${f.key}`}
                                        className={`px-3 py-1.5 text-xs rounded-lg border transition ${seviye === f.key ? "bg-black text-white border-black" : "border-black/15 hover:bg-black/5"}`}
                                    >
                                        {f.label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {issues.length === 0 && <p className="text-sm text-black/50">Bu seviyede sorun yok.</p>}

                        {issues.map((group) => (
                            <details key={group.code} className="bg-white rounded-xl border border-black/10 group">
                                <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className={`text-[11px] px-2 py-0.5 rounded ${SEVERITY[group.severity].className}`}>{SEVERITY[group.severity].label}</span>
                                        <span className="text-sm font-medium text-black truncate">{group.title}</span>
                                        <span className="text-[11px] text-black/40 hidden md:inline">{CATEGORY[group.category]}</span>
                                    </div>
                                    <span className="text-sm text-black/60 shrink-0">{group.items.some((i) => i.path) ? `${group.count} sayfa` : "Site geneli"}</span>
                                </summary>
                                <div className="border-t border-black/10 p-4 space-y-3">
                                    <p className="text-sm text-black/70"><b>Ne yapmalı:</b> {group.fix}</p>
                                    <ul className="divide-y divide-black/5">
                                        {group.items.map((item, i) => {
                                            const target = item.path ? index.get(item.path) : undefined;
                                            return (
                                                <li key={`${item.path}-${i}`} className="flex items-center justify-between gap-4 py-2 text-sm">
                                                    <div className="min-w-0">
                                                        <p className="text-black/80 truncate">{target?.label ?? item.path ?? "Tüm site"}</p>
                                                        <p className="text-[11px] text-black/40 truncate">
                                                            {target && item.path}
                                                            {target && item.detail && " · "}
                                                            {item.detail}
                                                        </p>
                                                    </div>
                                                    {target ? (
                                                        <Link href={target.editHref} className="text-xs text-blue-600 hover:underline shrink-0">Düzenle</Link>
                                                    ) : item.path ? (
                                                        <a href={item.path} target="_blank" rel="noreferrer" className="text-xs text-black/40 hover:underline shrink-0">Sayfayı aç</a>
                                                    ) : null}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    {group.count > group.items.length && <p className="text-xs text-black/40">İlk {group.items.length} sayfa gösteriliyor.</p>}
                                </div>
                            </details>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
