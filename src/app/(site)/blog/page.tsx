import { photoMosaicGuide } from "@/lib/photo-mosaic-guide";
import { fairLeadGuide } from "@/lib/fair-lead-guide";
import { photoboothComparison } from "@/lib/photobooth-comparison";
import { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { siteConfig, ogImageUrl } from "@/lib/site";
import InsightsIndexPrototype from "@/components/phase2/InsightsIndexPrototype";

// Read database content at request time; Docker builds have no database access.
export const dynamic = "force-dynamic";

const ogTitle = "Blog | MetasoftCo";
const ogDescription = "Etkinlik teknolojileri, yapay zeka ve dijital deneyimler üzerine yazılar.";
const ogImage = ogImageUrl(ogTitle, ogDescription);

export const metadata: Metadata = {
    title: "Blog: Etkinlik Teknolojileri ve Yapay Zeka | MetasoftCo",
    description: "Etkinlik teknolojileri, yapay zeka, photobooth ve dijital deneyimler üzerine MetasoftCo'nun güncel blog yazıları. Sektörden haberler, ipuçları ve başarı hikayeleri.",
    openGraph: {
        title: ogTitle,
        description: ogDescription,
        url: `${siteConfig.url}/blog`,
        siteName: siteConfig.name,
        images: [{ url: ogImage, width: 1200, height: 630, alt: ogTitle }],
        locale: siteConfig.locale,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: ogTitle,
        description: ogDescription,
        images: [ogImage],
    },
    alternates: {
        canonical: `${siteConfig.url}/blog`,
        languages: { "x-default": `${siteConfig.url}/blog`, tr: `${siteConfig.url}/blog`, en: `${siteConfig.url}/en/blog` },
    },
};

const getBlogPosts = unstable_cache(
    async () => prisma.blogPost.findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
        select: {
            id: true, title: true, excerpt: true, image: true, slug: true,
            category: true, publishedAt: true,
        },
    }),
    ["blog-posts-tr"],
    { revalidate: 60 }
);

export default async function BlogPage() {
    const posts = await getBlogPosts();

    const guides = [photoMosaicGuide, fairLeadGuide, photoboothComparison];
    const publishedPosts = posts.filter((post) => !guides.some((guide) => guide.slug === post.slug));
    return <InsightsIndexPrototype posts={[...guides, ...publishedPosts]} locale="tr" />;
}
