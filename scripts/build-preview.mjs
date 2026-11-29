/*
 * Genera una VISTA PREVIA ESTÁTICA del sitio (para compartir sin Vercel).
 *
 * Uso:
 *   STATIC_PREVIEW=1 npm run build
 *   STATIC_PREVIEW=1 npx next start -p 3100 &
 *   node scripts/build-preview.mjs http://localhost:3100 <carpeta-de-salida>
 *
 * Descarga cada página, copia los archivos estáticos y ajusta las rutas
 * para que todo funcione dentro de cualquier subcarpeta. La navegación
 * entre páginas es completa (sin servidor) y el formulario solo avisa.
 */
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const [origin = "http://localhost:3100", out = "preview-out"] = process.argv.slice(2);
const root = process.cwd();

const slugs = [...readFileSync(join(root, "src/content/projects.ts"), "utf8").matchAll(/^\s{4}slug: "([^"]+)"/gm)].map(
  (m) => m[1],
);
const pages = ["/", "/work", ...slugs.map((s) => `/work/${s}`), "/numa-real-estate", "/aviso-de-privacidad", "/terminos-y-condiciones"];
const routes = [...pages, ...pages.map((p) => (p === "/" ? "/en" : `/en${p}`))];

const fileFor = (route) => (route === "/" ? "index.html" : `${route.slice(1)}/index.html`);

/* Rutas de archivos estáticos: de "/media/x" a "media/x" (se resuelven con <base>). */
const ASSET = /(["'`(\s,=])\/(media|examples|brand|icon\.svg)(?=[/?"'`])/g;

/*
 * Next exige que las rutas de sus scripts sean idénticas en las etiquetas, en
 * los datos internos (__next_f) y en el cargador de Turbopack. Como la carpeta
 * final no se conoce hasta publicar, las tres se calculan aquí al cargar.
 */
function headScript(route, nextTags) {
  const file = fileFor(route);
  return `<script>(function(){
var p=${JSON.stringify(file)},h=location.href.split('#')[0].split('?')[0];
if(h.slice(-1)==='/')h+='index.html';
var r=h.slice(-p.length)===p?h.slice(0,h.length-p.length):h.replace(/[^/]*$/,'');
var P=new URL(r).pathname,N=P+'_next/';
self.TURBOPACK_CHUNK_BASE_PATH=N;
var A=[];A.push=function(){for(var i=0;i<arguments.length;i++){var it=arguments[i];if(it&&typeof it[1]==='string')it[1]=it[1].split('"/_next/').join('"'+N)}return Array.prototype.push.apply(this,arguments)};self.__next_f=A;
document.write('<base href="'+r+'">'+${JSON.stringify(nextTags).replace(/</g, "\\u003c")}.split('="/_next/').join('="'+N));
function ss(k,v){try{if(v===undefined){var x=sessionStorage.getItem(k);sessionStorage.removeItem(k);return x}sessionStorage.setItem(k,v)}catch(e){}}
var route=${JSON.stringify(route)};
function go(path,keep){
  var hash='',q='',i=path.indexOf('#');if(i>=0){hash=path.slice(i);path=path.slice(0,i)}
  i=path.indexOf('?');if(i>=0){q=path.slice(i);path=path.slice(0,i)}
  path=path||'/';
  if(path===route&&!q){if(hash){var el=document.getElementById(hash.slice(1));if(el)el.scrollIntoView({behavior:'smooth'})}return}
  if(keep)ss('vink-scroll',String(scrollY));
  location.href=r+(path==='/'?'':path.slice(1)+'/')+'index.html'+q+hash;
}
window.__VINK_STATIC__={route:route,go:go};
document.addEventListener('click',function(e){
  if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;
  var href=a.getAttribute('href');if(!href||href.charAt(0)!=='/'||href.charAt(1)==='/')return;
  e.preventDefault();setTimeout(function(){go(href)},0);
},true);
var f=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u);if(/[?&]_rsc=|\\.segments\\//.test(s)||(o&&o.headers&&(o.headers.RSC||o.headers.rsc)))return Promise.resolve(new Response('',{status:404}));return f.apply(this,arguments)};
var y=ss('vink-scroll');if(y)addEventListener('load',function(){setTimeout(function(){scrollTo(0,+y)},60)});
})();</script>`;
}

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const route of routes) {
  const res = await fetch(origin + route, { redirect: "manual" });
  if (!res.ok) throw new Error(`${route} → ${res.status}`);
  let html = await res.text();
  // Las etiquetas de Next se quitan del HTML y se escriben al cargar con la ruta correcta.
  const tags = [];
  html = html.replace(/<script[^>]*\ssrc="\/_next\/[^"]*"[^>]*><\/script>|<link[^>]*\shref="\/_next\/[^"]*"[^>]*\/?>/g, (t) => {
    tags.push(t);
    return "";
  });
  html = html.replace(ASSET, "$1$2");
  html = html.replace("<head>", `<head>${headScript(route, tags.join(""))}`);
  const target = join(out, fileFor(route));
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

cpSync(join(root, ".next/static"), join(out, "_next/static"), { recursive: true });
for (const f of walk(join(out, "_next/static"))) {
  if (!f.endsWith(".js")) continue;
  const js = readFileSync(f, "utf8");
  // Rutas de archivos + el carácter U+FFFD literal escapado (el publicador lo rechaza).
  const next = js.replace(ASSET, "$1$2").replace(/\uFFFD/g, "\\uFFFD");
  if (next !== js) writeFileSync(f, next);
}
for (const d of ["media", "examples", "brand"]) cpSync(join(root, "public", d), join(out, d), { recursive: true });
cpSync(join(root, "src/app/icon.svg"), join(out, "icon.svg"));
for (const f of walk(out)) if (f.endsWith(".gitkeep")) rmSync(f);

console.log(`${routes.length} páginas → ${out}`);
