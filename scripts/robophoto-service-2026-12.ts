/**
 * robophoto-service-2026-12.ts
 *
 * Creates the RoboPhoto rental service under Photobooth & Photo Activations
 * and links the Turkcell Seniority Awards project to it.
 *
 * Owner's answers (11 Dec 2026): a crew member steers the robot by remote
 * control (it is not autonomous); prints come out of the printer built into
 * the robot's body, with a QR copy as well; branded frame, AI themes, a body
 * wrap and the KVKK consent form are all available. Nothing else (battery
 * life, guests per hour, size) is stated, so the page claims none of it.
 *
 *   pnpm tsx scripts/robophoto-service-2026-12.ts           # dry run
 *   pnpm tsx scripts/robophoto-service-2026-12.ts --apply   # uploads images, creates and publishes
 *   pnpm tsx scripts/robophoto-service-2026-12.ts --rollback
 *
 * Idempotent: an existing service with the slug is left untouched.
 */
import 'dotenv/config';
import { prisma } from '../src/lib/db';
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const SLUG = 'robophoto-kiralama';
const SLUG_EN = 'robophoto-rental';
const CATEGORY = 'photobooth-ve-fotograf-aktivasyonlari';
const PROJECT = 'turkcell-kidem-odulleri-x-robophoto';
const VIDEO = 'https://youtube.com/shorts/jcVm-CvRVak';
// The cover the owner supplied for the Turkcell project.
const COVER = 'https://res.cloudinary.com/dqkehdebg/image/upload/v1796970838/metasoftco/projects/ug9ztrcqaramzrf4jn8v.png';
const UPLOADS = 'output/robophoto/uploads.json';

const TR_PATH = `/hizmetler/${CATEGORY}/${SLUG}`;
const EN_PATH = `/en/services/photobooth-and-photo-activations/${SLUG_EN}`;

const faq = [
    { q: 'RoboPhoto nedir?', a: 'RoboPhoto, etkinlik alanında dolaşan robot fotoğrafçıdır. Halka ışıklı ekranıyla misafirlerin yanına gider, fotoğraf teklif eder, ekranından poz verdirip çeker. Fotoğraf robotun gövdesindeki yazıcıdan anında basılır ve QR kodla telefona da gönderilir.' },
    { q: 'Robot kendi kendine mi dolaşıyor?', a: 'Hayır. RoboPhoto\'yu ekibimizden bir operatör kumandayla yönlendirir. Böylece robot kalabalıkta kontrollü hareket eder, doğru zamanda doğru gruba yaklaşır ve sahne, ikram ya da konuşma anlarında geri çekilir.' },
    { q: 'Fotoğraf baskısı nasıl veriliyor?', a: 'Baskı, robotun gövdesindeki yazıcıdan çekimin hemen ardından çıkar; misafirin ayrı bir baskı noktasına gitmesi gerekmez. Aynı fotoğraf QR kod ile misafirin telefonuna da iner.' },
    { q: 'Fotoğraflara yapay zekâ teması uygulanabilir mi?', a: 'Evet. Fotoğraf, etkinliğe göre hazırlanan bir yapay zekâ temasıyla sahneye dönüştürülebilir ya da markalı bir çerçeveyle klasik haliyle basılabilir. Tema ve çerçeve tasarımı etkinlikten önce birlikte netleştirilir.' },
    { q: 'Robotun görünümü markamıza göre değiştirilebilir mi?', a: 'Evet. Robotun gövdesi markanıza ya da etkinlik temasına göre giydirilir; ekran arayüzü, fotoğraf çerçevesi ve baskı tasarımı da aynı kimlikle hazırlanır. Yılbaşı gibi dönemsel konseptler de uygulanabilir.' },
    { q: 'Sabit photobooth yerine neden RoboPhoto seçmeliyim?', a: 'Sabit bir kabin misafirin kalkıp gelmesini bekler; RoboPhoto ise misafire gider. Masalarda oturan, sohbet gruplarında kalan ya da sırada beklemek istemeyen misafirler de deneyime katılır. Gala, ödül töreni ve kokteyl gibi misafirlerin yerinden az kalktığı etkinliklerde bu fark belirgindir.' },
    { q: 'Hangi etkinlikler için uygun?', a: 'Ödül törenleri, galalar, yılbaşı partileri, kokteyller, lansmanlar, bayi toplantıları ve fuaye alanı olan kurumsal etkinlikler için uygundur. Alan planı ve robotun dolaşacağı bölgeler teklif aşamasında birlikte belirlenir.' },
];

