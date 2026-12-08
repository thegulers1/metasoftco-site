/** 8 Aralık 2026 — Castrol EDGE × AI Photo, İstinyePark proje sayfası (/projeler/castrol-edge-x-ai-photo-istinyepark).
 * Bilgi kullanıcıdan ve YouTube videosundan (https://youtube.com/shorts/sBlC-tf7cKo):
 * İstinyePark'taki Castrol EDGE Performance Zone; ziyaretçi poz veriyor, stil seçiyor, saniyeler içinde
 * F1 pilotu olarak görüyor, baskıyı anında alıyor. Rakam yok. Daha önceki Castrol kiosk satış projesinden
 * ayrı bir etkinlik; o sayfaya bağlantı verir.
 *
 * Önizleme:   pnpm exec tsx scripts/project-castrol-istinyepark-2026-12.ts --image <kapak-url> [--date YYYY-MM-DD]
 * Uygula:     ... --apply
 * Geri al:    pnpm exec tsx scripts/project-castrol-istinyepark-2026-12.ts --rollback
 */
import "dotenv/config";
import { prisma } from "../src/lib/db";

const SLUG = "castrol-edge-x-ai-photo-istinyepark";
const AI_PHOTO = "/hizmetler/yapay-zeka-etkinlik-cozumleri/ai-photobooth-kirala";
const AI_PHOTO_EN = "/en/services/ai-event-solutions/ai-photobooth";
const KIOSK_PROJECT = "/projeler/castrol-edge-x-ai-photo-kiosk-yapay-zek-fotograf-deneyimi";

const args = process.argv.slice(2);
const arg = (name: string) => {
    const at = args.indexOf(name);
    return at >= 0 ? args[at + 1] : undefined;
};

const faq = [
    {
        q: "Castrol İstinyePark aktivasyonunda ziyaretçiler ne yaptı?",
        a: "5–6 Aralık 2026'da İstinyePark'taki Castrol EDGE Performance Zone'da ziyaretçiler AI Photo kioskunda poz verdi, bir stil seçti ve saniyeler içinde kendilerini F1 pilotu olarak gördü. Görsel anında basılarak teslim edildi.",
    },
    {
        q: "Bu proje Castrol EDGE AI Photo Kiosk projesiyle aynı mı?",
        a: "Hayır, ayrı bir etkinlik. Castrol EDGE için daha önce markaya özel bir AI Photo Kiosk tasarlayıp üretmiştik; bu sayfa İstinyePark'taki Performance Zone etkinliğini anlatıyor.",
    },
    {
        q: "AVM'de AI Photo aktivasyonu için neye ihtiyaç var?",
        a: "Kiosk için standart bir priz yeterli; interneti kendi 5G modemlerimizle getiriyoruz. Kurulum, teknik personel ve baskı malzemesi hizmete dahil.",
    },
];
const faqEn = [
    {
        q: "What did visitors do at the Castrol İstinyePark activation?",
        a: "On 5–6 December 2026 at the Castrol EDGE Performance Zone in İstinyePark, visitors posed at the AI Photo kiosk, picked a style and saw themselves as an F1 driver within seconds. The image was printed on the spot.",
    },
    {
        q: "Is this the same as the Castrol EDGE AI Photo Kiosk project?",
        a: "No, it is a separate event. We had earlier designed and built a custom AI Photo Kiosk for Castrol EDGE; this page covers the Performance Zone event at İstinyePark.",
    },
    {
        q: "What does an AI Photo activation in a mall need?",
        a: "A standard power socket is enough for the kiosk; we bring our own 5G internet. Setup, technical staff and print supplies are included.",
    },
];

