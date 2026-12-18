import { siteConfig, generateBreadcrumbSchema } from "@/lib/site";
import { blogAuthorSchema } from "@/lib/team";

interface GuideArticleSchemaProps {
    title: string;
    description: string;
    /** Site-relative path, e.g. /blog/fuarda-lead-toplama */
    path: string;
    /** Site-relative or absolute image URL. Falls back to the default OG image. */
    image?: string;
    /** ISO date. */
    datePublished: string;
    /** ISO date. Defaults to datePublished. */
    dateModified?: string;
    author?: string;
}

/**
 * BlogPosting + BreadcrumbList JSON-LD for the hand-coded guide pages under
 * /blog. Database posts build the same schema in blog/[slug]/page.tsx.
 */
export default function GuideArticleSchema({
    title,
    description,
    path,
    image,
    datePublished,
    dateModified,
    author = "Selami Güler",
}: GuideArticleSchemaProps) {
    const url = `${siteConfig.url}${path}`;
    const imageUrl = image ? (image.startsWith("http") ? image : `${siteConfig.url}${image}`) : `${siteConfig.url}/og`;

    const blogPosting = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        image: imageUrl,
        datePublished,
        dateModified: dateModified ?? datePublished,
        author: blogAuthorSchema(author, "tr"),
        publisher: {
            "@type": "Organization",
            "@id": `${siteConfig.url}/#organization`,
            name: siteConfig.name,
            url: siteConfig.url,
            logo: { "@type": "ImageObject", url: `${siteConfig.url}/blackLogo.png` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        inLanguage: "tr-TR",
    };

    const breadcrumb = generateBreadcrumbSchema([
        { name: "Anasayfa", url: siteConfig.url },
        { name: "Blog", url: `${siteConfig.url}/blog` },
        { name: title, url },
    ]);

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
        </>
    );
}
