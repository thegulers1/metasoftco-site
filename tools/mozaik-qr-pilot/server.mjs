import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3010");
const guest = process.env.MOSAIC_GUEST_TOKEN ?? randomUUID();
const operator = process.env.MOSAIC_OPERATOR_TOKEN ?? randomUUID();
const wallSize = 100;
const guestPath = `/g/${guest}`, operatorPath = `/o/${operator}`;
const photos = new Map();
const restore = process.env.MOSAIC_RESTORE_PATH;
if (restore) {
    const { readFile, unlink } = await import("node:fs/promises");
    const bytes = await readFile(restore);
    await unlink(restore);
    photos.set(randomUUID(), { approved: true, bytes });
}
const maxBytes = 512 * 1024;
const qr = execFileSync("qrencode", ["-t", "SVG", "-o", "-", new URL(guestPath, origin).href]);

const styles = `<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{background:#0b0c12;color:#f6f5ef;font:16px system-ui;margin:0;padding:24px}main{max-width:1040px;margin:auto}a{color:#edfd46}button,input::file-selector-button{font:inherit;background:#edfd46;color:#161714;border:none;border-radius:24px;padding:10px 16px;cursor:pointer}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin:16px 0}.grid img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px}.grid button{margin:4px 2px} .mosaic{grid-template-columns:repeat(20,minmax(0,1fr));gap:3px}.mosaic .tile{aspect-ratio:1;background:#1c202d;border-radius:3px;overflow:hidden}.mosaic img{display:block;border-radius:0}.wordmark{grid-column:1/-1;grid-row:3;align-self:center;justify-self:center;pointer-events:none;color:#edfd46;font-weight:900;font-size:clamp(18px,7vw,96px);text-shadow:0 2px 10px #000}.grid.mosaic{position:relative}.mosaic .wordmark{position:absolute;inset:0;display:grid;place-items:center}img.qr{width:160px;background:white}</style>`;
const html = body => `<!doctype html><html lang="tr"><meta charset="UTF-8"><title>MetasoftCo QR Mozaik Pilotu</title>${styles}<main>${body}</main></html>`;
const upload = html(`<h1>Mozaik duvarına fotoğraf ekle</h1>
<p>Seçtiğiniz fotoğraf, ekip onaylarsa bu etkinliğin ortak ekranında gösterilir. Pilot oturumu kapandığında kayıtlar silinir.</p>
<form><label>Fotoğraf seç <input required type="file" accept="image/*"></label> <button>Fotoğrafı gönder</button></form>
<p role="status"></p>
<script>
const form=document.querySelector('form'), status=document.querySelector('[role=status]');
form.onsubmit=async event=>{
 event.preventDefault();
 const button=form.querySelector('button');button.disabled=true;
 try{
  status.textContent='Fotoğraf hazırlanıyor…';
  const image=await createImageBitmap(form.querySelector('input').files[0]);
  const scale=Math.min(1,720/Math.max(image.width,image.height));
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);image.close();
  const photo=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.82));
  const response=await fetch(location.pathname+'/submit',{method:'POST',body:photo});
  if(!response.ok)throw Error();
  form.reset();status.textContent='Fotoğrafınız onay için gönderildi.';
 }catch{status.textContent='Fotoğraf gönderilemedi. Başka bir görsel seçip tekrar deneyin.';}
 finally{button.disabled=false;}
};
</script>`);
function screen(admin) {
    return html(`<h1>${admin ? "Fotoğraf onay ekranı" : "Canlı Fotoğraf Mozaik Duvarı"}</h1>
<p>${admin ? "Fotoğraflar onaylanana kadar ortak ekranda görünmez." : "QR kodu okutun, bir fotoğraf seçin ve duvara katkıda bulunun."}</p>
${admin ? "" : '<img class="qr" src="/qr" alt="Fotoğraf gönderme QR kodu"><p><a href="'+guestPath+'">Fotoğraf gönderme sayfası</a></p>'}
<p id="count"></p><div class="grid${admin ? "" : " mosaic"}" id="grid"></div>
<script>
const grid=document.querySelector('#grid'), count=document.querySelector('#count');
const root=location.pathname, admin=${admin};
let shown=null;
const wallSize=${wallSize};
async function refresh(){
 const response=await fetch(root+'/list');
 if(!response.ok)return;
 const ids=await response.json(), key=ids.join(',');
 if(shown===key)return;shown=key;
 count.textContent=ids.length+(admin?' fotoğraf onay bekliyor.':' / '+wallSize+' kare dolu.');
 const slots=admin?ids:Array.from({length:wallSize},(_,index)=>ids[index]);
 grid.replaceChildren(...slots.map(id=>{
  const tile=document.createElement('div');tile.className='tile';
  if(!id){tile.setAttribute('aria-hidden','true');return tile;}
  const img=document.createElement('img');
  img.src=root+'/photo/'+id;img.alt='Etkinlik fotoğrafı';tile.append(img);
  if(admin)for(const [label,action] of [['Onayla','approve'],['Sil','discard']]){
   const button=document.createElement('button');button.textContent=label;
   button.onclick=async()=>{await fetch(root+'/'+action+'/'+id,{method:'POST'});await refresh();};
   tile.append(button);
  }
  return tile;
 }));
 if(!admin&&ids.length===wallSize){
  const wordmark=document.createElement('strong');wordmark.className='wordmark';wordmark.textContent='METASOFTCO';grid.append(wordmark);
 }
}
async function poll(){try{await refresh();}catch{}finally{setTimeout(poll,1200);}}
poll();
</script>`);
}
function send(res, status, body = "", type = "text/plain; charset=utf-8") {
    res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" });
    res.end(body);
}
const server = createServer(async (req, res) => {
    const path = new URL(req.url, origin).pathname;
    if (req.method === "GET") {
        if (path === "/qr") return send(res, 200, qr, "image/svg+xml");
        if (path === guestPath) return send(res, 200, upload, "text/html; charset=utf-8");
        for (const [root, admin] of [["/wall", false], [operatorPath, true]]) {
            if (path === root) return send(res, 200, screen(admin), "text/html; charset=utf-8");
            if (path === root + "/list") {
                const ids = [...photos].filter(([, photo]) => photo.approved !== admin).map(([id]) => id);
                return send(res, 200, JSON.stringify(ids), "application/json");
            }
            if (path.startsWith(root + "/photo/")) {
                const photo = photos.get(path.slice((root + "/photo/").length));
                return photo && (admin || photo.approved) ? send(res, 200, photo.bytes, "image/jpeg") : send(res, 404);
            }
        }
    }
    if (req.method === "POST" && path === guestPath + "/submit") {
        if (req.headers["content-type"] !== "image/jpeg") return send(res, 415);
        if (!(Number(req.headers["content-length"]) <= maxBytes) || photos.size >= wallSize) return send(res, 413);
        const chunks = [];
        let size = 0;
        try {
            for await (const chunk of req) {
                size += chunk.length;
                if (size > maxBytes) return send(res, 413);
                chunks.push(chunk);
            }
        } catch { return send(res, 400); }
        const bytes = Buffer.concat(chunks);
        if (bytes.length < 5 || bytes[0] !== 255 || bytes[1] !== 216 || bytes.at(-2) !== 255 || bytes.at(-1) !== 217) return send(res, 415);
        if (photos.size >= wallSize) return send(res, 413);
        photos.set(randomUUID(), { approved: false, bytes });
        return send(res, 201);
    }
    if (req.method === "POST" && path.startsWith(operatorPath + "/")) {
        const [action, id] = path.slice(operatorPath.length + 1).split("/");
        const photo = photos.get(id);
        if (photo && action === "approve") { photo.approved = true; return send(res, 204); }
        if (photo && action === "discard") { photos.delete(id); return send(res, 204); }
    }
    send(res, 404);
});
server.listen(Number(origin.port || 80), "0.0.0.0", () => {
    console.log("Duvar", new URL("/wall", origin).href);
    console.log("Onay ekranı (ekibe özel)", new URL(operatorPath, origin).href);
    console.log("Gönderim", new URL(guestPath, origin).href);
});
