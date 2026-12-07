"use client";

import { useEffect, useState } from "react";
import type { SeoContentKind, SeoPageData } from "@/lib/seo-panel";

interface Response {
    configured?: boolean;
    error?: string;
    latest?: { startedAt: string } | null;
    pages?: SeoPageData[];
}

const DOT: Record<string, string> = { critical: "bg-red-500", warning: "bg-amber-500", info: "bg-black/30" };

/**
 * Düzenleme formunda, kaydın yayındaki sayfalarının son SEO taraması.
 * Veri Muhasebe'deki haftalık taramadan gelir; formdaki değişiklik bir sonraki taramada görünür.
 */
export default function SeoPageBox({ kind, id }: { kind: SeoContentKind; id: string }) {
    const [data, setData] = useState<Response | null>(null);

    useEffect(() => {
        let cancelled = false;
        fetch(`/api/editpanel/seo?kind=${kind}&id=${encodeURIComponent(id)}`)
            .then((res) => res.json())
            .then((json: Response) => !cancelled && setData(json))
            .catch(() => !cancelled && setData({ error: "SEO verisi alınamadı" }));
        return () => {
            cancelled = true;
        };
    }, [kind, id]);

    if (!data || data.configured === false) return null;

    return (
        <div className="bg-white rounded-xl border border-black/10 p-5 space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-black">SEO & GEO · son tarama</h3>
                <a href="/editpanel/seo" className="text-xs text-blue-600 hover:underline">Tüm site</a>
            </div>

            {data.error && <p className="text-xs text-red-600">{data.error}</p>}
            {!data.error && (!data.pages || data.pages.length === 0) && (
                <p className="text-xs text-black/50">Bu sayfa son taramada yoktu. Yayında değilse veya yeni eklendiyse bir sonraki taramada görünür.</p>
            )}

            {data.pages?.map((page) => (
                <div key={page.path} className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-black/50">
                        <span className="truncate font-mono">{page.path}</span>
                        <span className="shrink-0">
                            {page.wordCount ?? 0} kelime · {page.imagesNoAlt}/{page.imagesTotal} görselde alt yok
                        </span>
                    </div>
                    {page.issues.length === 0 ? (
                        <p className="text-xs text-emerald-700">Sorun bulunmadı.</p>
                    ) : (
                        <ul className="space-y-1.5">
                            {page.issues.map((issue, i) => (
                                <li key={`${issue.code}-${i}`} className="flex gap-2 text-xs">
                                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${DOT[issue.severity] ?? DOT.info}`} />
                                    <span>
                                        <span className="text-black/80">{issue.title}</span>
                                        {issue.detail && <span className="text-black/40"> · {issue.detail}</span>}
                                        <span className="block text-black/50">{issue.fix}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            ))}

            {data.latest && (
                <p className="text-[11px] text-black/40">
                    Tarama: {new Date(data.latest.startedAt).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "medium", timeStyle: "short" })}. Kaydettiğiniz değişiklikler bir sonraki taramada yansır.
                </p>
            )}
        </div>
    );
}
