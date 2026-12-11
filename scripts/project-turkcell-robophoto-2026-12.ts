/** 11 Aralık 2026 — Turkcell Kıdem Ödülleri × RoboPhoto proje sayfası (/projeler/turkcell-kidem-odulleri-x-robophoto).
 * Bilgi kullanıcıdan ve video açıklamasından (https://youtube.com/shorts/jcVm-CvRVak): etkinlik alanında gezen robot
 * misafirleri tek tek bulup "Fotoğraf çekinmek ister misiniz?" diye soruyor; her misafir fotoğrafını QR kodla telefonuna
 * aldı, baskısı saniyeler içinde elindeydi. Etkinlik 9 Aralık 2026, Küçükyalı Turkcell Plaza (kullanıcıdan). Rakam verilmedi; uydurma.
 * RoboPhoto'nun yayında hizmet sayfası yok, bu yüzden serviceIds boş.
 *
 * Önizleme:   pnpm exec tsx scripts/project-turkcell-robophoto-2026-12.ts --image <kapak-url> [--date YYYY-MM-DD]
 * Uygula:     ... --apply
 * Geri al:    pnpm exec tsx scripts/project-turkcell-robophoto-2026-12.ts --rollback
 */
import "dotenv/config";
import { prisma } from "../src/lib/db";

const SLUG = "turkcell-kidem-odulleri-x-robophoto";

const args = process.argv.slice(2);
const arg = (name: string) => {
    const at = args.indexOf(name);
    return at >= 0 ? args[at + 1] : undefined;
};

const faq = [
    {
        q: "RoboPhoto nedir?",
        a: "RoboPhoto, etkinlik alanında dolaşan bir robot fotoğrafçıdır. Misafirlerin yanına gider, \"Fotoğraf çekinmek ister misiniz?\" diye sorar, ekranından poz verdirip fotoğrafı çeker. Misafirlerin sabit bir fotoğraf noktasına gitmesi gerekmez.",
    },
    {
        q: "Turkcell Kıdem Ödülleri'nde misafirler fotoğraflarını nasıl aldı?",
        a: "9 Aralık 2026'da Küçükyalı Turkcell Plaza'daki törende her misafir fotoğrafını ekrandaki QR kodu okutarak telefonuna indirdi; basılı kopyası da saniyeler içinde eline ulaştı.",
    },
    {
        q: "RoboPhoto hangi etkinliklere uygun?",
        a: "Ödül törenleri, galalar, kokteyller ve fuaye alanı geniş kurumsal etkinlikler için uygundur. Robot misafirlerin arasında dolaştığı için katılım, insanların bir köşeye gelmesini beklemeden olur.",
    },
];
const faqEn = [
    {
        q: "What is RoboPhoto?",
        a: "RoboPhoto is a robot photographer that roams the event space. It goes up to guests, asks \"Would you like a photo?\", lets them pose on its screen and takes the shot. Guests do not need to walk to a fixed photo spot.",
    },
    {
        q: "How did guests get their photos at the Turkcell Seniority Awards?",
        a: "At the ceremony at Turkcell Plaza in Küçükyalı on 9 December 2026, every guest downloaded their photo to their phone by scanning the QR code on screen, and the printed copy was in their hands within seconds.",
    },
    {
        q: "Which events is RoboPhoto suited to?",
        a: "Award ceremonies, galas, cocktail receptions and corporate events with a large foyer. Because the robot moves among the guests, people take part without having to come to a corner of the room.",
    },
];

