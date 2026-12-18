import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { eventwink } from "@/lib/eventwink";
import { siteConfig } from "@/lib/site";

const title = "EventWink | Photobooth ve Etkinlik Aktivasyonu Yazılımı";
const description = "MetasoftCo’nun kendi etkinliklerinde kullandığı EventWink ile AI Photobooth, fotoğraf mozaiği, video ve oyun deneyimleri hazırlayın. Kendi cihazınızda çalıştırın.";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}${eventwink.path}` },
    openGraph: { title, description, images: [eventwink.image] },
};

const experiences = [
    { title: "Yapay zekâ fotoğrafı", body: "Misafiri kampanyanıza özel bir karaktere veya sahneye taşıyın. AI Photo, AI Greenbox ve Aura Photo gibi formatları keşfedin.", image: "/images/eventwink/ai-greenbox.webp", alt: "EventWink AI Greenbox örneği" },
    { title: "Photobooth, video ve baskı", body: "Markalı fotoğraf şablonları, kısa video ve GIF hazırlayın. Sonucu QR ile teslim edin veya uygun yazıcı kurulumuyla bastırın.", image: eventwink.image, alt: "EventWink Photobooth deneyimi örneği" },
    { title: "Canlı fotoğraf mozaiği", body: "Misafir fotoğraflarını ortak bir marka görselinde birleştirin. Yeni kareler ekrandaki mozaiği etkinlik boyunca tamamlasın.", image: "/images/eventwink/mosaic.webp", alt: "EventWink fotoğraf mozaiği örnek çıktısı" },
];

const steps = [
    { title: "Studio’da hazırlayın", body: "Deneyimi seçin. Ekran metinlerini, renkleri, fotoğraf çerçevesini ve gerekiyorsa misafir formunu markaya göre ayarlayın." },
    { title: "Cihazınızda çalıştırın", body: "Hazırladığınız etkinliği yayınlayın. Kurulumunuza uygun iPad, Android, Mac veya Windows cihazında çalıştırın." },
    { title: "Sonucu misafire verin", body: "Misafir kendi çıktısını QR kodla telefonuna alabilir. Deneyime ve kuruluma göre e-posta ve baskı da kullanılabilir." },
];

export default function EventWinkPage() {
    return (
        <article className="ms-page">
            <section className="ms-section pt-28">
                <nav className="ms-mono flex flex-wrap gap-3" aria-label="Sayfa konumu">
                    <Link href="/">Ana Sayfa</Link><span aria-hidden="true">/</span><Link href="/urunler">Ürünler</Link><span aria-hidden="true">/</span><span>EventWink</span>
                </nav>
                <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                    <div>
                        <p className="ms-mono mb-4" style={{ color: "var(--ms-acc)" }}>METASOFTCO YAZILIMI</p>
                        <h1 className="ms-h1">EventWink</h1>
                        <p className="ms-lede mt-4">Kendi cihazınızda AI Photobooth, video ve interaktif etkinlik deneyimleri çalıştırın.</p>
                        <p className="ms-lede mt-4">EventWink, MetasoftCo ekibinin geliştirdiği ve kendi etkinliklerinde kullandığı yazılım. Ajanslar ve photobooth operatörleri, her müşteri için ayrı bir deneyim hazırlayıp tek etkinliklik planla veya abonelikle kullanabilir.</p>
                        <div className="ms-actions mt-6">
                            <Link href={eventwink.demo} className="ms-pill ms-pill--acc">Ücretsiz demoyu deneyin ↗</Link>
                            <Link href={eventwink.pricing} className="ms-pill ms-pill--line">Planları inceleyin ↗</Link>
                        </div>
                    </div>
                    <Image src="/images/eventwink/ai-greenbox.webp" alt="EventWink ile oluşturulmuş AI Greenbox deneyimi" width={720} height={1080} sizes="(max-width: 1023px) 86vw, 40vw" loading="eager" unoptimized className="mx-auto block h-auto w-full max-w-[360px] rounded-2xl" />
                </div>
            </section>

            <section className="ms-section" aria-labelledby="eventwink-deneyimler">
                <h2 className="ms-h2" id="eventwink-deneyimler">Bir sonraki etkinliğinizde ne çalıştırabilirsiniz?</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    {experiences.map((item) => (
                        <section key={item.title} className="ms-card">
                            <Image src={item.image} alt={item.alt} width={720} height={1080} sizes="(max-width: 767px) 90vw, 30vw" unoptimized className="block h-auto w-full rounded-xl" />
                            <h3 className="ms-card__title">{item.title}</h3>
                            <p className="ms-card__body">{item.body}</p>
                        </section>
                    ))}
                </div>
                <p className="ms-lede">Ayrıca hediye çarkı, quiz ve refleks gibi oyunlar da hazırlayabilirsiniz.</p>
            </section>

            <section className="ms-section" aria-labelledby="eventwink-akis">
                <h2 className="ms-h2" id="eventwink-akis">Etkinlik nasıl hazırlanır?</h2>
                <div className="ms-cards">
                    {steps.map((step) => <section key={step.title} className="ms-card"><h3 className="ms-card__title">{step.title}</h3><p className="ms-card__body">{step.body}</p></section>)}
                </div>
            </section>

            <section className="ms-section" aria-labelledby="eventwink-secenekler">
                <h2 className="ms-h2" id="eventwink-secenekler">Ekibinizle çalıştırın veya kurulumu bize bırakın</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    <section className="ms-card">
                        <h3 className="ms-card__title">Kendi cihazınız ve ekibinizle</h3>
                        <p className="ms-card__body">Studio’da deneyimi hazırlayın ve kendi cihazınızda test edin. Bir etkinlik için plan seçin veya düzenli etkinlikleriniz için aboneliğe geçin.</p>
                        <Link href={eventwink.demo} className="ms-pill ms-pill--acc">EventWink’i deneyin ↗</Link>
                    </section>
                    <section className="ms-card">
                        <h3 className="ms-card__title">MetasoftCo saha ekibiyle</h3>
                        <p className="ms-card__body">Etkinlik brief’inizi paylaşın. Kurulumu, ekipmanı ve saha desteğini projenizin kapsamına göre birlikte planlayalım.</p>
                        <Link href="/iletisim?urun=EventWink%20ile%20etkinlik%20kurulumu" className="ms-pill ms-pill--line">Etkinlik için teklif alın ↗</Link>
                    </section>
                </div>
                <Link href="/hizmetler/fotograf-mozaik-duvari" className="ms-hero__jump">Mozaik Duvarı demosunu görün ↗</Link>
            </section>
        </article>
    );
}
