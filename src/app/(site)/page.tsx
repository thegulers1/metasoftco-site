import { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import HomeCalm from "@/components/home/HomeCalm";
import { getHomeData } from "@/lib/home-data";

// Read database content at request time; Docker builds have no database access.
export const dynamic = "force-dynamic";

const shareImage = {
    url: `${siteConfig.url}/images/metasoftco-home-share-v1.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "MetasoftCo – Yapay zekâ ile akılda kalan etkinlikler.",
};

export const metadata: Metadata = {
    title: siteConfig.title,
    description: siteConfig.description,
    keywords: siteConfig.keywords.join(", "),
    openGraph: {
        title: siteConfig.title,
        description: siteConfig.description,
        url: siteConfig.url,
        siteName: siteConfig.name,
        images: [shareImage],
        locale: siteConfig.locale,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.title,
        description: siteConfig.description,
        images: [shareImage],
        creator: siteConfig.social.twitter,
    },
    alternates: {
        canonical: siteConfig.url,
        languages: { "x-default": siteConfig.url, tr: siteConfig.url, en: `${siteConfig.url}/en` },
    },
};

export default async function HomePage() {
    const data = await getHomeData("tr");
    return <HomeCalm locale="tr" projects={data.projects} services={data.services} />;
}
