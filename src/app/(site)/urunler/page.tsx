import { eventwink } from "@/lib/eventwink";
import { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { siteConfig, ogImageUrl } from "@/lib/site";
import { serviceListingImage, shortServiceTitle } from "@/lib/service-listing";
import ProductsIndexPrototype from "@/components/phase2/ProductsIndexPrototype";

// Read database content at request time; Docker builds have no database access.
export const dynamic = "force-dynamic";

const ogTitle = "Sistem Satışı & Kalıcı Kurulum | Anahtar Teslim İnteraktif Sistemler — MetasoftCo";
const ogDescription = "Kurumunuz için tasarlanan, üretilen ve kalıcı olarak kurulan anahtar teslim interaktif sistemler.";
const ogImage = ogImageUrl(ogTitle, ogDescription);

export const metadata: Metadata = {
    title: "Sistem Satışı & Kalıcı Kurulum | Anahtar Teslim İnteraktif Sistemler — MetasoftCo",
    description: "Kurumunuz için tasarlanan, üretilen ve kalıcı olarak kurulan anahtar teslim interaktif sistemler. Özel donanım üretimi ve Unity/Python tabanlı yazılım altyapısı.",
    openGraph: {
        title: ogTitle,
        description: ogDescription,
        url: `${siteConfig.url}/urunler`,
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
        canonical: `${siteConfig.url}/urunler`,
        languages: {
            "x-default": `${siteConfig.url}/urunler`,
            "tr": `${siteConfig.url}/urunler`,
            "en": `${siteConfig.url}/en/products`,
        },
    },
};

const getSaleServices = unstable_cache(
    async () => prisma.service.findMany({
        where: { type: "SALE", published: true },
        include: { category: true },
        orderBy: { order: "asc" },
    }),
    ["sale-services"],
    { revalidate: 60 }
);

export default async function UrunlerPage() {
    const services = await getSaleServices();
    const products = services
        .map((service) => ({
            id: service.id,
            title: shortServiceTitle(service.title, service.homeTitle),
            image: serviceListingImage(service),
            href: `/urunler/${service.slug}`,
        }));

    return <ProductsIndexPrototype products={[{ id: "eventwink", title: eventwink.title, image: eventwink.image, href: eventwink.path }, ...products]} locale="tr" />;
}
