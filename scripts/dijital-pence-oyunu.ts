/** Create once; subsequent runs preserve all editor changes. Dry-run by default. */
import 'dotenv/config';
import { prisma } from '../src/lib/db';
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary';
import { writeFileSync } from 'node:fs';

const slug = 'dijital-pence-oyunu';
const categorySlug = 'interaktif-etkinlik-aktiviteleri';
const faq = [
 {q:'Dijital pençe oyunu nedir?',a:'Dijital pençe oyunu, klasik oyuncak yakalama makinesinin TV ekranında oynanan iki boyutlu versiyonudur. Katılımcı fiziksel joystick veya kendi telefonu ile ekrandaki pençeyi yönlendirir; sanal kutudaki hediye ya da marka ürününü yakalamaya çalışır.'},
 {q:'Fiziksel bir oyuncak yakalama makinesi gerekiyor mu?',a:'Hayır. Pençe, hediyeler ve oyun alanı ekranda gösterilir. Joystick seçeneğinde yalnızca kontrol kolu ve buton fiziksel olarak bulunur; oyuncaklarla dolu bir makine kabini kurulmaz.'},
 {q:'Telefonla hediye yakalama oyunu nasıl oynanır?',a:'Katılımcı telefonundaki kontrol arayüzüyle büyük ekrandaki pençeyi hareket ettirir ve yakalama komutunu verir. Telefonun oyuna bağlanma yöntemi ve ağ altyapısı etkinlik alanına göre planlanır.'},
 {q:'Joystick ve telefon seçenekleri birlikte sunulabilir mi?',a:'Evet. Aynı etkinlik için iki kontrol seçeneği planlanabilir. Oyuncu sırası ve aktif kontrol yöntemi oyun akışında belirlenir; eşzamanlı kontrol yerine her tur için bir katılımcının kontrolü esas alınır.'},
 {q:'Ayıcık yerine markamızın ürünü kullanılabilir mi?',a:'Evet. Sanal kutuda markanın ürün ambalajları, hediye kutuları veya kampanyaya özel nesneler gösterilebilir. Oyun ekranı, renkler ve sonuç mesajları marka kimliğine göre tasarlanır.'},
 {q:'Yakalanan hediye fiziksel olarak nasıl teslim edilir?',a:'Ekrandaki yakalama dijitaldir. Fiziksel ödül verilecekse ödül stoğu, kazanma koşulları ve görevli tarafından teslim süreci etkinlik öncesinde belirlenir. Ekran veya kontrol standı otomatik ürün dağıtan bir makine değildir.'},
 {q:'Dijital pençe oyunu hangi etkinliklerde kullanılır?',a:'Fuar standları, AVM etkinlikleri, ürün lansmanları, bayi toplantıları ve kurumsal etkinlikler için kurgulanabilir. Oyun nesneleri ve ödül senaryosu etkinliğin hedef kitlesine göre seçilir.'},
 {q:'Dijital pençe oyunu kiralama fiyatı nasıl belirlenir?',a:'Teklif; etkinlik süresi ve konumu, ekran ihtiyacı, joystick veya telefon seçimi, marka uyarlaması ve saha operasyonu kapsamına göre hazırlanır. Fiziksel hediyelerin temini ve teslim sorumluluğu ayrıca netleştirilir.'},
];
const content = `<h2>Dijital hediye yakalama oyunu nedir?</h2>
<p>Dijital pençe oyunu (digital claw machine), klasik ayıcık yakalama deneyimini büyük bir TV ekranında iki boyutlu oyuna dönüştüren etkinlik aktivasyonudur. Katılımcı ekrandaki pençeyi yönlendirir, hedefini seçer ve sanal kutudan hediye ya da marka ürünü yakalamaya çalışır. Fiziksel oyuncak makinesi yerine ekran, oyun yazılımı ve seçilen kontrol arayüzü kullanılır.</p>
<h2>Fiziksel joystick ile pençe oyunu</h2>
<p>Katılımcı ekranın önündeki kontrol standına gelir. Gerçek joystick ile dijital pençenin konumunu ayarlar, butonla yakalama hareketini başlatır. Kolu hareket ettirmenin dokunsal hissi korunurken pençe ve hediyeler tamamen ekranda görünür. Bu seçenek, belirgin bir oyun noktası ve sırayla katılım istenen fuar standları için uygundur.</p>
<h2>Telefonla kontrol edilen hediye yakalama oyunu</h2>
<p>Katılımcının kendi telefonu oyun kumandasına dönüşür. Telefonda açılan kontrol arayüzü, TV ekranındaki pençeyi yönlendirir ve yakalama komutunu iletir. Ayrı bir joystick standı kullanılmadan oyun deneyimi sunulabilir. Bağlantı yöntemi, cihaz uyumluluğu ve etkinlik alanındaki ağ koşulları kurulum planında değerlendirilir.</p>
<h2>Markaya özel ürün yakalama oyunu</h2>
<p>Oyundaki ayıcıkların yerine ürün ambalajınız, hediye kutularınız veya kampanyanıza özel nesneler yerleştirilebilir. Katılımcı, büyük ekranda gördüğü markalı ürünü yakalamaya çalışır. Arka plan, pençe görünümü, yönlendirmeler ve sonuç ekranı marka kimliğiyle birlikte tasarlanır.</p>
<ul><li>Ürün lansmanı: yeni ürünün ambalajını oyunun hedef nesnesine dönüştürün.</li><li>Fuar standı: ziyaretçilere kısa, anlaşılır ve izlenebilir bir oyun deneyimi sunun.</li><li>AVM aktivasyonu: kampanya temasına uygun dijital hediye kutuları kullanın.</li><li>Kurumsal etkinlik: etkinliğe özel nesneler ve ödül mesajlarıyla katılımı destekleyin.</li></ul>
<h2>Katılımcı deneyimi nasıl ilerler?</h2>
<ol><li>Katılımcı oyun noktasına gelir ve seçilen kontrol yöntemini kullanır.</li><li>Joystick veya telefonla pençeyi hedef nesnenin üzerine taşır.</li><li>Yakalama komutunu vererek dijital pençeyi indirir.</li><li>Oyun sonucu ekranda görünür. Ödüllü kurguda teslim, önceden belirlenen kurallarla görevli tarafından yapılır.</li></ol>
<h2>Dijital yakalama ve fiziksel hediye teslimi</h2>
<p>Oyun içinde bir ürünün yakalanması, ekrandan gerçek bir ürün çıkması anlamına gelmez. Fiziksel hediye sunulacaksa kazanma koşulları, ödül adetleri, stok takibi ve teslim noktası marka ile birlikte planlanır. Ödülsüz bir deneyim veya kampanyaya bağlı hediye akışı da kurgulanabilir.</p>
<h2>Kurulum için neler planlanır?</h2>
<p>Ekranın boyutu ve konumu, kontrol standı ihtiyacı, oyun bilgisayarı, elektrik erişimi ve katılımcı sırası alan planıyla birlikte değerlendirilir. Telefonla kontrol seçeneğinde ağ bağlantısı ayrıca ele alınır. Süre, deneme hakkı, zorluk ve sonuç mesajları etkinliğin akışına göre belirlenir; kesin donanım ve operasyon kapsamı teklifte açıklanır.</p>
<p>Bu sayfadaki görseller, yapay zekâ ile hazırlanmış temsili etkinlik kurulumlarıdır. Tamamlanmış bir müşteri projesinin fotoğrafları değildir.</p>
<h2>Dijital pençe oyunu kiralama ve teklif</h2>
<p>Etkinlik tarihinizi, şehrinizi, alan bilgilerinizi, tercih ettiğiniz kontrol yöntemini ve kullanmak istediğiniz ürün görsellerini paylaşın. Ekran, marka uyarlaması ve operasyon ihtiyaçlarını birlikte netleştirelim. <a href="/iletisim">Etkinliğiniz için teklif alın</a> veya diğer <a href="/hizmetler/interaktif-etkinlik-aktiviteleri">interaktif etkinlik oyunlarını inceleyin</a>.</p>`;

