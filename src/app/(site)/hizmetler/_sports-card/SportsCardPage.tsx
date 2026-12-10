import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./sports-card.module.css";
import { siteConfig, generateBreadcrumbSchema, ogImageUrl } from "@/lib/site";
import { rentalAreaServed } from "@/lib/rental-ops";
import { cardFacts, getSportsCard, NFC_STORY, sportsCards } from "@/lib/sports-cards";
import { AlternateUrl } from "../data-capture-crm/AlternateUrl";

// Oyuncu kartı sayfaları (/hizmetler/<spor>-karti-aktivasyonu): içerik
// src/lib/sports-cards.ts dosyasında, her sporun ince bir page.tsx'i var.
// Görseller henüz gelmedi; görsel yokken kart alanı yer tutucu olarak çizilir.

export function sportsCardMetadata(slug: string): Metadata {
    const item = getSportsCard(slug);
    if (!item) return {};
    const url = `${siteConfig.url}/hizmetler/${slug}`;
    const image = item.image ? `${siteConfig.url}${item.image.url}` : ogImageUrl(item.h1, item.productName);
    return {
        title: { absolute: item.metaTitle },
        description: item.metaDescription,
        keywords: item.keywords,
        alternates: { canonical: url },
        openGraph: {
            title: item.metaTitle,
            description: item.metaDescription,
            url,
            siteName: siteConfig.name,
            locale: "tr_TR",
            type: "website",
            images: [{ url: image, width: 1200, height: 630 }],
        },
        twitter: { card: "summary_large_image", title: item.metaTitle, description: item.metaDescription, images: [image] },
    };
}

