import { photoboothComparison } from "@/lib/photobooth-comparison";
import { isMomentoBallPage } from "@/lib/momento-ball";
import { serviceReferences } from "@/lib/service-template/references";
import { Metadata } from "next";
import Link from "next/link";
import { faqPlainText } from "@/lib/faq-text";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { siteConfig, generateServiceSchema, generateBreadcrumbSchema } from "@/lib/site";
import { cloudinaryOgImage } from "@/lib/cloudinary";
import { cache } from "react";
import ServiceDetailClient from "./ServiceDetailClient";
import AiPhotoboothDetail from "@/components/services/ai-photobooth/AiPhotoboothDetail";
import { CASTROL_AI_PHOTO_VIDEO, AI_PHOTOBOOTH_CASES, aiPhotoboothFaq, isAiPhotoboothPage } from "@/lib/ai-photobooth";
import ProductDetail from "@/components/services/template/ProductDetail";
import { FASHION_MIRROR_PROFILE, isFashionMirrorPage } from "@/lib/service-template/fashion-mirror";
import { AI_GREENBOX_PROFILE, isAiGreenboxPage } from "@/lib/service-template/ai-greenbox";
import { loadServiceTemplate } from "@/lib/service-template/load";
import { AdminEditUrlSetter } from "@/components/site/AdminBar";
import { isEnglishServicePublishable } from "@/lib/publication";
import { dataCaptureCopy } from "@/lib/data-capture";
import { isSoftwareCategory } from "@/lib/software";
import { mergeRentalFaq, rentalAreaServed, rentalMetaTitle, toRentalOutput } from "@/lib/rental-ops";
import { newYearPageForService } from "@/lib/new-year-products";

export const revalidate = 3600;

interface PageProps {
    params: Promise<{
        category: string;
        service: string;
    }>;
}

const getCategoryBySlug = cache(async (slug: string) => {
    return await prisma.serviceCategory.findUnique({
        where: { slug },
    });
});

const getServiceBySlug = cache(async (slug: string, categoryId: string) => {
    return await prisma.service.findFirst({
        where: {
            slug,
            categoryId,
            type: "RENTAL",
        },
        include: {
            saleCounterpart: true,
        },
    });
});

// Dinamik metadata oluştur
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { category, service: serviceSlug } = await params;

    const categoryData = await getCategoryBySlug(category);
    if (!categoryData) return {};

    const service = await getServiceBySlug(serviceSlug, categoryData.id);
    if (!service || !service.published) return {};

    const title = isAiGreenboxPage(category, serviceSlug)
        ? "AI Greenbox Kiralama | Yapay Zekâ Fotoğraf Aktivasyonu"
        : service.metaTitle || (isSoftwareCategory(categoryData.slug)
        ? `${service.title} | ${categoryData.name}`
        : rentalMetaTitle(service.title, "tr"));
    const description = service.metaDescription || service.description || siteConfig.description;
    const keywords = service.metaKeywords || "";
    const image = cloudinaryOgImage(service.ogImage || service.image) || `${siteConfig.url}/og`;
    const url = `${siteConfig.url}/hizmetler/${category}/${serviceSlug}`;

    return {
        title,
        description,
        keywords: keywords.split(",").map((k) => k.trim()),
        openGraph: {
            title,
            description,
            url,
            siteName: siteConfig.name,
            images: [
                {
                    url: image,
                    width: 1200,
                    height: 630,
                    alt: service.title,
                },
            ],
            locale: siteConfig.locale,
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
        },
        alternates: {
            canonical: url,
            ...(isEnglishServicePublishable(service, categoryData) && {
                languages: {
                    "x-default": url,
                    "tr": url,
                    "en": `${siteConfig.url}/en/services/${categoryData.slug_en}/${service.slug_en}`,
                },
            }),
        },
    };
}