function buildProject(image: string, date: Date | null) {
    return {
        slug: SLUG,
        slug_en: SLUG,
        title: "Castrol EDGE × AI Photo | İstinyePark",
        title_en: "Castrol EDGE × AI Photo | İstinyePark",
        client: "Castrol",
        category: "Yapay Zekâ Aktiviteleri",
        projectDate: date,
        featured: true,
        published: true,
        order: 0,
        image,
        video: "https://youtube.com/shorts/sBlC-tf7cKo",
        technologies: JSON.stringify(["AI Photo", "Generative AI", "Anında baskı"]),
        serviceIds: JSON.stringify(["cmkjohn4800012orrjn8ixgjb"]),
        description:
            "İstinyePark'taki Castrol EDGE Performance Zone'da AI Photo deneyimini kurduk. Ziyaretçiler poz verdi, stilini seçti, saniyeler içinde kendini F1 pilotu olarak gördü ve fotoğrafını anında basılı olarak aldı.",
        description_en:
            "We set up the AI Photo experience at the Castrol EDGE Performance Zone in İstinyePark. Visitors posed, picked a style, saw themselves as an F1 driver within seconds and took home an instant print.",
        content: [
            "<h2>Proje özeti</h2>",
            "<p>5–6 Aralık 2026'da Castrol EDGE için İstanbul İstinyePark'ta kurulan Performance Zone'da bir yapay zekâ fotoğraf aktivasyonu yürüttük. AVM ziyaretçileri birkaç saniye içinde kendilerini motorsporları dünyasında, F1 pilotu olarak gördü ve bu anı basılı bir fotoğrafla yanlarında götürdü.</p>",
            "<h2>Deneyim nasıl işledi?</h2>",
            `<ol><li><strong>Poz:</strong> Ziyaretçi <a href="${AI_PHOTO}">AI Photo</a> kioskunun karşısında poz verdi.</li>`,
            "<li><strong>Stil seçimi:</strong> Dokunmatik ekrandan Castrol EDGE için hazırlanan yarış temalı stillerden birini seçti.</li>",
            "<li><strong>Dönüşüm:</strong> Yapay zekâ fotoğrafı saniyeler içinde, kişinin yüz hatlarını koruyarak F1 pilotu görseline dönüştürdü.</li>",
            "<li><strong>Baskı:</strong> Görsel kioskun yanındaki yazıcıdan anında basılıp ziyaretçiye teslim edildi.</li></ol>",
            "<h2>Neden AVM'de bir AI Photo deneyimi?</h2>",
            "<p>Bir motor yağı markasını AVM koridorunda konuşturmanın yolu, insanları durdurup markanın dünyasını yaşatmaktır. Kendini yarış pilotu olarak gören ziyaretçi, Castrol EDGE'in performans mesajını taşıyan bir fotoğrafla ayrılır. Kurulum yalnızca standart bir prize ihtiyaç duyar; interneti kendi 5G altyapımızla getiririz.</p>",
            `<p>Castrol EDGE için daha önce markaya özel bir kiosk da tasarlayıp ürettik: <a href="${KIOSK_PROJECT}">Castrol EDGE AI Photo Kiosk projesi</a>.</p>`,
        ].join(""),
        content_en: [
            "<h2>Project summary</h2>",
            "<p>On 5–6 December 2026 we ran an AI photo activation for Castrol EDGE at its Performance Zone in İstinyePark, İstanbul. Mall visitors saw themselves in the world of motorsport, as an F1 driver, within seconds and took the moment home as a printed photo.</p>",
            "<h2>How the experience worked</h2>",
            `<ol><li><strong>Pose:</strong> Visitors posed in front of the <a href="${AI_PHOTO_EN}">AI Photo</a> kiosk.</li>`,
            "<li><strong>Style:</strong> On the touchscreen they picked one of the racing styles prepared for Castrol EDGE.</li>",
            "<li><strong>Transformation:</strong> AI turned the photo into an F1 driver image within seconds while keeping the person's facial features.</li>",
            "<li><strong>Print:</strong> The image was printed on the spot by the printer next to the kiosk and handed to the visitor.</li></ol>",
            "<h2>Why an AI Photo experience in a mall?</h2>",
            "<p>The way to get a motor oil brand noticed in a mall corridor is to stop people and let them step into the brand's world. A visitor who sees themselves as a racing driver leaves with a photo that carries Castrol EDGE's performance message. The setup needs only a standard socket, and we bring our own 5G connection.</p>",
        ].join(""),
        metaTitle: "Castrol EDGE × AI Photo | İstinyePark Aktivasyonu",
        metaDescription: "İstinyePark Castrol EDGE Performance Zone'da AI Photo: ziyaretçiler poz verdi, stil seçti, saniyeler içinde F1 pilotu oldu ve baskısını anında aldı.",
        metaKeywords: "Castrol AI Photo, İstinyePark aktivasyon, Castrol EDGE Performance Zone, AVM aktivasyonu, yapay zeka fotoğraf, AI photobooth kiralama, F1 temalı fotoğraf",
        metaTitle_en: "Castrol EDGE × AI Photo | İstinyePark Activation",
        metaDescription_en: "AI Photo at the Castrol EDGE Performance Zone in İstinyePark: visitors posed, picked a style, became an F1 driver in seconds and got an instant print.",
        metaKeywords_en: "Castrol AI Photo, İstinyePark activation, Castrol EDGE Performance Zone, mall activation, AI photo booth, AI photobooth rental, F1 themed photo",
        faq: JSON.stringify(faq),
        faq_en: JSON.stringify(faqEn),
    };
}

async function main() {
    if (args.includes("--rollback")) {
        const row = await prisma.project.findUnique({ where: { slug: SLUG }, select: { id: true } });
        if (!row) return console.log("Proje yok, geri alınacak bir şey yok.");
        await prisma.project.delete({ where: { id: row.id } });
        return console.log("Geri alındı: proje silindi.");
    }

    const image = arg("--image");
    if (!image) throw new Error("--image <kapak-url> gerekli.");
    const dateArg = arg("--date");
    const project = buildProject(image, dateArg ? new Date(`${dateArg}T00:00:00.000Z`) : null);

    if (await prisma.project.findUnique({ where: { slug: SLUG } })) return console.log("Proje zaten var, değişiklik yok.");
    for (const [k, v] of Object.entries(project)) {
        if (k.startsWith("meta") || k === "image" || k === "projectDate") console.log(`${k}: ${v} (${String(v).length})`);
    }
    if (!args.includes("--apply")) return;

    const created = await prisma.project.create({ data: project });
    console.log(`Uygulandı: ${created.id}`);
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
