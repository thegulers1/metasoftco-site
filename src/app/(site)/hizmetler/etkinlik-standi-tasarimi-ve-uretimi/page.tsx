import type { Metadata } from "next";
import Link from "next/link";
import { MsCrumbs, MsFaq, MsSectionHead, MsSteps, MsWords } from "@/components/site-ms/parts";
import { MsGallery } from "@/components/site-ms/interactive";
import { siteConfig, generateBreadcrumbSchema, ogImageUrl } from "@/lib/site";
import { rentalAreaServed } from "@/lib/rental-ops";
import { AlternateUrl } from "../data-capture-crm/AlternateUrl";

// Stand design + production landing page (December 2026). Turkish only for now.
// Production location is deliberately not mentioned: the promise is "we design,
// build, bring and install it", one team for the stand and the activation.

const path = "/hizmetler/etkinlik-standi-tasarimi-ve-uretimi";
const title = "Etkinlik Standı Tasarımı ve Üretimi";
const metaTitle = "Etkinlik Standı Tasarımı ve Üretimi | MetasoftCo";
const description = "Festival, AVM ve mağaza etkinlikleri için markaya özel stand: backdrop, podyum zemin, karşılama deski. 3D tasarım, üretim, kurulum ve aktivasyon tek ekipten.";
const url = `${siteConfig.url}${path}`;
const contactHref = "/iletisim?urun=Etkinlik%20Stand%C4%B1";
const ogImage = ogImageUrl(title, description);