const faq_en = [
    { q: 'What is RoboPhoto?', a: 'RoboPhoto is a robot photographer that roams the event space. With its ring-lit screen it goes up to guests, offers them a photo, lets them pose on its screen and takes the shot. The photo prints instantly from the printer built into the robot\'s body and is also sent to the guest\'s phone by QR code.' },
    { q: 'Does the robot move on its own?', a: 'No. A member of our crew steers RoboPhoto by remote control. That keeps the robot\'s movement controlled in a crowd, lets it approach the right group at the right moment and keeps it back during stage, catering or speech moments.' },
    { q: 'How are prints handed out?', a: 'The print comes out of the printer in the robot\'s body right after the shot, so guests do not need to walk to a separate print station. The same photo also reaches the guest\'s phone by QR code.' },
    { q: 'Can AI themes be applied to the photos?', a: 'Yes. The photo can be turned into a scene with an AI theme prepared for your event, or printed as a classic shot in a branded frame. The theme and frame design are agreed before the event.' },
    { q: 'Can the robot be branded?', a: 'Yes. The robot\'s body is wrapped for your brand or event theme, and the screen interface, photo frame and print design follow the same identity. Seasonal concepts such as New Year can be applied too.' },
    { q: 'Why choose RoboPhoto over a fixed photo booth?', a: 'A fixed booth waits for guests to walk over; RoboPhoto goes to them. Guests sitting at tables, staying in conversation groups or unwilling to queue still take part. The difference shows at galas, award ceremonies and cocktail receptions, where guests rarely leave their spot.' },
    { q: 'Which events is it suited to?', a: 'Award ceremonies, galas, New Year parties, cocktail receptions, launches, dealer meetings and corporate events with a foyer. The floor plan and the areas the robot will cover are agreed at the quote stage.' },
];