export default async function ServiceDetailPage({ params }: PageProps) {
    const { category, service: serviceSlug } = await params;

    const categoryData = await getCategoryBySlug(category);
    if (!categoryData) {
        notFound();
    }

    const service = await getServiceBySlug(serviceSlug, categoryData.id);
    if (!service || !service.published) notFound();

    // Galeri parse et (eski string[] formatını ve yeni {url,alt}[] formatını destekle)
    const gallery: { url: string; alt: string }[] = service.gallery
        ? (JSON.parse(service.gallery) as (string | { url: string; alt?: string })[]).map(
              (item) =>
                  typeof item === "string"
                      ? { url: item, alt: service.title }
                      : { url: item.url, alt: item.alt || service.title }
          )
        : [];

    // Aynı kategorideki diğer hizmetler
    const relatedServices = await prisma.service.findMany({
        where: {
            categoryId: categoryData.id,
            id: { not: service.id },
            type: "RENTAL",
            published: true,
        },
        take: 4,
    });

    // Bu hizmetin editörde eşleştirilmiş gerçek satış karşılığı varsa "Satın Al" CTA'sı için kullanılır
    const saleCounterpart = service.saleCounterpart?.published ? service.saleCounterpart : null;

    // Only this TR rental route gets the editorial layout; EN and all other
    // services/products continue using ServiceDetailClient unchanged.
    const isAiPhoto = isAiPhotoboothPage(category, serviceSlug);
    const castrolVideo = isAiPhoto ? CASTROL_AI_PHOTO_VIDEO : null;
    const galleryService = castrolVideo ? { ...service, video: castrolVideo.url } : service;
    const aiFaqs = isAiPhoto ? aiPhotoboothFaq(service) : [];
    const caseProjects = isAiPhoto ? await prisma.project.findMany({
        where: { published: true, slug: { in: AI_PHOTOBOOTH_CASES.map((item) => item.slug) } },
        select: { slug: true, title: true, image: true },
    }) : [];

    // AI Fashion Mirror and AI Greenbox render the shared product layout; their
    // visible FAQ and FAQPage JSON-LD come from the same profile list.
    const templateProfile = isFashionMirrorPage(category, serviceSlug)
        ? FASHION_MIRROR_PROFILE
        : isAiGreenboxPage(category, serviceSlug) ? AI_GREENBOX_PROFILE : null;
    const fashion = templateProfile ? await loadServiceTemplate(templateProfile) : null;
    const useFashionLayout = Boolean(fashion && templateProfile);

    // JSON-LD structured data
    const isEventRental = !isSoftwareCategory(categoryData.slug);
    const serviceSchema = generateServiceSchema({
        name: service.title,
        description: service.description?.trim() || service.metaDescription || "",
        url: `${siteConfig.url}/hizmetler/${category}/${serviceSlug}`,
        image: service.image || undefined,
        category: categoryData.name,
        ...(isEventRental && { areaServed: rentalAreaServed() }),
    });

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Anasayfa", url: siteConfig.url },
        { name: "Hizmetler", url: `${siteConfig.url}/hizmetler` },
        { name: categoryData.name, url: `${siteConfig.url}/hizmetler/${category}` },
        { name: service.title, url: `${siteConfig.url}/hizmetler/${category}/${serviceSlug}` },
    ]);

    // FAQ JSON-LD schema — Google featured snippet için
    const faqSchema = (() => {
        const ownFaq: { q: string; a: string }[] = !isAiPhoto && !useFashionLayout && service.faq ? JSON.parse(service.faq) : [];
        const items: { q: string; a: string }[] = useFashionLayout && templateProfile ? templateProfile.faq.items : isAiPhoto ? aiFaqs : [
            ...(isEventRental && !isMomentoBallPage(categoryData.slug, service.slug) ? mergeRentalFaq(ownFaq, service.title, "tr", toRentalOutput(service.outputType)) : ownFaq),
            ...(service.dataCapture ? dataCaptureCopy("tr", toRentalOutput(service.outputType) === "none").faq : []),
        ];
        if (!items.length) return null;
        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": items.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faqPlainText(item.a),
                },
            })),
        };
    })();

    // VideoObject schema — YouTube URL varsa ekle
    const youtubeIdMatch = galleryService.video?.match(
        /youtube\.com\/(?:watch\?v=|shorts\/|embed\/)([^?&/]+)|youtu\.be\/([^?&/]+)/
    );
    const youtubeId = youtubeIdMatch ? (youtubeIdMatch[1] || youtubeIdMatch[2]) : null;
    const videoSchema = youtubeId ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": service.title,
        "description": service.metaDescription || service.description || service.title,
        "thumbnailUrl": `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
        "embedUrl": `https://www.youtube.com/embed/${youtubeId}`,
        "contentUrl": `https://www.youtube.com/watch?v=${youtubeId}`,
        "uploadDate": castrolVideo?.uploadDate ?? service.createdAt.toISOString().split("T")[0],
    } : null;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            {videoSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
                />
            )}
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}
            <AdminEditUrlSetter url={`/editpanel/services/${service.id}/edit`} />
            {fashion ? <ProductDetail
                profile={templateProfile!}
                service={galleryService}
                category={categoryData}
                projects={fashion.projects}
                related={relatedServices}
                serviceSchema={serviceSchema}
                alternates={{
                    tr: `/hizmetler/${categoryData.slug}/${service.slug}`,
                    en: isEnglishServicePublishable(service, categoryData)
                        ? `/en/services/${categoryData.slug_en}/${service.slug_en}`
                        : "/en/services",
                }}
            /> : isAiPhoto ? <AiPhotoboothDetail
                service={galleryService}
                categoryData={categoryData}
                relatedServices={relatedServices}
                gallery={gallery}
                projects={caseProjects}
                faqs={aiFaqs}
                serviceSchema={serviceSchema}
                saleHref={saleCounterpart ? `/urunler/${saleCounterpart.slug}` : undefined}
                newYearPage={newYearPageForService(service.slug)}
            /> : <ServiceDetailClient
                references={await serviceReferences(service.id, "tr", service.slug)}
                service={galleryService}
                categoryData={categoryData}
                relatedServices={relatedServices}
                gallery={gallery}
                serviceSchema={serviceSchema}
                category={category}
                saleHref={saleCounterpart ? `/urunler/${saleCounterpart.slug}` : undefined}
                newYearPage={newYearPageForService(service.slug)}
            />}
            {(isAiPhoto || serviceSlug === "photobooth-kirala") && (
                <div className="ms-section">
                    <Link href={`/blog/${photoboothComparison.slug}`} className="ms-pill ms-pill--line self-start">{photoboothComparison.title} ↗</Link>
                </div>
            )}
            {serviceSlug === "photobooth-kirala" && <section className="ms-section" aria-label="Photobooth kiralama teklifi"><h2 className="ms-h2">Etkinliğinize özel photobooth teklifi</h2><p className="ms-lede">Ekipman, çalışma süresi, baskı ve kurulum kapsamını birlikte belirleyelim.</p><Link href="/hizmetler/photobooth-kiralama-fiyatlari" className="ms-pill ms-pill--line">KİRALAMA FİYATINI BELİRLEYENLER ↗</Link></section>}
        </>
    );
}
