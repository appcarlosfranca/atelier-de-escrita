/* Atelier de Escrita: 33 original proposals, rendered without rewriting their text. */
window.mountAtelierCollection50 = function mountAtelierCollection50(bookData) {
  "use strict";
  const records=window.atelierCollection50;
  if(!Array.isArray(records)||records.length!==33||new Set(records.map(r=>r.key)).size!==33) throw Error("Coleção integral incompleta");
  const story=document.getElementById("story"),index=story.querySelector(".project-index"),select=document.getElementById("bookCollection");
  const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x};
  const style=el("style");style.textContent=`
  .collection50-cover{display:grid;place-items:center;min-width:0;aspect-ratio:1;border-radius:7px;color:#f8f4e7;background:linear-gradient(145deg,#29493a,#6a866b);border:1px solid #8ea590;box-shadow:inset 0 0 0 3px rgba(255,255,255,.12);text-align:center;font-weight:700;font-family:Georgia,serif}
  .project-index .collection50-cover{width:48px;height:48px;font-size:1.1rem}
  .story-hero-image .collection50-cover{font-size:2.5rem;width:100%;max-width:270px;padding:12px;box-sizing:border-box}
  .collection50-cover small{font-weight:400;display:block;font-size:.55em}
  .collection50-entry .extra-flashcard{grid-template-columns:48px 1fr}
  .collection50-entry .extra-flashcard .collection50-cover{width:48px;height:48px;font-size:1rem}
  .collection50-text{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.68;margin:0;tab-size:3}
  .collection50-original>summary{cursor:pointer;font-weight:700;color:var(--accent);padding:.7rem 0}
  .collection50-section{padding:1rem;margin:.6rem 0;background:var(--paper);border:1px solid var(--line);border-radius:9px}
  .collection50-section h3{margin:0 0 .5rem}
  .collection50-entry .story-hero .collection50-lead{white-space:pre-wrap}
  @media print{.collection50-entry .collection50-original{display:block}.collection50-section{break-inside:auto}}
  `;document.head.append(style);
  const all=select.querySelector('option[value="all"]');all.textContent="Todas (65)";const opt=el("option","","Coleção 50 ideias (33)");opt.value="3";select.append(opt);
  const cover=n=>el("span","collection50-cover",String(n).padStart(2,"0"));
  const headings=(parent,n,title)=>{const h=el("div","story-heading");h.append(el("span","section-no",String(n).padStart(2,"0")),el("h2","",title));parent.append(h)};
  const link=(label,href,download)=>{const a=el("a","print-action"+(!download?" primary":""),label);a.href=href;if(download)a.download=download;else {a.target="_blank";a.rel="noopener"}return a};
  for(const r of records){
    bookData[r.key]={title:r.title,tags:r.genre,body:r.body};
    const b=el("button");b.type="button";b.dataset.selectBook=r.key;b.dataset.collection="3";b.setAttribute("aria-current","false");const label=el("span");label.append(el("strong","",r.title),el("small","",`Coleção 50 ideias · ${String(r.number).padStart(2,"0")} · ${r.age} · 24 flashcards`));b.append(cover(r.number),label);index.append(b);
    const d=el("div","book-detail collection50-entry");d.id="book-"+r.key;d.dataset.bookDetail=r.key;d.hidden=true;
    const hero=el("div","story-hero"),image=el("div","story-hero-image"),large=cover(r.number);large.append(el("small","","de 50"));image.append(large);const intro=el("div");intro.append(el("div","eyebrow",`Coleção 50 ideias · Proposta ${String(r.number).padStart(2,"0")}`),el("h1","",r.title),el("p","collection50-lead",r.lead));const tags=el("div","story-tags");tags.append(el("span","",r.age),el("span","","Texto original recuperado"));intro.append(tags);
    const actions=el("div","actions"),pdf="assets/flashcards-"+r.key+".pdf";actions.append(link("Abrir e imprimir flashcards",pdf),link("Baixar PDF",pdf,"Flashcards - "+r.title+".pdf"));const save=el("button","","Salvar projeto no meu caderno");save.type="button";save.dataset.saveBook=r.key;actions.append(save);intro.append(actions);hero.append(image,intro);d.append(hero);
    const notice=el("div","print-notice");notice.append(el("strong","","24 flashcards textuais · 4 folhas A4"),el("span","","Seis cards por folha; imprimir em tamanho real (100%). Excertos do texto original, sem ilustrações novas."));d.append(notice);
    headings(d,1,"Fichas de leitura e planejamento");
    const grid=el("div","extra-flashgrid");
    r.cards.forEach((c,i)=>{const card=el("article","extra-flashcard");const header=el("div");header.append(el("span","card-kicker",`${String(i+1).padStart(2,"0")} · FICHA TEXTUAL`),el("h4","",c.section));card.append(cover(i+1),header,el("p","",c.text));grid.append(card)});d.append(grid);
    headings(d,2,"Proposta literária integral");
    const note=el("p","story-tip","Texto visível recuperado da conversa original, sem reescrita criativa. A apresentação foi adaptada ao Atelier; imagens de referência e elementos interativos do chat não foram incorporados.");d.append(note);
    const full=el("details","collection50-original");full.open=true;full.append(el("summary","","Ler / recolher a proposta original completa"));
    // Render all original characters, including the preamble and closing status. Heading formatting only.
    const parts=r.body.split(/(?=^\d+\. [^\n]+$)/m);
    for(const part of parts){if(!part.trim())continue;const card=el("article","collection50-section");const match=part.match(/^(\d+\. [^\n]+)\n/);if(match){card.append(el("h3","",match[1]),el("div","collection50-text",part.slice(match[0].length)))}else card.append(el("div","collection50-text",part));full.append(card)}
    d.append(full);story.append(d);
  }
};