const content = [
    '<h2>RoboPhoto nedir?</h2>',
    '<p>RoboPhoto, etkinlik alanında dolaşan bir robot fotoğrafçıdır. Halka ışığı ve ekranıyla misafirlerin yanına gider, fotoğraf teklif eder, ekranından poz verdirir ve çeker. Fotoğraf, robotun gövdesindeki yazıcıdan anında basılır; aynı kare QR kodla misafirin telefonuna da iner. Misafirin sabit bir fotoğraf noktasına gitmesi ya da sırada beklemesi gerekmez.</p>',
    '<h2>Nasıl çalışır?</h2>',
    '<ol>',
    '<li><strong>Robot yaklaşır:</strong> Ekibimizden bir operatör RoboPhoto\'yu kumandayla alanda yönlendirir; robot misafirlere gider ve fotoğraf teklif eder.</li>',
    '<li><strong>Poz verilir:</strong> Misafir robotun ekranında kendini görür, poz verir ve fotoğraf çekilir.</li>',
    '<li><strong>Fotoğraf hazırlanır:</strong> Kare, markalı çerçeveyle ya da etkinliğe özel yapay zekâ temasıyla işlenir.</li>',
    '<li><strong>Baskı ve QR:</strong> Fotoğraf robotun üzerindeki yazıcıdan basılır, QR kodla da telefona gönderilir.</li>',
    '</ol>',
    '<h2>Fotoğraf noktası misafirin ayağına gider</h2>',
    '<p>Sabit bir <a href="/hizmetler/photobooth-ve-fotograf-aktivasyonlari/photobooth-kirala">photobooth</a> misafirin kalkıp gelmesini bekler. Gala, ödül töreni ve kokteyl gibi etkinliklerde ise misafirler masalarında ya da sohbet gruplarında kalır; birçoğu fotoğraf kabinine hiç uğramaz. RoboPhoto bu engeli kaldırır: robot misafire gider, deneyim bulunduğu yerde başlar ve biter. Hareket halindeki bir robot ayrıca alanda kendiliğinden ilgi toplar, etkinliğin konuşulan anlarından birine dönüşür.</p>',
    '<p>Operatör kontrolü sayesinde robot kalabalıkta kontrollü ilerler; sahne, ikram ve konuşma anlarında geri çekilir, sırası gelen masaya ya da gruba yönlendirilir.</p>',
    '<h2>Markaya özel robot, çerçeve ve yapay zekâ teması</h2>',
    '<p>Robotun gövdesi markanıza ya da etkinlik temasına göre giydirilir. Ekran arayüzü, fotoğraf çerçevesi ve baskı tasarımı aynı kimlikle hazırlanır. Fotoğraflar klasik haliyle markalı çerçevede basılabilir ya da yapay zekâ ile etkinliğinize özel bir sahneye dönüştürülebilir. Yapay zekâ temalarını daha geniş bir kurguyla düşünüyorsanız <a href="/hizmetler/yapay-zeka-etkinlik-cozumleri/ai-photobooth-kirala">AI Photobooth</a> sayfasına da göz atabilirsiniz.</p>',
    '<p>Galerideki kırmızı-altın yılbaşı giydirmesi, robotun dönemsel bir konseptle nasıl görünebileceğini gösteren temsili bir görseldir. Yılbaşı etkinliğiniz için diğer seçenekleri <a href="/hizmetler/yilbasi-partisi-aktiviteleri">kurumsal yılbaşı partisi aktiviteleri</a> sayfasında bulabilirsiniz.</p>',
    '<h2>Sahadan: Turkcell Kıdem Ödülleri</h2>',
    `<p>9 Aralık 2026'da Küçükyalı Turkcell Plaza'da düzenlenen Turkcell Kıdem Ödülleri'nde RoboPhoto, Turkcell kimliğiyle giydirilmiş gövdesiyle alanda dolaştı ve misafirleri bulundukları yerde fotoğrafladı. Etkinliğin videosu ve ayrıntıları <a href="/projeler/${PROJECT}">proje sayfasında</a>.</p>`,
    '<h2>Hangi etkinlikler için uygun?</h2>',
    '<ul>',
    '<li>Ödül törenleri, galalar ve yılbaşı partileri</li>',
    '<li>Kokteyller ve karşılama / fuaye alanları</li>',
    '<li>Ürün lansmanları ve bayi toplantıları</li>',
    '<li>Misafirlerin masada ya da gruplar halinde kaldığı kurumsal etkinlikler</li>',
    '</ul>',
    '<h2>Katılımcı verisi ve KVKK</h2>',
    '<p>İsterseniz fotoğrafı QR ile almadan önce misafirden KVKK onaylı kısa bir form (ad, e-posta, telefon gibi) istenebilir. Toplanan veriler etkinlik sonrasında size iletilir; ayrıntılar için <a href="/hizmetler/data-capture-crm">veri toplama ve CRM</a> sayfasına bakın.</p>',
    '<h2>RoboPhoto kiralama</h2>',
    '<p>Etkinlik tarihi, şehir, mekân, süre ve tahmini misafir sayısını paylaşın. Robotun giydirmesini, çerçeve ya da yapay zekâ temasını ve alandaki dolaşım planını birlikte hazırlayalım. <a href="/iletisim?urun=RoboPhoto">RoboPhoto için teklif alın</a> veya diğer <a href="/hizmetler/photobooth-ve-fotograf-aktivasyonlari">fotoğraf aktivasyonlarına</a> göz atın.</p>',
].join('\n');

