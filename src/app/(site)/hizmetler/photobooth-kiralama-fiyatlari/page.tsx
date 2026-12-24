import type { Metadata } from "next";
import Link from "next/link";
import { generateBreadcrumbSchema, generateFaqSchema, generateServiceSchema, siteConfig } from "@/lib/site";
import { MsCrumbs, MsFaq, MsSectionHead } from "@/components/site-ms/parts";
import { MsImg } from "@/components/site-ms/interactive";
import { AlternateUrl } from "../data-capture-crm/AlternateUrl";
import styles from "./photobooth-pricing.module.css";

const path = "/hizmetler/photobooth-kiralama-fiyatlari";
const url = siteConfig.url + path;
const title = "Photobooth Kiralama Fiyatları | Etkinliğinize Özel Teklif";
const description = "Photobooth kiralama fiyatını belirleyen ekipman, etkinlik süresi, baskı, tasarım ve lojistik kapsamını inceleyin. Etkinliğinize özel teklif isteyin.";
const imageBase = "https://res.cloudinary.com/dqkehdebg/image/upload";
const heroImage = "v1786705146/metasoftco/projects/presentation/corny-photobooth.jpg";
const heroAlt = "Corny etkinliğinde kurduğumuz, halka ışıklı klasik photobooth";
export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        title, description, url, type: "website", locale: "tr_TR", siteName: siteConfig.name,
        images: [{ url: `${imageBase}/f_jpg,q_auto,c_fill,g_auto,w_1200,h_630/${heroImage}`, width: 1200, height: 630, alt: heroAlt }],
    },
};
const projects = [
    {
        format: "AI Photobooth",
        title: "Akbank × ODTÜ ve Boğaziçi",
        image: "v1784026710/metasoftco/projects/qupfnoyurimlyuf4x6gw.png",
        alt: "Akbank etkinliğinde iki katılımcı photobooth baskılarını gösteriyor",
        slug: "akbank-odtu-bogazici-x-fotograf-aktiviteleri",
    },
    {
        format: "Şerit Fotoğraf",
        title: "Ray-Ban × Strip Photo",
        image: "v1786705144/metasoftco/projects/presentation/ray-ban-strip-photo.jpg",
        alt: "Ray-Ban etkinliğinde şerit fotoğraf deneyimine katılan iki kişi",
        slug: "ray-ban-x-strip-photo",
    },
    {
        format: "Kapalı Fotoğraf Kabini",
        title: "BUD × Cabin Photo",
        image: "v1770931903/metasoftco/projects/njbi5xxs3phbnvbds62t.jpg",
        alt: "BUD etkinliğinde kırmızı fotoğraf kabininin önünde poz veren katılımcılar",
        slug: "bud-x-cabin-photo",
    },
];
const faq = [
    { q: "Photobooth kiralama fiyatı nasıl belirlenir?", a: "Seçilen sistem, şehir, etkinlik süresi, baskı ihtiyacı, tasarım ve saha ekibi kapsamı birlikte değerlendirilir. Aynı ekipman farklı programlarda farklı kapsam gerektirebilir; teklif etkinliğinize özel hazırlanır." },
    { q: "Teklif istemek için hangi bilgileri paylaşmalıyım?", a: "Etkinlik tarihi, şehir, mekân, çalışma süresi, tahmini katılım ve istediğiniz çıktıyı paylaşabilirsiniz. Dijital teslim, baskı veya video tercihiniz ekipman ve ekip planını etkiler." },
    { q: "Baskı, kurulum ve personel teklife dahil mi?", a: "Nakliye, kurulum, söküm, tasarım, saha ekibi ve varsa baskı kapsamı teklif içinde netleştirilir. Teklifleri karşılaştırırken her kalemin dahil olup olmadığını ve çalışma süresini kontrol edin." },
    { q: "Satın almak mı kiralamak mı daha uygun?", a: "Etkinlik, davet ve fuarlarda kiralama değerlendirilebilir. Mağaza veya showroom gibi sürekli kullanım noktalarında kalıcı kurulum ve sistem satışı ayrıca değerlendirilir." },
];
const factors = [
    ["Deneyim ve ekipman", "Klasik photobooth, AI Photo, aynalı kabin veya video deneyimi farklı donanım ve yazılım gerektirir. Önce katılımcının alacağı çıktıyı belirleyelim."],
    ["Etkinlik süresi ve katılım", "Çalışma saatleri, ziyaretçi akışı ve eş zamanlı çekim ihtiyacı istasyon ve saha ekibi planını belirler."],
    ["Baskı ve dijital teslim", "Basılı fotoğraf, şerit baskı ve dijital teslim seçeneklerini birlikte netleştirelim. Baskı kapsamı ve sarf ihtiyacı teklifte belirtilir."],
    ["Tasarım ve özelleştirme", "Markalı çerçeve, karşılama ekranı, ekipman giydirmesi veya özel AI sahnesi gibi ihtiyaçları kapsam içinde tanımlayalım."],
    ["Şehir ve lojistik", "Ulaşım, yükleme saatleri, açık veya kapalı alan, internet ve elektrik koşulları kurulum planını etkiler."],
];
export default function PhotoboothPricingPage() {
    const schemas = [generateBreadcrumbSchema([{ name: "Ana Sayfa", url: siteConfig.url }, { name: "Hizmetler", url: siteConfig.url + "/hizmetler" }, { name: "Photobooth Kiralama Fiyatları", url }]), generateServiceSchema({ name: "Photobooth kiralama", description, url, category: "Photobooth kiralama" }), generateFaqSchema(faq)];
    return <article className="ms-page">
        <AlternateUrl trUrl={path} />
        {schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
        <section className="ms-hero">
            <MsCrumbs items={[{ href: "/hizmetler", label: "HİZMETLER" }, { label: "PHOTOBOOTH KİRALAMA FİYATLARI" }]} />
            <div className={styles.heroGrid}>
                <div className={styles.heroCopy}>
                    <h1 className="ms-h1 ms-h1--long">Photobooth kiralama fiyatları</h1>
                    <p className="ms-lede">Doğru teklif, etkinliğinizin kapsamıyla başlar. Şehir, tarih, çalışma süresi ve katılımcının alacağı hatıraya göre photobooth deneyiminizi birlikte planlayalım.</p>
                    <div className="ms-actions"><Link href="/iletisim?urun=Photobooth" className="ms-pill ms-pill--acc">ETKİNLİĞİME ÖZEL TEKLİF AL ↗</Link><Link href="/hizmetler/photobooth-ve-fotograf-aktivasyonlari/photobooth-kirala" className="ms-pill ms-pill--line">PHOTOBOOTH DENEYİMİNİ İNCELE ↗</Link></div>
                </div>
                <figure className={styles.heroFigure}>
                    <div className={styles.heroPhoto}>
                        <MsImg src={`${imageBase}/${heroImage}`} alt={heroAlt} sizes="(max-width: 850px) 94vw, 42vw" priority />
                    </div>
                    <figcaption>Corny etkinliğindeki photobooth kurulumumuz</figcaption>
                </figure>
            </div>
        </section>
        <section className="ms-section" aria-labelledby="photobooth-projects">
            <MsSectionHead id="photobooth-projects" title="Etkinliklerimizden photobooth örnekleri" />
            <div className={styles.projects}>
                {projects.map((project) => (
                    <Link className={styles.project} key={project.slug} href={`/projeler/${project.slug}`}>
                        <div className={styles.projectPhoto}>
                            <MsImg src={`${imageBase}/${project.image}`} alt={project.alt} sizes="(max-width: 640px) 94vw, (max-width: 850px) 45vw, 31vw" />
                        </div>
                        <div className={styles.projectCopy}>
                            <p>{project.format}</p>
                            <h3>{project.title} <span aria-hidden="true">↗</span></h3>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
        <section className="ms-section"><MsSectionHead title="Teklifin kapsamını neler belirler?" meta="KİRALAMA" /><div className="ms-cards">{factors.map(([heading, body]) => <section className="ms-card" key={heading}><h3 className="ms-card__title">{heading}</h3><p className="ms-card__body">{body}</p></section>)}</div></section>
        <section className="ms-section"><MsSectionHead title="Teklifleri aynı kapsamla karşılaştırın" meta="PLANLAMA" /><p className="ms-lede">Ekipman türü, çalışma süresi, baskı, markaya özel tasarım, nakliye, kurulum ve personel kalemlerini birlikte kontrol edin. Eksik bilgileri etkinlik öncesinde netleştirmek, sahada beklenmeyen ihtiyaçları azaltır.</p><div className="ms-actions"><Link href="/sunum" className="ms-pill ms-pill--line">DENEYİMLERİ SEÇ · PDF SUNUM HAZIRLA ↗</Link><Link href="/hizmetler/magaza-ici-kalici-photobooth" className="ms-pill ms-pill--line">SÜREKLİ KULLANIM İÇİN KALICI KURULUM ↗</Link></div></section>
        <section className="ms-section"><MsSectionHead title="Sık sorulan sorular" meta="TEKLİF" /><MsFaq items={faq} /><Link href="/iletisim?urun=Photobooth" className="ms-pill ms-pill--acc">İHTİYACIMI PAYLAŞMAK İSTİYORUM ↗</Link></section>
    </article>;
}