function buildProject(image: string, date: Date | null) {
    return {
        slug: SLUG,
        slug_en: SLUG,
        title: "Turkcell Kıdem Ödülleri × RoboPhoto",
        title_en: "Turkcell Seniority Awards × RoboPhoto",
        client: "Turkcell",
        category: "Fotoğraf Aktiviteleri",
        projectDate: date,
        featured: true,
        published: true,
        order: 0,
        image,
        video: "https://youtube.com/shorts/jcVm-CvRVak",
        technologies: JSON.stringify(["RoboPhoto", "Mobil robot", "Anında baskı", "QR ile paylaşım"]),
        serviceIds: null,
        description:
            "9 Aralık 2026'da Küçükyalı Turkcell Plaza'daki Turkcell Kıdem Ödülleri'nde etkinlik alanında gezen RoboPhoto misafirleri tek tek bulup fotoğraflarını çekti. Her misafir fotoğrafını QR kodla telefonuna aldı, baskısı saniyeler içinde elindeydi.",
        description_en:
            "At the Turkcell Seniority Awards at Turkcell Plaza in Küçükyalı on 9 December 2026, RoboPhoto roamed the event space, found guests one by one and took their photos. Every guest got the photo on their phone via QR code and held the print within seconds.",
        content: [
            "<h2>Proje özeti</h2>",
            "<p>9 Aralık 2026'da Küçükyalı Turkcell Plaza'da düzenlenen Turkcell Kıdem Ödülleri'nde fotoğraf noktasını misafirlerin ayağına götürdük. RoboPhoto etkinlik alanında dolaştı, misafirlere yaklaşıp \"Fotoğraf çekinmek ister misiniz?\" diye sordu ve fotoğraflarını bulundukları yerde çekti.</p>",
            "<h2>Deneyim nasıl işledi?</h2>",
            "<ol><li><strong>Robot yaklaşır:</strong> RoboPhoto alanda gezerek misafirleri tek tek buldu ve fotoğraf teklif etti.</li>",
            "<li><strong>Poz ve çekim:</strong> Misafir robotun ekranında kendini görerek poz verdi, fotoğraf çekildi.</li>",
            "<li><strong>QR ile telefona:</strong> Ekrandaki QR kod ile fotoğraf anında misafirin telefonuna indi.</li>",
            "<li><strong>Baskı:</strong> Basılı kopya saniyeler içinde misafirin eline ulaştı.</li></ol>",
            "<h2>Neden dolaşan bir robot fotoğrafçı?</h2>",
            "<p>Ödül törenlerinde misafirler masalarında ya da sohbet gruplarında kalır; sabit bir fotoğraf kabinine gitmeyen çok kişi olur. Kendisi gelen bir robot bu engeli kaldırır, herkesi deneyime dahil eder ve etkinliğin en çok konuşulan anlarından birine dönüşür.</p>",
        ].join(""),
        content_en: [
            "<h2>Project summary</h2>",
            "<p>At Turkcell's Seniority Awards, held at Turkcell Plaza in Küçükyalı on 9 December 2026, we took the photo spot to the guests. RoboPhoto roamed the event space, went up to guests, asked \"Would you like a photo?\" and took their photos right where they were.</p>",
            "<h2>How the experience worked</h2>",
            "<ol><li><strong>The robot comes over:</strong> RoboPhoto moved around the venue, found guests one by one and offered a photo.</li>",
            "<li><strong>Pose and shot:</strong> Guests posed while watching themselves on the robot's screen, and the photo was taken.</li>",
            "<li><strong>To the phone via QR:</strong> A QR code on screen sent the photo straight to the guest's phone.</li>",
            "<li><strong>Print:</strong> The printed copy was in the guest's hands within seconds.</li></ol>",
            "<h2>Why a roaming robot photographer?</h2>",
            "<p>At award ceremonies guests stay at their tables or in conversation groups, and many never walk over to a fixed photo booth. A robot that comes to them removes that barrier, brings everyone into the experience and becomes one of the most talked-about moments of the night.</p>",
        ].join(""),
        metaTitle: "Turkcell Kıdem Ödülleri × RoboPhoto | Robot Fotoğrafçı",
        metaDescription: "Küçükyalı Turkcell Plaza'daki Turkcell Kıdem Ödülleri'nde gezen RoboPhoto misafirleri tek tek buldu: QR kodla fotoğraf, saniyeler içinde baskı.",
        metaKeywords: "RoboPhoto, robot fotoğrafçı, Turkcell Kıdem Ödülleri, Turkcell Plaza Küçükyalı, ödül töreni aktivitesi, kurumsal etkinlik fotoğraf, QR kodlu fotoğraf, anında fotoğraf baskısı",
        metaTitle_en: "Turkcell Seniority Awards × RoboPhoto | Robot Photographer",
        metaDescription_en: "At the Turkcell Seniority Awards at Turkcell Plaza, a roaming RoboPhoto found guests one by one: photos via QR code and prints within seconds.",
        metaKeywords_en: "RoboPhoto, robot photographer, Turkcell Seniority Awards, award ceremony activity, corporate event photo, QR code photo, instant photo print",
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
