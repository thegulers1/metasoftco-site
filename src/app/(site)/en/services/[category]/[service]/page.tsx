import { CASTROL_AI_PHOTO_VIDEO, isAiPhotoboothPage } from "@/lib/ai-photobooth";
import { isMomentoBallPage } from "@/lib/momento-ball";
import { serviceReferences } from "@/lib/service-template/references";
import { Metadata } from "next";
import { faqPlainText } from "@/lib/faq-text";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { siteConfig, generateServiceSchema, generateBreadcrumbSchema } from "@/lib/site";
import { cloudinaryOgImage } from "@/lib/cloudinary";
import { cache } from "react";
import ServiceDetailClient from "@/app/(site)/hizmetler/[category]/[service]/ServiceDetailClient";
import { AdminEditUrlSetter } from "@/components/site/AdminBar";
import { isEnglishServicePublishable } from "@/lib/publication";
import { dataCaptureCopy } from "@/lib/data-capture";
import { isSoftwareCategory } from "@/lib/software";
import { mergeRentalFaq, rentalAreaServed, toRentalOutput } from "@/lib/rental-ops";

export const revalidate = 3600;

interface PageProps {
    params: Promise<{
        category: string;
        service: string;
    }>;
}

const getCategoryBySlugEn = cache(async (slug_en: string) => {
    return await prisma.serviceCategory.findFirst({
        where: { slug_en },
    });
});

const getServiceBySlugEn = cache(async (slug_en: string, categoryId: string) => {
    return await prisma.service.findFirst({
        where: { slug_en, categoryId, type: "RENTAL" },
    });
});

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { category, service: serviceSlug } = await params;

    const categoryData = await getCategoryBySlugEn(category);
    if (!categoryData) return {};

    const service = await getServiceBySlugEn(serviceSlug, categoryData.id);
    if (!service || !isEnglishServicePublishable(service, categoryData)) return { robots: { index: false, follow: false } };

    const title = service.metaTitle_en!;
    const description = service.metaDescription_en!;
    const keywords = service.metaKeywords_en || "";
    const image = cloudinaryOgImage(service.ogImage || service.image) || `${siteConfig.url}/og`;
    const url = `${siteConfig.url}/en/services/${category}/${serviceSlug}`;

    return {
        title,
        description,
        keywords: keywords.split(",").map((k) => k.trim()),
        openGraph: {
            title,
            description,
            url,
            siteName: siteConfig.name,
            images: [{ url: image, width: 1200, height: 630, alt: service.title_en! }],
            locale: "en_US",
            type: "website",
        },
        twitter: { card: "summary_large_image", title, description, images: [image] },
        alternates: {
            canonical: url,
            languages: {
                "x-default": `${siteConfig.url}/hizmetler/${categoryData.slug}/${service.slug}`,
                "tr": `${siteConfig.url}/hizmetler/${categoryData.slug}/${service.slug}`,
                "en": url,
            },
        },
    };
}

export default async function EnglishServiceDetailPage({ params }: PageProps) {
    const { category, service: serviceSlug } = await params;

    const categoryData = await getCategoryBySlugEn(category);
    if (!categoryData) notFound();

    const service = await getServiceBySlugEn(serviceSlug, categoryData.id);
    if (!service || !service.published) notFound();
    // Published services can use their Turkish page while translation is prepared.
    if (!isEnglishServicePublishable(service, categoryData)) {
        redirect(`/hizmetler/${categoryData.slug}/${service.slug}`);
    }

    const castrolVideo = isAiPhotoboothPage(categoryData!.slug, service.slug) ? CASTROL_AI_PHOTO_VIDEO : null;
    const galleryService = castrolVideo ? { ...service, video: castrolVideo.url } : service;

    // Galeri parse et (eski string[] formatını ve yeni {url,alt}[] formatını destekle)
    const gallery: { url: string; alt: string }[] = service.gallery
        ? (JSON.parse(service.gallery) as (string | { url: string; alt?: string })[]).map(
              (item) =>
                  typeof item === "string"
                      ? { url: item, alt: service.title_en || service.title }
                      : { url: item.url, alt: item.alt || service.title_en || service.title }
          )
        : [];

    const relatedServices = (await prisma.service.findMany({
        where: {
            categoryId: categoryData!.id,
            id: { not: service.id },
            published: true,
            slug_en: { not: null },
        },
        take: 6,
    })).filter((related) => isEnglishServicePublishable(related, categoryData!));

    const serviceSchema = generateServiceSchema({
        name: service.title_en!,
        description: service.description_en!,
        url: `${siteConfig.url}/en/services/${category}/${serviceSlug}`,
        image: service.image || undefined,
        category: categoryData!.name_en!,
        ...(!isSoftwareCategory(categoryData!.slug) && { areaServed: rentalAreaServed() }),
    });

    // Mirrors the FAQ list the page renders, so every question in the schema is visible.
    const faqSchema = (() => {
        const ownFaq: { q: string; a: string }[] = JSON.parse(service.faq_en || "[]");
        const items = [
            ...((isSoftwareCategory(categoryData!.slug) || isMomentoBallPage(categoryData!.slug, service.slug)) ? ownFaq : mergeRentalFaq(ownFaq, service.title_en!, "en", toRentalOutput(service.outputType))),
            ...(service.dataCapture ? dataCaptureCopy("en", toRentalOutput(service.outputType) === "none").faq : []),
        ];
        if (!items.length) return null;
        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: faqPlainText(item.a) },
            })),
        };
    })();

    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Home", url: `${siteConfig.url}/en` },
        { name: "Services", url: `${siteConfig.url}/en/services` },
        { name: categoryData!.name_en!, url: `${siteConfig.url}/en/services/${category}` },
        { name: service.title_en!, url: `${siteConfig.url}/en/services/${category}/${serviceSlug}` },
    ]);

    const youtubeIdMatch = galleryService.video?.match(
        /youtube\.com\/(?:watch\?v=|shorts\/|embed\/)([^?&/]+)|youtu\.be\/([^?&/]+)/
    );
    const youtubeId = youtubeIdMatch ? (youtubeIdMatch[1] || youtubeIdMatch[2]) : null;
    const videoSchema = youtubeId ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": service.title_en || service.title,
        "description": service.metaDescription_en || service.metaDescription || service.description_en || service.description || service.title,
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
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}
            {videoSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
                />
            )}
            <AdminEditUrlSetter url={`/editpanel/services/${service.id}/edit`} />
            <ServiceDetailClient
                references={await serviceReferences(service.id, "en", service.slug)}
                service={galleryService}
                categoryData={categoryData!}
                relatedServices={relatedServices}
                gallery={gallery}
                serviceSchema={serviceSchema}
                category={category}
            />
        </>
    );
}
