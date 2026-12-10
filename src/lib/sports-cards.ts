/**
 * Oyuncu kartı aktivasyonu sayfaları (/hizmetler/<spor>-karti-aktivasyonu),
 * Aralık 2026. Üç sayfa da aynı ürünü anlatır; tema ve hitap sporuna göre
 * değişir. Her giriş src/app/(site)/hizmetler/_sports-card/SportsCardPage.tsx
 * ile çizilir ve her sporun kendi ince page.tsx dosyası vardır, böylece rota
 * statik kalır ve [category] dinamik rotasıyla çakışmaz.
 *
 * Kurallar: rakamlar yalnızca kullanıcıdan gelen bilgilerdir — kart ölçüsü
 * 85 x 54 mm (standart kredi kartı boyutu), kapasite saatte 80-90 kişi, çift
 * taraflı baskı ve NFC talep üzerine. Kart adedi ve bütçe katılımcı sayısına
 * göre teklifte belirlenir; sayfada fiyat yazılmaz. Malzeme ve kalınlık
 * bilgisi henüz verilmediği için hiçbir yerde iddia edilmez. Müşteriye özel
 * tekliflerdeki müşteri adı ve senaryo bu sayfalara taşınmaz.
 */

export interface SportsCard {
    slug: string;
    /** H1 ve breadcrumb. */
    h1: string;
    /** Sporun kısa adı; başlıkta ve ilgili sayfa kartlarında. */
    sport: string;
    /** Kartın ürün adı; teklif formuna ve galeri etiketlerine gider. */
    productName: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    /** İlk paragraf: ne olduğu ve kimin için olduğu. */
    lede: string;
    /** Kahraman bölümündeki kısa vurgu. */
    promise: string;
    /** Görseller sonradan eklenecek; yokken bileşen yer tutucu çizer. */
    image?: { url: string; alt: string };
    angleTitle: string;
    angle: { title: string; body: string }[];
    frontBack: { front: string[]; back: string[] };
    flowTitle: string;
    flow: { title: string; copy: string }[];
    /** Hangi etkinliklerde kurgulanır. */
    fits: string[];
    faq: { q: string; a: string }[];
}

/** Kullanıcının verdiği ürün bilgileri; üç sayfada da aynı. */
export const CARD_SIZE = "85 x 54 mm, standart kredi kartı boyutu.";
export const CARD_CAPACITY = "Saatte ortalama 80-90 kişi.";
export const CARD_PRINT = "Tek taraflı baskı standart; çift taraflı baskı talep üzerine.";
export const CARD_NFC = "Talep üzerine NFC okuyuculu üretilir.";
export const CARD_VOLUME = "Kart adedi ve bütçe katılımcı sayısına göre teklifte belirlenir.";

const OPS_POWER = "Tek bir standart 220V priz; internet kendi 5G altyapımızla gelir.";
const OPS_SETUP = "Etkinlikten 1 gün önce ya da etkinlik günü 3-4 saat önce; cihaz başına ortalama 30-40 dakika.";
const OPS_CREW = "Etkinlik boyunca alanda en az 2 teknik personel.";

/** NFC anlatımı: tek dokunuş katılımcıya özel mikro sayfayı açar. */
export const NFC_STORY = {
    title: "Karta dokunun, marka dünyanız açılsın",
    body:
        "Talep ederseniz kartları NFC okuyuculu üretiyoruz. Katılımcı kartı telefonuna okuttuğunda, o kişi için hazırlanan küçük bir sayfa açılır: markanızın web sitesi, Instagram hesabı, mobil uygulamanızın indirme bağlantısı ve kendi fotoğrafının dijital hâli aynı yerde durur. Bağlantıları etkinlikten sonra da değiştirebildiğimiz için kart, cüzdanda kaldığı sürece markanıza açılan bir kapı olmaya devam eder.",
    items: [
        { title: "Tek dokunuş, tek sayfa", body: "NFC etiketi tek bir adres taşır; o adres katılımcıya özel mikro sayfadır. Bütün bağlantılar orada toplanır, kullanıcı uygulama indirmek zorunda kalmaz." },
        { title: "Fotoğrafı da orada", body: "Kartın basılı hâli cüzdana girer, dijital hâli mikro sayfada durur; katılımcı istediği zaman indirip paylaşır." },
        { title: "Sonradan güncellenebilir", body: "Kampanya bittiğinde ya da uygulamanız güncellendiğinde kartı değiştirmeye gerek yoktur; mikro sayfanın içeriğini biz güncelleriz." },
    ],
};

