import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { photoboothComparison } from "@/lib/photobooth-comparison";
import GuideArticleSchema from "@/components/site/GuideArticleSchema";

const { title, excerpt, slug } = photoboothComparison;
export const metadata: Metadata = {
    title,
    description: excerpt,
    alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
};

const ai = "/hizmetler/yapay-zeka-etkinlik-cozumleri/ai-photobooth-kirala";
const classic = "/hizmetler/photobooth-ve-fotograf-aktivasyonlari/photobooth-kirala";

export default function PhotoboothComparisonPage() {
    return (
        <article className="ms-section mx-auto max-w-[1100px] pt-28">
            <GuideArticleSchema title={title} description={excerpt} path={`/blog/${slug}`} image={photoboothComparison.image} datePublished={photoboothComparison.publishedAt} />
            <Link href="/blog" className="ms-mono self-start">← Blog</Link>
            <h1 className="ms-h2">{title}</h1>
            <p className="ms-lede">Misafirleri kampanyanıza özel bir hikâyenin içine almak için AI Photobooth’u değerlendirin. Grup fotoğrafı ve o anın doğal haliyle hatırlanması öncelikse klasik Photobooth daha doğrudan bir akış sunar.</p>
            <div className="ms-cards">
                <section className="ms-card">
                    <h2 className="ms-card__title">AI Photobooth</h2>
                    <div className="ms-card__body">
                        <p><strong>Çıktı:</strong> Kampanya temasına göre yeniden yorumlanan portre.</p>
                        <p><strong>Kullanım:</strong> Ürün lansmanı, temalı fuar standı veya markalı sosyal medya içeriği.</p>
                        <p><strong>Planlama:</strong> Örnek portreleri önceden onaylayın. Yoğun saatler için çekim, işleme ve teslim sürelerini birlikte ölçün.</p>
                        <Link href="/projeler/castrol-edge-x-ai-photo-kiosk-yapay-zek-fotograf-deneyimi">Castrol EDGE AI Photo Kiosk projesi ↗</Link>
                    </div>
                    <Link href={ai} className="ms-pill ms-pill--line">AI Photobooth’u inceleyin ↗</Link>
                </section>
                <section className="ms-card">
                    <h2 className="ms-card__title">Klasik Photobooth</h2>
                    <div className="ms-card__body">
                        <p><strong>Çıktı:</strong> Çekildiği haliyle fotoğraf ve isteğe göre markalı çerçeve.</p>
                        <p><strong>Kullanım:</strong> Grup fotoğrafı, ekip kutlaması veya baskılı hatıra.</p>
                        <p><strong>Planlama:</strong> Grup çekim alanını, baskı yerini ve sıranın nerede oluşacağını önceden belirleyin.</p>
                        <Link href="/projeler/magnum-cool-chain-club-x-photobooth">Magnum Cool Chain Club projesi ↗</Link>
                    </div>
                    <Link href={classic} className="ms-pill ms-pill--line">Klasik Photobooth’u inceleyin ↗</Link>
                </section>
            </div>
            <section className="ms-prose">
                <h2>Teklifte hangi üç kalemi karşılaştırmalı?</h2>
                <ol>
                    <li><strong>Çıktı:</strong> QR ile dijital teslim, baskı veya her ikisi. Baskı isteniyorsa adedi ve biçimi netleştirin.</li>
                    <li><strong>Kapasite:</strong> Toplam misafir sayısıyla birlikte en yoğun saatte beklediğiniz katılımı paylaşın. İstasyon kapasitesi çekim ve teslim süresine bağlıdır.</li>
                    <li><strong>Tasarım ve saha desteği:</strong> Tasarım onayını, kurulum saatini ve operatörün görevlerini tekliften önce konuşun.</li>
                </ol>
            </section>
            <div className="ms-actions">
                <Link href="/iletisim?urun=Photobooth" className="ms-pill ms-pill--acc">Etkinliğiniz için teklif alın ↗</Link>
                <Link href="/hizmetler/photobooth-kiralama-fiyatlari" className="ms-pill ms-pill--line">Kiralama fiyatını belirleyen kalemler ↗</Link>
            </div>
        </article>
    );
}
