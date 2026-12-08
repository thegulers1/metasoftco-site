/** 8 Aralık 2026 — Magnum Cool Chain Club × Photobooth proje sayfası (/projeler/magnum-cool-chain-club-x-photobooth).
 * Bilgi kullanıcının paylaştığı video açıklamasından (https://youtube.com/shorts/5Rw2JDYqCtY):
 * Magnum Cool Chain Club etkinliği; poz ver, çerçeveni seç, anında çıktını al; markaya özel photobooth tasarımı,
 * özelleştirilebilir çerçeveler, anında baskı, QR kod ile dijital erişim. Mekân ve rakam yok, uydurma.
 *
 * Önizleme:   pnpm exec tsx scripts/project-magnum-cool-chain-club-2026-12.ts --image <kapak-url> [--date YYYY-MM-DD]
 * Uygula:     ... --apply
 * Geri al:    pnpm exec tsx scripts/project-magnum-cool-chain-club-2026-12.ts --rollback
 */
import "dotenv/config";
import { prisma } from "../src/lib/db";

const SLUG = "magnum-cool-chain-club-x-photobooth";
const PHOTOBOOTH = "/hizmetler/photobooth-ve-fotograf-aktivasyonlari/photobooth-kirala";
const PHOTOBOOTH_EN = "/en/services/photobooth-and-photo-activations/photobooth-rental";

const args = process.argv.slice(2);
const arg = (name: string) => {
    const at = args.indexOf(name);
    return at >= 0 ? args[at + 1] : undefined;
};

const faq = [
    {
        q: "Magnum Cool Chain Club etkinliğinde ziyaretçiler ne yaptı?",
        a: "Katılımcılar markaya özel tasarlanan photobooth'ta poz verdi, Magnum için hazırlanan çerçevelerden birini seçti ve fotoğrafını anında basılı olarak aldı. Aynı fotoğrafa QR kod ile telefonlarından da ulaştılar.",
    },
    {
        q: "Photobooth ve çerçeveler markaya özel hazırlanabilir mi?",
        a: "Evet. Kabin giydirmesi, ekran arayüzü ve baskı çerçeveleri her marka ve etkinlik için yeniden tasarlanır; Magnum Cool Chain Club için de etkinliğin görsel dünyasına göre hazırlandı.",
    },
    {
        q: "Fotoğraflar katılımcılara nasıl ulaşıyor?",
        a: "Fotoğraf saniyeler içinde yazıcıdan basılır. Ekrandaki QR kodu okutan katılımcı dijital kopyasını telefonuna indirir ve paylaşabilir.",
    },
];
const faqEn = [
    {
        q: "What did guests do at the Magnum Cool Chain Club event?",
        a: "Guests posed at a photobooth designed for the brand, picked one of the frames prepared for Magnum and took home an instant print. They could also get the same photo on their phone via QR code.",
    },
    {
        q: "Can the photobooth and frames be branded?",
        a: "Yes. The booth wrap, screen interface and print frames are redesigned for each brand and event; for Magnum Cool Chain Club they followed the event's visual identity.",
    },
    {
        q: "How do guests get their photos?",
        a: "The photo is printed within seconds. Guests who scan the QR code on screen download the digital copy to their phone and can share it.",
    },
];

