import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photoMosaicGuide, photoMosaicGuideHref } from "@/lib/photo-mosaic-guide";
import { siteConfig } from "@/lib/site";
import GuideArticleSchema from "@/components/site/GuideArticleSchema";

const { title, excerpt, image } = photoMosaicGuide;
const mosaicService = "/hizmetler/fotograf-mozaik-duvari";

export const metadata: Metadata = {
    title,
    description: excerpt,
    alternates: { canonical: `${siteConfig.url}${photoMosaicGuideHref}` },
    openGraph: { title, description: excerpt, type: "article", images: [image] },
};

export default function PhotoMosaicGuidePage() {
    return (
        <article className="ms-section mx-auto max-w-[1120px] pt-28">
            <GuideArticleSchema title={title} description={excerpt} path={photoMosaicGuideHref} image={image} datePublished={photoMosaicGuide.publishedAt} />
            <Link href="/blog" className="ms-mono self-start">← Blog</Link>
            <div>
                <h1 className="ms-h2">{title}</h1>
                <p className="ms-lede mt-4">Yakından bakınca misafir fotoğrafları, uzaktan bakınca tek bir marka görseli. Fotoğraf mozaik duvarı, misafirler katıldıkça tamamlanan ortak bir etkinlik deneyimidir.</p>
            </div>
            <figure>
                <Image src={image} alt="MetasoftCo adını oluşturan yüzlerce fotoğraf karesinin tamamlanmış demo ekranı" width={1440} height={640} sizes="(max-width: 1120px) 94vw, 1040px" unoptimized className="h-auto w-full rounded-2xl" />
                <figcaption className="ms-mut mt-2 text-sm">Mozaik Duvarı demosundan tamamlanmış örnek.</figcaption>
            </figure>
            <section className="ms-prose">
                <h2>Bir fotoğraf nasıl mozaik karesine dönüşür?</h2>
                <ol>
                    <li><strong>Ana görseli belirleyin.</strong> Logo, kampanya görseli veya yıldönümü işareti karelere bölünür. Uzaktan okunması için tasarımın ana hatlarının belirgin olması yardımcı olur.</li>
                    <li><strong>Misafir fotoğrafını eklesin.</strong> Kurguya göre fotoğraf kioskta çekilir veya konuk telefonundan gönderir. Telefonla katılım için ekrandaki QR kod gönderim sayfasını açabilir.</li>
                    <li><strong>Kare yerine yerleşsin.</strong> Dijital duvarda onaylanan fotoğraf boş bir kareyi doldurur. Baskılı düzende katılımcının numaralı baskısı duvardaki eşleşen konuma yerleştirilir.</li>
                    <li><strong>Ortaya çıkan görseli paylaşın.</strong> Dijital mozaikte final görüntüsünü, baskılı duvarda ise tamamlanmış panoyu veya pano fotoğrafını teslimat kapsamında planlayın.</li>
                </ol>
                <h2>Dijital mi, baskılı mı?</h2>
                <p><strong>Dijital duvar</strong> büyük ekranda anlık ilerlemeyi göstermek isteyen lansman ve fuarlara uygun. Ekranın konumu, fotoğrafın nereden geleceği ve varsa onay akışı baştan belirlenir.</p>
                <p><strong>Baskılı duvar</strong> misafirlerin kareleri elle yerleştirmesini isteyen etkinliklere uygun. EventWink’in fotoğraf mozaiği deneyimi, ana görseli parçalara ayırıp misafirin karesini numaralı baskıya dönüştürüyor. Pano, yazıcı, baskı stoğu ve yerleştirme alanını birlikte düşünün.</p>
                <h2>Kaç kare planlamalı?</h2>
                <p>Toplam davetli sayısı yerine aktiviteye kaç kişinin katılmasını beklediğinizi ve ne kadar süreniz olduğunu düşünün. Örneğin iki saatlik bir etkinlikte 60 onaylı kare hedefliyorsanız ortalama saatte 30 karenin duvara ulaşması gerekir. Bu bir planlama örneği. Çekim, onay veya baskı süresini etkinlik öncesi denemede ölçün.</p>
                <p>Teklif alırken etkinlik süresini, beklenen katılımcı sayısını, ekran veya pano ölçülerini ve elinizdeki marka görselini paylaşın. Sonucun nasıl teslim edileceğini de baştan konuşun.</p>
            </section>
            <div className="ms-actions">
                <Link className="ms-pill ms-pill--acc" href={mosaicService}>Mozaik duvarı demosunu deneyin ↗</Link>
                <Link className="ms-pill ms-pill--line" href="https://eventwink.com/tr/">EventWink yazılımını inceleyin ↗</Link>
            </div>
        </article>
    );
}
