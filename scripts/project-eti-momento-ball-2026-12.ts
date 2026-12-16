/** 16 Aralık 2026 — ETİ × Momento Ball yılbaşı küresi proje sayfası (/projeler/eti-x-momento-ball-yilbasi-kuresi).
 * Bilgi kullanıcıdan ve paylaşım metninden (https://youtube.com/shorts/Z3WdW2u9y6I): ETİ 2027 "Bir Arada, Bir Başka!"
 * yılbaşı gecesi, 9 Aralık 2026, Mandarin Oriental Bosphorus İstanbul. Momento Ball köşesinde misafirler poz verdi,
 * Instax ile çekilen fotoğraflar yılbaşı küresine yerleştirilip hediye edildi. Dijital kopya / QR yok (Instax).
 * Rakam verilmedi; uydurma. Momento Ball hizmetine bağlanır.
 *
 * Önizleme:   pnpm exec tsx scripts/project-eti-momento-ball-2026-12.ts --image <kapak-url>
 * Uygula:     ... --apply
 * Geri al:    pnpm exec tsx scripts/project-eti-momento-ball-2026-12.ts --rollback
 */
import "dotenv/config";
import { prisma } from "../src/lib/db";

const SLUG = "eti-x-momento-ball-yilbasi-kuresi";
const SERVICE_SLUG = "momento-ball";

const args = process.argv.slice(2);
const arg = (name: string) => {
    const at = args.indexOf(name);
    return at >= 0 ? args[at + 1] : undefined;
};

const faq = [
    {
        q: "Momento Ball nedir?",
        a: "Momento Ball, misafirin fotoğrafının şeffaf bir yılbaşı küresinin içine yerleştirilip hediye edildiği bir fotoğraf aktivasyonudur. Misafir etkinlikten, ağaca asılabilen ya da masada, rafta durabilen kişisel bir yılbaşı süsüyle ayrılır.",
    },
    {
        q: "ETİ yılbaşı gecesinde Momento Ball nasıl işledi?",
        a: "9 Aralık 2026'da Mandarin Oriental Bosphorus İstanbul'daki ETİ 2027 \"Bir Arada, Bir Başka!\" gecesinde misafirler Momento Ball köşesinde poz verdi. Fotoğrafları Instax ile çektik, baskıyı yılbaşı küresinin içine yerleştirip misafire hediye ettik.",
    },
    {
        q: "Momento Ball hangi etkinliklere uygun?",
        a: "Kurumsal yılbaşı partileri, bayi ve çalışan geceleri, mağaza açılışları ve yılbaşı dönemindeki marka etkinlikleri için uygundur. Misafirin elinde kalan küre, etkinlikten sonra da evde ya da ofiste görünür kalan bir hatıradır.",
    },
];
const faqEn = [
    {
        q: "What is Momento Ball?",
        a: "Momento Ball is a photo activation in which a guest's photo is placed inside a clear Christmas bauble and given to them as a gift. Guests leave with a personal ornament they can hang on a tree or keep on a desk or shelf.",
    },
    {
        q: "How did Momento Ball work at the ETİ New Year's night?",
        a: "At ETİ's 2027 \"Bir Arada, Bir Başka!\" night at Mandarin Oriental Bosphorus, Istanbul on 9 December 2026, guests posed at the Momento Ball corner. We took their photos with an Instax camera, placed the print inside a Christmas bauble and gave it to the guest.",
    },
    {
        q: "Which events is Momento Ball suited to?",
        a: "Corporate New Year parties, dealer and staff nights, store openings and brand events in the holiday season. The bauble stays with the guest and remains visible at home or in the office long after the event.",
    },
];

