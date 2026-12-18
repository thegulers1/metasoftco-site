import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { fairLeadGuide, fairLeadGuideHref } from "@/lib/fair-lead-guide";
import GuideArticleSchema from "@/components/site/GuideArticleSchema";

const { title, excerpt, image } = fairLeadGuide;

export const metadata: Metadata = {
    title,
    description: excerpt,
    alternates: { canonical: `${siteConfig.url}${fairLeadGuideHref}` },
    openGraph: { title, description: excerpt, type: "article", images: [image] },
};

export default function FairLeadGuidePage() {
    return (
        <article className="ms-section mx-auto max-w-[1100px] pt-28">
            <GuideArticleSchema title={title} description={excerpt} path={fairLeadGuideHref} image={image} datePublished={fairLeadGuide.publishedAt} />
            <Link href="/blog" className="ms-mono self-start">← Blog</Link>
            <h1 className="ms-h2">{title}</h1>
            <p className="ms-lede">Fuar sonrasında kiminle, hangi konuda görüşeceğinizi fuardan önce planlayın. Kısa bir kayıt formu, ortak bir takip listesi ve her talebin bir sorumlusu olsun.</p>
            <figure>
                <Image src={image} alt="Fuar standındaki kayıt ekranını kullanan bir ziyaretçi" width={1440} height={810} sizes="(max-width: 1100px) 94vw, 1000px" className="h-auto w-full rounded-2xl" />
            </figure>
            <section className="ms-prose">
                <h2>1. Ziyaretçiye neden kayıt olacağını söyleyin</h2>
                <p>Standınızdaki kısa bir oyun veya fotoğraf deneyimi sohbeti başlatabilir. Sonrasında ziyaretçinin ürün demosu, katalog veya görüşme istemesine olanak verin. Yoğun saatlerde formu aktivite sırasından ayrı bir noktada doldurmayı deneyin.</p>
                <h2>2. Formu satış ekibinin kullanacağı bilgilerle sınırlayın</h2>
                <p>Örneğin demo talebi için ad, şirket, tercih edilen iletişim kanalı ve ilgi duyduğu ürün yeterli olabilir. Fuar ve tarih bilgisini sistemde hazır tanımlayın. Formda bilgilerin neden istendiğini ve nasıl takip edileceğini açıkça belirtin.</p>
                <h2>3. Kayıtları kontrol edip satış ekibine devredin</h2>
                <p>MetasoftCo Data Capture ile kayıtlar size özel panelde görülebilir ve Excel veya CSV olarak dışa aktarılabilir. Aktarmadan önce tekrarları ve eksik iletişim bilgilerini kontrol edin. Satış ekibi her kayda bir sorumlu, sonraki adım ve takip tarihi eklesin.</p>
                <h2>Satışa teslim için örnek rapor</h2>
                <p>Aşağıdaki satırlar kurgu örneğidir. İlgi konusu ve sonraki adım, satış ekibinin kayıtları sıraya koymasına yardım eder.</p>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead><tr><th scope="col">Firma</th><th scope="col">İlgi konusu</th><th scope="col">Sonraki adım</th><th scope="col">Sorumlu</th></tr></thead>
                        <tbody>
                            <tr><td>Örnek Firma A</td><td>Ürün demosu</td><td>Görüşme tarihi öner</td><td>Satış</td></tr>
                            <tr><td>Örnek Firma B</td><td>Ürün kataloğu</td><td>İstenen kataloğu gönder</td><td>Ürün ekibi</td></tr>
                        </tbody>
                    </table>
                </div>
                <p>Fuar sonunda ayrı ayrı takip edin: aktiviteye katılan kişi sayısı, geçerli kayıt sayısı ve planlanan satış görüşmeleri. Böylece standın ne kadar ilgi gördüğünü ve kaç görüşmeye dönüştüğünü görebilirsiniz.</p>
            </section>
            <div className="ms-actions">
                <Link href="/hizmetler/data-capture-crm" className="ms-pill ms-pill--acc">Data Capture ve CRM’i inceleyin ↗</Link>
                <Link href="/hizmetler/fuar-aktivasyonlari" className="ms-pill ms-pill--line">Fuar aktivasyonlarını inceleyin ↗</Link>
            </div>
        </article>
    );
}
