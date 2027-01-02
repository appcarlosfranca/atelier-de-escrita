// Atelier de Escrita — resources are public, scoped to this app only.
const PREFIX='atelier-escrita-pwa-';
const CACHE=PREFIX+'20270102-v21';
const BASE=self.registration.scope;
const PUBLIC_FILES=[
  "assets/flashcards-o-leilao-das-sombras-sem-dono.pdf",
  "assets/flashcards-a-cacada-ao-trovao-adormecido.pdf",
  "assets/flashcards-o-lago-onde-os-dragoes-deixam-as-asas.pdf",
  "assets/flashcards-a-floresta-das-portas-sem-parede.pdf",
  "assets/flashcards-o-naufragio-no-meio-do-deserto.pdf",
  "assets/flashcards-o-castelo-preso-em-uma-ancora.pdf",
  "assets/flashcards-o-farol-que-nao-aponta-para-o-mar.pdf",
  "assets/flashcards-a-prisao-do-heroi-imortal.pdf",
  "assets/flashcards-a-estalagem-das-armas-de-pedra.pdf",
  "assets/flashcards-o-heroi-que-vestiu-a-mascara-do-vilao.pdf",
  "assets/flashcards-o-rio-que-corre-para-cima.pdf",
  "assets/flashcards-a-escada-de-cinco-mil-degraus.pdf",
  "assets/flashcards-a-biblioteca-das-paginas-acorrentadas.pdf",
  "assets/flashcards-a-bussola-do-mar-sem-norte.pdf",
  "assets/flashcards-o-gigante-que-comecou-a-ajoelhar.pdf",
  "assets/flashcards-o-penhasco-do-mel-negro.pdf",
  "assets/flashcards-o-circo-das-sete-cadeiras-vazias.pdf",
  "assets/flashcards-a-torre-dos-minutos-emprestados.pdf",
  "assets/flashcards-o-expresso-da-linha-apagada.pdf",
  "assets/flashcards-a-ilha-que-nao-cabe-no-mapa.pdf",
  "assets/flashcards-a-trilha-dos-sinos-de-barro.pdf",
  "assets/flashcards-o-poco-que-guarda-a-noite.pdf",
  "assets/flashcards-a-janela-que-chora-para-dentro.pdf",
  "assets/flashcards-o-cais-que-nao-tem-chao.pdf",
  "assets/flashcards-o-automato-que-recusou-o-apito.pdf",
  "assets/flashcards-o-duelo-da-sombra-sem-dono.pdf",
  "assets/flashcards-o-reino-onde-nao-se-pode-gritar.pdf",
  "assets/flashcards-a-chamine-onde-o-dragao-dorme.pdf",
  "assets/flashcards-a-raiz-onde-a-chuva-para.pdf",
  "assets/flashcards-a-galeria-onde-ninguem-pisca.pdf",
  "assets/monumento-ideia.js",
  "assets/flashcards-monumento-ao-heroi-que-nunca-existiu.pdf",
  "assets/colecao-50-dados-1.js",
  "assets/colecao-50-dados-2.js",
  "assets/colecao-50-dados-3.js",
  "assets/colecao-50-dados-4.js",
  "assets/colecao-50-dados-5.js",
  "assets/colecao-50-ui.js",
  "assets/flashcards-colecao-50-01.pdf",
  "assets/flashcards-colecao-50-02.pdf",
  "assets/flashcards-colecao-50-03.pdf",
  "assets/flashcards-colecao-50-04.pdf",
  "assets/flashcards-colecao-50-05.pdf",
  "assets/flashcards-colecao-50-06.pdf",
  "assets/flashcards-colecao-50-07.pdf",
  "assets/flashcards-colecao-50-08.pdf",
  "assets/flashcards-colecao-50-09.pdf",
  "assets/flashcards-colecao-50-10.pdf",
  "assets/flashcards-colecao-50-11.pdf",
  "assets/flashcards-colecao-50-12.pdf",
  "assets/flashcards-colecao-50-13.pdf",
  "assets/flashcards-colecao-50-14.pdf",
  "assets/flashcards-colecao-50-15.pdf",
  "assets/flashcards-colecao-50-16.pdf",
  "assets/flashcards-colecao-50-17.pdf",
  "assets/flashcards-colecao-50-18.pdf",
  "assets/flashcards-colecao-50-19.pdf",
  "assets/flashcards-colecao-50-20.pdf",
  "assets/flashcards-colecao-50-21.pdf",
  "assets/flashcards-colecao-50-22.pdf",
  "assets/flashcards-colecao-50-23.pdf",
  "assets/flashcards-colecao-50-24.pdf",
  "assets/flashcards-colecao-50-25.pdf",
  "assets/flashcards-colecao-50-26.pdf",
  "assets/flashcards-colecao-50-27.pdf",
  "assets/flashcards-colecao-50-28.pdf",
  "assets/flashcards-colecao-50-29.pdf",
  "assets/flashcards-colecao-50-30.pdf",
  "assets/flashcards-colecao-50-31.pdf",
  "assets/flashcards-colecao-50-32.pdf",
  "assets/flashcards-colecao-50-33.pdf",

  "assets/cinema-aliados.webp",
  "assets/cinema-anselmo.webp",
  "assets/cinema-causos.webp",
  "assets/cinema-chico.webp",
  "assets/cinema-cronologia.webp",
  "assets/cinema-dilema.webp",
  "assets/cinema-empresario.webp",
  "assets/cinema-entrevista.webp",
  "assets/cinema-equipamento.webp",
  "assets/cinema-espacos.webp",
  "assets/cinema-espectadores.webp",
  "assets/cinema-estrada.webp",
  "assets/cinema-estreia.webp",
  "assets/cinema-feira.webp",
  "assets/cinema-figuras.webp",
  "assets/cinema-montagem.webp",
  "assets/cinema-moradores.webp",
  "assets/cinema-praca.webp",
  "assets/cinema-rosa-projecao.webp",
  "assets/cinema-rosa-roteiro.webp",
  "assets/cinema-rosa.webp",
  "assets/cinema-zefinha.webp",

  "assets/clube-aliados.webp",
  "assets/clube-beatriz.webp",
  "assets/clube-caderno.webp",
  "assets/clube-caio.webp",
  "assets/clube-clube.webp",
  "assets/clube-davi.webp",
  "assets/clube-dilema.webp",
  "assets/clube-espacos.webp",
  "assets/clube-figuras.webp",
  "assets/clube-final.webp",
  "assets/clube-oficina.webp",
  "assets/clube-organizacao.webp",
  "assets/clube-outros.webp",
  "assets/clube-patio.webp",
  "assets/clube-percurso.webp",
  "assets/clube-professores.webp",
  "assets/clube-rafael-escolhe.webp",
  "assets/clube-rafael-escuta.webp",
  "assets/clube-rafael.webp",
  "assets/clube-rivais.webp",
  "assets/clube-talentos.webp",
  "assets/clube-yasmin.webp",

  "assets/vilao-aurora.webp",
  "assets/vilao-biblioteca.webp",
  "assets/vilao-confronto.webp",
  "assets/vilao-demissao.webp",
  "assets/vilao-dragao.webp",
  "assets/vilao-espacos.webp",
  "assets/vilao-figuras.webp",
  "assets/vilao-final.webp",
  "assets/vilao-gabriel-protege.webp",
  "assets/vilao-gabriel-revisa.webp",
  "assets/vilao-gabriel.webp",
  "assets/vilao-malvino.webp",
  "assets/vilao-manuscrito.webp",
  "assets/vilao-moradores.webp",
  "assets/vilao-padaria.webp",
  "assets/vilao-principe.webp",
  "assets/vilao-quarto.webp",
  "assets/vilao-rebeldia.webp",
  "assets/vilao-reino.webp",
  "assets/vilao-revisor.webp",

  "assets/ilha-movel-bento.webp",
  "assets/ilha-movel-cais.webp",
  "assets/ilha-movel-celeste.webp",
  "assets/ilha-movel-comparacao.webp",
  "assets/ilha-movel-confronto.webp",
  "assets/ilha-movel-despedida.webp",
  "assets/ilha-movel-espacos.webp",
  "assets/ilha-movel-expedicao.webp",
  "assets/ilha-movel-horizonte.webp",
  "assets/ilha-movel-ilha.webp",
  "assets/ilha-movel-marina-mapa.webp",
  "assets/ilha-movel-marina-protege.webp",
  "assets/ilha-movel-marina.webp",
  "assets/ilha-movel-moradores.webp",
  "assets/ilha-movel-objetos.webp",
  "assets/ilha-movel-oficina.webp",
  "assets/ilha-movel-otavio.webp",
  "assets/ilha-movel-relato.webp",
  "assets/ilha-movel-vila.webp",

  "assets/estudo-menino-espelho.pdf",
  "assets/mapa-menino-espelho.png",
  "assets/museu-amanhas-amizade.webp",
  "assets/museu-amanhas-baltazar.webp",
  "assets/museu-amanhas-cena.webp",
  "assets/museu-amanhas-cidade.webp",
  "assets/museu-amanhas-descoberta.webp",
  "assets/museu-amanhas-escolha.webp",
  "assets/museu-amanhas-espacos.webp",
  "assets/museu-amanhas-lia-confianca.webp",
  "assets/museu-amanhas-lia-incerteza.webp",
  "assets/museu-amanhas-lia.webp",
  "assets/museu-amanhas-moradores.webp",
  "assets/museu-amanhas-objetos.webp",
  "assets/museu-amanhas-perda.webp",
  "assets/museu-amanhas-plano-baltazar.webp",
  "assets/museu-amanhas-relogio.webp",
  "assets/museu-amanhas-sala-final.webp",
  "assets/museu-amanhas-sumicos.webp",
  "assets/museu-amanhas-tomas.webp",
  "assets/museu-amanhas-vitrines.webp",

  "assets/guia-turistico-alzira.webp",
  "assets/guia-turistico-cidade.webp",
  "assets/guia-turistico-coadjuvantes.webp",
  "assets/guia-turistico-espacos.webp",
  "assets/guia-turistico-estacao.webp",
  "assets/guia-turistico-henrique-descoberta.webp",
  "assets/guia-turistico-henrique-horizonte.webp",
  "assets/guia-turistico-henrique.webp",
  "assets/guia-turistico-malu.webp",
  "assets/guia-turistico-mapa.webp",
  "assets/guia-turistico-marta.webp",
  "assets/guia-turistico-moradores.webp",
  "assets/guia-turistico-oficina.webp",
  "assets/guia-turistico-orlando.webp",
  "assets/guia-turistico-padaria.webp",
  "assets/guia-turistico-passeio.webp",
  "assets/guia-turistico-planejamento.webp",
  "assets/guia-turistico-praca.webp",
  "assets/guia-turistico-tiago.webp",
  "assets/guia-turistico-trilha.webp",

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
  "assets/livro-as-sete-vidas-de-uma-bicicleta.webp",
  "assets/flashcards-as-sete-vidas-de-uma-bicicleta.pdf",
  "assets/livro-a-menina-que-encolhia-quando-dizia-sim.webp",
  "assets/flashcards-a-menina-que-encolhia-quando-dizia-sim.pdf",
  "assets/livro-a-lista-de-aventuras-que-vovo-escondeu.webp",
  "assets/flashcards-a-lista-de-aventuras-que-vovo-escondeu.pdf",
  "assets/livro-o-hotel-dos-fantasmas-que-tinham-medo-de-gente.webp",
  "assets/flashcards-o-hotel-dos-fantasmas-que-tinham-medo-de-gente.pdf",
  "assets/livro-a-menina-que-inventou-uma-cor.webp",
  "assets/flashcards-a-menina-que-inventou-uma-cor.pdf",
  "assets/livro-o-quintal-que-esqueceu-a-gravidade.webp",
  "assets/flashcards-o-quintal-que-esqueceu-a-gravidade.pdf",
  "assets/livro-a-menina-que-deu-a-volta-ao-mundo-em-uma-cozinha.webp",
  "assets/flashcards-a-menina-que-deu-a-volta-ao-mundo-em-uma-cozinha.pdf",
  "assets/livro-o-ceu-que-existia-debaixo-da-terra.webp",
  "assets/flashcards-o-ceu-que-existia-debaixo-da-terra.pdf",
  "assets/livro-a-partida-que-durou-um-verao.webp",
  "assets/flashcards-a-partida-que-durou-um-verao.pdf",
  "assets/livro-o-dinossauro-que-cabia-numa-caixa-de-fosforos.webp",
  "assets/flashcards-o-dinossauro-que-cabia-numa-caixa-de-fosforos.pdf",
  "assets/livro-o-misterio-das-pegadas-que-vinham-do-mar.webp",
  "assets/flashcards-o-misterio-das-pegadas-que-vinham-do-mar.pdf",
  "assets/livro-o-palhaco-que-levava-tudo-a-serio.webp",
  "assets/flashcards-o-palhaco-que-levava-tudo-a-serio.pdf",
  "assets/livro-a-fabrica-dos-encontros-por-acaso.webp",
  "assets/flashcards-a-fabrica-dos-encontros-por-acaso.pdf",
  "assets/livro-a-radio-que-so-alcancava-sete-casas.webp",
  "assets/flashcards-a-radio-que-so-alcancava-sete-casas.pdf",
  "assets/livro-um-extraterrestre-para-o-almoco.webp",
  "assets/flashcards-um-extraterrestre-para-o-almoco.pdf",
  "assets/livro-o-cachorro-que-tinha-quatro-nomes.webp",
  "assets/flashcards-o-cachorro-que-tinha-quatro-nomes.pdf",
  "assets/livro-o-trem-dos-destinos-escritos-errado.webp",
  "assets/flashcards-o-trem-dos-destinos-escritos-errado.pdf",
  "assets/livro-o-guia-turistico-da-cidade-mais-sem-graca-do-mundo.webp",
  "assets/flashcards-o-guia-turistico-da-cidade-mais-sem-graca-do-mundo.pdf",
  "assets/livro-o-boato-que-ganhou-pernas.webp",
  "assets/flashcards-o-boato-que-ganhou-pernas.pdf",
  "assets/livro-a-menina-que-costurava-bolsos-no-mundo.webp",
  "assets/flashcards-a-menina-que-costurava-bolsos-no-mundo.pdf",
  "assets/atelier-icon-192.png",
  "assets/atelier-icon-512.png",
  "assets/atelier-icon-maskable.png",
  "assets/atelier-touch-180.png",
  "assets/azkaban-mapa-temporal.svg",
  "assets/azkaban-curva-tensao.svg",
  "assets/hobbit-arco-bilbo.svg",
  "assets/hobbit-mapa-jornada.svg",
  "assets/hobbit-curva-tensao.svg",
  "assets/alquimista-espelhos.svg",
  "assets/alquimista-jornada-circular.svg",
  "assets/mosqueteiros-rede.svg",
  "assets/mosqueteiros-convergencia.svg",
  "assets/mosqueteiros-ondas.svg",
  "assets/quixote-dupla.svg",
  "assets/quixote-arquitetura.svg",
  "assets/quixote-humor.svg",
  "assets/vaca-arco.svg",
  "assets/vaca-cadeia.svg",
  "assets/fada-contrastes.svg",
  "assets/fada-movimentos.svg"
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