function buildProject(image: string, date: Date | null) {
    return {
        slug: SLUG,
        slug_en: SLUG,
        title: "Magnum Cool Chain Club × Photobooth",
        title_en: "Magnum Cool Chain Club × Photobooth",
        client: "Magnum",
        category: "Fotoğraf Aktiviteleri",
        projectDate: date,
        featured: true,
        published: true,
        order: 0,
        image,
        video: "https://youtube.com/shorts/5Rw2JDYqCtY",
        technologies: JSON.stringify(["Photobooth", "Markaya özel çerçeve", "Anında baskı", "QR ile paylaşım"]),
        serviceIds: JSON.stringify(["cmkjohog5000c2orrddasffap"]),
        description:
            "Magnum Cool Chain Club etkinliğinde markaya özel tasarlanan photobooth ile anları kişiye özel hatıralara dönüştürdük. Katılımcılar poz verdi, çerçevesini seçti ve fotoğrafını anında basılı olarak aldı.",
        description_en:
            "At the Magnum Cool Chain Club event we turned moments into personal keepsakes with a photobooth designed for the brand. Guests posed, picked their frame and took home an instant print.",
        content: [
            "<h2>Proje özeti</h2>",
            "<p>Magnum'un Cool Chain Club etkinliği için markaya özel bir photobooth deneyimi kurduk. Etkinliğin \"Cool moments. Lasting memories.\" fikrine uygun olarak katılımcılar o geceden kendi fotoğraflarıyla, Magnum çerçevesi içinde ayrıldı.</p>",
            "<h2>Deneyim nasıl işledi?</h2>",
            `<ol><li><strong>Poz:</strong> Katılımcı, Magnum için giydirilmiş <a href="${PHOTOBOOTH}">photobooth</a>'un karşısında poz verdi.</li>`,
            "<li><strong>Çerçeve seçimi:</strong> Dokunmatik ekrandan etkinlik için tasarlanan çerçevelerden birini seçti.</li>",
            "<li><strong>Baskı:</strong> Fotoğraf saniyeler içinde yazıcıdan basılıp katılımcıya teslim edildi.</li>",
            "<li><strong>Dijital kopya:</strong> Ekrandaki QR kod ile fotoğraf telefona indi, sosyal medyada paylaşılmaya hazır hâle geldi.</li></ol>",
            "<h2>Markaya özel photobooth neden işe yarar?</h2>",
            "<p>Bir etkinlikten akılda kalan şey çoğu zaman elde kalan şeydir. Markanın çerçevesiyle basılmış bir fotoğraf eve gider, dijital kopyası ise sosyal medyada markayı yeniden görünür kılar. Kabin giydirmesinden ekran arayüzüne ve baskı çerçevesine kadar her şeyi markanın görsel dünyasına göre hazırlıyoruz.</p>",
        ].join(""),
        content_en: [
            "<h2>Project summary</h2>",
            "<p>We set up a branded photobooth experience for Magnum's Cool Chain Club event. In line with the event's \"Cool moments. Lasting memories.\" idea, guests left the night with their own photos inside a Magnum frame.</p>",
            "<h2>How the experience worked</h2>",
            `<ol><li><strong>Pose:</strong> Guests posed in front of the Magnum-wrapped <a href="${PHOTOBOOTH_EN}">photobooth</a>.</li>`,
            "<li><strong>Frame:</strong> On the touchscreen they picked one of the frames designed for the event.</li>",
            "<li><strong>Print:</strong> The photo was printed within seconds and handed to the guest.</li>",
            "<li><strong>Digital copy:</strong> A QR code on screen sent the photo to their phone, ready to share on social media.</li></ol>",
            "<h2>Why a branded photobooth works</h2>",
            "<p>What people remember from an event is often what they take home. A photo printed in the brand's frame goes home with the guest, while the digital copy puts the brand back on social media. We design everything from the booth wrap to the screen interface and print frame around the brand's visual identity.</p>",
        ].join(""),
        metaTitle: "Magnum Cool Chain Club × Photobooth | Etkinlik Aktivasyonu",
        metaDescription: "Magnum Cool Chain Club etkinliğinde markaya özel photobooth: poz ver, çerçeveni seç, anında baskını al, QR kod ile dijital kopyana ulaş.",
        metaKeywords: "Magnum photobooth, Cool Chain Club, markaya özel photobooth, photobooth kiralama, anında fotoğraf baskısı, QR kodlu fotoğraf, etkinlik fotoğraf kabini",
        metaTitle_en: "Magnum Cool Chain Club × Photobooth | Event Activation",
        metaDescription_en: "A branded photobooth at Magnum's Cool Chain Club event: strike a pose, pick a frame, get an instant print and a digital copy via QR code.",
        metaKeywords_en: "Magnum photobooth, Cool Chain Club, branded photobooth, photobooth rental, instant photo print, QR code photo, event photo booth",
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