const content_en = [
    '<h2>What is RoboPhoto?</h2>',
    '<p>RoboPhoto is a robot photographer that roams the event space. With its ring light and screen it goes up to guests, offers them a photo, lets them pose on its screen and takes the shot. The photo prints instantly from the printer built into the robot\'s body, and the same shot reaches the guest\'s phone by QR code. Guests never have to walk to a fixed photo spot or queue.</p>',
    '<h2>How it works</h2>',
    '<ol>',
    '<li><strong>The robot approaches:</strong> A member of our crew steers RoboPhoto by remote control; the robot goes up to guests and offers them a photo.</li>',
    '<li><strong>Guests pose:</strong> They see themselves on the robot\'s screen, pose and the photo is taken.</li>',
    '<li><strong>The photo is finished:</strong> The shot gets a branded frame or an AI theme made for the event.</li>',
    '<li><strong>Print and QR:</strong> The photo prints from the printer on the robot and is sent to the phone by QR code.</li>',
    '</ol>',
    '<h2>The photo spot comes to the guest</h2>',
    '<p>A fixed <a href="/en/services/photobooth-and-photo-activations/photobooth-rental">photo booth</a> waits for guests to walk over. At galas, award ceremonies and cocktail receptions, though, guests stay at their tables or in conversation groups, and many never visit the booth. RoboPhoto removes that barrier: the robot goes to the guest, and the experience starts and ends where they are. A moving robot also draws attention on its own and becomes one of the moments people talk about.</p>',
    '<p>Because an operator is in control, the robot moves carefully through a crowd, stays back during stage, catering and speech moments, and is steered to the next table or group.</p>',
    '<h2>A branded robot, frame and AI theme</h2>',
    '<p>The robot\'s body is wrapped for your brand or event theme. The screen interface, photo frame and print design follow the same identity. Photos can be printed as classic shots in a branded frame or turned into a scene made for your event with AI. For a broader AI setup, see <a href="/en/services/ai-event-solutions/ai-photobooth">AI Photobooth</a>.</p>',
    '<p>The red-and-gold New Year wrap in the gallery is an illustration of how the robot can look with a seasonal concept.</p>',
    '<h2>From the field: Turkcell Seniority Awards</h2>',
    `<p>At the Turkcell Seniority Awards, held at Turkcell Plaza in Küçükyalı on 9 December 2026, RoboPhoto roamed the venue in a Turkcell-branded wrap and photographed guests where they were. The video and details are on the <a href="/en/projects/${PROJECT}">project page</a>.</p>`,
    '<h2>Which events is it suited to?</h2>',
    '<ul>',
    '<li>Award ceremonies, galas and New Year parties</li>',
    '<li>Cocktail receptions and welcome / foyer areas</li>',
    '<li>Product launches and dealer meetings</li>',
    '<li>Corporate events where guests stay at tables or in groups</li>',
    '</ul>',
    '<h2>Guest data and consent</h2>',
    '<p>If you wish, guests can be asked to fill in a short consent-based form (such as name, email and phone) before they receive their photo by QR. The collected data is handed over to you after the event.</p>',
    '<h2>RoboPhoto rental</h2>',
    '<p>Share the event date, city, venue, duration and expected number of guests. We will plan the robot\'s wrap, the frame or AI theme and its route through the venue with you. <a href="/en/contact">Request a RoboPhoto quote</a> or browse our other <a href="/en/services/photobooth-and-photo-activations">photo activations</a>.</p>',
].join('\n');

const specs = [
    { label: 'Çekim', value: 'Halka ışıklı, ekranlı robot fotoğrafçı' },
    { label: 'Hareket', value: 'Operatör kumandasıyla alanda dolaşır' },
    { label: 'Çıktı', value: 'Gövdedeki yazıcıdan anında baskı + QR' },
    { label: 'Kişiselleştirme', value: 'Gövde giydirmesi, markalı çerçeve, AI tema' },
    { label: 'Veri', value: 'İsteğe bağlı KVKK onaylı form' },
    { label: 'Uygun alan', value: 'Gala, ödül töreni, kokteyl, fuaye' },
];
const specs_en = [
    { label: 'Capture', value: 'Ring-lit robot photographer with a screen' },
    { label: 'Movement', value: 'Roams the venue, steered by an operator' },
    { label: 'Output', value: 'Instant print from its built-in printer + QR' },
    { label: 'Branding', value: 'Body wrap, branded frame, AI theme' },
    { label: 'Data', value: 'Optional consent-based form' },
    { label: 'Best for', value: 'Galas, award ceremonies, receptions, foyers' },
];