export function SportsCardPage({ slug }: { slug: string }) {
    const item = getSportsCard(slug);
    if (!item) notFound();

    const path = `/hizmetler/${slug}`;
    const url = `${siteConfig.url}${path}`;
    const contactHref = `/iletisim?urun=${encodeURIComponent(item.productName)}`;
    const others = sportsCards.filter((other) => other.slug !== slug);

    const schemas = [
        generateBreadcrumbSchema([
            { name: "Ana Sayfa", url: siteConfig.url },
            { name: "Hizmetler", url: `${siteConfig.url}/hizmetler` },
            { name: item.h1, url },
        ]),
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: item.h1,
            alternateName: `${item.productName} baskısı`,
            description: item.metaDescription,
            url,
            ...(item.image ? { image: `${siteConfig.url}${item.image.url}` } : {}),
            serviceType: `${item.productName} aktivasyonu kiralama`,
            provider: { "@id": `${siteConfig.url}/#organization` },
            areaServed: rentalAreaServed(),
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: item.faq.map((entry) => ({
                "@type": "Question",
                name: entry.q,
                acceptedAnswer: { "@type": "Answer", text: entry.a },
            })),
        },
    ];

    /** Görsel geldiğinde fotoğraf, gelmeden önce ölçüsü doğru bir yer tutucu. */
    const cardVisual = item.image ? (
        <Image
            src={item.image.url}
            alt={item.image.alt}
            fill
            priority
            sizes="(max-width: 760px) 80vw, 420px"
            className={styles.cardPhoto}
        />
    ) : (
        <div className={styles.cardPlaceholder} aria-hidden="true">
            <span className={styles.placeholderNumber}>10</span>
            <span className={styles.placeholderName}>{item.productName.toUpperCase()}</span>
            <span className={styles.placeholderMeta}>85 × 54 mm</span>
        </div>
    );

    return (
        <article className={styles.page}>
            {schemas.map((schema, i) => (
                <script
                    key={i}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
                />
            ))}
            <AlternateUrl trUrl={path} />

            <section className={styles.hero} aria-labelledby="card-title">
                <nav className={styles.breadcrumb} aria-label="İçerik yolu">
                    <Link href="/hizmetler" prefetch={false}>Hizmetler</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{item.sport}</span>
                </nav>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>METASOFTCO · OYUNCU KARTI AKTİVASYONU</p>
                    <h1 id="card-title">{item.h1}</h1>
                    <p className={styles.promise}>{item.promise}</p>
                    <p className={styles.lede}>{item.lede}</p>
                    <div className={styles.actions}>
                        <Link href={contactHref} className="ms-pill ms-pill--acc">
                            Etkinliğiniz için teklif alın ↗
                        </Link>
                        <a href="#nfc" className="ms-pill ms-pill--line">
                            NFC&apos;li kartı inceleyin ↓
                        </a>
                    </div>
                </div>
                <figure className={styles.heroCard}>
                    <div className={styles.cardFrame}>{cardVisual}</div>
                    <figcaption>
                        {item.image ? "Örnek konsept görseli." : "Kart görseli hazırlanıyor. Ölçü: 85 × 54 mm."}
                    </figcaption>
                </figure>
            </section>

            <div className={styles.ribbon} aria-label="Kapsam">
                <span>Kredi kartı boyutunda baskı</span>
                <span aria-hidden="true">•</span>
                <span>Markanıza özel kart tasarımı</span>
                <span aria-hidden="true">•</span>
                <span>Kurulum ve saha ekibi dahil</span>
            </div>

            <div className={styles.container}>
                <section className={styles.section} aria-labelledby="card-angle">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>NE İŞE YARIYOR</p>
                        <h2 id="card-angle">{item.angleTitle}</h2>
                    </div>
                    <div className={styles.benefits}>
                        {item.angle.map((card, index) => (
                            <div key={card.title} className={styles.benefit}>
                                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                                <h3>{card.title}</h3>
                                <p>{card.body}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={`${styles.section} ${styles.faces}`} aria-labelledby="card-faces">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>KARTIN İKİ YÜZÜ</p>
                        <h2 id="card-faces">Ön yüz hatıra, arka yüz mesaj.</h2>
                        <p className={styles.sectionIntro}>
                            Tek taraflı baskı standarttır. Çift taraflı baskıyı talep üzerine yapıyoruz; arka yüz
                            genelde istatistik alanları ve kampanya mesajı için kullanılır.
                        </p>
                    </div>
                    <div className={styles.faceGrid}>
                        <div className={styles.face}>
                            <p className={styles.faceLabel}>ÖN YÜZ</p>
                            <ul>
                                {item.frontBack.front.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>
                        <div className={`${styles.face} ${styles.faceBack}`}>
                            <p className={styles.faceLabel}>ARKA YÜZ · TALEP ÜZERİNE</p>
                            <ul>
                                {item.frontBack.back.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className={`${styles.section} ${styles.nfc}`} id="nfc" aria-labelledby="card-nfc">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>TALEP ÜZERİNE · NFC</p>
                        <h2 id="card-nfc">{NFC_STORY.title}</h2>
                        <p className={styles.sectionIntro}>{NFC_STORY.body}</p>
                    </div>
                    <div className={styles.nfcGrid}>
                        {NFC_STORY.items.map((entry) => (
                            <div key={entry.title} className={styles.nfcItem}>
                                <h3>{entry.title}</h3>
                                <p>{entry.body}</p>
                            </div>
                        ))}
                    </div>
                    <p className={styles.note}>
                        Mikro sayfayı biz kuruyoruz; detaylar{" "}
                        <Link href="/hizmetler/etkinlik-mikro-site-ve-uygulama" className={styles.textLink}>
                            etkinlik mikro site ve uygulama
                        </Link>{" "}
                        sayfasında.
                    </p>
                </section>

                <section className={`${styles.section} ${styles.flow}`} aria-labelledby="card-flow">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>AKIŞ</p>
                        <h2 id="card-flow">{item.flowTitle}</h2>
                    </div>
                    <ol className={styles.steps}>
                        {item.flow.map((step, index) => (
                            <li key={step.title}>
                                <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                                <div>
                                    <h3>{step.title}</h3>
                                    <p>{step.copy}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className={`${styles.section} ${styles.planning}`} aria-labelledby="card-facts">
                    <div>
                        <p className={styles.eyebrow}>TEKNİK BİLGİLER</p>
                        <h2 id="card-facts">Kurulumu<br /><em>biz yapıyoruz.</em></h2>
                        <p>
                            Nakliye, kurulum, söküm, etkinlik boyunca teknik personel ve markanıza özel kart tasarımı
                            kiralamaya dahildir.
                        </p>
                        <Link href={contactHref} className={styles.textLink}>
                            Etkinliğiniz için teklif alın ↗
                        </Link>
                    </div>
                    <dl className={styles.facts}>
                        {cardFacts.map((fact) => (
                            <div key={fact.term}>
                                <dt>{fact.term}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className={styles.section} aria-labelledby="card-fits">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>NEREDE KURULUYOR</p>
                        <h2 id="card-fits">{item.sport} etkinliklerinde</h2>
                    </div>
                    <ul className={styles.fits}>
                        {item.fits.map((line) => (
                            <li key={line}>{line}</li>
                        ))}
                    </ul>
                </section>

                <section className={`${styles.section} ${styles.faq}`} aria-labelledby="card-faq">
                    <div>
                        <p className={styles.eyebrow}>AKLINIZDAKİLER</p>
                        <h2 id="card-faq">Sık sorulan<br /><em>sorular.</em></h2>
                    </div>
                    <div>
                        {item.faq.map((entry) => (
                            <details key={entry.q}>
                                <summary>
                                    {entry.q}
                                    <span aria-hidden="true">+</span>
                                </summary>
                                <p>{entry.a}</p>
                            </details>
                        ))}
                    </div>
                </section>
            </div>

            <section className={styles.more} aria-labelledby="card-more">
                <div className={styles.container}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>DİĞER SPORLAR</p>
                        <h2 id="card-more">Aynı kurgu,<br /><em>başka bir saha.</em></h2>
                    </div>
                    <div className={styles.related}>
                        {others.map((other) => (
                            <Link key={other.slug} href={`/hizmetler/${other.slug}`} className={styles.relatedCard}>
                                <span className={styles.relatedSport}>{other.sport}</span>
                                <h3>{other.productName}</h3>
                                <p>{other.promise}</p>
                                <span className={styles.relatedArrow} aria-hidden="true">↗</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.closing} aria-labelledby="card-contact">
                <p className={styles.eyebrow}>ETKİNLİĞE ÖZEL TEKLİF</p>
                <h2 id="card-contact">Kaç kişi gelecekse,<br /><em>ona göre planlayalım.</em></h2>
                <p>
                    Etkinlik tarihini, şehri, süresini ve tahmini katılımcı sayısını paylaşın; kart adedi, istasyon
                    sayısı ve ekip kapsamını birlikte netleştirelim.
                </p>
                <Link href={contactHref} className="ms-pill ms-pill--acc">
                    Teklif alın ↗
                </Link>
            </section>
        </article>
    );
}
