import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import GuideArticleSchema from "@/components/site/GuideArticleSchema";

const title = "Fuar standı için interaktif aktivite nasıl seçilir?";
const fair = "/hizmetler/fuar-aktivasyonlari";
const path = "/blog/fuar-standi-aktivite-rehberi";
const description = "Standın alanına, ziyaretçi yoğunluğuna ve hedefinize göre oyun, fotoğraf veya kayıt aktivitesi seçin.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}${path}` },
};

const options = [
    ["Ziyaretçiyi durdurmak", "Dijital çark veya kısa refleks oyunu", "Ekran koridordan görünüyor mu? Sıra komşu stantlara taşıyor mu?"],
    ["Markalı içerik üretmek", "AI Photobooth veya baskılı fotoğraf", "Çekim, QR ile teslim ve baskı aynı noktada mı?"],
    ["Satış görüşmesi başlatmak", "Oyun veya fotoğrafla birlikte kısa kayıt formu", "Hangi alanlar gerekli? Kayıtları kim teslim alacak ve takip edecek?"],
];

export default function FairActivityGuidePage() {
    return (
        <article className="ms-section">
            <GuideArticleSchema title={title} description={description} path={path} datePublished="2026-12-16T12:00:00+03:00" />
            <div className="ms-head">
                <div>
                    <Link className="ms-mono" href="/blog">BLOG ↗</Link>
                    <h1 className="ms-h2">{title}</h1>
                </div>
            </div>
            <p className="ms-lede">Standınızın önünden geçen kişilerin durmasını mı istiyorsunuz, markalı içerik üretmelerini mi, etkinlik sonrası satış görüşmesi yapmayı mı? Önce hedefinizi seçin. Ardından stant planı ve ziyaretçi akışına göre deneyimi belirleyin.</p>
            <div className="ms-cards">
                {options.map(([goal, activity, question]) => (
                    <section key={goal} className="ms-card">
                        <h2 className="ms-card__title">{goal}</h2>
                        <div className="ms-card__body"><p>{activity}</p><p>{question}</p></div>
                    </section>
                ))}
            </div>
            <section className="ms-prose">
                <h2>İstasyon sayısını yoğun saate göre planlayın</h2>
                <p>Bir tur 90 saniye sürerse tek istasyonun teorik üst sınırı saatte 40 turdur. Bu hesaba duraksamalar ve yeniden çekimler dahil değildir. Gerçek akışı demoda ölçün. Sırayı azaltmak için kayıt ve görsel indirmeyi oyun veya çekim noktasından ayırmayı değerlendirin.</p>
                <h2>Gerçek projelerden iki örnek</h2>
                <p><Link href="/projeler/pegasus-hava-yollari-x-dijital-hediye-carki-aktivasyonu">Pegasus’un hediye çarkı</Link> kısa bir turla katılım sağlayan bir format. <Link href="/projeler/castrol-edge-x-ai-photo-kiosk-yapay-zek-fotograf-deneyimi">Castrol EDGE AI Photo Kiosk</Link> ise ziyaretçiye markalı görsel teslim eden bir deneyim. Seçtiğiniz formatı stant ölçülerine ve ziyaretçi akışına göre uyarlayın.</p>
                <h2>Teklif için hangi bilgileri paylaşmalı?</h2>
                <p>Fuar adı ve tarihi, stant ölçüleri, beklenen ziyaretçi yoğunluğu ve birincil hedefi paylaşın. Baskı veya kayıt gerekiyorsa bunu da belirtin. Ekip, kurulum ve teslim kapsamını aynı teklif üzerinden değerlendirin.</p>
            </section>
            <div className="ms-actions">
                <Link className="ms-pill ms-pill--acc" href={fair}>Fuar aktivasyonlarını inceleyin ↗</Link>
                <Link className="ms-pill ms-pill--line" href="/hizmetler/data-capture-crm">Etkinlikte kayıt ve CRM kapsamı ↗</Link>
            </div>
        </article>
    );
}