export const sportsCards: SportsCard[] = [
    {
        slug: "futbolcu-karti-aktivasyonu",
        h1: "Futbolcu Kartı Aktivasyonu",
        sport: "Futbol",
        productName: "Futbolcu Kartı",
        metaTitle: "Futbolcu Kartı Aktivasyonu | Etkinlik İçin Oyuncu Kartı Baskısı | MetasoftCo",
        metaDescription:
            "Katılımcının fotoğrafı kredi kartı boyutunda futbolcu kartına dönüşür ve anında basılır. Saatte 80-90 kişi, markaya özel tasarım, talep üzerine çift taraflı ve NFC'li kart.",
        keywords: [
            "futbolcu kartı aktivasyonu",
            "futbolcu kartı baskısı",
            "etkinlik oyuncu kartı",
            "nfc'li futbolcu kartı",
            "taraftar etkinliği aktivasyonu",
            "sponsorluk aktivasyonu futbol",
        ],
        lede:
            "Futbolcu Kartı Aktivasyonu, katılımcının fotoğrafını kredi kartı boyutunda bir futbolcu kartına dönüştürüp alanda basan bir fotoğraf deneyimidir. Maç günü taraftar alanları, sponsorluk aktivasyonları, futbol okulları ve kurumsal turnuvalar için; katılımcıya cüzdanında taşıyacağı bir hatıra bırakmak isteyen markalar için kuruyoruz.",
        promise: "Fotoğrafını çektir, kendi futbolcu kartınla ayrıl.",
        angleTitle: "Neden futbolcu kartı?",
        angle: [
            {
                title: "Herkesin çocukluğunda bir kart albümü vardı",
                body: "Oyuncu kartı açıklama gerektirmeyen bir nesnedir; katılımcı ne olduğunu anında anlar ve kuyruğa kendi isteğiyle girer. Deneyimi anlatmak için standa personel koymanız gerekmez.",
            },
            {
                title: "Cüzdana giren tek hatıra",
                body: "Kredi kartı boyutunda olduğu için poşete, çantaya ya da çekmeceye değil cüzdana girer. Etkinlikten aylar sonra da yanında taşınan, atılmayan bir marka teması olur.",
            },
            {
                title: "İsim, mevki, forma numarası katılımcının",
                body: "Kart üzerindeki ad, mevki, forma numarası ve takım bilgisi katılımcının kendi verdiği bilgilerle doldurulur. Kendi adını markalı bir kartta görmek, paylaşılan kareyi kendiliğinden üretir.",
            },
        ],
        frontBack: {
            front: [
                "Katılımcının fotoğrafı, forma ve sahne markanızın tasarımıyla",
                "Ad, mevki ve forma numarası",
                "Marka logosu ve kampanya görseli",
            ],
            back: [
                "İstatistik alanları: mevki, ayak, boy, favori takım",
                "Kampanya mesajı, QR kod ya da katılım koşulları",
                "NFC etiketi seçildiğinde dokunma alanı",
            ],
        },
        flowTitle: "Sahada nasıl ilerler?",
        flow: [
            { title: "Bilgi girişi", copy: "Katılımcı dokunmatik ekranda adını, mevkisini ve forma numarasını girer; istediği kart tasarımını seçer." },
            { title: "Çekim", copy: "Fotoğrafı istasyonda çekilir; yazılım kareyi kart kurgusuna yerleştirir ve ekranda önizleme gösterir." },
            { title: "Baskı", copy: "Kart 85 x 54 mm boyutunda basılır ve katılımcıya elden verilir." },
            { title: "Dijital teslim", copy: "Kartın dijital hâli QR kod ile telefona iner; NFC seçildiyse aynı içerik karta dokunarak da açılır." },
        ],
        fits: [
            "Maç günü taraftar alanları ve stadyum çevresi aktivasyonları",
            "Futbol kulübü ve lig sponsorluklarının saha etkinlikleri",
            "Futbol okulları, altyapı tanıtımları ve yaz kampları",
            "Kurumsal futbol turnuvaları ve bayi spor günleri",
            "Fuar ve AVM aktivasyonlarında spor temalı stantlar",
        ],
        faq: [
            {
                q: "Futbolcu kartı aktivasyonu nedir?",
                a: "Katılımcının fotoğrafının çekilip, adı ve mevkisiyle birlikte kredi kartı boyutunda bir futbolcu kartına dönüştürülerek alanda basıldığı bir etkinlik aktivitesidir. Kartın dijital hâli QR kod ile telefona da iner.",
            },
            {
                q: "Kart hangi ölçüde basılıyor?",
                a: "Kartlar 85 x 54 mm, yani standart kredi kartı boyutunda basılır. Bu ölçü kartın cüzdanda taşınabilmesi için seçilmiştir.",
            },
            {
                q: "Kartın arka yüzü de basılabiliyor mu?",
                a: "Evet. Tek taraflı baskı standarttır; çift taraflı baskıyı talep üzerine yapıyoruz. Arka yüz genelde istatistik alanları, kampanya mesajı ya da katılım koşulları için kullanılır.",
            },
            {
                q: "NFC'li kart ne işe yarıyor?",
                a: "Talep üzerine kartları NFC okuyuculu üretiyoruz. Katılımcı kartı telefonuna okuttuğunda kendisi için hazırlanan bir mikro sayfa açılır; markanızın web sitesi, Instagram hesabı, mobil uygulamanızın indirme bağlantısı ve fotoğrafının dijital hâli bu sayfada toplanır.",
            },
            {
                q: "Saatte kaç kişiye yetişiyor?",
                a: "Tek istasyon saatte ortalama 80-90 kişiye hizmet verir. Katılımcı sayısı yüksek etkinliklerde istasyon sayısını artırarak akışı planlıyoruz.",
            },
            {
                q: "Kaç kart basılacağını nasıl belirliyoruz?",
                a: "Kart adedi ve bütçe katılımcı sayısına göre belirlenir. Etkinlik tarihini, şehri, süresini ve tahmini katılımcı sayısını paylaşmanız yeterli; kart adedi, istasyon sayısı ve ekip kapsamı teklifte netleşir.",
            },
            {
                q: "Kart tasarımını kim hazırlıyor?",
                a: "Kart çerçevesi, forma ve arka plan kurgusu, karşılama ekranı ve kiosk kaplaması markanızın kimliğine göre ekibimiz tarafından hazırlanır ve onayınıza sunulur.",
            },
        ],
    },
    {
        slug: "basketbolcu-karti-aktivasyonu",
        h1: "Basketbolcu Kartı Aktivasyonu",
        sport: "Basketbol",
        productName: "Basketbolcu Kartı",
        metaTitle: "Basketbolcu Kartı Aktivasyonu | Etkinlik İçin Oyuncu Kartı Baskısı | MetasoftCo",
        metaDescription:
            "Katılımcının fotoğrafı kredi kartı boyutunda basketbolcu kartına dönüşür ve anında basılır. Saatte 80-90 kişi, markaya özel tasarım, talep üzerine çift taraflı ve NFC'li kart.",
        keywords: [
            "basketbolcu kartı aktivasyonu",
            "basketbolcu kartı baskısı",
            "etkinlik oyuncu kartı",
            "nfc'li basketbolcu kartı",
            "basketbol sponsorluk aktivasyonu",
            "spor etkinliği fotoğraf aktivitesi",
        ],
        lede:
            "Basketbolcu Kartı Aktivasyonu, katılımcının fotoğrafını kredi kartı boyutunda bir basketbolcu kartına dönüştürüp alanda basan bir fotoğraf deneyimidir. Maç günü salon aktivasyonları, basketbol okulları, 3x3 turnuvaları ve kurumsal spor günleri için; katılımcıya cüzdanında taşıyacağı bir hatıra bırakmak isteyen markalar için kuruyoruz.",
        promise: "Fotoğrafını çektir, kendi basketbolcu kartınla ayrıl.",
        angleTitle: "Neden basketbolcu kartı?",
        angle: [
            {
                title: "Koleksiyon kartı kültürü basketbolda güçlü",
                body: "Oyuncu kartı basketbol izleyicisinin alışkın olduğu bir nesnedir; katılımcı ne olduğunu anında anlar ve kuyruğa kendi isteğiyle girer. Deneyimi anlatmak için ayrıca uğraşmanız gerekmez.",
            },
            {
                title: "Cüzdana giren tek hatıra",
                body: "Kredi kartı boyutunda olduğu için çantada kaybolmaz, cüzdana girer. Etkinlikten aylar sonra da yanında taşınan, atılmayan bir marka teması olur.",
            },
            {
                title: "İsim, mevki, forma numarası katılımcının",
                body: "Kart üzerindeki ad, mevki, forma numarası ve takım bilgisi katılımcının kendi verdiği bilgilerle doldurulur. Kendi adını markalı bir kartta görmek, paylaşılan kareyi kendiliğinden üretir.",
            },
        ],
        frontBack: {
            front: [
                "Katılımcının fotoğrafı, forma ve parke sahnesi markanızın tasarımıyla",
                "Ad, mevki ve forma numarası",
                "Marka logosu ve kampanya görseli",
            ],
            back: [
                "İstatistik alanları: mevki, boy, favori takım, favori oyuncu",
                "Kampanya mesajı, QR kod ya da katılım koşulları",
                "NFC etiketi seçildiğinde dokunma alanı",
            ],
        },
        flowTitle: "Sahada nasıl ilerler?",
        flow: [
            { title: "Bilgi girişi", copy: "Katılımcı dokunmatik ekranda adını, mevkisini ve forma numarasını girer; istediği kart tasarımını seçer." },
            { title: "Çekim", copy: "Fotoğrafı istasyonda çekilir; yazılım kareyi kart kurgusuna yerleştirir ve ekranda önizleme gösterir." },
            { title: "Baskı", copy: "Kart 85 x 54 mm boyutunda basılır ve katılımcıya elden verilir." },
            { title: "Dijital teslim", copy: "Kartın dijital hâli QR kod ile telefona iner; NFC seçildiyse aynı içerik karta dokunarak da açılır." },
        ],
        fits: [
            "Maç günü salon içi ve salon çevresi taraftar alanları",
            "Basketbol kulübü ve lig sponsorluklarının saha etkinlikleri",
            "Basketbol okulları, altyapı tanıtımları ve yaz kampları",
            "3x3 turnuvaları ve sokak basketbolu etkinlikleri",
            "Kurumsal spor günleri ve bayi turnuvaları",
        ],
        faq: [
            {
                q: "Basketbolcu kartı aktivasyonu nedir?",
                a: "Katılımcının fotoğrafının çekilip, adı ve mevkisiyle birlikte kredi kartı boyutunda bir basketbolcu kartına dönüştürülerek alanda basıldığı bir etkinlik aktivitesidir. Kartın dijital hâli QR kod ile telefona da iner.",
            },
            {
                q: "Kart hangi ölçüde basılıyor?",
                a: "Kartlar 85 x 54 mm, yani standart kredi kartı boyutunda basılır. Bu ölçü kartın cüzdanda taşınabilmesi için seçilmiştir.",
            },
            {
                q: "Kartın arka yüzü de basılabiliyor mu?",
                a: "Evet. Tek taraflı baskı standarttır; çift taraflı baskıyı talep üzerine yapıyoruz. Arka yüz genelde istatistik alanları, kampanya mesajı ya da katılım koşulları için kullanılır.",
            },
            {
                q: "NFC'li kart ne işe yarıyor?",
                a: "Talep üzerine kartları NFC okuyuculu üretiyoruz. Katılımcı kartı telefonuna okuttuğunda kendisi için hazırlanan bir mikro sayfa açılır; markanızın web sitesi, Instagram hesabı, mobil uygulamanızın indirme bağlantısı ve fotoğrafının dijital hâli bu sayfada toplanır.",
            },
            {
                q: "Saatte kaç kişiye yetişiyor?",
                a: "Tek istasyon saatte ortalama 80-90 kişiye hizmet verir. Katılımcı sayısı yüksek etkinliklerde istasyon sayısını artırarak akışı planlıyoruz.",
            },
            {
                q: "Kaç kart basılacağını nasıl belirliyoruz?",
                a: "Kart adedi ve bütçe katılımcı sayısına göre belirlenir. Etkinlik tarihini, şehri, süresini ve tahmini katılımcı sayısını paylaşmanız yeterli; kart adedi, istasyon sayısı ve ekip kapsamı teklifte netleşir.",
            },
            {
                q: "Kart tasarımını kim hazırlıyor?",
                a: "Kart çerçevesi, forma ve arka plan kurgusu, karşılama ekranı ve kiosk kaplaması markanızın kimliğine göre ekibimiz tarafından hazırlanır ve onayınıza sunulur.",
            },
        ],
    },
    {
        slug: "voleybolcu-karti-aktivasyonu",
        h1: "Voleybolcu Kartı Aktivasyonu",
        sport: "Voleybol",
        productName: "Voleybolcu Kartı",
        metaTitle: "Voleybolcu Kartı Aktivasyonu | Etkinlik İçin Oyuncu Kartı Baskısı | MetasoftCo",
        metaDescription:
            "Katılımcının fotoğrafı kredi kartı boyutunda voleybolcu kartına dönüşür ve anında basılır. Saatte 80-90 kişi, markaya özel tasarım, talep üzerine çift taraflı ve NFC'li kart.",
        keywords: [
            "voleybolcu kartı aktivasyonu",
            "voleybolcu kartı baskısı",
            "etkinlik oyuncu kartı",
            "nfc'li voleybolcu kartı",
            "voleybol sponsorluk aktivasyonu",
            "spor etkinliği fotoğraf aktivitesi",
        ],
        lede:
            "Voleybolcu Kartı Aktivasyonu, katılımcının fotoğrafını kredi kartı boyutunda bir voleybolcu kartına dönüştürüp alanda basan bir fotoğraf deneyimidir. Maç günü salon aktivasyonları, voleybol okulları, plaj voleybolu turnuvaları ve kurumsal spor günleri için; katılımcıya cüzdanında taşıyacağı bir hatıra bırakmak isteyen markalar için kuruyoruz.",
        promise: "Fotoğrafını çektir, kendi voleybolcu kartınla ayrıl.",
        angleTitle: "Neden voleybolcu kartı?",
        angle: [
            {
                title: "Taraftarı kalabalık, aktivasyonu az bir spor",
                body: "Voleybolun Türkiye'deki izleyici kitlesi büyük, ancak saha aktivasyonu futbol kadar doymuş değil. Katılımcı kendi voleybolcu kartını ilk kez burada görür; bu da deneyimi akılda kalıcı yapar.",
            },
            {
                title: "Cüzdana giren tek hatıra",
                body: "Kredi kartı boyutunda olduğu için çantada kaybolmaz, cüzdana girer. Etkinlikten aylar sonra da yanında taşınan, atılmayan bir marka teması olur.",
            },
            {
                title: "İsim, mevki, forma numarası katılımcının",
                body: "Kart üzerindeki ad, mevki, forma numarası ve takım bilgisi katılımcının kendi verdiği bilgilerle doldurulur. Kendi adını markalı bir kartta görmek, paylaşılan kareyi kendiliğinden üretir.",
            },
        ],
        frontBack: {
            front: [
                "Katılımcının fotoğrafı, forma ve saha sahnesi markanızın tasarımıyla",
                "Ad, mevki ve forma numarası",
                "Marka logosu ve kampanya görseli",
            ],
            back: [
                "İstatistik alanları: mevki, boy, favori takım, favori oyuncu",
                "Kampanya mesajı, QR kod ya da katılım koşulları",
                "NFC etiketi seçildiğinde dokunma alanı",
            ],
        },
        flowTitle: "Sahada nasıl ilerler?",
        flow: [
            { title: "Bilgi girişi", copy: "Katılımcı dokunmatik ekranda adını, mevkisini ve forma numarasını girer; istediği kart tasarımını seçer." },
            { title: "Çekim", copy: "Fotoğrafı istasyonda çekilir; yazılım kareyi kart kurgusuna yerleştirir ve ekranda önizleme gösterir." },
            { title: "Baskı", copy: "Kart 85 x 54 mm boyutunda basılır ve katılımcıya elden verilir." },
            { title: "Dijital teslim", copy: "Kartın dijital hâli QR kod ile telefona iner; NFC seçildiyse aynı içerik karta dokunarak da açılır." },
        ],
        fits: [
            "Maç günü salon içi ve salon çevresi taraftar alanları",
            "Voleybol kulübü ve lig sponsorluklarının saha etkinlikleri",
            "Voleybol okulları, altyapı tanıtımları ve yaz kampları",
            "Plaj voleybolu turnuvaları ve sahil etkinlikleri",
            "Kurumsal spor günleri ve bayi turnuvaları",
        ],
        faq: [
            {
                q: "Voleybolcu kartı aktivasyonu nedir?",
                a: "Katılımcının fotoğrafının çekilip, adı ve mevkisiyle birlikte kredi kartı boyutunda bir voleybolcu kartına dönüştürülerek alanda basıldığı bir etkinlik aktivitesidir. Kartın dijital hâli QR kod ile telefona da iner.",
            },
            {
                q: "Kart hangi ölçüde basılıyor?",
                a: "Kartlar 85 x 54 mm, yani standart kredi kartı boyutunda basılır. Bu ölçü kartın cüzdanda taşınabilmesi için seçilmiştir.",
            },
            {
                q: "Kartın arka yüzü de basılabiliyor mu?",
                a: "Evet. Tek taraflı baskı standarttır; çift taraflı baskıyı talep üzerine yapıyoruz. Arka yüz genelde istatistik alanları, kampanya mesajı ya da katılım koşulları için kullanılır.",
            },
            {
                q: "NFC'li kart ne işe yarıyor?",
                a: "Talep üzerine kartları NFC okuyuculu üretiyoruz. Katılımcı kartı telefonuna okuttuğunda kendisi için hazırlanan bir mikro sayfa açılır; markanızın web sitesi, Instagram hesabı, mobil uygulamanızın indirme bağlantısı ve fotoğrafının dijital hâli bu sayfada toplanır.",
            },
            {
                q: "Saatte kaç kişiye yetişiyor?",
                a: "Tek istasyon saatte ortalama 80-90 kişiye hizmet verir. Katılımcı sayısı yüksek etkinliklerde istasyon sayısını artırarak akışı planlıyoruz.",
            },
            {
                q: "Kaç kart basılacağını nasıl belirliyoruz?",
                a: "Kart adedi ve bütçe katılımcı sayısına göre belirlenir. Etkinlik tarihini, şehri, süresini ve tahmini katılımcı sayısını paylaşmanız yeterli; kart adedi, istasyon sayısı ve ekip kapsamı teklifte netleşir.",
            },
            {
                q: "Kart tasarımını kim hazırlıyor?",
                a: "Kart çerçevesi, forma ve arka plan kurgusu, karşılama ekranı ve kiosk kaplaması markanızın kimliğine göre ekibimiz tarafından hazırlanır ve onayınıza sunulur.",
            },
        ],
    },
];

/** Üç sayfada da aynı olan operasyon bilgileri. */
export const cardFacts = [
    { term: "Kart ölçüsü", value: CARD_SIZE },
    { term: "Baskı", value: CARD_PRINT },
    { term: "NFC", value: CARD_NFC },
    { term: "Kapasite", value: CARD_CAPACITY },
    { term: "Kart adedi", value: CARD_VOLUME },
    { term: "Enerji ve internet", value: OPS_POWER },
    { term: "Kurulum", value: OPS_SETUP },
    { term: "Saha ekibi", value: OPS_CREW },
];

export function getSportsCard(slug: string) {
    return sportsCards.find((card) => card.slug === slug);
}