async function main(){
 if (/supabase/i.test(process.env.DATABASE_URL || '')) throw new Error('Use the current project database.');
 const category = await prisma.serviceCategory.findUniqueOrThrow({where:{slug:categorySlug}});
 const existing = await prisma.service.findFirst({where:{slug,categoryId:category.id}});
 if(existing){console.log(JSON.stringify({status:'already-exists-preserved',id:existing.id,url:`/hizmetler/${categorySlug}/${slug}`}));return;}
 const data = {
  title:'Dijital Pençe Oyunu: Hediye Yakalama Aktivasyonu',homeTitle:'Dijital Pençe Oyunu',slug,
  description:'Klasik ayıcık yakalama heyecanı, TV ekranında iki boyutlu bir oyuna dönüşüyor. Katılımcılar fiziksel joystick veya kendi telefonlarıyla pençeyi yönlendirerek hediye kutularını ve markanızın ürünlerini yakalamaya çalışıyor.',
  metaTitle:'Dijital Pençe Oyunu | Joystick ve Telefonla Hediye Yakalama',
  metaDescription:'Etkinlikler için dijital pençe oyunu: TV ekranında joystick veya telefonla hediye yakalama. Markaya özel ürünler, fuar ve AVM aktivasyonları için teklif alın.',
  metaKeywords:'dijital pençe oyunu, dijital hediye yakalama oyunu, sanal oyuncak yakalama makinesi, joystick etkinlik oyunu, telefonla kontrol edilen oyun, markaya özel oyun, digital claw machine',
  content,faq:JSON.stringify(faq),
  specs:JSON.stringify([{label:'Kontrol seçenekleri',value:'Fiziksel joystick veya katılımcının telefonu'},{label:'Oyun alanı',value:'TV ekranında iki boyutlu dijital sahne'},{label:'Hedef nesneler',value:'Hediye kutusu, ayıcık veya marka ürünü'},{label:'Ödül teslimi',value:'Ödüllü kurguda görevli tarafından, belirlenen koşullarla'},{label:'Marka uyarlaması',value:'Ürün görselleri, renkler ve sonuç mesajları'},{label:'Kurulum kapsamı',value:'Etkinlik alanı ve seçilen kontrol yöntemine göre planlanır'}]),
  type:'RENTAL',outputType:'none',dataCapture:false,published:true,categoryId:category.id,
  accentText:'Hedefle. Yakala. Heyecanı paylaş.',bgColor:'#171A35',textColor:'light',
  presentationPoints:'TV ekranında iki boyutlu hediye yakalama oyunu\nFiziksel joystick veya telefonla kontrol\nMarkaya özel ürünler ve hediye kutuları\nEtkinliğe göre planlanan ödül akışı',
 };
 if(!process.argv.includes('--apply')){console.log(JSON.stringify(data,null,2));return;}
 cloudinary.config({cloud_name:process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
 const images: UploadApiResponse[]=[];
 for(const name of ['joystick','telefon']){
  const result=await cloudinary.uploader.upload(`public/images/dijital-pence-oyunu/${name}.webp`,{folder:'metasoftco/services/dijital-pence-oyunu',public_id:`${name}-2026-11`,overwrite:false});
  images.push(result);
 }
 const gallery=images.map((im,i)=>({url:im.secure_url,alt:i===0?'Fiziksel joystick ile TV ekranında dijital pençe oyunu — temsili etkinlik kurulumu':'Telefonla kontrol edilen dijital hediye yakalama oyunu — temsili etkinlik kurulumu'}));
 const service=await prisma.$transaction(async tx=>{
  for(const im of images) await tx.media.upsert({where:{publicId:im.public_id},update:{},create:{url:im.secure_url,publicId:im.public_id,fileName:im.original_filename+'.webp',fileType:'image/webp',fileSize:im.bytes,folder:'metasoftco/services/dijital-pence-oyunu'}});
  return tx.service.create({data:{...data,image:gallery[0].url,ogImage:gallery[0].url,gallery:JSON.stringify(gallery)}});
 });
 const receipt={id:service.id,url:`https://www.metasoftco.com/hizmetler/${categorySlug}/${slug}`,editor:`https://www.metasoftco.com/editpanel/services/${service.id}/edit`,images:gallery};
 writeFileSync('output/dijital-pence-oyunu/receipt.json',JSON.stringify(receipt,null,2)); console.log(JSON.stringify(receipt,null,2));
}
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>prisma.$disconnect());
