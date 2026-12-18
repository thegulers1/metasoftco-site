import { photoMosaicGuideHref } from "@/lib/photo-mosaic-guide";
import Image from "next/image";
import { eventwink } from "@/lib/eventwink";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const title = "Canlı Fotoğraf Mozaik Duvarı";
const description = "Etkinlik fotoğraflarının birleşip tek bir marka görseli oluşturduğu interaktif mozaik duvarını deneyin.";

export const metadata: Metadata = {
    title,
    description,
    alternates: {
        canonical: `${siteConfig.url}/hizmetler/fotograf-mozaik-duvari`,
        languages: {
            "x-default": `${siteConfig.url}/hizmetler/fotograf-mozaik-duvari`,
            tr: `${siteConfig.url}/hizmetler/fotograf-mozaik-duvari`,
            en: `${siteConfig.url}/en/services/photo-mosaic-wall`,
        },
    },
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
                <Link href="/iletisim?urun=Foto%C4%9Fraf%20Mozaik%20Duvar%C4%B1" className="ms-pill ms-pill--acc">Mozaik duvarı için teklif alın ↗</Link>
                <Link href="/hizmetler/fuar-aktivasyonlari" className="ms-pill ms-pill--line">Fuar aktivasyonlarına göz atın ↗</Link>
                {!liveSession && <Link href={photoMosaicGuideHref} className="ms-hero__jump">Mozaik duvarı nasıl çalışır? ↗</Link>}
            </div>
            {!liveSession && (
                <section id="eventwink" className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#d7d1fa] bg-[#eeebfc] text-[#211a36]" aria-labelledby="eventwink-heading">
                    <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(180px,1fr)_2fr] lg:gap-10">
                        <div className="flex min-h-24 items-center justify-center rounded-2xl bg-[#e3ddfa] p-6">
                            <Image src="/images/eventwink/logo.svg" alt="EventWink" width={243} height={40} unoptimized className="block h-auto w-full max-w-[220px]" />
                        </div>
                        <div>
                            <h2 id="eventwink-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Kendi mozaik duvarınızı kurun.</h2>
                            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[#494060] sm:text-base">Etkinliklerimizde kullandığımız EventWink ile fotoğraf mozaiğinizi hazırlayın ve kendi ekranınızda çalıştırın.</p>
                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                                <Link href={eventwink.demo} className="inline-flex w-fit items-center gap-3 rounded-full bg-[#3408fd] px-5 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#2405b8]">Ücretsiz dene <span aria-hidden="true">↗</span></Link>
                                <Link href={eventwink.path} className="text-sm font-semibold !text-[#352282] underline decoration-[#877bb6] underline-offset-4 hover:decoration-current">EventWink’i incele</Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </article>
    );
}