function buildProject(image: string, serviceId: string) {
    return {
        slug: SLUG,
        slug_en: SLUG,
        title: "ETİ × Momento Ball Yılbaşı Küresi",
        title_en: "ETİ × Momento Ball Christmas Bauble",
        client: "ETİ",
        category: "Fotoğraf Aktiviteleri",
        projectDate: new Date("2026-12-09T00:00:00.000Z"),
        featured: true,
        published: true,
        order: 0,
        image,
        video: "https://youtube.com/shorts/Z3WdW2u9y6I",
        technologies: JSON.stringify(["Momento Ball", "Instax fotoğraf", "Yılbaşı küresi", "Fiziksel hediye"]),
        serviceIds: JSON.stringify([serviceId]),
        description:
            "9 Aralık 2026'da Mandarin Oriental Bosphorus İstanbul'daki ETİ 2027 \"Bir Arada, Bir Başka!\" gecesinde Momento Ball köşesinde misafirlerin fotoğraflarını Instax ile çektik, yılbaşı küresine yerleştirip kendilerine hediye ettik.",
        description_en:
            "At ETİ's 2027 \"Bir Arada, Bir Başka!\" night at Mandarin Oriental Bosphorus, Istanbul on 9 December 2026, we photographed guests at the Momento Ball corner with an Instax camera, placed the prints inside Christmas baubles and gave them to the guests.",
        content: [
            "<h2>Proje özeti</h2>",
            "<p>ETİ'nin 9 Aralık 2026'da Mandarin Oriental Bosphorus İstanbul'da düzenlediği 2027 \"Bir Arada, Bir Başka!\" gecesinde Momento Ball köşesini kurduk. Misafirler poz verdi, fotoğraflarını Instax ile çektik ve her fotoğrafı bir yılbaşı küresinin içine yerleştirip sahibine hediye ettik.</p>",
            "<p>Bu yılbaşı en güzel süs, birlikte biriktirilen anlar oldu: gecenin anısı artık misafirlerin ağacında, masasında ya da rafında duruyor.</p>",
            "<h2>Deneyim nasıl işledi?</h2>",
            "<ol><li><strong>Poz:</strong> Misafirler Momento Ball köşesinde tek başına ya da arkadaşlarıyla poz verdi.</li>",
            "<li><strong>Instax çekim:</strong> Fotoğrafı Instax ile çektik; baskı anında elimizdeydi.</li>",
            "<li><strong>Küreye yerleştirme:</strong> Baskıyı şeffaf yılbaşı küresinin içine yerleştirdik.</li>",
            "<li><strong>Hediye:</strong> Küre, gecenin hatırası olarak misafire teslim edildi.</li></ol>",
            "<h2>Neden yılbaşı küresi?</h2>",
            "<p>Etkinlikte çekilen fotoğrafların çoğu telefonda kaybolur. Küreye yerleşen bir fotoğraf ise süs olarak asılır, sergilenir ve her bakıldığında geceyi hatırlatır. Kurumsal yılbaşı partisinde markanın misafire bıraktığı hediye, aynı zamanda kalıcı bir hatıraya dönüşür.</p>",
        ].join(""),
        content_en: [
            "<h2>Project summary</h2>",
            "<p>We set up the Momento Ball corner at ETİ's 2027 \"Bir Arada, Bir Başka!\" night, held at Mandarin Oriental Bosphorus, Istanbul on 9 December 2026. Guests posed, we took their photos with an Instax camera, and each print went inside a Christmas bauble that we gave to its owner.</p>",
            "<p>This year the best ornament was the moments shared together: the memory of the night now sits on the guests' trees, desks and shelves.</p>",
            "<h2>How the experience worked</h2>",
            "<ol><li><strong>Pose:</strong> Guests posed at the Momento Ball corner, alone or with friends.</li>",
            "<li><strong>Instax shot:</strong> We took the photo with an Instax camera and had the print in hand instantly.</li>",
            "<li><strong>Into the bauble:</strong> The print was placed inside a clear Christmas bauble.</li>",
            "<li><strong>Gift:</strong> The bauble was handed to the guest as a keepsake of the night.</li></ol>",
            "<h2>Why a Christmas bauble?</h2>",
            "<p>Most photos taken at events get lost on a phone. A photo inside a bauble is hung up, put on display and brings the night back every time someone looks at it. At a corporate New Year party, the brand's gift to the guest becomes a lasting keepsake.</p>",
        ].join(""),
        metaTitle: "ETİ Yılbaşı Gecesi × Momento Ball | Fotoğraflı Yılbaşı Küresi",
        metaDescription: "ETİ 2027 yılbaşı gecesinde Mandarin Oriental Bosphorus'ta misafirlerin Instax fotoğraflarını yılbaşı küresine yerleştirip hediye ettik.",
        metaKeywords: "Momento Ball, ETİ yılbaşı partisi, fotoğraflı yılbaşı küresi, yılbaşı süsü fotoğraf, Instax fotoğraf aktivitesi, kurumsal yılbaşı partisi aktivitesi, Mandarin Oriental Bosphorus, yılbaşı hediyesi",
        metaTitle_en: "ETİ New Year Night × Momento Ball | Photo Christmas Bauble",
        metaDescription_en: "At ETİ's 2027 New Year night at Mandarin Oriental Bosphorus, we placed guests' Instax photos inside Christmas baubles and gave them as gifts.",
        metaKeywords_en: "Momento Ball, ETİ New Year party, photo Christmas bauble, photo ornament, Instax photo activation, corporate New Year party activity, Mandarin Oriental Bosphorus, holiday gift",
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
    const service = await prisma.service.findFirst({ where: { slug: SERVICE_SLUG }, select: { id: true } });
    if (!service) throw new Error(`Hizmet bulunamadı: ${SERVICE_SLUG}`);
    const project = buildProject(image, service.id);

    if (await prisma.project.findUnique({ where: { slug: SLUG } })) return console.log("Proje zaten var, değişiklik yok.");
    for (const [k, v] of Object.entries(project)) {
        if (k.startsWith("meta") || k === "image" || k === "projectDate" || k === "serviceIds") console.log(`${k}: ${v} (${String(v).length})`);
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
