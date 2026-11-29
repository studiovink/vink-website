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
function headScript(route, linkTags, scripts) {
  const file = fileFor(route);
  const depth = file.split("/").length - 1;
  return `<script>(function(){
/* Raíz del sitio: carpeta actual subiendo tantos niveles como tenga la ruta. */
var u=location.href.split('#')[0].split('?')[0];
var d=/\\/$/.test(u)?u:(/[^/]*\\.[a-z0-9]+$/i.test(u)?u.replace(/[^/]*$/,''):u+'/');
for(var k=0;k<${depth};k++)d=d.replace(/[^/]+\\/$/,'');
var r=d,P=new URL(r).pathname,N=P+'_next/';
self.TURBOPACK_CHUNK_BASE_PATH=N;
var A=[];A.push=function(){for(var i=0;i<arguments.length;i++){var it=arguments[i];if(it&&typeof it[1]==='string')it[1]=it[1].split('"/_next/').join('"'+N)}return Array.prototype.push.apply(this,arguments)};self.__next_f=A;
document.write('<base href="'+r+'">'+${JSON.stringify(linkTags).replace(/</g, "\\u003c")}.split('="/_next/').join('="'+N));
/* Scripts de Next insertados con el DOM (siempre asíncronos): escritos con document.write
   y servidos desde caché pueden ejecutarse fuera de orden y romper el arranque.
   Se insertan al terminar de leer el documento: así ningún script interno de datos
   coincide con el arranque (Next calcula su ruta con document.currentScript). */
document.addEventListener('DOMContentLoaded',function(){${JSON.stringify(scripts)}.forEach(function(x){var e=document.createElement('script');e.setAttribute('src',N+x[0]);e.async=true;if(x[1])e.noModule=true;document.head.appendChild(e)})});
var route=${JSON.stringify(route)};
/* Posición para conservar al cambiar de idioma: viaja en el enlace (#vink-at=sección:desfase),
   porque el visor puede bloquear el almacenamiento del navegador. */
function anchor(){
  var best=null,els=document.querySelectorAll('main [id], main');
  for(var i=0;i<els.length;i++){var el=els[i];if(!el.id||el.offsetHeight<300)continue;var t=el.getBoundingClientRect().top;if(t<=1&&(!best||t>best.t))best={id:el.id,t:t}}
  return best?encodeURIComponent(best.id)+':'+Math.round(-best.t):'top:'+Math.round(scrollY);
}
function go(path,keep){
  var hash='',q='',i=path.indexOf('#');if(i>=0){hash=path.slice(i);path=path.slice(0,i)}
  i=path.indexOf('?');if(i>=0){q=path.slice(i);path=path.slice(0,i)}
  path=path||'/';
  if(path===route&&!q){if(hash){var el=document.getElementById(hash.slice(1));if(el)el.scrollIntoView({behavior:'smooth'})}return}
  if(keep)hash='#vink-at='+anchor();
  location.href=r+(path==='/'?'':path.slice(1)+'/')+'index.html'+q+hash;
}
window.__VINK_STATIC__={route:route,go:go};
document.addEventListener('click',function(e){
  if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;
  var href=a.getAttribute('href');if(!href||href.charAt(0)!=='/'||href.charAt(1)==='/')return;
  e.preventDefault();setTimeout(function(){go(href)},0);
},true);
var f=window.fetch;window.fetch=function(x,o){var s=String(x&&x.url||x);if(/[?&]_rsc=|\\.segments\\//.test(s)||(o&&o.headers&&(o.headers.RSC||o.headers.rsc)))return Promise.resolve(new Response('',{status:404}));return f.apply(this,arguments)};
/* Al llegar: se quita la marca del enlace y se vuelve a la misma sección sin parpadeo. */
var m=/^#vink-at=([^:]+):(-?\\d+)$/.exec(location.hash);
if(m){
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}
  try{history.scrollRestoration='manual'}catch(e){}
  var de=document.documentElement;de.style.visibility='hidden';
  var place=function(){var id=decodeURIComponent(m[1]),off=+m[2],el=id==='top'?null:document.getElementById(id);
    scrollTo(0,el?el.getBoundingClientRect().top+scrollY+off:off)};
  var show=function(){de.style.visibility=''};
  document.addEventListener('DOMContentLoaded',function(){place();requestAnimationFrame(function(){place();show()})});
  addEventListener('load',function(){place();show()});
  setTimeout(show,2500);
}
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
  const links = [];
  const scripts = [];
  html = html.replace(/<script[^>]*\ssrc="\/_next\/([^"]*)"[^>]*><\/script>/g, (t, src) => {
    if (!scripts.some((x) => x[0] === src)) scripts.push([src, /\snomodule/i.test(t) ? 1 : 0]);
    return "";
  });
  html = html.replace(/<link[^>]*\shref="\/_next\/[^"]*"[^>]*\/?>/g, (t) => {
    links.push(t);
    return "";
  });
  html = html.replace(ASSET, "$1$2");
  html = html.replace("<head>", `<head>${headScript(route, links.join(""), scripts)}`);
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