const data = {
    slug: SLUG,
    slug_en: SLUG_EN,
    title: 'RoboPhoto Kiralama: Gezen Robot Fotoğrafçı',
    title_en: 'RoboPhoto Rental: Roaming Robot Photographer',
    homeTitle: 'RoboPhoto',
    homeTitle_en: 'RoboPhoto',
    description: 'Etkinlik alanında dolaşan robot fotoğrafçı. RoboPhoto misafirlerin yanına gider, ekranından poz verdirip çeker; fotoğraf gövdesindeki yazıcıdan anında basılır, QR ile telefona da iner.',
    description_en: 'A robot photographer that roams your event. RoboPhoto goes up to guests, lets them pose on its screen and takes the shot; the photo prints instantly from its built-in printer and reaches their phone by QR.',
    metaTitle: 'RoboPhoto Kiralama | Gezen Robot Fotoğrafçı',
    metaTitle_en: 'RoboPhoto Rental | Roaming Robot Photographer',
    metaDescription: 'Misafirlerin yanına giden robot fotoğrafçı RoboPhoto: çeker, üzerindeki yazıcıdan anında basar, QR ile gönderir. Markalı giydirme ve AI tema seçeneği.',
    metaDescription_en: 'RoboPhoto, the robot photographer that goes to your guests: it shoots, prints instantly from its built-in printer and sends by QR. Branded wrap and AI themes.',
    metaKeywords: 'robophoto, robot fotoğrafçı, robot fotoğrafçı kiralama, gezen photobooth, mobil photobooth, robot photobooth, etkinlik robotu kiralama, roaming photo booth',
    metaKeywords_en: 'robophoto, robot photographer, robot photographer rental, roaming photo booth, mobile photo booth, robot photo booth, event robot rental',
    content,
    content_en,
    faq: JSON.stringify(faq),
    faq_en: JSON.stringify(faq_en),
    specs: JSON.stringify(specs),
    specs_en: JSON.stringify(specs_en),
    presentationPoints: 'Misafire giden robot fotoğrafçı\nOperatör kumandasıyla kontrollü hareket\nGövdedeki yazıcıdan anında baskı + QR\nMarkalı giydirme ve AI tema',
    accentText: 'fotoğraf aktivitesi',
    accentText_en: 'photo activation',
    video: VIDEO,
    image: COVER,
    ogImage: COVER,
    published: true,
    type: 'RENTAL' as const,
    outputType: 'print',
    dataCapture: true,
    size: 'medium',
    textColor: 'light',
    order: 8,
};

function checkLengths() {
    const issues: string[] = [];
    if (data.metaTitle.length > 60) issues.push(`metaTitle ${data.metaTitle.length}`);
    if (data.metaTitle_en.length > 60) issues.push(`metaTitle_en ${data.metaTitle_en.length}`);
    if (data.metaDescription.length > 160) issues.push(`metaDescription ${data.metaDescription.length}`);
    if (data.metaDescription_en.length > 160) issues.push(`metaDescription_en ${data.metaDescription_en.length}`);
    console.log('lengths', { metaTitle: data.metaTitle.length, metaTitle_en: data.metaTitle_en.length, metaDescription: data.metaDescription.length, metaDescription_en: data.metaDescription_en.length });
    if (issues.length) throw new Error(`Too long: ${issues.join(', ')}`);
}

