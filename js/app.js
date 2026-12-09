(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const main=$('#main');
const P=window.PUEBLOS, N=window.NACIONES, G=window.GODS, L=window.LUNAS, H=window.HISTORIA;
const paras=a=>a.map(t=>`<p>${esc(t)}</p>`).join('');

/* ---------- arte ---------- */
const ARTE={zyralis:'Zyralis y sus tres lunas',luxia:'Luxia, la luna del orden',ruxo:'Ruxo, la luna del caos',mixa:'Mixa, la luna de la vida',kaelith:'Kaelith, primigenio del orden',anarion:'Anarion, primigenio del caos',nexora:'Nexora, primigenio de lo elemental',furtinos:'Furtinos, dios del azar',tumara:'Tumara, dios de la transformación',artios:'Artios, dios de la creatividad caótica',nuinara:'Nuinara, diosa de la destrucción necesaria',letheon:'Letheon, dios del olvido y la locura',revilos:'Revilos, dios de la revolución',vetolix:'Vetolix, dios del engaño',beyator:'Beyator, dios de la guerra desenfrenada',umtia:'Umtia, diosa de la oscuridad',elora:'Elora, diosa del amor apasionado',zelyra:'Zelyra, diosa del viento',thalas:'Thalas, dios de las montañas y los metales',rynana:'Rynana, diosa de la tierra',limarius:'Limarius, dios de la luz',timetus:'Timetus, dios de los relámpagos y las tormentas',verdilas:'Verdilas, diosa de la naturaleza',rylach:'Rylach, dios del fuego',sevala:'Sevala, diosa de los bosques',bomila:'Bomila, diosa de la sabiduría',golian:'Golian, dios del hielo',ramois:'Ramois, dios de los mares',honia:'Honia, diosa de la armonía',kondia:'Kondia, dios de la diplomacia',wexis:'Wexis, dios de la sanación',aronix:'Aronix, dios de la arquitectura y la creación',fitium:'Fitium, dios del destino',dus:'Dus, dios del silencio y la memoria',caleope:'Caleope, dios de la poesía y las artes ordenadas',mires:'Mires, dios de la muerte natural',lupan:'Lupan, dios de la justicia'};
const PIMG=new Set(['anor','dail','edorianos','kaorianos','gatharb','gunzirba','kelaq','halflings','kolvorn','larthalas','kharargun','khazadur','mozgur','smot','phax','shardak','yundur']);
function pimg(id,cls){return PIMG.has(id)?`<img class="art ${cls||''}" src="img/pueblos/${id}.jpg" alt="Retrato de un hombre y una mujer del pueblo ${esc(id)}" loading="lazy" decoding="async" width="1600" height="900">`:''}
function art(k,cls){return ARTE[k]?`<img class="art ${cls||''}" src="img/arte/${k}.jpg" alt="${esc(ARTE[k])}" loading="lazy" decoding="async" width="1600" height="900">`:''}

/* ---------- vídeo ---------- */
function video(key,label,small){
  const id=(window.VIDEOS||{})[key];
  const cls='video'+(small?' small':'');
  if(id&&/\.mp4$/i.test(id)) return `<div class="${cls}"><video controls preload="metadata" playsinline poster="${esc(id.replace(/\.mp4$/i,'.jpg'))}" aria-label="${esc(label||'Vídeo')}"><source src="${esc(id)}" type="video/mp4"></video></div>`;
  if(!id) return '';
  return `<div class="${cls}" data-yt="${esc(id)}"><button type="button" aria-label="Reproducir vídeo: ${esc(label||'')}"><span class="play">▶</span><span>${esc(label||'Ver vídeo')}</span></button></div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.video[data-yt] button'); if(!b) return;
  const box=b.parentElement, id=box.dataset.yt;
  box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Vídeo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
});

/* ---------- vistas ---------- */
const views={};

views.home=()=>`
<section class="hero">
  <div>
    <p class="eyebrow">Zyralis · Eryndor</p>
    <h1>La Barrera de Eryndor</h1>
    <p class="lead">Hace más de trescientos años, una cortina de luz lila cerró un continente entero al resto del mundo. Desde entonces, sus pueblos viven encerrados con sus rencores, sus dioses y una historia que casi nadie recuerda bien.</p>
    <p class="lead">Aquí encontrarás lo que un habitante de Eryndor puede saber sobre su mundo.</p>
    <p><a class="btn" href="#/historia" style="display:inline-block;padding:.6rem 1.2rem;border:1px solid var(--gold);border-radius:999px;font:700 .85rem var(--sans);letter-spacing:.08em;text-transform:uppercase">Empezar por la historia</a></p>
  </div>
  <svg class="sky" viewBox="0 0 400 400" role="img" aria-label="Las tres lunas en órbita alrededor de Zyralis">
    <defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="60%" stop-color="#a58bff" stop-opacity="0"/><stop offset="100%" stop-color="#a58bff" stop-opacity=".35"/></radialGradient></defs>
    <circle cx="200" cy="200" r="64" fill="none" stroke="#2a2f55"/><circle cx="200" cy="200" r="104" fill="none" stroke="#2a2f55"/><circle cx="200" cy="200" r="144" fill="none" stroke="#2a2f55"/>
    <circle cx="200" cy="200" r="22" fill="#3b6ea8"/><circle cx="193" cy="194" r="9" fill="#5c9a62" opacity=".8"/>
    <g class="orb mixa"><circle cx="264" cy="200" r="11" fill="#ffd27a"/></g>
    <g class="orb luxia"><circle cx="200" cy="96" r="9" fill="#bcd2ff"/></g>
    <g class="orb ruxo"><circle cx="56" cy="200" r="7" fill="#ff7a5c"/></g>
  </svg>
</section>
${video('inicio','Eryndor en pocos minutos')}
<h2>Explora</h2>
<div class="grid">
  <a class="card" href="#/mundo"><span class="k">Cosmos</span><h3>El Mundo</h3><p>Zyralis, sus tres lunas, las mareas, la Triple Conjunción y el calendario.</p></a>
  <a class="card" href="#/religion"><span class="k">${G.length} dioses conocidos</span><h3>Religión</h3><p>Orden, Caos y Elementos: los dioses que caminan entre los mortales.</p></a>
  <a class="card" href="#/pueblos"><span class="k">${P.length} pueblos</span><h3>Pueblos</h3><p>Humanos, elfos, enanos, orcos, goblins, katari, faerie, gigantes…</p></a>
  <a class="card" href="#/naciones"><span class="k">${N.length} estados</span><h3>Naciones</h3><p>Reinos, ducados, hordas y federaciones de Dirianur y Numaria.</p></a>
  <a class="card" href="#/mapa"><span class="k">Dirianur y Numaria</span><h3>Mapa</h3><p>El continente, sus biomas y la capital de cada estado.</p></a>
  <a class="card" href="#/historia"><span class="k">Cronología</span><h3>Historia</h3><p>De las grandes llegadas a la noche en que se levantó la Barrera.</p></a>
</div>`;

/* --- mundo --- */
views.mundo=()=>`
<p class="eyebrow">Cosmos</p><h1>El Mundo de Zyralis</h1>
<div class="prose lead">${paras(window.MUNDO.intro)}</div>
${art('zyralis','wide')}
${video('mundo','Zyralis y sus tres lunas')}
<h2>Las tres lunas</h2>
<div class="grid">${L.map(m=>`<div class="card">${art(m.id)}<span class="k"><span class="moon-dot" style="background:${m.color}"></span>${esc(m.domain)} · ${esc(m.god)}</span><h3>${esc(m.name)}</h3><p><strong>Ciclo:</strong> ${esc(m.periodText)}</p><p>${esc(m.look)}</p><p>${esc(m.text)}</p></div>`).join('')}</div>
<h2>El cielo de Zyralis</h2>
<p class="muted">Mueve el control para ver dónde está cada luna a lo largo de los 260 días entre dos Triples Conjunciones.</p>
<div class="sim">
  <svg viewBox="0 0 320 320" role="img" aria-label="Posición de las tres lunas alrededor de Zyralis">
    <circle cx="160" cy="160" r="52" fill="none" stroke="#2a2f55"/><circle cx="160" cy="160" r="86" fill="none" stroke="#2a2f55"/><circle cx="160" cy="160" r="120" fill="none" stroke="#2a2f55"/>
    <circle cx="160" cy="160" r="18" fill="#3b6ea8"/><circle cx="154" cy="155" r="7" fill="#5c9a62" opacity=".8"/>
    <line id="sim-ray" x1="160" y1="160" x2="160" y2="10" stroke="#a58bff" stroke-opacity=".0" stroke-dasharray="3 5"/>
    <circle id="m-mixa" r="10" fill="#ffd27a"/><circle id="m-luxia" r="8" fill="#bcd2ff"/><circle id="m-ruxo" r="6.5" fill="#ff7a5c"/>
  </svg>
  <div class="read">
    <label for="day"><strong>Día <span id="dayv">0</span></strong> de 260</label>
    <input id="day" type="range" min="0" max="260" step="0.5" value="0">
    <p style="margin:.6rem 0"><button class="btn" id="play">▶ Reproducir</button> <button class="btn" id="tc">Ir a Triple Conjunción</button></p>
    <div id="phases" class="muted"></div>
    <span class="flag" id="flag">✦ Triple Conjunción</span>
  </div>
</div>
<h2>Mareas y costas</h2><div class="prose">${paras(window.MUNDO.mareas)}</div>
<h2>La Triple Conjunción</h2><div class="prose"><p>${esc(window.MUNDO.conjuncion)}</p></div>
${calendarioBlock()}${cultureBlock()}${juegoBlock()}`;
function calendarioBlock(){
  const C=window.MUNDO&&window.MUNDO.calendario; if(!C) return '';
  const dl=a=>`<dl class="facts">${a.map(e=>`<dt>${esc(e[0])}</dt><dd>${esc(e[1])}</dd>`).join('')}</dl>`;
  return `<h2>El calendario de Eryndor</h2><div class="prose">${paras(C.intro)}</div>
<h3>El clima y las estaciones</h3><div class="prose"><p>${esc(C.climaIntro)}</p></div>${dl(C.clima)}
<h3>Antes del Cómputo</h3><div class="prose"><p>${esc(C.antesIntro)}</p></div>${dl(C.antes)}
<h3>El Acuerdo del Cómputo</h3><div class="prose"><p>${esc(C.acuerdo)}</p></div>`;
}
function juegoBlock(){
  const J=window.JUEGO; if(!J) return '';
  const P=window.PUEBLOS||[];
  const pn=id=>{const x=P.find(q=>q.id===id);return x?`<a href="#/pueblos/${x.id}">${esc(x.name_short||x.name)}</a>`:esc(id)};
  return `<h2>Jugar con Daggerheart</h2><div class="prose"><p>${esc(J.intro)}</p></div>
<h3>Ascendencias</h3><div class="prose"><p>${esc(J.ascendencias.texto)}</p></div><dl class="facts">${J.ascendencias.mapa.map(e=>`<dt>${esc(e[0])}</dt><dd>${e[1].map(pn).join(', ')}</dd>`).join('')}</dl>
<h3>Clases y dominios</h3><div class="prose"><p>${esc(J.clases.texto)}</p></div><dl class="facts">${J.clases.ejemplos.map(e=>`<dt>${esc(e[0])}</dt><dd>${esc(e[1])}</dd>`).join('')}</dl>
<h3>Oro y monedas</h3><div class="prose"><p>${esc(J.oro.texto)}</p></div><dl class="facts">${J.oro.reglas.map(e=>`<dt>${esc(e[0])}</dt><dd>${esc(e[1])}</dd>`).join('')}</dl>
<p><a href="#/equipo">Ver el equipo con precios por pueblo y tier, y la tabla de equivalencias de monedas →</a></p><h3>Armas y armaduras por pueblo</h3><div class="prose"><p>${esc(J.equipo.texto)}</p></div><dl class="facts">${J.equipo.pueblos.map(e=>`<dt>${pn(e[0])}</dt><dd>${esc(e[1])}. Armas: ${esc(e[2])}.</dd>`).join('')}</dl>
<p class="muted">${esc(J.pendiente)}</p>`;
}
function cultureBlock(){
  const C=window.CULTURA; if(!C) return '';
  const link=id=>{const x=N.find(n=>n.id===id);return x?`<a href="#/naciones/${x.id}">${esc(x.name)}</a>`:''};
  return `<h2>Monedas y lenguas</h2><div class="prose"><p>${esc(C.monedas)}</p><p>${esc(C.lenguas)}</p></div>
<h2>Gremios y cofradías</h2><dl class="facts">${C.gremios.map(g=>`<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl>
<h2>Ejércitos y mercenarios</h2><div class="prose"><p>${esc(C.ejercitos)}</p></div>`;
}
views.mundo.after=()=>{
  const R={mixa:52,luxia:86,ruxo:120}, per=Object.fromEntries(L.map(m=>[m.id,m.period]));
  const inp=$('#day'),dv=$('#dayv'),flag=$('#flag'),ph=$('#phases'); let timer=null;
  function draw(){
    const t=+inp.value; dv.textContent=t%1?t.toFixed(1):t;
    const ang={};
    for(const id in R){
      const a=2*Math.PI*(t/per[id]); ang[id]=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
      const m=$('#m-'+id); m.setAttribute('cx',160+R[id]*Math.sin(a)); m.setAttribute('cy',160-R[id]*Math.cos(a));
    }
    const near=(a,b)=>{let d=Math.abs(a-b)%(2*Math.PI); return Math.min(d,2*Math.PI-d)};
    const tri=near(ang.mixa,ang.luxia)<0.2&&near(ang.luxia,ang.ruxo)<0.2&&near(ang.mixa,ang.ruxo)<0.2;
    flag.classList.toggle('on',tri);
    ph.innerHTML=L.map(m=>`<span class="moon-dot" style="background:${m.color}"></span>${m.name}: ${Math.round(ang[m.id]*180/Math.PI)}°`).join(' &nbsp; ');
  }
  inp.addEventListener('input',draw);
  $('#play').onclick=e=>{
    if(timer){clearInterval(timer);timer=null;e.target.textContent='▶ Reproducir';return}
    e.target.textContent='❚❚ Pausar';
    timer=setInterval(()=>{let v=+inp.value+1;if(v>260)v=0;inp.value=v;draw()},120);
    window._simTimer=timer;
  };
  $('#tc').onclick=()=>{inp.value=0;draw()};
  draw();
};

/* --- religión --- */
let godFilter={p:'Todos',q:''}, godScroll=0, godBack=false, godLast='';
views.religion=()=>`
<p class="eyebrow">Fe y cosmos</p><h1>Religión</h1>
<div class="prose lead">${paras(window.RELIGION.intro)}</div>
${video('religion','Los dioses de Zyralis')}
<h2>Los tres primigenios</h2>
<div class="grid">${window.RELIGION.primigenios.map(p=>`<a class="card god" href="#/religion/${norm(p.name)}">${art(norm(p.name))}<span class="k"><span class="tag t-${norm(p.domain)}">${esc(p.domain)}</span> · luna ${esc(p.moon)}</span><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p><p class="muted" style="font:.8rem var(--sans)">Ver ficha completa →</p></a>`).join('')}</div>
<h2>Los treinta dioses menores conocidos</h2>
<div class="controls">
  <input type="search" id="gq" placeholder="Buscar dios, dominio o raza…" aria-label="Buscar dioses">
  ${['Todos','Orden','Caos','Elemental'].map(p=>`<button class="chip" data-p="${p}" aria-pressed="${p===godFilter.p}">${p}</button>`).join('')}
  <span class="count" id="gcount"></span>
</div>
<div class="grid" id="glist"></div>`;
views.religion.after=()=>{
  function render(){
    const q=norm(godFilter.q);
    const list=G.filter(g=>(godFilter.p==='Todos'||g.pantheon===godFilter.p)&&(!q||norm(g.name+' '+g.domain+' '+g.race).includes(q)));
    $('#gcount').textContent=list.length+' de '+G.length;
    $('#glist').innerHTML=list.map(g=>`<a class="card god" data-id="${g.id}" href="#/religion/${g.id}">${art(g.id)}<span class="k"><span class="tag t-${norm(g.pantheon)}">${g.pantheon}</span> · ${esc(g.race)}</span><h3>${esc(g.name)}</h3><p><strong>${esc(g.domain)}</strong></p><p class="muted" style="font:.8rem var(--sans)">Ver ficha completa →</p></a>`).join('')||'<p class="muted">Ningún dios coincide.</p>';
  }
  $('#gq').value=godFilter.q;
  $('#gq').addEventListener('input',e=>{godFilter.q=e.target.value;render()});
  $$('.chip[data-p]').forEach(c=>c.onclick=()=>{godFilter.p=c.dataset.p;$$('.chip[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===c));render()});
  $('#glist').addEventListener('click',e=>{{const c=e.target.closest('.god');if(c)godLast=c.dataset.id||c.getAttribute('href').split('/').pop()}});
  render();
};


/* --- dónde se practica cada religión (por etnia y nación) --- */
const ETNIAS=[['anor','Anor'],['dail','Dail'],['edorianos','Edorianos'],['gatharb','Gatharb'],['halflings','Halflings'],['kaorianos','Kaorianos'],['kelaq','Kelaq'],['kharargun','Kharargun'],['kolvorn','Kolvorn'],['larthalas','Larthalas'],['mozgur','Mozgur'],['phax','Phax'],['shardak','Shar’dak (Katari)'],['smot','Smot'],['yundur','Yundur']];
const ETN=Object.fromEntries(ETNIAS);
function credoRows(god){const out=[];for(const n of N){for(const [e,rs] of ((window.CREDOS||{})[n.id]||[])) if(rs.includes(god)) out.push({n,e,shared:rs.length>1});}return out}
function credoBlock(god){
  const rows=credoRows(god); if(!rows.length) return `<section class="credos"><h2>Dónde se practica</h2><p class="muted">Ninguna nación conocida la tiene como religión mayoritaria de alguna etnia.</p></section>`;
  const ets=ETNIAS.filter(([id])=>rows.some(r=>r.e===id));
  return `<section class="credos" data-god="${god}"><h2>Dónde se practica</h2>
  <p class="muted">Naciones donde una etnia sigue a esta divinidad como religión mayoritaria.</p>
  <div class="controls"><label for="cet">Etnia</label><select id="cet"><option value="">Todas las etnias</option>${ets.map(([id,nm])=>`<option value="${id}">${esc(nm)}</option>`).join('')}</select><span class="count" id="ccount"></span></div>
  <div class="grid" id="clist"></div></section>`;
}
function credoAfter(){
  const box=$('.credos'); const sel=$('#cet'); if(!box||!sel) return;
  const god=box.dataset.god, rows=credoRows(god);
  function render(){
    const e=sel.value, list=rows.filter(r=>!e||r.e===e);
    const byN=new Map(); list.forEach(r=>{if(!byN.has(r.n.id))byN.set(r.n.id,{n:r.n,es:[]});byN.get(r.n.id).es.push(r)});
    $('#ccount').textContent=byN.size+(byN.size===1?' nación':' naciones');
    $('#clist').innerHTML=[...byN.values()].map(({n,es})=>`<a class="card hc" href="#/naciones/${n.id}">${window.Heraldica&&Heraldica.get(n.id)?`<span class="hthumb">${Heraldica.shield(Heraldica.get(n.id),38)}</span>`:''}<span class="k">${esc(n.cont)}</span><h3>${esc(n.name)}</h3><p>${es.map(r=>esc(ETN[r.e]||r.e)+(r.shared?' (junto a otras religiones)':'')).join(' · ')}</p></a>`).join('');
  }
  sel.addEventListener('change',render); render();
}

views.dios=id=>{
  const PR=window.RELIGION.primigenios.map(p=>({id:norm(p.name),name:p.name,pantheon:p.domain,race:'Primigenio · luna '+p.moon,domain:'Primigenio del '+({Orden:'Orden',Caos:'Caos',Elemental:'Elemento'}[p.domain]||p.domain),text:p.text}));
  const pool=PR.some(x=>x.id===id)?PR:G;
  const i=pool.findIndex(g=>g.id===id); if(i<0) return notFound();
  const g=pool[i], pv=pool[(i+pool.length-1)%pool.length], nx=pool[(i+1)%pool.length];
  return `<p class="crumbs"><a href="#/religion">Religión</a> › ${esc(g.name)}</p>
<article class="gpage">
  ${ARTE[g.id]?`<a class="gfull" href="img/arte/${g.id}.jpg" target="_blank" rel="noopener" title="Abrir la imagen a tamaño completo"><img class="art" src="img/arte/${g.id}.jpg" alt="${esc(ARTE[g.id])}" width="1600" height="900" decoding="async"></a>`:''}
  <p class="eyebrow"><span class="tag t-${norm(g.pantheon)}">${g.pantheon}</span> · ${esc(g.race)}</p>
  <h1>${esc(g.name)}</h1>
  <p class="lead"><strong>${esc(g.domain)}</strong></p>
  <div class="prose"><p>${esc(g.text)}</p></div>
  ${credoBlock(g.id)}
  <nav class="gnav" aria-label="Otros dioses"><a href="#/religion/${pv.id}">← ${esc(pv.name)}</a><a href="#/religion">Volver a Religión</a><a href="#/religion/${nx.id}">${esc(nx.name)} →</a></nav>
</article>`;
};

/* --- pueblos --- */
views.pueblos=()=>`
<p class="eyebrow">Gentes de Eryndor</p><h1>Pueblos</h1>
<p class="lead prose">Diecisiete pueblos comparten Eryndor, algunos nacidos en él y otros llegados hace más de mil trescientos años. Todos llevan más de trescientos años viviendo bajo la misma Barrera.</p>
${video('pueblos','Los pueblos de Eryndor')}
<div class="grid" style="margin-top:1rem">${P.map(p=>`<a class="card" href="#/pueblos/${p.id}">${pimg(p.id)}<span class="k">${esc(p.kind)}</span><h3>${esc(p.name_short)}</h3><p><em>${esc(p.epithet)}</em></p></a>`).join('')}</div>
<h2 style="margin-top:2rem">Otras especies</h2>
<div class="prose"><p>En Eryndor es raro encontrar comunidades de otras especies. Aun así, de vez en cuando se ve a algún individuo suelto: un <strong>infernis</strong>, un <strong>drakon</strong>, un <strong>firbolg</strong>, un <strong>fungril</strong>, un <strong>ribbet</strong>, un <strong>simiah</strong>, un <strong>faun</strong> o una <strong>galapa</strong>.</p>
<p>Encontrarse con ellos provoca extrañeza, rechazo y, a veces, miedo. No suelen ser aceptados ni bienvenidos allá donde llegan.</p></div>`;
function pueblosCredos(eid,gob){
  const gname=id=>{const g=G.find(x=>x.id===id)||window.RELIGION.primigenios.map(q=>({id:norm(q.name),name:q.name})).find(x=>x.id===id);return g?`<a href="#/religion/${g.id}">${esc(g.name)}</a>`:esc(id)};
  const rows=[];for(const n of N){const e=((window.CREDOS||{})[n.id]||[]).find(x=>x[0]===eid);if(e)rows.push({n,rs:e[1],gov:gob.some(g=>g.id===n.id)})}
  if(!rows.length) return '';
  return `<h2>Religión por nación</h2><p class="muted">Religión mayoritaria de esta etnia en cada nación donde vive.</p>
  <div class="grid">${rows.map(({n,rs,gov})=>`<div class="card hc">${window.Heraldica&&Heraldica.get(n.id)?`<span class="hthumb">${Heraldica.shield(Heraldica.get(n.id),38)}</span>`:''}<span class="k">${esc(n.cont)}${gov?' · la gobiernan':''}</span><h3><a href="#/naciones/${n.id}">${esc(n.name)}</a></h3><p class="rels">${rs.map(gname).join(' · ')}</p></div>`).join('')}</div>`;
}
views.pueblo=id=>{
  const p=P.find(x=>x.id===id); if(!p) return notFound();
  const cu=((window.CULTURA||{}).pueblos||{})[p.id]||{}; const f=p.fields, rows=[['Piel',f['Color de piel']],['Estatura',f['Estatura']],['Dónde viven',f['Geografía típica']],['Religión',f['Religión']],['Economía',f['Economía']],['Lengua',cu.lengua],['Moneda',cu.moneda],['Festividad',cu.fiesta],['Gremio',cu.gremio]].filter(r=>r[1]);
  const gl=({Dail:'Dail',Anor:'Anor',Edorianos:'Edoriano',Kaorianos:'Kaoriano',Gatharb:'Gatharb',Halflings:'Halfling',Kelaq:'Kelaq',Kharargun:'Kharargun',Kolvorn:'Kolvorn',Larthalas:'Larthalas',Mozgur:'Mozgur',Phax:'Phax','Shar’dak':'Katari',Yundur:'Yundur'})[p.name_short];
  const gob=N.filter(n=>n.group===gl||(gl&&new RegExp('(^|[^\\p{L}])'+gl+'([^\\p{L}]|$)','u').test(n.govEth||'')));
  return `<p class="crumb"><a href="#/pueblos">Pueblos</a> › ${esc(p.name_short)}</p>
  <p class="eyebrow">${esc(p.kind)}</p><h1>${esc(p.name_short)}</h1><p class="lead"><em>${esc(p.epithet)}</em></p>
  ${pimg(p.id,"wide")}
  <div class="prose">${paras(p.intro)}</div>
  ${video('pueblo:'+p.id,'Los '+p.name_short+' en un minuto',true)}
  <dl class="facts">${rows.map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
  ${gob.length?`<h2>Estados que gobiernan</h2><p>${gob.map(n=>`<a href="#/naciones/${n.id}">${esc(n.name)}</a>`).join(' · ')}</p>`:''}
  ${pueblosCredos(p.id,gob)}`;
};

/* --- naciones --- */
/* --- tipos de gobierno --- */
const GOBIERNOS=[
 ['Reino',/^Reino de /,'Monarquía hereditaria','Lo gobierna un rey o una reina con epíteto y numeral dinástico (Rey Hironori III «Mano de Hielo»). Es el título más común y el de los estados más grandes y poderosos (Miroku, Ruala, Bulba). Solo Chy’at y Linesi tienen reina.'],
 ['Gran Ducado',/^Gran Ducado de /,'Ducado de rango superior','Lo gobierna un Gran Duque, título hereditario por encima del duque y por debajo del rey. Son estados de tamaño medio que se mantienen independientes: Mukon, por ejemplo, forma parte de la Liga del Hielo Marino.'],
 ['Ducado',/^Ducado de /,'Ducado hereditario','Lo gobierna un duque o una duquesa. Suelen ser estados pequeños o de origen derivado: nacidos de la división de un territorio (Ashan se separó de Narn’ak) o entregados a una rama de la familia reinante (Myn’ar respecto a Ruala). Muchos dependen de un vecino mayor que los protege.'],
 ['Divino Ducado',/^Divino Ducado /,'Teocracia','Es el único estado donde el gobernante es a la vez jefe político y sumo sacerdote: el Duque Divino de Sprineia interpreta la voluntad de Kaelith y toda decisión de gobierno se lee como un mandato suyo.'],
 ['Horda',/^Horda de /,'Jefatura guerrera Mozgur','Estado orco independiente al mando de un Gran Jefe, cuyo título varía según la especialidad de la horda: Gran Anciano en Agekh (justicia de Lupan), Gran Capitán del Mar en Borok (flota). Son pequeñas, surgidas de clanes que se separaron de otras hordas.'],
 ['Hordas Unidas',/^Hordas Unidas de /,'Confederación de hordas','Varias hordas se unen bajo un mando común. En Coskurt (goblins), Korob y Kilima manda un Gran Conciliador elegido por el concilio de líderes; Coskurt cambia de capital cada dos años y Korob reúne cuatro religiones. Craglen es la excepción: nació de la unificación forzada de los clanes bajo un Gran Señor de la Guerra.'],
 ['Khanato',/^Khanato de /,'Monarquía imperial Edoriana','Edorium, último resto del Imperio Edoriano, está gobernado por un Khan. Su política gira en torno a recuperar la gloria perdida, y el poder del Khan se apoya en el ejército y en la represión de las rebeliones Phax internas.'],
 ['Triunvirato',/^Triunvirato de /,'Tres líderes de igual rango','Gobiernan juntos tres Grandes Líderes sin jerarquía entre ellos. En Houndia cada uno representa a una tribu Anor y ninguna puede actuar militarmente sin el acuerdo de las otras dos (Pacto de las Tres Llamas). En Yaltukur representan a Kelaq, Yundur y Phax, con el culto a Dus como terreno neutral (Pacto de las Tres Voces).'],
 ['Federación',/^Federación de /,'República federal Halfling','Federación de ciudades gobernada por una Presidenta elegida por los representantes de las ciudades miembro: cada cinco años en Cildan, por votación en una asamblea federal anual en Stilminia. Es el único modelo electivo y democrático de Eryndor.'],
 ['Tribus Unidas',/^Tribus Unidas de /,'Jefatura nómada electiva','Rauven elige cada tres años a un Gran Jefe Nómada en un consejo de líderes tribales. Tiene una capital fija, pero el Gran Jefe gobierna en movimiento junto a las tribus.'],
 ['Clanes',/^Clanes de /,'Consejo de clanes sin líder','Zrald no tiene gobernante único: decide un consejo donde cada clan tiene su espacio y sus voces pesan por igual. Se creó para que ninguna de las etnias que conviven allí (Kolvorn, orcos y Phax) tuviera supremacía.']
];
function gobiernosBlock(){
  return `<details class="gobwrap"><summary>¿En qué se diferencian los tipos de gobierno?</summary><p class="muted">Cómo se gobiernan los estados de Eryndor.</p>
  <div class="gobs">${GOBIERNOS.map(([t,rx,sub,txt])=>{const l=N.filter(n=>rx.test(n.name));return `<details class="gob"><summary><strong>${esc(t)}</strong> <span class="muted">· ${esc(sub)} · ${l.length} ${l.length===1?'estado':'estados'}</span></summary><p>${esc(txt)}</p>${l.length<=12?`<p class="muted">${l.map(n=>`<a href="#/naciones/${n.id}">${esc(n.name)}</a>`).join(' · ')}</p>`:`<p class="muted">Ejemplos: ${l.slice(0,6).map(n=>`<a href="#/naciones/${n.id}">${esc(n.name)}</a>`).join(' · ')}…</p>`}</details>`}).join('')}</div></details>`;
}
let nf={c:'Todas',g:'Todas',q:''};
views.naciones=()=>{
  const groups=['Todas',...[...new Set(N.map(n=>n.group))].sort()];
  return `<p class="eyebrow">Mapa político</p><h1>Naciones</h1>
  <p class="lead prose">Reinos, ducados, hordas, federaciones y triunviratos repartidos entre Dirianur, Numaria y sus islas.</p>
  ${gobiernosBlock()}
  <div class="controls">
    <input type="search" id="nq" placeholder="Buscar estado, capital o gobernante…" aria-label="Buscar naciones">
    <select id="nc" aria-label="Región">${['Todas','Dirianur','Numaria','Gorma','Yinda'].map(c=>`<option>${c}</option>`).join('')}</select>
    <select id="ng" aria-label="Pueblo que gobierna">${groups.map(c=>`<option>${c}</option>`).join('')}</select>
    <span class="count" id="ncount"></span>
  </div><div class="grid" id="nlist"></div>`;
};
views.naciones.after=()=>{
  function render(){
    const q=norm(nf.q);
    const list=N.filter(n=>(nf.c==='Todas'||n.cont===nf.c)&&(nf.g==='Todas'||n.group===nf.g)&&(!q||norm(n.name+' '+n.capital+' '+n.ruler).includes(q)));
    $('#ncount').textContent=list.length+' de '+N.length;
    $('#nlist').innerHTML=list.map(n=>`<a class="card hc" href="#/naciones/${n.id}">${window.Heraldica&&Heraldica.get(n.id)?`<span class="hthumb">${Heraldica.shield(Heraldica.get(n.id),38)}</span>`:''}<span class="k">${esc(n.cont)} · ${esc(n.group)}</span><h3>${esc(n.name)}</h3><p>Capital: ${esc(n.capital.split('(')[0].trim())}</p></a>`).join('')||'<p class="muted">Ningún estado coincide.</p>';
  }
  $('#nq').value=nf.q;$('#nc').value=nf.c;$('#ng').value=nf.g;
  $('#nq').oninput=e=>{nf.q=e.target.value;render()};$('#nc').onchange=e=>{nf.c=e.target.value;render()};$('#ng').onchange=e=>{nf.g=e.target.value;render()};
  render();
};
function heraldPanel(n){
  const h=window.Heraldica&&Heraldica.get(n.id); if(!h) return '';
  const t=Heraldica.texto(h);
  return `<div class="heraldry" id="heraldry"><figure class="hfig"><div class="hshield">${Heraldica.shield(h)}</div><figcaption><b>Escudo</b><span>${esc(t.escudo)}</span><button class="btn" data-dl="escudo">Descargar SVG</button></figcaption></figure>
  <figure class="hfig"><div class="hflag">${Heraldica.flag(h)}</div><figcaption><b>Bandera</b><span>${esc(t.bandera)}</span><button class="btn" data-dl="bandera">Descargar SVG</button></figcaption></figure></div>`;
}
function gentPl(id){const g=(window.GENT||{})[id];if(!g)return '';const pl=/o$/.test(g)?g+'s':/e$/.test(g)?g+'s':g+'es';return 'los '+pl+(/o$/.test(g)?' (f.: '+g.slice(0,-1)+'a)':'')}
views.nacion=id=>{
  const n=N.find(x=>x.id===id); if(!n) return notFound();
  const rows=[['Gobierna',n.govEth],['Pueblos',n.eths],['Habitantes',gentPl(n.id)],['Producto estrella',(window.ECON||{})[n.id]],['Capital',n.capital],['Religión',n.rel],['Gobernante',n.ruler],...(window.monedaRows?window.monedaRows(n.id):[])].filter(r=>r[1]);
  return `<p class="crumb"><a href="#/naciones">Naciones</a> › ${esc(n.name)}</p>
  <p class="eyebrow">${esc(n.loc)}</p><h1>${esc(n.name)}</h1>
  <dl class="facts">${rows.map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
  ${heraldPanel(n)}
  <h2>Mapas</h2><div class="nmaps" id="nmaps"><p class="muted">Cargando mapas…</p></div>
  <p><a class="btn" href="#/mapa/${n.id}" style="display:inline-block;padding:.45rem 1rem;border:1px solid var(--line);border-radius:999px;font:600 .85rem var(--sans)">📍 Ver en el mapa interactivo</a></p>
  <h2>Historia</h2><div class="prose">${paras(n.history)}</div>
  ${n.notes?`<h2>Notas</h2><div class="prose"><p>${esc(n.notes)}</p></div>`:''}`;
};

/* mapas por país: político, biomas, etnias y religiones */
function loadCapas(cb){ if(window.CAPAS) return cb(); const s=document.createElement('script'); s.src='data/capas.js'; s.onload=cb; document.head.appendChild(s); }
const bboxOf=d=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(const m of d.matchAll(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g)){const x=+m[1],y=+m[2]; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y;} return {x:x0,y:y0,w:x1-x0,h:y1-y0}};
const shortName=n=>n.name.replace(/^(Reino|Gran Ducado|Divino Ducado|Ducado|Horda|Hordas Unidas|Tribus Unidas|Triunvirato|Federación|Khanato|Clanes) de /,'');
views.nacion.after=id=>{
  const n=N.find(x=>x.id===id), box=$('#nmaps'); if(!n||!box) return;
  $$('#heraldry [data-dl]').forEach(b=>b.onclick=()=>{const h=Heraldica.get(id), k=b.dataset.dl, svg=k==='escudo'?Heraldica.shield(h):Heraldica.flag(h);
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})); a.download=k+'-'+id+'.svg'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
  loadCapas(()=>{
    if(!$('#nmaps')) return;
    const C=window.CAPAS, M=window.MAPA, me=M.estados.find(e=>e.id===id); if(!me){box.innerHTML='';return}
    const bb=bboxOf(me.d), asp=4/3; let w=Math.max(bb.w*1.7,90), h=Math.max(bb.h*1.7,90/asp);
    if(w/h<asp) w=h*asp; else h=w/asp;
    const vx=Math.max(0,Math.min(M.w-w,bb.x+bb.w/2-w/2)), vy=Math.max(0,Math.min(M.h-h,bb.y+bb.h/2-h/2)), vbs=`${vx.toFixed(1)} ${vy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
    const px=w/440, ocean='#2f4f80';
    const dim=`<path d="M0,0H${M.w}V${M.h}H0Z ${me.d}" fill-rule="evenodd" fill="rgba(8,10,25,.6)"/>`;
    const edge=`<path d="${me.d}" fill="none" stroke="#e6c27a" stroke-width="${(2*px).toFixed(2)}" fill-rule="evenodd"/>`;
    const cap=`<circle cx="${me.x}" cy="${me.y}" r="${(3.6*px).toFixed(2)}" fill="#fff" stroke="#0b0d1c" stroke-width="${px.toFixed(2)}"/><text x="${me.x}" y="${(me.y-6*px).toFixed(2)}" text-anchor="middle" class="sn" style="font-size:${(11*px).toFixed(2)}px;stroke-width:${(3*px).toFixed(2)}px">${esc(me.cap)}</text>`;
    const fig=(t,inner,legend)=>`<figure class="nmap"><a href="#/mapa/${id}" aria-label="${t}: abrir el mapa interactivo"><svg viewBox="${vbs}" role="img" aria-label="${t} de ${esc(n.name)}"><rect x="0" y="0" width="${M.w}" height="${M.h}" fill="${ocean}"/>${inner}</svg></a><figcaption><b>${t}</b>${legend||''}</figcaption></figure>`;
    const neighbors=M.estados.filter(e=>{if(e.id===id)return false;const b=bboxOf(e.d);return b.x<vx+w&&b.x+b.w>vx&&b.y<vy+h&&b.y+b.h>vy});
    const pol=M.estados.map(e=>`<path d="${e.d}" fill="${(C.est[e.id]||{}).col||'#888'}" fill-opacity="${e.id===id?.95:.6}" stroke="#fff" stroke-opacity=".7" stroke-width="${(.8*px).toFixed(2)}" fill-rule="evenodd"/>`).join('')
      +edge+neighbors.map(e=>{const b=bboxOf(e.d),nn=N.find(x=>x.id===e.id);return `<text x="${(b.x+b.w/2).toFixed(1)}" y="${(b.y+b.h/2).toFixed(1)}" text-anchor="middle" class="sn" style="font-size:${(9*px).toFixed(2)}px;stroke-width:${(2.5*px).toFixed(2)}px">${esc(shortName(nn))}</text>`}).join('')
      +`<text x="${(bb.x+bb.w/2).toFixed(1)}" y="${(bb.y+bb.h/2+14*px).toFixed(1)}" text-anchor="middle" class="sn" style="font-size:${(13*px).toFixed(2)}px;stroke-width:${(3.5*px).toFixed(2)}px">${esc(shortName(n))}</text>`+cap;
    const lg=(list,names,cols)=>`<ul class="legend nleg">${list.map(([k,pc])=>`<li><i style="background:${cols[k]||'#999'}"></i>${esc(names[k]||'')} <span>${pc}%</span></li>`).join('')}</ul>`;
    const E=C.est[id]||{c:[],r:[]};
    const rcol={}; Object.keys(C.rn).forEach(k=>{if(!rcol[C.rn[k]])rcol[C.rn[k]]=C.rc[k]});   // una fe = un nombre = un color
    const rByName={}; E.r.forEach(([k,pc])=>{const nm=C.rn[k]; rByName[nm]=(rByName[nm]||0)+pc});
    const rList=Object.entries(rByName).sort((x,y)=>y[1]-x[1]);
    const cul=Object.entries(C.cults).map(([k,v])=>`<path d="${v[1]}" fill="${v[0]}" fill-opacity=".9" stroke="#333" stroke-opacity=".35" stroke-width=".5"/>`).join('');
    const rel=Object.entries(C.relig).map(([k,v])=>`<path d="${v[1]}" fill="${rcol[C.rn[k]]||v[0]}" fill-opacity=".9" stroke="#333" stroke-opacity=".35" stroke-width=".5"/>`).join('');
    const base=`<image href="img/mapa-biomas.png" x="0" y="0" width="${M.w}" height="${M.h}"/>`;
    box.innerHTML=fig('Mapa político',pol)
      +fig('Biomas',base+dim+edge+cap)
      +fig('Distribución de etnias',base.replace('<image','<image opacity=".35"')+cul+dim+edge+cap,lg(E.c,C.cn,C.cc))
      +fig('Distribución de religiones',base.replace('<image','<image opacity=".35"')+rel+dim+edge+cap,`<ul class="legend nleg">${rList.map(([nm,pc])=>`<li><i style="background:${rcol[nm]||'#999'}"></i>${esc(nm)} <span>${pc}%</span></li>`).join('')}</ul>`);
  });
};

/* --- historia --- */
views.historia=()=>{
  let lastEra='';
  const items=H.map(h=>{
    const era=h.era!==lastEra?`<div class="era">${esc(h.era)}</div>`:''; lastEra=h.era;
    return `${era}<div class="tl ${h.id==='barrera'?'barrera':''}"><div class="when">${esc(h.when)}</div>
    <details ${h.id==='ruptura'?'open':''}><summary>${esc(h.title)}</summary>${paras(h.text)}${video('historia:'+h.id,h.title,true)}</details></div>`;
  }).join('');
  return `<p class="eyebrow">Cronología</p><h1>Historia de Eryndor</h1>
  <p class="lead prose">Un resumen de lo que cuentan las crónicas y los archivos de los templos de Dus. Año 0 es la noche en que se levantó la Barrera.</p>
  ${video('historia','La historia de Eryndor')}
  <div class="timeline">${items}</div>
  <h2>Cuatro teorías sobre la Barrera</h2>
  <p class="prose">Nadie conserva registros del origen de la Barrera, y los habitantes de Eryndor han formado cuatro teorías, cada una atribuida a un dios menor.</p>
  <div class="grid">${window.TEORIAS.map(t=>`<div class="card"><span class="k">${esc(t.dios)}</span><h3>${esc(t.titulo)}</h3><p>${esc(t.text)}</p></div>`).join('')}</div>`;
};

/* --- mapa --- */
const M=window.MAPA;
const BIOMAS=[['Llanuras','#fae864'],['Sabana','#f4ff55'],['Praderas','#c8d68f'],['Desierto frío','#b5b887'],['Bosques','#b6d95d'],['Bosque templado caducifolio','#29bc56'],['Selva templada','#409c43'],['Selva tropical','#7dcb35'],['Taiga','#4b6b32'],['Tundra','#4b9683'],['Glaciar','#d5e7eb'],['Humedal / pantano','#916e0b']];
views.mapa=()=>{
  const byId=Object.fromEntries(N.map(n=>[n.id,n]));
  return `<p class="eyebrow">Dirianur · Numaria</p><h1>Mapa de Eryndor</h1>
  <p class="lead prose">Toca un estado para ver su capital y su ficha. Arrastra para moverte y usa la rueda o los botones para acercar.</p>
  <div class="controls">
    <input type="search" id="mq" list="mlist" placeholder="Buscar un estado o una capital…" aria-label="Buscar estado en el mapa">
    <datalist id="mlist">${N.map(n=>`<option value="${esc(n.name)}"></option>`).join('')}</datalist>
    <select id="mlayer" class="chip" aria-label="Capa del mapa"><option value="biomas">Capa: Biomas</option><option value="politico">Capa: Político</option><option value="etnias">Capa: Etnias</option><option value="religiones">Capa: Religiones</option></select>
    <label class="chip"><input type="checkbox" id="mborders" checked> Territorios</label>
    <label class="chip"><input type="checkbox" id="mnames" checked> Nombres de estados</label>
    <label class="chip"><input type="checkbox" id="mlabels"> Capitales con nombre</label>
    <label class="chip"><input type="checkbox" id="mgt" checked> Continentes e islas</label>
    <label class="chip"><input type="checkbox" id="mgm" checked> Mares y golfos</label>
    <label class="chip"><input type="checkbox" id="mgc" checked> Costas</label>
  </div>
  <div class="mapwrap">
    <div class="mapbox">
      <svg id="mapsvg" viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="Mapa político de Eryndor con la capital de cada estado">
        <rect id="mocean" x="0" y="0" width="${M.w}" height="${M.h}" fill="#2f4f80" style="display:none"/>
        <image id="mimg" href="img/mapa-biomas.png" x="0" y="0" width="${M.w}" height="${M.h}"/>
        <g id="mlayers"></g>
        <g id="mstates">${M.estados.map(e=>`<path class="st" data-id="${e.id}" d="${e.d}" fill-rule="evenodd"><title>${esc(byId[e.id].name)}</title></path>`).join('')}</g>
        <g id="mgeo"></g>
        <g id="mnames-g"></g>
        <g id="mcaps">${M.estados.map(e=>`<g class="cap" data-id="${e.id}" transform="translate(${e.x},${e.y})"><circle class="cd" r="3"/><text class="ct" y="-5" text-anchor="middle">${esc(e.cap)}</text></g>`).join('')}</g>
      </svg>
      <div class="zoombtns"><button class="btn" id="zin" aria-label="Acercar">＋</button><button class="btn" id="zout" aria-label="Alejar">−</button><button class="btn" id="zres" aria-label="Ver todo">⟲</button></div>
    </div>
    <aside class="mapinfo"><div id="minfo" aria-live="polite"><p class="muted">Selecciona un estado en el mapa.</p></div><div id="mlegend"></div></aside>
  </div>`;
};
views.mapa.after=(sel)=>{
  const svg=$('#mapsvg'), W=M.w, H=M.h; let vb={x:0,y:0,w:W,h:H}, selId=null;
  const byId=Object.fromEntries(N.map(n=>[n.id,n])), mp=Object.fromEntries(M.estados.map(e=>[e.id,e]));
  const nameG=$('#mnames-g'), NS='http://www.w3.org/2000/svg', shortName=n=>n.name.replace(/^(Reino|Gran Ducado|Divino Ducado|Ducado|Horda|Hordas Unidas|Tribus Unidas|Triunvirato|Federación|Khanato|Clanes) de /,'');
  const lbl=M.estados.map(e=>{const bb=$(`.st[data-id="${e.id}"]`,svg).getBBox(), t=document.createElementNS(NS,'text');
    t.setAttribute('class','sn'); t.setAttribute('text-anchor','middle'); t.textContent=shortName(byId[e.id]);
    t.setAttribute('x',bb.x+bb.width/2); t.setAttribute('y',bb.y+bb.height/2); nameG.appendChild(t); return {t,bw:bb.width,id:e.id}});
  const geoG=$('#mgeo'); const geo=(window.ETIQ||[]).map(([k,txt,x,y,r,sz])=>{const t=document.createElementNS(NS,'text');t.setAttribute('class','geo g'+(k==='i'?'t':k));t.setAttribute('text-anchor','middle');t.textContent=txt;geoG.appendChild(t);return {t,k,x,y,r,sz}});
  const apply=()=>{
    vb.w=Math.min(W,Math.max(W/10,vb.w)); vb.h=vb.w*H/W;
    vb.x=Math.min(W-vb.w,Math.max(0,vb.x)); vb.y=Math.min(H-vb.h,Math.max(0,vb.y));
    svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const px=vb.w/svg.getBoundingClientRect().width;      // unidades de mapa por píxel
    $$('.cd',svg).forEach(c=>c.setAttribute('r',(3.6*px).toFixed(2)));
    $$('.ct',svg).forEach(t=>{t.style.fontSize=(12*px).toFixed(2)+'px';t.setAttribute('y',(-6*px).toFixed(2));t.style.strokeWidth=(3*px).toFixed(2)});
    svg.classList.toggle('zoomed',W/vb.w>=2.6);
    lbl.forEach(l=>{const fs=11*px; l.t.style.fontSize=fs.toFixed(2)+'px'; l.t.style.strokeWidth=(3*px).toFixed(2);
      l.t.style.display=(l.bw/px>l.t.textContent.length*6.2+8||l.id===selId)?'block':'none'});
    $$('.st',svg).forEach(p=>p.style.strokeWidth=(1*px).toFixed(2));
    geo.forEach(g=>{const z=W/vb.w, minPx=g.k==='t'?13:8, fs=Math.max(g.sz,minPx*px); g.t.setAttribute('x',g.x);g.t.setAttribute('y',g.y);g.t.setAttribute('transform','rotate('+g.r+' '+g.x+' '+g.y+')');
      g.t.style.fontSize=fs.toFixed(2)+'px'; g.t.style.strokeWidth=(2.5*px).toFixed(2); g.t.style.display=((g.k==='t'&&g.sz>=28&&z>3)||(g.sz<=10&&z<(g.sz<=7?3.5:1.8)))?'none':''});
  };
  const zoomAt=(f,cx,cy)=>{ // cx,cy en coordenadas de mapa
    const nw=Math.min(W,Math.max(W/10,vb.w/f)), k=nw/vb.w;
    vb.x=cx-(cx-vb.x)*k; vb.y=cy-(cy-vb.y)*k; vb.w=nw; apply();
  };
  const toMap=(ev)=>{const r=svg.getBoundingClientRect();return [vb.x+(ev.clientX-r.left)/r.width*vb.w, vb.y+(ev.clientY-r.top)/r.height*vb.h]};
  svg.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=toMap(e);zoomAt(e.deltaY<0?1.25:0.8,x,y)},{passive:false});
  $('#zin').onclick=()=>zoomAt(1.5,vb.x+vb.w/2,vb.y+vb.h/2);
  $('#zout').onclick=()=>zoomAt(1/1.5,vb.x+vb.w/2,vb.y+vb.h/2);
  $('#zres').onclick=()=>{vb={x:0,y:0,w:W,h:H};apply()};
  // arrastrar (ratón y táctil) y pellizcar
  const ptrs=new Map(); let moved=0,last=null,pinch=0;
  svg.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved=0;last=[e.clientX,e.clientY];if(ptrs.size==2){const a=[...ptrs.values()];pinch=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])}});
  window.addEventListener('pointermove',onMove); window.addEventListener('pointerup',onUp); window.addEventListener('pointercancel',onUp);
  function onMove(e){
    if(!ptrs.has(e.pointerId))return; ptrs.set(e.pointerId,[e.clientX,e.clientY]);
    if(ptrs.size==2){const a=[...ptrs.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(pinch){const r=svg.getBoundingClientRect();const mx=vb.x+((a[0][0]+a[1][0])/2-r.left)/r.width*vb.w,my=vb.y+((a[0][1]+a[1][1])/2-r.top)/r.height*vb.h;zoomAt(d/pinch,mx,my)}pinch=d;moved=99;return}
    if(!last)return; const r=svg.getBoundingClientRect(), dx=e.clientX-last[0], dy=e.clientY-last[1]; moved+=Math.abs(dx)+Math.abs(dy);
    if(moved>5){vb.x-=dx/r.width*vb.w; vb.y-=dy/r.height*vb.h; apply()} last=[e.clientX,e.clientY];
  }
  function onUp(e){ptrs.delete(e.pointerId);if(!ptrs.size){last=null;pinch=0}}
  views.mapa._cleanup=()=>{window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);window.removeEventListener('pointercancel',onUp)};
  // selección
  function select(id,zoom){
    selId=id; apply(); $$('.st',svg).forEach(p=>p.classList.toggle('sel',p.dataset.id===id)); $$('.cap',svg).forEach(c=>c.classList.toggle('sel',c.dataset.id===id));
    const n=byId[id]; if(!n)return;
    $('#minfo').innerHTML=`<p class="eyebrow">${esc(n.cont)}</p><h3 style="font-size:1.5rem">${esc(n.name)}</h3>
      <dl class="facts"><dt>Capital</dt><dd>${esc(n.capital)}</dd><dt>Gobierna</dt><dd>${esc(n.govEth)}</dd><dt>Gobernante</dt><dd>${esc(n.ruler)}</dd></dl>
      <p><a href="#/naciones/${n.id}">Ver la ficha completa →</a></p>`;
    if(zoom){const bb=$(`.st[data-id="${id}"]`,svg).getBBox(), w=Math.max(bb.width*1.6,W/6);
      vb.w=Math.min(W,w); vb.h=vb.w*H/W; vb.x=bb.x+bb.width/2-vb.w/2; vb.y=bb.y+bb.height/2-vb.h/2; apply()}
  }
  svg.addEventListener('click',e=>{ if(moved>5) return; const t=e.target.closest('.cap,.st'); if(t) select(t.dataset.id,false); });
  $('#mborders').onchange=e=>svg.classList.toggle('noborders',!e.target.checked);
  $('#mnames').onchange=e=>svg.classList.toggle('nonames',!e.target.checked);
  $('#mgt').onchange=e=>svg.classList.toggle('nogt',!e.target.checked);
  $('#mgm').onchange=e=>svg.classList.toggle('nogm',!e.target.checked);
  $('#mgc').onchange=e=>svg.classList.toggle('nogc',!e.target.checked);
  $('#mlabels').onchange=e=>svg.classList.toggle('alllabels',e.target.checked);
  $('#mq').addEventListener('input',e=>{const q=norm(e.target.value);
    const n=N.find(x=>norm(x.name)===q)||N.find(x=>norm(mp[x.id].cap)===q); if(n){select(n.id,true);e.target.blur()}});
  // capas: biomas, político, etnias, religiones
  const legendHTML=(t,items)=>`<h3 style="margin-top:1.2rem">${t}</h3><ul class="legend">${items.map(([c,n])=>`<li><i style="background:${c}"></i>${esc(n)}</li>`).join('')}</ul>`;
  function setLayer(v){
    const C=window.CAPAS, img=$('#mimg'), oc=$('#mocean'), g=$('#mlayers'), lg=$('#mlegend');
    g.innerHTML=''; $$('.st',svg).forEach(p=>{p.style.fill='';p.style.fillOpacity=''});
    oc.style.display=v==='biomas'?'none':''; img.style.opacity=v==='biomas'?1:(v==='politico'?0:.35);
    if(v==='biomas'){lg.innerHTML=legendHTML('Biomas',BIOMAS.map(b=>[b[1],b[0]]));return}
    if(!C){lg.innerHTML='<p class="muted">Cargando…</p>';loadCapas(()=>setLayer($('#mlayer').value));return}
    if(v==='politico'){$$('.st',svg).forEach(p=>{p.style.fill=(C.est[p.dataset.id]||{}).col||'#888';p.style.fillOpacity=.85});lg.innerHTML='<p class="muted" style="margin-top:1.2rem">Cada color es un estado.</p>';return}
    const src=v==='etnias'?C.cults:C.relig, rcol={}; Object.keys(C.rn).forEach(k=>{if(!rcol[C.rn[k]])rcol[C.rn[k]]=C.rc[k]});
    g.innerHTML=Object.entries(src).map(([k,d])=>`<path d="${d[1]}" fill="${v==='etnias'?d[0]:(rcol[C.rn[k]]||d[0])}" fill-opacity=".9" stroke="#333" stroke-opacity=".35" stroke-width=".4" pointer-events="none"/>`).join('');
    const items=v==='etnias'?Object.keys(src).map(k=>[C.cc[k],C.cn[k]]):[...new Set(Object.keys(src).map(k=>C.rn[k]))].sort().map(nm=>[rcol[nm],nm]);
    lg.innerHTML=legendHTML(v==='etnias'?'Etnias':'Religiones',items);
  }
  $('#mlayer').onchange=e=>setLayer(e.target.value); setLayer('biomas');
  window.addEventListener('resize',apply);
  apply(); if(sel&&byId[sel]){select(sel,true);setTimeout(()=>$('.mapbox').scrollIntoView({block:'center'}),50)}
};


/* ---------- enlaces automáticos a fichas ---------- */
const XREF=(()=>{
  const m=new Map(); const add=(t,h)=>{if(t&&t.length>1&&!m.has(t))m.set(t,h)};
  P.forEach(p=>{const h='#/pueblos/'+p.id; add(p.name_short,h); add(p.name_short.replace(/’/g,"'"),h)});
  add('Halfling','#/pueblos/halflings'); add('Katari','#/pueblos/shardak');
  G.forEach(g=>add(g.name,'#/religion/'+g.id));
  ((window.RELIGION||{}).primigenios||[]).forEach(p=>add(p.name,'#/religion/'+norm(p.name)));
  N.forEach(n=>{const h='#/naciones/'+n.id; add(n.name,h); const k=n.name.replace(/^.*? de /,''); if(k!==n.name){add(k,h); add(k.replace(/’/g,"'"),h)}});
  const terms=[...m.keys()].sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/['’]/g,"['’]"));
  const re=new RegExp('(^|[^\\p{L}\\p{N}_])('+terms.join('|')+')(?![\\p{L}\\p{N}_])','gu');
  const look=t=>m.get(t)||m.get(t.replace(/’/g,"'"))||m.get(t.replace(/'/g,'’'));
  return {re,look};
})();
const XSKIP='a,button,summary,h1,h2,h3,h4,label,select,option,textarea,input,svg,script,style,.eyebrow,.mapbox';
function linkify(root){
  if(root.nodeType!==1&&root.nodeType!==11) return;
  const self=location.hash||'#/', used=new WeakMap(), walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[]; for(let n;n=walker.nextNode();) if(n.nodeValue.trim().length>2) nodes.push(n);
  for(const tn of nodes){
    const par=tn.parentElement; if(!par||par.closest(XSKIP)) continue;
    const blk=par.closest('p,li,dd,td,div')||par; let set=used.get(blk); if(!set){set=new Set([...blk.querySelectorAll('a.xref')].map(a=>a.getAttribute('href')));used.set(blk,set)}
    const txt=tn.nodeValue; XREF.re.lastIndex=0; let last=0,out=null,mm;
    while((mm=XREF.re.exec(txt))){
      const href=XREF.look(mm[2]); if(!href||href===self||set.has(href)) continue;
      set.add(href); out=out||document.createDocumentFragment();
      const st=mm.index+mm[1].length; out.append(txt.slice(last,st));
      const a=document.createElement('a'); a.className='xref'; a.href=href; a.textContent=mm[2]; out.append(a); last=st+mm[2].length;
    }
    if(out){out.append(txt.slice(last)); tn.replaceWith(out)}
  }
}
const xobs=new MutationObserver(recs=>{xobs.disconnect(); try{recs.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)linkify(n)}))}finally{xobs.observe(main,{childList:true,subtree:true})}});
xobs.observe(main,{childList:true,subtree:true});


/* --- generador de personajes --- */
const PJ_RAROS=[['Infernis','infernis'],['Drakona','drakona'],['Firbolg','firbolg'],['Fungril','fungril'],['Ribbet','ribbet'],['Simiah','simiah'],['Fauno','faun'],['Galapa','galapa']];
const PJ_ET={1:'kelaq',2:'larthalas',3:'shardak',4:'halflings',5:'gatharb',6:'khazadur',7:'phax',8:'mozgur',9:'kaorianos',10:'kolvorn',11:'gunzirba',12:'kharargun',13:'smot',14:'anor',15:'dail',16:'yundur',17:'edorianos'};
const PJ_CLASES=['Bardo','Druida','Guardián','Guerrero','Hechicero','Mago','Pícaro','Ranger','Serafín'];
const pjRel=n=>/^Fe tradicional/.test(n)?n.replace(/ ·\s*/,' ').replace(/\s*\(.*\)$/,''):/^Dulandir/.test(n)?'Espíritus de Dulandir':n;

const PJ_COMKW={Seaborne:['costa','mar ','puerto','isla','archipielago','oceano','naval','maritim','golfo','bahia','delta','navegante','pesca'],Ridgeborne:['montan','cordillera','sierra','picos','altiplano','cumbre','acantilado','meseta','risco','cima'],Wildborne:['bosque','selva','jungla','pantano','taiga','manglar','arbol','druid'],Wanderborne:['nomad','horda','caravan','estepa','desierto','errante','trashum'],Underborne:['subterr','cueva','caverna','mina','tunel','bajo tierra'],Highborne:['imperio','reino','monarqu','noble','corte ','principe','dinastia','aristocr','reina','rey '],Loreborne:['academia','biblioteca','universidad','erudit','sabio','archivo','conocimiento','escuela','colegio','escriba'],Orderborne:['justicia','ley','ejercito','militar','teocr','templo','clero','dogma','disciplina','legion','inquisi','orden '],Slyborne:['gremio','comerci','mercad','contraband','pirata','ladron','mafia','banco','corsario','oro ']};
const PJ_COMASC={Enano:{Underborne:2,Ridgeborne:1},Goblin:{Underborne:1.5},Fungril:{Underborne:1.5,Wildborne:1},Halfling:{Wanderborne:.5},Hada:{Wildborne:1.5},Firbolg:{Wildborne:1.5},Ribbet:{Seaborne:1,Wildborne:1},Galapa:{Seaborne:1.5},Simiah:{Wildborne:1.5},Fauno:{Wildborne:1.5},Drakona:{Ridgeborne:1.5},Infernis:{Slyborne:.5}};
function pjComW(nat,asc){
  const s=norm([nat.name,nat.loc,nat.geo,nat.group,nat.govEth,nat.capital,nat.rel,nat.notes].join(' '))+' ';
  const w={},why={};
  Object.keys(PJ_COMKW).forEach(k=>{const h=PJ_COMKW[k].filter(q=>s.includes(q));why[k]=h;w[k]=.5+Math.min(h.length,3)+((PJ_COMASC[asc]||{})[k]||0)});
  return {w,why,tot:Object.values(w).reduce((a,b)=>a+b,0)};
}
function pjCom(nat,asc){
  const {w,tot}=pjComW(nat,asc);let r=Math.random()*tot,id=Object.keys(w)[0];
  for(const k in w){r-=w[k];if(r<=0){id=k;break}}
  return {id,prob:w[id]/tot};
}
window.pjComW=pjComW;window.pjET=PJ_ET;window.pjRaros=PJ_RAROS;window.pjNorm=norm;
function pjGen(C,fix){
  fix=fix||{};
  const rnd=Math.random, pick=a=>a[Math.floor(rnd()*a.length)];
  const wpick=(a,w)=>{const t=a.reduce((s,x)=>s+w(x),0);let r=rnd()*t;for(const x of a){r-=w(x);if(r<0)return x}return a[a.length-1]};
  const eidOf=p=>+Object.keys(PJ_ET).find(k=>PJ_ET[k]===p.id);
  const pcOf=(n,p)=>{const e=C.est[n.id];const x=e&&e.c.find(q=>q[0]===eidOf(p));return x?x[1]:0};
  const fnat=fix.nat?N.find(n=>n.id===fix.nat):null;
  let rare,rsp=null,pueblo=null,asc,nat,prob=null,share=null;
  if(fix.pueblo&&fix.pueblo.startsWith('r:')){rare=true;rsp=PJ_RAROS.find(r=>r[0]===fix.pueblo.slice(2))}
  else if(fix.pueblo){rare=false;pueblo=P.find(p=>p.id===fix.pueblo.slice(2))}
  else rare=rnd()<.10;
  if(rare){
    if(!rsp)rsp=pick(PJ_RAROS); asc=rsp[0]; nat=fnat||pick(N); prob=fnat?null:1/N.length;
  }else{
    if(!pueblo){const l=fnat?P.filter(p=>pcOf(fnat,p)>0):[]; pueblo=l.length?wpick(l,p=>pcOf(fnat,p)):pick(P)}
    if(fnat){nat=fnat;share=pcOf(nat,pueblo)}
    else{
      const list=N.filter(n=>pcOf(n,pueblo)>0), tot=list.reduce((s,n)=>s+pcOf(n,pueblo),0);
      nat=wpick(list,n=>pcOf(n,pueblo)); share=pcOf(nat,pueblo); prob=share/tot;
    }
    const m=window.JUEGO&&JUEGO.ascendencias.mapa.find(x=>x[1].includes(pueblo.id)); asc=m?m[0]:'';
  }
  const e=C.est[nat.id], names=new Map();
  e.r.forEach(([id,pct])=>{const nm=C.rn[id]; names.set(nm,(names.get(nm)||0)+pct)});
  let maj=[...names].filter(x=>x[1]>=30); if(!maj.length) maj=[[...names].sort((a,b)=>b[1]-a[1])[0]];
  const majN=new Set(maj.map(x=>x[0])), godNames=[...G.map(g=>g.name),...window.RELIGION.primigenios.map(q=>q.name)];
  let rel,mayor=rnd()<.5;
  const otras=godNames.filter(x=>!majN.has(x));
  if(fix.rel){rel=fix.rel;mayor=majN.has(rel)}
  else if(mayor||!otras.length) rel=wpick(maj,x=>x[1])[0]; else {rel=pick(otras);mayor=false}
  const g=G.find(x=>x.name===rel)||window.RELIGION.primigenios.find(q=>q.name===rel);
  let clase=fix.clase||pick(PJ_CLASES);
  if(fix.sub&&window.PJ){const c=PJ_CLASES.find(k=>PJ.clases[k].sub.some(s=>s[0]===fix.sub)); if(c)clase=c}
  const K=window.PJ&&PJ.clases[clase], sub=K?(K.sub.find(s=>s[0]===fix.sub)||pick(K.sub)):null;
  let cartas=[]; if(K){const pool=K.dom.flatMap(d=>PJ.dominios[d].map(c=>[c[0],c[1],c[2],d])); while(cartas.length<2){const c=pick(pool); if(!cartas.includes(c)) cartas.push(c)}}
  return {rare,pueblo,asc,nat,prob,share,clase,sub,com:fix.com?{id:fix.com,prob:null}:pjCom(nat,asc),fx:fix,cartas,pocion:rnd()<.5?'salud':'estres',obj:K?pick(K.obj):'',rel,relMayor:mayor,relId:g?(g.id||norm(g.name)):null};
}

const pjSub=s=>s?`${(PJ.subes[s[0]]||s[0])} <span class="muted">(${s[0]})</span>`:'';
const pjSubTxt=s=>s?(PJ.subes[s[0]]||s[0]):'';
const bxs=(n,on)=>Array.from({length:n},(_,i)=>`<i class="bx${i<(on||0)?' on':''}"></i>`).join('');
const sg=v=>v>0?'+'+v:String(v).replace('-','−');
function pjSheet(x){
  const K=PJ.clases[x.clase], S=K.sug, A=PJ.armaduras[S.a], W=PJ.armas[S.p], W2=S.s?PJ.armas[S.s]:null, sub=x.sub, A0=x.asc;
  const flags={sim:A0==='Simiah',gig:A0==='Gigante',hum:A0==='Humano',gal:A0==='Galapa',stal:sub[0]==='Stalwart',ven:sub[0]==='Vengeance',war:sub[0]==='School of War'};
  const tr=S.r.slice(); if(A[6]) tr[0]+=A[6];
  const eva=K.eva+A[5]+(W2?W2[8]:0)+(flags.sim?1:0)+(/−1 a la Evasión/.test(W[6])?-1:0);
  const arm=A[3]+(W2?W2[7]:0), bonus=(flags.gal?1:0)+(flags.stal?1:0);
  const may=A[1]+1+bonus, sev=A[2]+1+bonus, pg=K.pg+(flags.gig?1:0)+(flags.war?1:0), es=6+(flags.hum?1:0)+(flags.ven?1:0);
  const arma=(w,t)=>w?`<div class="wp"><b>${w[0]}</b> <span>${w[1]} · ${w[2]}</span> <span>1${w[3]} ${w[5]}</span>${w[6]?`<small>${w[6]}</small>`:''}</div>`:`<div class="wp muted">—</div>`;
  const CM=PJ.comunidades[x.com.id], a=PJ.asc[A0]||[A0,[]], pu=window.JUEGO&&x.pueblo?JUEGO.equipo.pueblos.find(q=>q[0]===x.pueblo.id):null;
  const nm=x.rare?x.asc:(x.pueblo.name_short||x.pueblo.name);
  const others=K.dom.flatMap(d=>PJ.dominios[d].map(c=>[c[0],d])).filter(c=>!x.cartas.some(y=>y[0]===c[0])).map(c=>c[0]+' ('+c[1]+')').join(' · ');
  const flag=window.Heraldica&&Heraldica.get(x.nat.id)?Heraldica.flag(Heraldica.get(x.nat.id),64):'';
  const ln=(ph,cls)=>`<input class="ln ${cls||''}" placeholder="${ph||''}" aria-label="${ph||'campo'}">`;
  return `<div class="pj-sheet"><div class="pj-pg">
<div class="sh-top"><div><label>Nombre</label>${ln('')}</div><div><label>Pronombres</label>${ln('')}</div><div class="lv"><label>Nivel</label><b>1</b></div></div>
<div class="sh-top"><div><label>Herencia (ascendencia)</label><b>${esc(a[0])}${x.rare?'':` · ${esc(nm)}`}</b></div><div><label>Comunidad</label><b>${esc(CM[0])}</b> <small>(${esc(x.com.id)})</small></div><div><label>Clase y subclase</label><b>${esc(x.clase)} · ${esc(pjSubTxt(sub))}</b> <small>(${esc(sub[0])})</small></div></div>
<div class="sh-dom"><label>Dominios</label> ${K.dom.join(' y ')}</div>
<div class="traits">${PJ.rasgos.map((r,i)=>`<div class="tr"><label>${r}</label><b>${sg(tr[i])}</b><small>${PJ.verbos[i].join(' · ')}</small></div>`).join('')}</div>
<div class="row3">
 <div class="box"><label>Evasión</label><b class="big">${eva}</b><small>Base de clase ${K.eva}</small></div>
 <div class="box"><label>Armadura</label><b class="big">${arm}</b><div class="bxs">${bxs(arm)}</div><small>Un Espacio por ataque</small></div>
 <div class="box"><label>Daño y salud</label><div class="thr"><span>Menor<br>&lt; ${may}</span><span>Mayor<br><b>${may}</b></span><span>Severo<br><b>${sev}</b></span></div><small>Menor: 1 PG · Mayor: 2 PG · Severo: 3 PG</small></div>
</div>
<div class="row3">
 <div class="box"><label>Puntos de Golpe</label><div class="bxs">${bxs(pg)}</div></div>
 <div class="box"><label>Estrés</label><div class="bxs">${bxs(es)}</div></div>
 <div class="box"><label>Esperanza</label><div class="bxs">${bxs(6)}</div><small>${esc(K.esp[0])}: ${esc(K.esp[1])}</small></div>
</div>
<div class="row2">
 <div class="box"><label>Experiencias</label><div class="xp">${ln('')}<b>+2</b></div><div class="xp">${ln('')}<b>+2</b></div><small>Gasta 1 Esperanza para usar una Experiencia o ayudar a un aliado.</small>
  <label class="mt">Oro</label><div class="gold"><span>Puñados ${bxs(10)}</span><span>Bolsas ${bxs(10)}</span><span>Cofre ${bxs(1)}</span></div></div>
 <div class="box"><label>Armas activas · Competencia 1</label>
  <small>Principal</small>${arma(W)}<small>Secundaria</small>${arma(W2)}
  <label class="mt">Armadura activa</label><div class="wp"><b>${A[0]}</b> <span>Umbrales ${A[1]}/${A[2]} · Puntuación ${A[3]}</span>${A[4]?`<small>${A[4]}</small>`:''}</div></div>
</div>
<div class="row2">
 <div class="box"><label>Inventario</label><ul class="inv"><li>Antorcha</li><li>15 m (50 pies) de cuerda</li><li>Suministros básicos</li><li>Un puñado de oro</li><li>${x.pocion==='salud'?'Poción menor de salud (limpia 1d4 PG)':'Poción menor de resistencia (limpia 1d4 Estrés)'}</li><li>${K.obj.includes(x.obj)?esc(x.obj[0].toUpperCase()+x.obj.slice(1)):''}</li><li>&nbsp;</li><li>&nbsp;</li></ul></div>
 <div class="box"><label>Rasgos de clase</label>${K.rc.map(r=>`<p><b>${esc(r[0])}.</b> ${esc(r[1])}</p>`).join('')}</div>
</div>
</div><div class="pj-pg">
<div class="sh-top"><div><label>Nombre</label>${ln('')}</div><div><label>${esc(x.clase)} · ${esc(pjSubTxt(sub))}</label><b>${esc(A0)}${x.rare?'':' · '+esc(nm)}</b></div></div>
<div class="box"><label>Rasgos de ascendencia (${esc(a[0])})</label>${a[1].map(r=>`<p><b>${esc(r[0])}.</b> ${esc(r[1])}</p>`).join('')}</div>
<div class="box"><label>Rasgos de subclase: ${esc(pjSubTxt(sub))} (${esc(sub[0])})${sub[1]?` · Rasgo de lanzamiento: ${esc(sub[1])}`:''}</label><small>${esc(sub[2])}</small>${sub[3].map(r=>`<p><b>${esc(r[0])}.</b> ${esc(r[1])}</p>`).join('')}</div>
<div class="box"><label>Rasgo de comunidad: ${esc(CM[0])} (${esc(x.com.id)})</label><small>${esc(CM[1])}</small><p><b>${esc(CM[2])}.</b> ${esc(CM[3])}</p></div>
<div class="box"><label>Rasgo de Esperanza de ${esc(x.clase)}</label><p><b>${esc(K.esp[0])}.</b> ${esc(K.esp[1])}</p></div>
<div class="box"><label>Cartas de dominio (equipo: hasta 5 · el resto, en la cámara)</label>
 <div class="cards">${x.cartas.map(c=>`<div class="dc"><b>${c[0]}</b><small>Nivel 1 · ${c[3]} · ${c[1]} · Coste de recuerdo ${c[2]}</small></div>`).join('')}<div class="dc">&nbsp;</div><div class="dc">&nbsp;</div><div class="dc">&nbsp;</div></div>
 <small>Otras cartas de nivel 1 a tu alcance: ${esc(others)}</small></div>
<div class="row2">
 <div class="box"><label>Preguntas de trasfondo</label>${K.tr.map(q=>`<p class="q">${esc(q)}${ln('','w')}</p>`).join('')}</div>
 <div class="box"><label>Conexiones</label>${K.co.map(q=>`<p class="q">${esc(q)}${ln('','w')}</p>`).join('')}</div>
</div>
<div class="box eryn"><div class="fl">${flag}</div><label>Eryndor</label>
 <p><b>Pueblo:</b> ${esc(x.rare?x.asc+' (especie poco común)':x.pueblo.name)} · <b>Nación:</b> ${esc(x.nat.name)} · <b>Religión:</b> ${esc(pjRel(x.rel))}</p>
 ${pu?`<p><small>Equipo típico de su pueblo en Eryndor: armadura: ${esc(pu[1])}; armas: ${esc(pu[2])}.</small></p>`:''}
 <p class="q">Descripción (ropa, ojos, cuerpo, piel, actitud)${ln('','w')}</p></div>
<p class="note">Valores de nivel 1 según el manual de Daggerheart. Rasgos, armas y armadura son las sugerencias de la clase; cámbialos como prefieras. La subclase, la comunidad (según la nación) y las cartas de dominio se han sorteado.</p>
</div></div>`;
}

window.pjGen=pjGen;window.pjRelName=pjRel;window.pjSheet=pjSheet;
views.personaje=()=>`
<p class="eyebrow">Para jugadores y Director de Juego</p><h1>Personaje aleatorio</h1>
<p class="lead prose">Sortea un personaje de Eryndor: pueblo, nación, religión y clase de Daggerheart.</p>
<details class="gobwrap" id="pjfixw" open><summary>Fijar parámetros (el resto se sortea)</summary>
<div class="pj-fix" id="pjfix">
<label>Pueblo<select id="fx-pueblo"><option value="">🎲 Aleatorio</option><optgroup label="Pueblos habituales">${P.map(p=>`<option value="p:${esc(p.id)}">${esc(p.name_short||p.name)}</option>`).join('')}</optgroup><optgroup label="Especies poco comunes">${PJ_RAROS.map(r=>`<option value="r:${esc(r[0])}">${esc(r[0])}</option>`).join('')}</optgroup></select></label>
<label>Nación<select id="fx-nat"><option value="">🎲 Aleatoria</option>${[...N].sort((a,b)=>a.name.localeCompare(b.name,'es')).map(n=>`<option value="${esc(n.id)}">${esc(n.name)}</option>`).join('')}</select></label>
<label>Clase<select id="fx-clase"><option value="">🎲 Aleatoria</option>${PJ_CLASES.map(c=>`<option>${c}</option>`).join('')}</select></label>
<label>Subclase<select id="fx-sub"><option value="">🎲 Aleatoria</option>${window.PJ?PJ_CLASES.map(c=>`<optgroup label="${c}">${PJ.clases[c].sub.map(s=>`<option value="${esc(s[0])}">${esc(PJ.subes[s[0]]||s[0])}</option>`).join('')}</optgroup>`).join(''):''}</select></label>
<label>Comunidad<select id="fx-com"><option value="">🎲 Aleatoria</option>${window.PJ?Object.keys(PJ.comunidades).map(k=>`<option value="${k}">${esc(PJ.comunidades[k][0])} (${k})</option>`).join(''):''}</select></label>
<label>Religión<select id="fx-rel"><option value="">🎲 Aleatoria</option>${[...G.map(g=>g.name),...window.RELIGION.primigenios.map(q=>q.name)].map(n=>`<option value="${esc(n)}">${esc(pjRel(n))}</option>`).join('')}</select></label>
</div><p><button class="btn" id="pjreset" type="button">Restablecer todo a aleatorio</button></p></details>
<p><button class="btn" id="pjgo">🎲 Generar personaje</button> <button class="btn" id="pjcopy">Copiar</button> <button class="btn" id="pjprint">🖨 Imprimir ficha</button></p>
<div id="pjout" aria-live="polite"></div>
<div id="pjsheet" class="pj-printarea"></div>
<h2>Últimos sorteos</h2><ol id="pjhist" class="muted"></ol>
<details class="gobwrap"><summary>¿Cómo se sortea?</summary><div class="prose">
<ol>
<li><strong>Pueblo:</strong> el 90 % de las veces es uno de los diecisiete pueblos habituales de Eryndor (todos con la misma probabilidad). El otro 10 % es una de las especies poco comunes de la lista de abajo, también con la misma probabilidad.</li>
<li><strong>Clase:</strong> las nueve clases de Daggerheart tienen la misma probabilidad (${PJ_CLASES.join(', ')}).</li>
<li><strong>Nación:</strong> para un pueblo habitual, la probabilidad de cada nación es proporcional al porcentaje que ese pueblo representa en ella. Las especies poco comunes pueden salir de cualquier nación, con la misma probabilidad.</li>
<li><strong>Parámetros fijos:</strong> puedes fijar cualquiera de los seis (pueblo, nación, clase, subclase, comunidad, religión) y el resto se sortea respetando lo fijado. Si fijas solo la nación, el pueblo se sortea según el porcentaje de cada pueblo en ella; si fijas solo el pueblo, la nación se sortea como arriba; la comunidad sigue pesándose según la nación.</li>
<li><strong>Religión:</strong> la mitad de las veces es una religión mayoritaria de la nación sorteada (las que reúnen al menos el 30 % de sus habitantes, ponderadas por su peso; si ninguna llega, la más extendida). El resto de las veces es cualquier otra religión de Eryndor (los dioses de la sección Religión), todas con la misma probabilidad.</li>
</ol></div></details>
<h2>Especies poco comunes</h2>
<div class="prose"><p>${PJ_RAROS.map(r=>`<strong>${esc(r[0])}</strong>`).join(', ')}. Salen un 10 % de las veces y no suelen ser aceptados ni bienvenidos allá donde llegan.</p></div>`;
views.personaje.after=()=>{
  const hist=window._pjHist=window._pjHist||[];
  const fmt=x=>(x.rare?`${x.asc} (especie poco común)`:x.pueblo.name_short||x.pueblo.name);
  const txt=x=>`${fmt(x)} · ${x.com?PJ.comunidades[x.com.id][0]+' · ':''}${x.clase}${x.sub?' ('+pjSubTxt(x.sub)+')':''} · ${x.nat.name} · ${pjRel(x.rel)}`;
  const show=x=>{
    const pc=v=>(v*100).toFixed(v<.1?1:0).replace('.',',')+' %';
    $('#pjout').innerHTML=`<div class="card hc" style="display:block">${window.Heraldica&&Heraldica.get(x.nat.id)?`<span class="hthumb">${Heraldica.shield(Heraldica.get(x.nat.id),56)}</span>`:''}
<h2 style="margin-top:0">${x.rare?esc(x.asc):`<a href="#/pueblos/${x.pueblo.id}">${esc(x.pueblo.name_short||x.pueblo.name)}</a>`} · ${esc(x.clase)}${x.sub?` <span class="muted">· ${esc(pjSubTxt(x.sub))}</span>`:''}</h2>
<dl class="facts"><dt>Pueblo</dt><dd>${x.rare?`${esc(x.asc)} <span class="muted">(especie poco común)</span>`:`${esc(x.pueblo.name)}`}</dd>
<dt>Ascendencia</dt><dd>${esc(x.asc)}</dd>
<dt>Clase</dt><dd>${esc(x.clase)}${x.sub?` · ${pjSub(x.sub)}`:''}</dd>
<dt>Comunidad</dt><dd>${esc(PJ.comunidades[x.com.id][0])} <span class="muted">(${esc(x.com.id)}${x.com.prob==null?'; fijada':'; probabilidad '+pc(x.com.prob)+' según la nación'})</span></dd>
<dt>Nación</dt><dd><a href="#/naciones/${x.nat.id}">${esc(x.nat.name)}</a> <span class="muted">(${x.fx&&x.fx.nat?(x.rare||!x.share?'fijada':`fijada; ${esc(x.pueblo.name_short||x.pueblo.name)} son el ${x.share} % de su población`):`probabilidad ${pc(x.prob)}${x.rare?', cualquier nación':`; ${esc(x.pueblo.name_short||x.pueblo.name)} son el ${x.share} % de su población`}`})</span></dd>
<dt>Religión</dt><dd>${x.relId?`<a href="#/religion/${x.relId}">${esc(pjRel(x.rel))}</a>`:esc(pjRel(x.rel))} <span class="muted">(${x.relMayor?'una de las mayoritarias de la nación':'otra religión de Eryndor'})</span></dd></dl>
<p style="margin:.8rem 0 0"><a class="btn" href="#/ficha" id="pjtoficha">🧾 Crear la ficha con este personaje →</a></p></div>`;
    window._pjLast=x; {const b=$('#pjtoficha'); if(b)b.onclick=()=>{window._fichaPre=x}} if(window.PJ&&x.sub) $('#pjsheet').innerHTML=pjSheet(x);
  };
  const paint=()=>{$('#pjhist').innerHTML=hist.slice(0,8).map(x=>`<li>${esc(txt(x))}</li>`).join('')||'<li>Aún no hay sorteos.</li>'};
  loadCapas(()=>{
    const fixv=()=>{const g=id=>$('#'+id).value, f={};[['pueblo','fx-pueblo'],['nat','fx-nat'],['clase','fx-clase'],['sub','fx-sub'],['com','fx-com'],['rel','fx-rel']].forEach(([k,id])=>{if(g(id))f[k]=g(id)});return f};
    const go=()=>{const x=pjGen(window.CAPAS,fixv());hist.unshift(x);if(hist.length>20)hist.pop();show(x);paint()};
    $('#pjgo').onclick=go;
    const subClase=v=>PJ_CLASES.find(c=>PJ.clases[c].sub.some(s=>s[0]===v))||'';
    $('#fx-sub').onchange=e=>{const c=subClase(e.target.value);if(c)$('#fx-clase').value=c};
    $('#fx-clase').onchange=e=>{const s=$('#fx-sub').value;if(s&&subClase(s)!==e.target.value)$('#fx-sub').value=''};
    $('#pjreset').onclick=()=>{$$('#pjfix select').forEach(s=>s.value='')};
    $('#pjcopy').onclick=()=>{const x=window._pjLast;if(!x)return;const s=txt(x);(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).catch(()=>{}).finally(()=>{$('#pjcopy').textContent='Copiado';setTimeout(()=>{const b=$('#pjcopy');if(b)b.textContent='Copiar'},1200)})};
    $('#pjprint').onclick=()=>window.print();
    go();
  });
};

const notFound=()=>`<h1>No encontrado</h1><p>Esta página no existe. <a href="#/">Volver al inicio</a></p>`;

/* ---------- router ---------- */
function route(){
  if(window._simTimer){clearInterval(window._simTimer);window._simTimer=null}
  if(views.mapa._cleanup){views.mapa._cleanup();views.mapa._cleanup=null}
  const h=(location.hash||'#/').replace(/^#\/?/,''), [a,b]=h.split('/');
  let v,after;
  if(!a) v=views.home();
  else if(a==='pueblos'&&b) v=views.pueblo(b);
  else if(a==='religion'&&b&&(G.some(g=>g.id===b)||window.RELIGION.primigenios.some(p=>norm(p.name)===b))) {v=views.dios(b);after=credoAfter}
  else if(a==='naciones'&&b){v=views.nacion(b);after=()=>views.nacion.after(b)}
  else if(a==='mapa'){v=views.mapa();after=()=>views.mapa.after(b)}
  else if(views[a]&&['mundo','religion','pueblos','naciones','historia','personaje'].includes(a)){v=views[a]();after=views[a].after}
  else if(window.EXTRA&&typeof window.EXTRA[a]==='function'){const X=window.EXTRA[a];v=X(b);after=X.after?()=>X.after(b):null}
  else v=notFound();
  main.innerHTML=v; if(after) after();
  $$('nav a').forEach(x=>x.classList.toggle('on',x.dataset.r===a||(x.dataset.r==='herramientas'&&['personaje','ficha','nombres','buscar','cronologia','relaciones','equipo','origen','cuaderno'].includes(a))));
  $('nav').classList.remove('open'); $('.burger').setAttribute('aria-expanded','false');
  window.scrollTo(0,0); if(a==='religion'&&!b&&godBack&&godLast){const el=document.querySelector('.god[data-id="'+godLast+'"]'); if(el) el.scrollIntoView({block:'center'});} godBack=(a==='religion'&&!!b); main.focus({preventScroll:true});
  document.title=(a?(({mundo:'El Mundo',religion:'Religión',pueblos:'Pueblos',naciones:'Naciones',mapa:'Mapa',historia:'Historia',personaje:'Personaje',...((window.EXTRA||{}).titles||{})}[a]||'')+' · '):'')+'La Barrera de Eryndor';
}
window.addEventListener('hashchange',route);
$('.burger').onclick=e=>{const o=$('nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
route();

/* ---------- PWA ---------- */
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});
let dip; window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;const b=$('#install');b.hidden=false;b.onclick=()=>{dip.prompt();b.hidden=true}});
})();

/* --- navegación atrás/adelante cuando se usa como app instalada (sin barra del navegador) y visor de imágenes --- */
(()=>{
  const mq=q=>window.matchMedia&&matchMedia(q).matches;
  if(mq('(display-mode: standalone)')||mq('(display-mode: fullscreen)')||mq('(display-mode: minimal-ui)')||navigator.standalone){
    const h=document.querySelector('.histnav'); if(h){h.hidden=false; document.getElementById('hback').onclick=()=>history.back(); document.getElementById('hfwd').onclick=()=>history.forward()}
  }
  document.addEventListener('click',e=>{
    const l=e.target.closest&&e.target.closest('a.gfull'); if(!l) return;
    e.preventDefault();
    const o=document.createElement('div'); o.className='lightbox'; o.tabIndex=-1; o.setAttribute('role','dialog'); o.setAttribute('aria-label','Imagen a tamaño completo');
    o.innerHTML='<button type="button" aria-label="Cerrar">✕</button><img alt="">'; o.querySelector('img').src=l.href; o.querySelector('img').alt=(l.querySelector('img')||{}).alt||'';
    const close=()=>{o.remove();document.removeEventListener('keydown',k)}, k=ev=>{if(ev.key==='Escape')close()};
    o.onclick=close; document.addEventListener('keydown',k); document.body.appendChild(o); o.focus();
  });
})();
