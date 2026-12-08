"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/** Elle tarama başlatır; tarama sürerken sayfayı 10 sn'de bir yeniler. */
export default function SeoRunButton({ running }: { running: boolean }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        if (!running) return;
        const timer = setInterval(() => router.refresh(), 10_000);
        return () => clearInterval(timer);
    }, [running, router]);

    async function start() {
        setBusy(true);
        setMessage(null);
        try {
            const res = await fetch("/api/editpanel/seo", { method: "POST" });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error ?? "Tarama başlatılamadı");
            setMessage(data.alreadyRunning ? "Zaten bir tarama sürüyor." : "Tarama başladı. Birkaç dakika sürer.");
            router.refresh();
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Tarama başlatılamadı");
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="flex flex-col items-end gap-1">
            <button
                onClick={start}
                disabled={busy || running}
                className="px-4 py-2 text-sm rounded-lg bg-black text-white hover:bg-black/80 transition disabled:opacity-50"
            >
                {running ? "Taranıyor…" : busy ? "Başlatılıyor…" : "Şimdi tara"}
            </button>
            {message && <p className="text-xs text-black/50">{message}</p>}
        </div>
    );
}