export const metadata: Metadata = {
    title: metaTitle,
    description,
    keywords: [
        "etkinlik standı", "stand tasarımı ve üretimi", "festival standı", "kozmetik standı", "güzellik festivali standı",
        "AVM etkinlik standı", "mağaza etkinlik standı", "backdrop ve desk", "podyum zemin", "stand kurulumu", "aktivasyon standı",
    ],
    alternates: { canonical: url },
    openGraph: { title: metaTitle, description, url, siteName: siteConfig.name, locale: "tr_TR", type: "website", images: [{ url: ogImage, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: metaTitle, description, images: [ogImage] },
};

const reasons = [
    { title: "Tek ekip, tek teklif", body: "Tasarım, baskı, üretim, nakliye, kurulum ve standa koyacağınız aktivasyon aynı ekipten. Stand firması ile aktivasyon firması arasında koordinasyon yapmak zorunda kalmazsınız." },
    { title: "Aktivasyon baştan çizimde", body: "Photobooth, oyun ya da ekran koyacaksanız yeri, elektriği ve sıra alanı 3D tasarımda planlanır. Etkinlik sabahı \"bu cihaz nereye sığacak\" sorusu yaşanmaz." },
    { title: "Bir kez üret, tekrar kur", body: "Etkinlik bitince standı söküp depoluyoruz. Bir sonraki festivalde aynı standı yeniden kuruyoruz; gerekirse yalnızca baskılı yüzeyler yenilenir." },
];

const parts = [
    { term: "Backdrop", value: "Standın arka duvarı ve markanın uzaktan görünen yüzü. Baskılı ya da ışıklı yüzeyle, kampanya görseline göre hazırlanır." },
    { term: "Podyum zemin", value: "Standın sınırını çizen yükseltilmiş zemin; festival alanlarında genellikle 10 cm civarında. Kabloları altında gizler, alanı koridordan ayırır." },
    { term: "Karşılama deski", value: "Ürün deneme, numune dağıtma ve ziyaretçiyle konuşma noktası. Ön yüzü marka görseliyle giydirilir." },
    { term: "Işıklı logo ve tabela", value: "Kalabalık bir festival koridorunda standı fark ettiren unsur; akrilik ışıklı logo gibi detaylar markaya özel üretilir." },
    { term: "Teşhir ve ürün alanı", value: "Ürünlerin dizileceği raf, sergileme ve deneme yüzeyleri, standın ölçüsüne göre planlanır." },
    { term: "Aktivasyon alanı", value: "Photobooth, hediye çarkı ya da interaktif oyun için ayrılan bölüm; ziyaretçiyi standa çeken asıl sebep." },
];

const steps = [
    { title: "Alan ve brief", copy: "Organizatörün verdiği alan ölçüsünü, teknik şartnameyi, etkinlik tarihini, şehri ve kampanya hedefini alıyoruz." },
    { title: "3D tasarım ve render", copy: "Standı ve aktivasyon alanını 3D olarak tasarlıyor, üretime geçmeden önce render ile onayınıza sunuyoruz." },
    { title: "Baskı ve üretim", copy: "Backdrop, desk giydirmesi ve diğer baskıları; zemin, desk ve özel parçaların üretimini onaylanan tasarıma göre tamamlıyoruz." },
    { title: "Nakliye, kurulum, söküm", copy: "Standı etkinlik alanına getirip kuruyor, aktivasyonu yerleştiriyor, etkinlik bitince söküp alanı teslim ediyoruz." },
    { title: "Depolama ve yeniden kurulum", copy: "Standı depolayıp bir sonraki festival ya da mağaza etkinliğinde yeniden kuruyoruz." },
];

const activations = [
    { title: "Photobooth", body: "Markalı çerçeveyle anında baskı; ziyaretçi standdan elinde fotoğrafla ayrılır.", href: "/hizmetler/photobooth-ve-fotograf-aktivasyonlari/photobooth-kirala" },
    { title: "AI Photobooth", body: "Ziyaretçiyi kampanya temasına yerleştiren yapay zekâ fotoğrafı, QR ile paylaşım.", href: "/hizmetler/yapay-zeka-etkinlik-cozumleri/ai-photobooth-kirala" },
    { title: "Mirror Booth", body: "Dokunmatik aynalı fotoğraf kabini; kozmetik ve güzellik standlarıyla doğal uyum.", href: "/hizmetler/photobooth-ve-fotograf-aktivasyonlari/mirror-booth" },
    { title: "Hediye Çarkı", body: "Numune ve hediye dağıtımını oyuna çeviren dijital çark; standın önünde sıra oluşturur.", href: "/hizmetler/interaktif-etkinlik-aktiviteleri/dijital-hediye-carki-aktivasyonu" },
    { title: "Catch & Collect", body: "Telefonla oynanan ürün toplama oyunu; markanın ürünleri oyunun içinde.", href: "/hizmetler/interaktif-etkinlik-aktiviteleri/catch-collect-game" },
    { title: "Data-Capture", body: "Standa gelen ziyaretçiyi KVKK'ya uygun form ile potansiyel müşteri listesine çevirin.", href: "/hizmetler/data-capture-crm" },
];

const audiences = [
    { title: "Kozmetik ve dermokozmetik markaları", body: "Perakende zincirlerinin güzellik festivallerinde ve mağaza etkinliklerinde stand açan markalar." },
    { title: "AVM ve mağaza etkinlikleri", body: "Açılış, kampanya ve sezon etkinliklerinde kısa sürede kurulup sökülen marka alanları." },
    { title: "Festival ve lansmanlar", body: "Konser, kampüs ve şehir festivallerinde ya da ürün lansmanlarında dikkat çekmesi gereken standlar." },
];

const references = [
    { title: "État Pur — 1,90 m dev krem kutusu", body: "Dermokozmetik markası État Pur için özel CNC kesim gövdeli, ışıklı logolu, butonla hediye düşüren dev ürün kutusu tasarlayıp ürettik.", href: "/projeler/etat-pur-ozel-tasarim-dev-krem-kutusu-aktivasyonu" },
    { title: "Origins — markaya özel kabin", body: "Kozmetik markası Origins için mağaza konseptine uygun dış kasası tasarlanmış, markalı bir fotoğraf kabini ürettik.", href: "/projeler/origins-x-kabin-fotograf-aktivitesi" },
];

const gallery = [
    { url: "https://res.cloudinary.com/dqkehdebg/image/upload/v1792745567/metasoftco/projects/gallery/vw3cuh69pfimcmwgtws3.png", alt: "État Pur için MetasoftCo'nun tasarlayıp ürettiği 1,90 metrelik ışıklı logolu dev krem kutusu" },
    { url: "https://res.cloudinary.com/dqkehdebg/image/upload/v1792745568/metasoftco/projects/gallery/z5ovub2pnqidss9osjna.png", alt: "État Pur dev krem kutusu aktivasyonunda özel üretim gövde ve ışıklı logo detayı" },
    { url: "https://res.cloudinary.com/dqkehdebg/image/upload/v1792745569/metasoftco/projects/gallery/s0mdk7t9r8o1vvry8p7y.png", alt: "État Pur etkinlik alanında markaya özel üretilmiş interaktif aktivasyon standı" },
    { url: "https://res.cloudinary.com/dqkehdebg/image/upload/v1789975301/metasoftco/projects/gallery/ee75trzs8qcqgrsxjb7w.jpg", alt: "Origins mağaza etkinliği için markaya özel tasarlanıp üretilen kabin photobooth" },
    { url: "https://res.cloudinary.com/dqkehdebg/image/upload/v1789975313/metasoftco/projects/gallery/ke6zkv2dnwg5opsftvtk.jpg", alt: "Origins kurumsal renklerine göre üretilmiş özel tasarım fotoğraf kabini" },
];

const faq = [
    { q: "Etkinlik standı tasarımı ve üretimi hizmeti neleri kapsar?", a: "MetasoftCo bu hizmette standın 3D tasarımını ve render onayını, backdrop ile desk giydirme baskılarını, podyum zemin ve desk dahil üretimi, etkinlik alanına nakliyeyi, kurulumu ve sökümü üstlenir. Etkinlik sonrasında standı depolar ve bir sonraki etkinlikte yeniden kurar. İsterseniz standa photobooth, hediye çarkı ya da interaktif oyun gibi bir aktivasyon da aynı ekipten eklenir." },
    { q: "Gratis, Eve, Watsons gibi perakende festivallerinde açılacak standlar için çalışıyor musunuz?", a: "Evet. Perakende zincirlerinin festival ve mağaza etkinliklerinde stand açacak markalar için standı, organizatörün verdiği alan ölçüsüne ve teknik şartnameye göre tasarlayıp üretiyor, etkinlik alanında kuruyoruz. Organizatörün yükseklik, zemin ya da elektrik kuralları varsa tasarım baştan bunlara göre yapılır." },
    { q: "Bir festival standında genellikle hangi parçalar olur?", a: "Tipik bir festival standı arka duvar olarak bir backdrop, alanı koridordan ayıran ve genellikle 10 cm civarında yükseltilmiş bir podyum zemin ve önde bir karşılama deskinden oluşur. Bunlara ışıklı logo, ürün teşhir alanı ve ziyaretçiyi standa çeken bir aktivasyon alanı eklenebilir." },
    { q: "Standa photobooth ya da oyun eklemek neden fark yaratır?", a: "Yalnızca görsel bir stand önünden geçilen bir alandır; ziyaretçiye yapacak bir şey veren stand ise içine girilen bir alana dönüşür. MetasoftCo'nun asıl işi etkinlik aktivasyonları olduğu için photobooth, AI fotoğraf, hediye çarkı ya da oyun alanını standın tasarım aşamasında, elektriği ve sıra alanıyla birlikte planlıyoruz." },
    { q: "Standı sonraki etkinliklerde tekrar kullanabilir miyiz?", a: "Evet. Etkinlik bitince standı söküp depoluyoruz ve bir sonraki festival ya da mağaza etkinliğinde yeniden kuruyoruz. Kampanya değiştiğinde standın tamamını yeniden üretmek yerine gerektiğinde yalnızca baskılı yüzeyler yenilenebilir." },
    { q: "Stand ne kadar sürede hazırlanır?", a: "Takvim; stand ölçüsüne, kullanılacak malzemeye, özel üretim parçalarına ve tasarım onayının ne zaman verildiğine göre planlanır. Etkinlik tarihini ilk görüşmede paylaşmanız, tasarım, üretim ve kurulum adımlarını tarihe göre sıralamamızı sağlar." },
    { q: "Hangi şehirlerde stand kurulumu yapıyorsunuz?", a: "MetasoftCo İstanbul merkezlidir ve Türkiye genelinde kurulum yapar. İstanbul, Ankara, İzmir, Antalya, Bodrum, Adana, Kocaeli, Sapanca ve Diyarbakır gibi şehirlerde etkinlik çalışmalarımız oldu; şehir dışı nakliye ve konaklama teklife eklenir." },
    { q: "Teklif için hangi bilgileri paylaşmalıyım?", a: "Etkinliğin adı, tarihi ve şehri; organizatörün verdiği alan ölçüsü (en ve derinlik) ve varsa teknik şartnamesi; kurumsal kimlik dosyalarınız; standda olmasını istediğiniz parçalar ve standa aktivasyon isteyip istemediğiniz. Bu bilgilerle 3D tasarım ve üretim kapsamını belirleyip projeye özel teklif hazırlıyoruz." },
];

export default function EventStandPage() {
    const schemas = [
        generateBreadcrumbSchema([{ name: "Ana Sayfa", url: siteConfig.url }, { name: "Hizmetler", url: `${siteConfig.url}/hizmetler` }, { name: title, url }]),
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: title,
            alternateName: ["Festival Standı Tasarımı ve Üretimi", "Kozmetik Standı Üretimi", "Etkinlik Stand ve Dekor Üretimi"],
            description,
            url,
            serviceType: "Etkinlik ve festival standı tasarımı, üretimi ve kurulumu",
            provider: { "@id": `${siteConfig.url}/#organization` },
            areaServed: rentalAreaServed(),
            image: gallery.map((item) => item.url),
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Stand hizmet kapsamı",
                itemListElement: ["3D tasarım ve render", "Backdrop ve desk giydirme baskısı", "Podyum zemin ve desk üretimi", "Nakliye, kurulum ve söküm", "Depolama ve yeniden kurulum", "Standa etkinlik aktivasyonu"]
                    .map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
            },
        },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
    ];

    return <article className="ms-page">
        {schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
        <AlternateUrl trUrl={path} />

        <section className="ms-hero">
            <MsCrumbs items={[{ href: "/", label: "ANA SAYFA" }, { href: "/hizmetler", label: "HİZMETLER" }, { label: "ETKİNLİK STANDI TASARIMI VE ÜRETİMİ" }]} />
            <h1 className="ms-h1 ms-h1--long"><MsWords text={"Etkinlik standı:\ntasarla, üret, kur."} accent="last" /></h1>
            <div className="ms-hero__foot">
                <p className="ms-lede" style={{ maxWidth: 780 }}>Festivalde size bir alan verildi; gerisini bize bırakın. MetasoftCo, güzellik festivalleri, AVM ve mağaza etkinlikleri için markaya özel standı tasarlar, üretir, getirip kurar. Backdrop, podyum zemin ve karşılama deskinden ışıklı logoya kadar standın tamamı ve standa kalabalığı çeken aktivasyon tek ekipten gelir.</p>
                <Link href={contactHref} className="ms-pill ms-pill--acc">STAND TEKLİFİ ALIN ↗</Link>
            </div>
        </section>

        <section className="ms-section" aria-labelledby="stand-why">
            <MsSectionHead id="stand-why" title="Stand bakılır. Aktivasyonlu stand ziyaret edilir." meta="NEDEN BİZ" />
            <div className="ms-cards">{reasons.map((item) => <div key={item.title} className="ms-card"><h3 className="ms-card__title">{item.title}</h3><p className="ms-card__body">{item.body}</p></div>)}</div>
        </section>

        <section className="ms-section" aria-labelledby="stand-parts">
            <MsSectionHead id="stand-parts" title="Bir festival standı neyden oluşur?" meta="STANDIN PARÇALARI" />
            <div className="ms-cards">{parts.map((item) => <div key={item.term} className="ms-card"><h3 className="ms-card__title">{item.term}</h3><p className="ms-card__body">{item.value}</p></div>)}</div>
        </section>

        <section className="ms-section" aria-labelledby="stand-process">
            <MsSectionHead id="stand-process" title="Alan ölçüsünden açılış sabahına" meta="SÜREÇ" />
            <MsSteps steps={steps} />
        </section>

        <section className="ms-section" aria-labelledby="stand-activations">
            <MsSectionHead id="stand-activations" title="Standınıza kalabalığı çekecek aktivasyonlar" meta="STANDA EKLEYİN" />
            <div className="ms-cards">{activations.map((item) => <div key={item.title} className="ms-card"><h3 className="ms-card__title">{item.title}</h3><p className="ms-card__body">{item.body}</p><Link href={item.href} className="ms-hero__jump">Hizmeti inceleyin ↗</Link></div>)}</div>
        </section>

        <section className="ms-section" aria-labelledby="stand-references">
            <MsSectionHead id="stand-references" title="Markaya özel ürettiklerimiz" meta="ÖZEL ÜRETİM" />
            <div className="ms-cards">{references.map((item) => <div key={item.title} className="ms-card"><h3 className="ms-card__title">{item.title}</h3><p className="ms-card__body">{item.body}</p><Link href={item.href} className="ms-hero__jump">Projeyi inceleyin ↗</Link></div>)}</div>
            <MsGallery images={gallery} labels={{ close: "Kapat", prev: "Önceki", next: "Sonraki" }} />
        </section>

        <section className="ms-section" aria-labelledby="stand-audience">
            <MsSectionHead id="stand-audience" title="Kimler için?" meta="KULLANIM ALANLARI" />
            <div className="ms-cards">{audiences.map((item) => <div key={item.title} className="ms-card"><h3 className="ms-card__title">{item.title}</h3><p className="ms-card__body">{item.body}</p></div>)}</div>
        </section>

        <section className="ms-section" aria-labelledby="stand-faq">
            <MsSectionHead id="stand-faq" title="Stand öncesinde merak edilenler" meta="SORULAR" />
            <MsFaq items={faq} />
            <div className="ms-actions">
                <Link href={contactHref} className="ms-pill ms-pill--acc">STAND TEKLİFİ ALIN ↗</Link>
                <Link href="/hizmetler/fuar-aktivasyonlari" className="ms-pill ms-pill--line">FUAR AKTİVASYONLARI</Link>
            </div>
        </section>
    </article>;
}
