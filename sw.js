// Atelier de Escrita — resources are public, scoped to this app only.
const PREFIX='atelier-escrita-pwa-';
const CACHE=PREFIX+'20261231-v1';
const BASE=self.registration.scope;
const PUBLIC_FILES=[
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/agencia.webp",
  "assets/ambiente-10.webp",
  "assets/ambiente-11.webp",
  "assets/ambiente-7.webp",
  "assets/ambiente-8.webp",
  "assets/ambiente-9.webp",
  "assets/antonio.webp",
  "assets/arquivo-aquarela.webp",
  "assets/cartas.webp",
  "assets/clara.webp",
  "assets/flashcards-cidade-das-cartas-perdidas.pdf",
  "assets/flashcards-cinema-que-viajava-pelo-sertao.pdf",
  "assets/flashcards-clube-dos-talentos-inuteis.pdf",
  "assets/flashcards-ilha-que-mudava-de-lugar.pdf",
  "assets/flashcards-ladrao-de-coisas-sem-valor.pdf",
  "assets/flashcards-menina-que-nunca-viu-chover.pdf",
  "assets/flashcards-menino-que-herdou-uma-nuvem.pdf",
  "assets/flashcards-museu-dos-amanhas-possiveis.pdf",
  "assets/flashcards-pais-dos-sons-perdidos.pdf",
  "assets/flashcards-reino-de-um-metro-quadrado.pdf",
  "assets/flashcards-ultimo-verao-de-um-amigo-imaginario.pdf",
  "assets/flashcards-vilao-que-pediu-demissao.pdf",
  "assets/interior-1.webp",
  "assets/interior-2.webp",
  "assets/livro-cinema-que-viajava-pelo-sertao.webp",
  "assets/livro-clube-dos-talentos-inuteis.webp",
  "assets/livro-ilha-que-mudava-de-lugar.webp",
  "assets/livro-ladrao-de-coisas-sem-valor.webp",
  "assets/livro-menina-que-nunca-viu-chover.webp",
  "assets/livro-menino-que-herdou-uma-nuvem.webp",
  "assets/livro-museu-dos-amanhas-possiveis.webp",
  "assets/livro-pais-dos-sons-perdidos.webp",
  "assets/livro-reino-de-um-metro-quadrado.webp",
  "assets/livro-ultimo-verao-de-um-amigo-imaginario.webp",
  "assets/livro-vilao-que-pediu-demissao.webp",
  "assets/miguel.webp",
  "assets/praca.webp",
  "assets/rua-colonial.webp",
  "assets/atelier-icon-192.png",
  "assets/atelier-icon-512.png",
  "assets/atelier-icon-maskable.png",
  "assets/atelier-touch-180.png"
];
const KNOWN=new Set(PUBLIC_FILES.map(p=>new URL(p,BASE).href));
const INDEX = new URL('index.html',BASE).href;

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  // reload the static resources to avoid precaching a stale previous release
  await cache.addAll(PUBLIC_FILES.map(p=>new Request(new URL(p,BASE),{cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
async function getCached(request,canonical) {
 const cache=await caches.open(CACHE);
 return await cache.match(canonical,{ignoreSearch:true});
}
async function requestRange(request,response){
 const range=request.headers.get('range');
 if(!range||!response||response.status!==200)return response;
 const data=await response.arrayBuffer();
 const match=/^bytes=(\d*)-(\d*)$/.exec(range);
 if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+data.byteLength}});
 const size=data.byteLength;
 let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
 let end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1;
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 const headers=new Headers(response.headers);
 headers.delete('content-encoding');headers.set('Accept-Ranges','bytes');headers.set('Content-Range',`bytes ${start}-${end}/${size}`);headers.set('Content-Length',String(end-start+1));
 return new Response(data.slice(start,end+1),{status:206,statusText:'Partial Content',headers});
}
async function handle(request,canonical,navigation){
 const cache=await caches.open(CACHE);
 try {
  const response=await fetch(request);
  // Only cache the public, known static files and never cache a partial PDF.
  if(response.ok&&response.status===200&&response.type!=='opaque'&&!request.headers.has('range')){
   try{await cache.put(navigation?INDEX:canonical,response.clone())}catch{}
  }
  if(response.ok||response.status<500)return response;
 }catch{}
 let cached=await getCached(request,navigation?INDEX:canonical);
 if(cached)return requestRange(request,cached);
 return new Response('Acervo offline ainda não disponível. Abra uma vez com internet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const u=new URL(request.url);
 if(u.origin!==self.location.origin||!u.href.startsWith(BASE))return;
 const canonical=new URL(u.pathname,u.origin).href;
 const navigation=request.mode==='navigate'&&(canonical===BASE||canonical===INDEX);
 if(!navigation&&!KNOWN.has(canonical))return;
 event.respondWith(handle(request,canonical,navigation));
});
