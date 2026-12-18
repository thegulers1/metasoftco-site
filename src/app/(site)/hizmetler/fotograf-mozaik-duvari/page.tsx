import { photoMosaicGuideHref } from "@/lib/photo-mosaic-guide";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const title = "Canlı Fotoğraf Mozaik Duvarı";
const description = "Etkinlik fotoğraflarının birleşip tek bir marka görseli oluşturduğu interaktif mozaik duvarını deneyin.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}/hizmetler/fotograf-mozaik-duvari` },
};

export default async function PhotoMosaicPage({ searchParams }: { searchParams: Promise<{ oturum?: string }> }) {
    const { oturum } = await searchParams;
    const liveSession = typeof oturum === "string" && /^[0-9a-f-]{36}$/.test(oturum) ? oturum : null;
    const demoUrl = liveSession ? `/demo/mozaik-duvari/index.html?embed=1&session=${liveSession}` : "/demo/mozaik-duvari/index.html?embed=1";
    return (
        <article className="ms-section mx-auto max-w-[1440px] pt-28">
            <nav className="ms-mono flex flex-wrap gap-3" aria-label="Sayfa konumu">
                <Link href="/">Ana Sayfa</Link>
                <span aria-hidden="true">/</span>
                <Link href="/hizmetler/photobooth-ve-fotograf-aktivasyonlari">Fotoğraf Aktivasyonları</Link>
            </nav>
            <div>
                <h1 className="ms-h2">{title}</h1>
                <p className="ms-lede mt-4">{description}</p>
            </div>
            <iframe
                title="Canlı fotoğraf mozaik duvarı demosu"
                src={demoUrl}
                className="block w-full rounded-2xl border border-white/15 bg-[#11141c] h-[clamp(320px,calc(43vw+175px),690px)]"
            />
            {liveSession
                ? <p className="ms-lede">QR kodu okutun. Fotoğraflar ekip onayından sonra duvara yerleşir.</p>
                : <p className="ms-lede">Proje fotoğraflarımızla örnek akışı oynatın veya kendi fotoğraflarınızı ekleyin. Örnek akışta seçilen dosyalar tarayıcınızda işlenir.</p>}
            <div className="ms-actions">
                <Link href="/iletisim?urun=Foto%C4%9Fraf%20Mozaik%20Duvar%C4%B1" className="ms-pill ms-pill--acc">Etkinliğiniz için bilgi alın ↗</Link>
                <Link href="/hizmetler/fuar-aktivasyonlari" className="ms-pill ms-pill--line">Fuar aktivasyonlarına göz atın ↗</Link>
                {!liveSession && <Link href={photoMosaicGuideHref} className="ms-hero__jump">Mozaik duvarı nasıl çalışır? ↗</Link>}
            </div>
        </article>
    );
}
