import { fairLeadGuideHref } from "@/lib/fair-lead-guide";
import Link from "next/link";
import { Metadata } from "next";
import { landingServiceSchema } from "@/lib/service-schema";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { siteConfig } from "@/lib/site";
import CityLandingClient from "@/components/site/CityLandingClient";
import { isEnglishSectorPagePublishable } from "@/lib/publication";

// Read database content at request time; Docker builds have no database access.
export const dynamic = "force-dynamic";

const SLUG = "fuar-aktivasyonlari";

const activationPaths = [
    {
        title: "Standınıza ziyaretçi çekin",
        description: "Dijital çark veya kısa bir refleks oyunu ile ziyaretçiye standınıza uğramak için görünür bir neden verin.",
        planning: "Stant girişinde oyunun görülebileceği bir alan ve geçişi kapatmayacak bir sıra planlayalım. Tur süresini ziyaretçi yoğunluğuna göre seçelim.",
        delivery: "Markalı oyun ekranı, kurulum ve etkinlik günü saha desteği.",
        project: { title: "Pegasus · Dijital Hediye Çarkı", slug: "pegasus-hava-yollari-x-dijital-hediye-carki-aktivasyonu" },
    },
    {
        title: "Paylaşılabilir marka içeriği üretin",
        description: "AI Photobooth ile ziyaretçiye markanıza özel bir portre verin. Misafir görselini QR ile alabilir, baskıyı da teklifinize ekleyebilirsiniz.",
        planning: "Çekim noktası, kiosk önü sıra alanı ve varsa baskı masası için stant planınızı paylaşın. Yoğun saatlere göre istasyon sayısını belirleyelim.",
        delivery: "Markalı görsel tasarımı, kiosk, QR ile dijital teslim ve saha desteği.",
        project: { title: "Castrol EDGE · AI Photo Kiosk", slug: "castrol-edge-x-ai-photo-kiosk-yapay-zek-fotograf-deneyimi" },
    },
    {
        title: "Satış ekibinize potansiyel müşteri aktarın",
        description: "Bir oyun veya fotoğraf deneyimine isteğe bağlı kayıt adımı ekleyin. Kayıtları size özel panelden takip edip Excel veya CSV olarak dışa aktarın.",
        planning: "Hangi bilgilerin toplanacağını, formu kimin yöneteceğini ve ziyaretçinin ayırabileceği süreyi etkinlik öncesi belirleyelim.",
        delivery: "Kayıt formu, izleme paneli ve dışa aktarılabilir kayıtlar.",
        project: { title: "Enerjisa · Quiz uygulaması örneği", slug: "enerjisa-quiz-uygulamasi" },
        details: { title: "Data Capture ve CRM kapsamı", href: "/hizmetler/data-capture-crm" },
    },
] as const;

function FairActivationOptions() {
    return (
        <section className="ms-section" aria-labelledby="fuar-hedefleri">
            <div className="ms-head">
                <h2 className="ms-h2" id="fuar-hedefleri">Fuar standınızın hedefi ne?</h2>
                <p className="ms-lede">Standınızın ölçülerini, fuar süresini ve beklenen ziyaretçi sayısını paylaşın. Alan, istasyon sayısı ve saha planını hedefinize göre netleştirelim.</p>
            </div>
            <Link href="/blog/fuar-standi-aktivite-rehberi" className="ms-pill ms-pill--line">Fuar standı aktivite rehberini okuyun ↗</Link>
            <Link href="/hizmetler/fotograf-mozaik-duvari" className="ms-pill ms-pill--line">Canlı fotoğraf mozaik duvarını deneyin ↗</Link>
            <Link href={fairLeadGuideHref} className="ms-pill ms-pill--line self-start">Fuarda lead toplama rehberini okuyun ↗</Link>
            <div className="ms-cards">
                {activationPaths.map((option) => (
                    <article className="ms-card" key={option.title}>
                        <h3 className="ms-card__title">{option.title}</h3>
                        <div className="ms-card__body">
                            <p>{option.description}</p>
                            <p><strong>Alan ve süre:</strong> {option.planning}</p>
                            <p><strong>Teslimat:</strong> {option.delivery}</p>
                        </div>
                        <div className="ms-actions">
                            <Link href={`/projeler/${option.project.slug}`} className="ms-pill ms-pill--line">{option.project.title} ↗</Link>
                            {"details" in option && <Link href={option.details.href} className="ms-pill ms-pill--line">{option.details.title} ↗</Link>}
                            <Link href={`/iletisim?urun=${encodeURIComponent(`Fuar aktivasyonu: ${option.title}`)}`} className="ms-pill ms-pill--acc">Bu seçenek için teklif al ↗</Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

async function getPage() {
    return prisma.sectorPage.findUnique({ where: { slug: SLUG } });
}

export async function generateMetadata(): Promise<Metadata> {
    const page = await getPage();
    if (!page) return {};

    const title = page.metaTitle || page.h1 || page.title;
    const description = page.metaDescription || page.excerpt || siteConfig.description;
    const image = page.ogImage || `${siteConfig.url}/og`;
    const url = `${siteConfig.url}/hizmetler/${SLUG}`;
    const enUrl = isEnglishSectorPagePublishable(page) ? `${siteConfig.url}/en/services/${page.slug_en}` : undefined;

    return {
        title,
        description,
        keywords: page.metaKeywords?.split(",").map((k) => k.trim()),
        openGraph: { title, description, url, siteName: siteConfig.name, images: [{ url: image, width: 1200, height: 630 }], locale: "tr_TR", type: "website" },
        twitter: { card: "summary_large_image", title, description, images: [image] },
        alternates: {
            canonical: url,
            ...(enUrl && { languages: { "x-default": url, tr: url, en: enUrl } }),
        },
    };
}

export default async function FuarAktivasyonlariPage() {
    const page = await getPage();
    if (!page || !page.published) notFound();

    const images = page.images ? JSON.parse(page.images) : [];
    const districts = page.districts ? JSON.parse(page.districts) : [];
    const faq: { q: string; a: string }[] = page.faq ? JSON.parse(page.faq) : [];
    const enUrl = isEnglishSectorPagePublishable(page) ? `/en/services/${page.slug_en}` : "/en";

    const serviceIds: string[] = page.serviceIds ? JSON.parse(page.serviceIds) : [];
    const relatedServices = serviceIds.length > 0
        ? await prisma.service.findMany({
            where: { id: { in: serviceIds }, published: true },
            include: { category: true },
          })
        : [];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.url },
            { "@type": "ListItem", position: 2, name: "Hizmetler", item: `${siteConfig.url}/hizmetler` },
            { "@type": "ListItem", position: 3, name: page.h1 || page.title, item: `${siteConfig.url}/hizmetler/${SLUG}` },
        ],
    };

    const faqSchema = faq.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
    } : null;

    const serviceSchema = landingServiceSchema({ name: page.h1 || page.title, description: page.excerpt || page.metaDescription || "", url: `${siteConfig.url}/hizmetler/${SLUG}`, category: page.title }, page.customSchema);
    return (
        <>
            {serviceSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }} />}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            {faqSchema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            )}
            {page.customSchema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: page.customSchema }} />
            )}
            <CityLandingClient
                page={page}
                images={images}
                districts={districts}
                faq={faq}
                relatedServices={relatedServices}
                afterHero={<FairActivationOptions />}
                kicker="FUAR AKTİVASYONLARI"
                location="fair_activations"
                lang="tr"
                trUrl={`/hizmetler/${SLUG}`}
                enUrl={enUrl}
            />
        </>
    );
}
