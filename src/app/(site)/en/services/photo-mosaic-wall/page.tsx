import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

// English version of /hizmetler/fotograf-mozaik-duvari. The live QR session (?oturum=) stays on the Turkish page.
const title = "Live Photo Mosaic Wall";
const description = "Guest photos from your event come together, tile by tile, into one large brand image. Try the interactive mosaic wall demo.";
const url = `${siteConfig.url}/en/services/photo-mosaic-wall`;
const trUrl = `${siteConfig.url}/hizmetler/fotograf-mozaik-duvari`;

export const metadata: Metadata = {
    title: "Photo Mosaic Wall Rental for Events | MetasoftCo",
    description,
    alternates: { canonical: url, languages: { "x-default": trUrl, tr: trUrl, en: url } },
    openGraph: { title, description, url, locale: "en_US", type: "website" },
};

export default function PhotoMosaicPageEn() {
    return (
        <article className="ms-section mx-auto max-w-[1440px] pt-28">
            <nav className="ms-mono flex flex-wrap gap-3" aria-label="Breadcrumb">
                <Link href="/en">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/en/services/photobooth-and-photo-activations">Photo Activations</Link>
            </nav>
            <div>
                <h1 className="ms-h2">{title}</h1>
                <p className="ms-lede mt-4">{description}</p>
            </div>
            <iframe
                title="Live photo mosaic wall demo"
                src="/demo/mozaik-duvari/index.html?embed=1&lang=en"
                className="block w-full rounded-2xl border border-white/15 bg-[#11141c] h-[clamp(320px,calc(43vw+175px),690px)]"
            />
            <p className="ms-lede">Play the sample feed made from our project photos, or add your own. In the sample, the files you choose are processed in your browser.</p>
            <div className="ms-actions">
                <Link href="/en/contact?urun=Photo%20Mosaic%20Wall" className="ms-pill ms-pill--acc">Get a quote for a mosaic wall ↗</Link>
                <Link href="/en/services/photobooth-and-photo-activations" className="ms-pill ms-pill--line">See all photo activations ↗</Link>
            </div>
            <section id="eventwink" className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#d7d1fa] bg-[#eeebfc] text-[#211a36]" aria-labelledby="eventwink-heading">
                <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(180px,1fr)_2fr] lg:gap-10">
                    <div className="flex min-h-24 items-center justify-center rounded-2xl bg-[#e3ddfa] p-6">
                        <Image src="/images/eventwink/logo.svg" alt="EventWink" width={243} height={40} unoptimized className="block h-auto w-full max-w-[220px]" />
                    </div>
                    <div>
                        <h2 id="eventwink-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Run your own mosaic wall.</h2>
                        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[#494060] sm:text-base">Build your photo mosaic with EventWink, the software we use at our own events, and run it on your own screen.</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                            <Link href="https://eventwink.com/studio/signup" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#3408fd] px-5 py-3 text-sm font-semibold !text-white transition-colors hover:bg-[#2405b8]">Try it free <span aria-hidden="true">↗</span></Link>
                            <Link href="https://eventwink.com/experiences/mosaic-photo-wall/" className="text-sm font-semibold !text-[#352282] underline decoration-[#877bb6] underline-offset-4 hover:decoration-current">Explore EventWink</Link>
                        </div>
                    </div>
                </div>
            </section>
        </article>
    );
}
