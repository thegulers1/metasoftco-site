/** Create the editor-managed drawing wall and upload the requested media. --apply writes. */
import 'dotenv/config';
import { prisma } from '../src/lib/db';
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const slug='interaktif-cizim-dilek-duvari';
const categorySlug='interaktif-etkinlik-aktiviteleri';
const receiptPath='output/dilek-duvari/receipt.json';
const faq=[
 {q:'İnteraktif çizim ve dilek duvarı nedir?',a:'Katılımcıların tablette seçtikleri şekilleri çizim, desen veya kısa dileklerle kişiselleştirdiği ve çalışmaların büyük ekranda ortak bir kompozisyonda buluştuğu dijital etkinlik aktivitesidir. Dijital ziyaretçi defteri ve ortak çizim duvarı olarak da kurgulanabilir.'},
 {q:'Katılımcılar çizimi nasıl yapıyor?',a:'Katılımcı tablette bir obje ve renk seçer; kalemle veya dokunarak objesini süsler. Çalışmasını tamamlayıp gönderdiğinde çizim, etkinliğin büyük ekranındaki ortak sahneye eklenir. Kullanılacak tablet ve kalem modeli kurulum kapsamına göre belirlenir.'},
 {q:'Yılbaşı dilek duvarı olarak kullanılabilir mi?',a:'Evet. Yılbaşı çorabı, çam ağacı, yıldız ve süs topu gibi objeler seçilebilir. Çalışanların süslediği objeler ortak yeni yıl ekranında bir araya gelir; etkinliğe göre kısa dilek veya imza da çizime dahil edilebilir.'},
 {q:'Yalnızca yılbaşına özel bir aktivite mi?',a:'Hayır. Lansman, fuar, AVM ve şirket etkinliklerinde marka ürünleri, semboller veya etkinliğe özel şekiller kullanılabilir. Arka plan, renk paleti ve obje seti konsepte göre hazırlanır.'},
 {q:'Çizim bilmek gerekiyor mu?',a:'Hayır. Hazır şekiller üzerinden renk seçimi ve basit çizgilerle kişiselleştirme yapılabilir. Amaç kusursuz bir resim yapmak değil, ortak ekrana katılımcının kendi izini eklemesidir.'},
 {q:'Kaç kişi aynı anda katılabilir?',a:'Eşzamanlı katılım, tablet sayısı ve seçilen kurulumla belirlenir. Katılımcı adedi, alan ve etkinlik süresine göre istasyon sayısı ve sıra akışı teklif aşamasında planlanır.'},
 {q:'Çizimler ekrana çıkmadan önce kontrol edilebilir mi?',a:'Herkese açık etkinliklerde görevli kontrolü ve yayın sırası proje kapsamına dahil edilebilir. Otomatik veya görevli onaylı gösterim tercihi etkinlikten önce netleştirilir.'},
 {q:'Kurulum ve kiralama fiyatı nasıl belirlenir?',a:'Ekran ve tablet ihtiyacı, etkinlik süresi, şehir, özel obje tasarımı ve saha desteği kapsamına göre teklif hazırlanır. Elektrik, ekran konumu ve cihazlar arası bağlantı etkinlik alanıyla birlikte değerlendirilir.'},
];
const content=`<h2>İnteraktif çizim ve dilek duvarı nedir?</h2>
<p>İnteraktif çizim ve dilek duvarı, katılımcıların tablette oluşturduğu kişisel çizimleri büyük ekranda bir araya getiren dijital etkinlik deneyimidir. Hazır bir şekil seçilir, rengi belirlenir ve kalemle desen, imza ya da kısa bir dilek eklenir. Gönderilen çalışmalar ortak sahnede buluşarak etkinlik boyunca gelişen bir dijital ziyaretçi defteri oluşturur.</p>
<h2>Tablette çiz, büyük ekranda yerini al</h2>
<ol><li><strong>Şeklini seç:</strong> Etkinliğe özel obje setinden bir şekil belirle.</li><li><strong>Kişiselleştir:</strong> Rengini seç; kalemle desen, küçük bir çizim veya kısa dilek ekle.</li><li><strong>Gönder:</strong> Tamamladığın çizimi ortak ekrana ilet.</li><li><strong>Birlikte görün:</strong> Kendi çizimini diğer katılımcıların çalışmaları arasında bul.</li></ol>
<p>Katılımcı yalnızca ekranı izleyen bir misafir olarak kalmaz; ekranın içeriğine kendi çizimiyle katkıda bulunur. Hazır şekiller, çizim deneyimi olmayan kişilerin de kolayca katılmasına yardımcı olur.</p>
<h2>Yılbaşı partileri için dijital dilek duvarı</h2>
<p>Çoraplar, çam ağaçları, yıldızlar ve süs topları çalışanların çizgileriyle kişiselleşir. Kimi bir desen çizer, kimi imzasını veya yeni yıl dileğini ekler. Ortak ekran, şirketin yılbaşı gecesinde herkesin izini taşıyan bir kompozisyona dönüşür. Fuaye, karşılama alanı veya parti içindeki bir deneyim köşesinde konumlandırılabilir.</p>
<p>Diğer deneyimlerle birlikte planlamak için <a href="/hizmetler/yilbasi-partisi-aktiviteleri">kurumsal yılbaşı partisi aktivitelerini</a> inceleyin. Daha hareketli bir oyunla eşleştirmek isterseniz <a href="/hizmetler/interaktif-etkinlik-aktiviteleri/dijital-pence-oyunu">dijital pençe ve hediye yakalama oyunu</a> aynı etkinliğe ayrı bir katılım noktası ekleyebilir.</p>
<h2>Markaya özel çizim objeleri ve ekran tasarımı</h2>
<p>Bu deneyim yılbaşıyla sınırlı değildir. Ürün ambalajları, marka sembolleri, lansman temaları ve etkinlik renkleri obje setine uyarlanabilir. Fuar ziyaretçileri bir ürün siluetini süsleyebilir; şirket çalışanları ortak bir kutlama ekranına kendi çizgilerini bırakabilir. Arka plan, renk paleti, yönlendirmeler ve ortak sahne etkinliğe göre hazırlanır.</p>
<h2>Örnek deneyim videosu</h2>
<p>Galerideki video, tablette şekil seçme ve çizimi ortak ekranda gösterme akışını anlatan JoyStream örneğidir. Kaynak: <a href="https://www.instagram.com/reel/Df9AUgSPFXK/" target="_blank" rel="noopener noreferrer">@joystream.play</a>. Video MetasoftCo tarafından tamamlanmış bir müşteri projesi olarak sunulmamaktadır. Fotoğraf görselleri yapay zekâ ile hazırlanmış temsili etkinlik kurulumlarıdır.</p>
<h2>Etkinlik alanında nasıl kurulur?</h2>
<p>Tablet istasyonu, büyük ekran ve cihazlar arası bağlantı alan planına göre konumlandırılır. Ekranın görünürlüğü, katılım sırası, elektrik erişimi ve tablet sayısı birlikte değerlendirilir. Açık katılımlı etkinliklerde içerik kontrolü ve görevli onayı istenirse proje kapsamına eklenebilir. Eşzamanlı katılımcı kapasitesi, kullanılan donanım ve istasyon sayısına göre netleştirilir.</p>
<h2>İnteraktif dilek duvarı kiralama</h2>
<p>Etkinlik tarihi, şehir, tahmini katılımcı sayısı ve istediğiniz temayı paylaşın. Tablet, ekran, özel tasarım ve saha operasyonunu kapsayan planı birlikte oluşturalım. <a href="/iletisim">Dilek duvarı için teklif alın</a> veya diğer <a href="/hizmetler/interaktif-etkinlik-aktiviteleri">interaktif etkinlik aktivitelerine</a> göz atın.</p>`;
async function main(){
 if(/supabase/i.test(process.env.DATABASE_URL||''))throw new Error('Current database required');
 const category=await prisma.serviceCategory.findUniqueOrThrow({where:{slug:categorySlug}});
 const existing=await prisma.service.findFirst({where:{slug,categoryId:category.id}});
 if(existing){console.log(JSON.stringify({status:'existing-preserved',id:existing.id}));return;}
 const data={slug,categoryId:category.id,title:'İnteraktif Çizim ve Dilek Duvarı',homeTitle:'Çizim ve Dilek Duvarı',
 description:'Tablette bir şekil seçin, kalemle kişiselleştirin ve çiziminizi büyük ekrandaki ortak sahneye ekleyin. Yılbaşı partilerinden marka etkinliklerine, herkesin kendi izini bıraktığı dijital dilek duvarı.',
 metaTitle:'İnteraktif Dilek Duvarı | Dijital Çizim Aktivasyonu',
 metaDescription:'Tablette çizilen desenleri büyük ekranda buluşturan interaktif dilek duvarı. Yılbaşı partileri, fuarlar ve marka etkinlikleri için özel tasarım ve kiralama.',
 metaKeywords:'interaktif dilek duvarı, dijital dilek duvarı, dijital çizim duvarı, yılbaşı dilek duvarı, dijital ziyaretçi defteri, interaktif çizim aktivasyonu, tablet çizim etkinliği',
 content,faq:JSON.stringify(faq),
 specs:JSON.stringify([{label:'Katılım',value:'Tablette kalemle veya dokunarak çizim'},{label:'Gösterim',value:'Büyük ekranda ortak dijital sahne'},{label:'Kişiselleştirme',value:'Obje, renk, desen, kısa dilek ve imza'},{label:'Temalar',value:'Yılbaşı, kurumsal etkinlik veya marka konsepti'},{label:'Kurulum',value:'Alan ve katılımcı sayısına göre tablet ve ekran planı'},{label:'İçerik kontrolü',value:'İsteğe göre görevli onaylı yayın akışı'}]),
 published:true,type:'RENTAL',outputType:'none',dataCapture:false,bgColor:'#143D32',accentText:'Çiz. Paylaş. Birlikte tamamla.',
 presentationPoints:'Tablette şekil ve renk seçimi\nKalemle kişisel çizim ve dilek\nBüyük ekranda ortak kompozisyon\nYılbaşı ve markaya özel objeler',videoThumbnailTime:12};
 if(!process.argv.includes('--apply')){console.log(JSON.stringify(data,null,2));return;}
 cloudinary.config({cloud_name:process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
 const uploaded:Record<string,UploadApiResponse>=existsSync('output/dilek-duvari/uploads.json')?JSON.parse(readFileSync('output/dilek-duvari/uploads.json','utf8')):{};
 for(const name of ['hero','cizim','yilbasi-dilek-duvari','yilbasi-pence-oyunu']){
 if(!uploaded[name]){uploaded[name]=await cloudinary.uploader.upload(`public/images/dilek-duvari/${name}.webp`,{folder:'metasoftco/services/dilek-duvari',public_id:name+'-2026-11',overwrite:false});writeFileSync('output/dilek-duvari/uploads.json',JSON.stringify(uploaded,null,2));}}
 if(!uploaded.video){uploaded.video=await cloudinary.uploader.upload('/Users/selamiguler/Downloads/SnapInsta.to_AQOGjynkFgL-buhGbkLrzPzJrvafwtAx_Ig4fuXWG1gDS1N0cEwT4hQdJyZohVUIRvIj7PcubXqHPJNTAa2CNDsVbvhYkGz8-2v43tk.mp4',{resource_type:'video',folder:'metasoftco/services/dilek-duvari',public_id:'ornek-deneyim-joystream',overwrite:false});writeFileSync('output/dilek-duvari/uploads.json',JSON.stringify(uploaded,null,2));}
 const gallery=[{url:uploaded.hero.secure_url,alt:'Tablette çizim yapan katılımcı ve ortak dijital dilek duvarı — temsili kurulum'},{url:uploaded.cizim.secure_url,alt:'Kalemle tablette yıldız süsleme — temsili çizim aktivasyonu'},{url:uploaded['yilbasi-dilek-duvari'].secure_url,alt:'Yılbaşı etkinliğinde dijital çizim ve dilek duvarı — temsili kurulum'}];
 const service=await prisma.$transaction(async tx=>{
 for(const [name,im]of Object.entries(uploaded))await tx.media.upsert({where:{publicId:im.public_id},update:{},create:{url:im.secure_url,publicId:im.public_id,fileName:name+(name==='video'?'.mp4':'.webp'),fileType:name==='video'?'video/mp4':'image/webp',fileSize:im.bytes,folder:'metasoftco/services/dilek-duvari'}});
 return tx.service.create({data:{...data,image:uploaded.hero.secure_url,ogImage:uploaded.hero.secure_url,gallery:JSON.stringify(gallery),video:uploaded.video.secure_url}});
 });
 const claw=await prisma.service.findFirst({where:{slug:'dijital-pence-oyunu',categoryId:category.id}});
 if(claw && !claw.content?.includes('/hizmetler/yilbasi-partisi-aktiviteleri')){
 writeFileSync('output/dilek-duvari/claw-before.json',JSON.stringify({id:claw.id,content:claw.content},null,2));
 const add='<h2>Yılbaşı partisinde hediye yakalama</h2><p>Dijital pençe oyunu, yılbaşı hediye kutuları ve temaya uygun ürünlerle kurgulanabilir. Joystick veya telefonla kontrol edilen oyun, parti alanına ayrı bir katılım noktası ekler. <a href="/hizmetler/yilbasi-partisi-aktiviteleri">Yılbaşı partisi aktivitelerini</a> inceleyin; yaratıcı bir deneyim için <a href="/hizmetler/interaktif-etkinlik-aktiviteleri/interaktif-cizim-dilek-duvari">interaktif çizim ve dilek duvarıyla</a> birlikte planlayın.</p>';
 await prisma.service.updateMany({where:{id:claw.id,updatedAt:claw.updatedAt},data:{content:(claw.content||'')+add}});
 }
 const receipt={id:service.id,url:`https://www.metasoftco.com/hizmetler/${categorySlug}/${slug}`,editor:`https://www.metasoftco.com/editpanel/services/${service.id}/edit`,images:Object.fromEntries(Object.entries(uploaded).map(([k,v])=>[k,v.secure_url]))};writeFileSync(receiptPath,JSON.stringify(receipt,null,2));console.log(JSON.stringify(receipt,null,2));
}
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>prisma.$disconnect());