async function rollback() {
    const service = await prisma.service.findFirst({ where: { slug: SLUG } });
    if (!service) { console.log('nothing to roll back'); return; }
    const project = await prisma.project.findUnique({ where: { slug: PROJECT } });
    if (project?.serviceIds) {
        const ids = (JSON.parse(project.serviceIds) as string[]).filter((id) => id !== service.id);
        await prisma.project.update({ where: { id: project.id }, data: { serviceIds: ids.length ? JSON.stringify(ids) : null } });
    }
    await prisma.service.delete({ where: { id: service.id } });
    console.log('rolled back', service.id);
}

async function main() {
    if (!/127\.0\.0\.1:15432/.test(process.env.DATABASE_URL || '')) throw new Error('DATABASE_URL must point at the Coolify tunnel (127.0.0.1:15432)');
    if (process.argv.includes('--rollback')) return rollback();
    checkLengths();

    const category = await prisma.serviceCategory.findUniqueOrThrow({ where: { slug: CATEGORY } });
    const existing = await prisma.service.findFirst({ where: { OR: [{ slug: SLUG }, { slug_en: SLUG_EN }] } });
    if (existing) { console.log(JSON.stringify({ status: 'existing-preserved', id: existing.id, slug: existing.slug })); return; }
    const project = await prisma.project.findUniqueOrThrow({ where: { slug: PROJECT } });

    if (!process.argv.includes('--apply')) {
        console.log(JSON.stringify({ ...data, content: `${content.length} chars`, content_en: `${content_en.length} chars` }, null, 2));
        console.log(`would link project ${PROJECT} (serviceIds now ${project.serviceIds ?? 'null'})`);
        return;
    }

    cloudinary.config({ cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
    const uploaded: Record<string, UploadApiResponse> = existsSync(UPLOADS) ? JSON.parse(readFileSync(UPLOADS, 'utf8')) : {};
    for (const name of ['robophoto-turkcell-plaza', 'robophoto-yilbasi-konsept']) {
        if (uploaded[name]) continue;
        uploaded[name] = await cloudinary.uploader.upload(`output/robophoto/${name}.jpg`, { folder: 'metasoftco/services/robophoto', public_id: `${name}-2026-12`, overwrite: false });
        writeFileSync(UPLOADS, JSON.stringify(uploaded, null, 2));
    }
    const gallery = [
        { url: uploaded['robophoto-turkcell-plaza'].secure_url, alt: 'Turkcell kimliğiyle giydirilmiş RoboPhoto, Küçükyalı Turkcell Plaza koridorunda' },
        { url: uploaded['robophoto-yilbasi-konsept'].secure_url, alt: 'Kırmızı-altın yılbaşı giydirmeli RoboPhoto, yılbaşı ağacının önünde — temsili konsept görsel' },
    ];

    const service = await prisma.$transaction(async (tx) => {
        for (const [name, im] of Object.entries(uploaded)) {
            await tx.media.upsert({
                where: { publicId: im.public_id },
                update: {},
                create: { url: im.secure_url, publicId: im.public_id, fileName: `${name}.jpg`, fileType: 'image/jpeg', fileSize: im.bytes, folder: 'metasoftco/services/robophoto' },
            });
        }
        const created = await tx.service.create({ data: { ...data, categoryId: category.id, gallery: JSON.stringify(gallery) } });
        const ids: string[] = project.serviceIds ? JSON.parse(project.serviceIds) : [];
        if (!ids.includes(created.id)) {
            await tx.project.update({ where: { id: project.id }, data: { serviceIds: JSON.stringify([...ids, created.id]) } });
        }
        return created;
    });

    const receipt = {
        id: service.id,
        tr: `https://www.metasoftco.com${TR_PATH}`,
        en: `https://www.metasoftco.com${EN_PATH}`,
        editor: `https://www.metasoftco.com/editpanel/services/${service.id}/edit`,
        gallery: gallery.map((g) => g.url),
    };
    writeFileSync('output/robophoto/receipt.json', JSON.stringify(receipt, null, 2));
    console.log(JSON.stringify(receipt, null, 2));
}

main().catch((e) => { console.error(e.message); process.exitCode = 1; }).finally(() => prisma.$disconnect());
