/* Prototipo de creación de ficha — Eryndor × Daggerheart. Datos solo en el navegador (localStorage). */
(function(){
'use strict';
const PJ=window.PJ, N=window.NACIONES, CR=window.CREDOS;
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘`´]/g,"'");
/* dioses: los 30 menores + los 3 primigenios (mismo id que usa la sección de Religión) */
const G=[...window.GODS,...((window.RELIGION||{}).primigenios||[]).map(p=>({id:norm(p.name),name:p.name,pantheon:p.domain,domain:'Primigenio · '+p.domain}))];
let CARTAS=[], cardById={}, SUBC={};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
const KEY='eryndor_ficha_v1';
const CLASES=Object.keys(PJ.clases);
const DOMES={Arcana:'Arcana',Blade:'Hoja',Bone:'Hueso',Codex:'Códice',Grace:'Gracia',Midnight:'Medianoche',Sage:'Sabiduría',Splendor:'Esplendor',Valor:'Valor'};
const VALORES=[2,1,1,0,0,-1];
const fmt=n=>n>0?'+'+n:String(n);
const NID=Object.fromEntries(N.map(n=>[n.id,n]));

let S=nuevo(), paso=0, msg='', aviso='';

function nuevo(){return {paso:0,nombre:'',nacion:'',dios:'',asc:'',mix:{on:false,a:'',b:'',nombre:''},com:'',clase:'',sub:'',rasgos:[null,null,null,null,null,null],
  arma:'',arma2:'',armadura:'',exp:['',''],expB:[0,0],bono:[0,0,0,0,0,0],marcas:[false,false,false,false,false,false],pgB:0,estB:0,evaB:0,compB:0,extraDom:0,subCards:[],uso:{},up:null,nivel:1,cartas:[],equipo:[],vault:[],estres:0,descanso:false,creada:false}}
function load(){try{const j=localStorage.getItem(KEY);if(!j)return null;const o=JSON.parse(j);const d=nuevo();Object.keys(d).forEach(k=>{if(o[k]===undefined)o[k]=d[k]});return o}catch(e){return null}}
let firmaUlt='';
const firma=()=>JSON.stringify(S,(k,v)=>(k==='ts'||k==='paso')?undefined:v);
function save(){S.paso=paso;const f=firma();const cambio=firmaUlt!==''&&f!==firmaUlt;firmaUlt=f;if(cambio)S.ts=Date.now();const aj=window.NUBE&&NUBE.ajena;if(!aj){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}if(cambio&&window.NUBE)NUBE.guardaFicha(S)}

const K=()=>S.clase?PJ.clases[S.clase]:null;
const doms=()=>K()?K().dom:[];
const cartasClase=()=>CARTAS.filter(c=>doms().includes(c.domain_en));
const credoNacion=()=>{const out=[];(CR[S.nacion]||[]).forEach(([e,gs])=>gs.forEach(g=>{if(!out.includes(g))out.push(g)}));return out};
/* Ascendencia: una sola (sus 2 características) o mixta (1.ª de una y 2.ª de otra, regla «Ascendencia mixta» del libro) */
function ancestria(){
  if(S.mix.on){
    const A=PJ.asc[S.mix.a],B=PJ.asc[S.mix.b]; if(!A||!B||S.mix.a===S.mix.b) return null;
    return {mixta:true,nombre:S.mix.nombre.trim()||(A[0]+'-'+B[0]),linaje:A[0]+' + '+B[0],feats:[[A[1][0][0],A[1][0][1],A[0]],[B[1][1][0],B[1][1][1],B[0]]]};
  }
  const A=PJ.asc[S.asc]; if(!A) return null;
  return {mixta:false,nombre:A[0],linaje:A[0],feats:A[1].map(f=>[f[0],f[1],A[0]])};
}
const tieneRasgo=n=>{const a=ancestria();return !!a&&a.feats.some(f=>f[0]===n)};
const armorSel=()=>S.armadura?PJ.armaduras[S.armadura]:null;
const ARMAS_K=()=>Object.keys(PJ.armas), SEC0=()=>ARMAS_K().indexOf('Shortsword');
const esSec=a=>ARMAS_K().indexOf(a)>=SEC0();
const w2sel=()=>{const p=PJ.armas[S.arma];return (S.arma2&&PJ.armas[S.arma2]&&!(p&&p[4]==='2'))?PJ.armas[S.arma2]:null};
function stats(){
  const k=K(),a=armorSel(); if(!k) return null;
  const sh=w2sel(); let eva=k.eva+(a?a[5]:0)+(sh&&sh[8]||0), pg=k.pg, est=6;
  if(tieneRasgo('Aguante')) est++; if(tieneRasgo('Resistencia')) pg++; if(tieneRasgo('Ágil')) eva++;
  eva+=S.evaB; pg+=S.pgB; est+=S.estB;
  const bono=tieneRasgo('Caparazón')?1:0; // bonificación a los umbrales igual a la Competencia
  return {eva,pg,est,esp:2,score:(a?a[3]:0)+(sh&&sh[7]||0),menor:a?a[1]+S.nivel+bono:null,mayor:a?a[2]+S.nivel+bono:null,comp:1+[2,5,8].filter(x=>x<=S.nivel).length+S.compB};
}
const sokExtra=()=>S.sub==='School of Knowledge'?S.subCards.length:0; // «Consumado» y «Brillante» dan una carta de dominio adicional
const totalCartas=()=>S.nivel+1+S.extraDom+sokExtra(); // 2 al empezar y 1 más por nivel, más las ventajas de subida
const efRasgo=i=>S.rasgos[i]+S.bono[i];
const activas=()=>S.equipo.map(i=>cardById[i]);

/* ---------- reglas ---------- */
function puedeElegir(c){
  if(!doms().includes(c.domain_en)) return 'No es de los dominios de tu clase.';
  if(c.nivel>S.nivel) return 'Requiere nivel '+c.nivel+'.';
  if(S.cartas.includes(c.id)) return 'Ya la tienes.';
  if(S.cartas.length>=totalCartas()) return 'Ya has elegido todas las cartas que te corresponden ('+totalCartas()+').';
  return '';
}
function elegir(id){
  const c=cardById[id], e=puedeElegir(c); if(e){msg=e;return}
  S.cartas.push(id);
  if(S.equipo.length<5) S.equipo.push(id); else S.vault.push(id);
  msg='';
}
function quitar(id){
  if(S.creada){return}
  S.cartas=S.cartas.filter(x=>x!==id);S.equipo=S.equipo.filter(x=>x!==id);S.vault=S.vault.filter(x=>x!==id);
}
function aEquipo(id,sale){
  const c=cardById[id]; const libre=(stats().est)-S.estres;
  const coste=S.descanso?0:c.coste_recuperacion;
  if(S.equipo.length>=5 && !sale){msg='Tu equipo está lleno (5). Elige qué carta pasa al vault a cambio.';S.pend=id;return}
  if(coste>libre){msg='No tienes Estrés libre suficiente: pasar «'+c.nombre+'» al equipo cuesta '+coste+' y te quedan '+libre+'.';return}
  S.estres+=coste;
  S.vault=S.vault.filter(x=>x!==id);
  if(sale){S.equipo=S.equipo.filter(x=>x!==sale);S.vault.push(sale)}
  S.equipo.push(id); S.pend=null;
  msg=coste?('Pasas «'+c.nombre+'» al equipo y marcas '+coste+' Estrés.'):('Pasas «'+c.nombre+'» al equipo sin coste ('+(S.descanso?'tiempo de descanso':'su Coste de Recuperación es 0')+').');
}
function aVault(id){S.equipo=S.equipo.filter(x=>x!==id);S.vault.push(id);msg='«'+cardById[id].nombre+'» pasa al vault.'}

/* ---------- vistas ---------- */
const PASOS=['Identidad','Clase','Rasgos y equipo','Cartas','Ficha'];
function cabecera(){
  return `<div class="steps">${PASOS.map((p,i)=>`<button class="st ${i===paso?'on':''} ${i<paso?'done':''}" data-go="${i}" ${(i>0&&!okPaso(i-1))?'disabled':''}><b>${i+1}</b> ${p}</button>`).join('')}</div>`;
}
function okPaso(i){
  if(S.creada) return true;
  if(i===0) return S.nombre.trim()&&S.nacion&&S.dios&&S.com&&ancestria();
  if(i===1) return S.clase&&S.sub;
  if(i===2) return S.rasgos.every(v=>v!==null)&&[...S.rasgos].sort().join()===[...VALORES].sort().join()&&S.arma&&S.armadura;
  if(i===3) return S.cartas.length===totalCartas();
  return true;
}
const opt=(v,t,sel)=>`<option value="${esc(v)}" ${sel?'selected':''}>${esc(t)}</option>`;

function cartaAsig(tipo,nombre,feats,sub,extra){
  return `<article class="card asig"><header><b>${esc(nombre)}</b><small>${esc(tipo)}</small></header>${sub?`<div class="meta">Linaje: ${esc(sub)}</div>`:''}${feats.map(f=>`<p><b>${esc(f[0])}.</b> ${esc(f[1])}</p>`).join('')}${extra||''}<footer><span class="tag eq">Siempre activa</span></footer></article>`;
}
function vIdentidad(){
  const conts=[...new Set(N.map(n=>n.cont))];
  const sug=credoNacion(), g=Object.fromEntries(G.map(x=>[x.id,x]));
  const nac=S.nacion&&NID[S.nacion];
  return `<h2>Quién eres</h2>
<div class="grid2">
<label>Nombre del personaje<input id="f-nombre" value="${esc(S.nombre)}" placeholder="Nombre"></label>
<label>Nación de Eryndor<select id="f-nacion"><option value="">— elige —</option>${conts.map(c=>`<optgroup label="${esc(c)}">${N.filter(n=>n.cont===c).sort((a,b)=>a.name.localeCompare(b.name,'es')).map(n=>opt(n.id,n.name,n.id===S.nacion)).join('')}</optgroup>`).join('')}</select></label>
<label>Religión <small>(cualquier dios; ★ = credo de tu nación)</small><select id="f-dios"><option value="">— elige —</option>
${sug.length?`<optgroup label="★ Credo de tu nación">${sug.map(id=>g[id]?opt(id,'★ '+g[id].name+' — '+g[id].domain,id===S.dios):'').join('')}</optgroup>`:''}
<optgroup label="Todos los dioses">${G.slice().sort((a,b)=>a.name.localeCompare(b.name,'es')).map(x=>opt(x.id,x.name+' — '+x.domain+' ('+x.pantheon+')',x.id===S.dios)).join('')}</optgroup></select></label>
${S.mix.on?'':`<label>Ascendencia <small>(libre, no depende de la nación)</small><select id="f-asc"><option value="">— elige —</option>${Object.keys(PJ.asc).map(k=>opt(k,PJ.asc[k][0],k===S.asc)).join('')}</select></label>`}
<label>Comunidad<select id="f-com"><option value="">— elige —</option>${Object.keys(PJ.comunidades).map(k=>opt(k,PJ.comunidades[k][0]+' ('+k+')',k===S.com)).join('')}</select></label>
</div>
${nac?`<p class="muted">${esc(nac.name)} · ${esc(nac.loc)}</p>`:''}
<div class="box"><label class="chk" style="margin:0"><input type="checkbox" id="f-mix" ${S.mix.on?'checked':''}> Ascendencia mixta (cruce de razas)</label>
${S.mix.on?`<p class="muted">Tu personaje desciende de varias ascendencias. Se elige la <b>primera</b> característica de una ascendencia y la <b>segunda</b> de otra distinta; ambas se anotan en una carta especial. Si el linaje tiene más de dos, solo cuentan dos para la mecánica (las demás, en el aspecto o el trasfondo).</p>
<div class="grid2"><label>Primera característica, de la ascendencia<select id="f-mixa"><option value="">— elige —</option>${Object.keys(PJ.asc).map(k=>opt(k,PJ.asc[k][0]+' — '+PJ.asc[k][1][0][0],k===S.mix.a)).join('')}</select></label>
<label>Segunda característica, de la ascendencia<select id="f-mixb"><option value="">— elige —</option>${Object.keys(PJ.asc).filter(k=>k!==S.mix.a).map(k=>opt(k,PJ.asc[k][0]+' — '+PJ.asc[k][1][1][0],k===S.mix.b)).join('')}</select></label>
<label>Cómo se identifica (campo Herencia) <small>p. ej. «goblin-orco», «semigoblin» o un nombre propio</small><input id="f-mixn" value="${esc(S.mix.nombre)}" placeholder="${S.mix.a&&S.mix.b?esc(PJ.asc[S.mix.a][0]+'-'+PJ.asc[S.mix.b][0]):'Nombre del cruce'}"></label></div>`:''}</div>
${ancestria()?cartaAsig(ancestria().mixta?'Ascendencia mixta · carta especial':'Ascendencia',ancestria().nombre,ancestria().feats.map(f=>[f[0]+(ancestria().mixta?' ('+f[2]+')':''),f[1]]),ancestria().mixta?ancestria().linaje:''):''}
${S.com?cartaAsig('Comunidad',PJ.comunidades[S.com][0],[[PJ.comunidades[S.com][2],PJ.comunidades[S.com][3]]],'',`<p class="muted">${esc(PJ.comunidades[S.com][1])}</p>`):''}`;
}
function vClase(){
  return `<h2>Tu clase</h2><p class="muted">Los dominios (y por tanto tus cartas) los fija la clase: tú eliges clase y subclase.</p>
<div class="clases">${CLASES.map(c=>{const k=PJ.clases[c];return `<button class="cl ${S.clase===c?'on':''}" data-clase="${c}"><b>${c}</b><small>${k.en}</small><span>${k.dom.map(d=>DOMES[d]).join(' · ')}</span><em>Evasión ${k.eva} · PG ${k.pg}</em></button>`}).join('')}</div>
${K()?`<h2>Subclase</h2><div class="grid2">${K().sub.map(s=>`<button class="cl sub ${S.sub===s[0]?'on':''}" data-sub="${esc(s[0])}"><b>${esc(PJ.subes[s[0]]||s[0])}</b><small>${esc(s[0])}${s[1]?' · lanza con '+esc(s[1]):''}</small><span>${esc(s[2])}</span>${s[3].map(f=>`<p><u>${esc(f[0])}.</u> ${esc(f[1])}</p>`).join('')}</button>`).join('')}</div>
<div class="box"><h3>Esperanza de clase: ${esc(K().esp[0])}</h3><p>${esc(K().esp[1])}</p>${K().rc.map(f=>`<p><b>${esc(f[0])}.</b> ${esc(f[1])}</p>`).join('')}</div>`:''}`;
}
function vRasgos(){
  const k=K(), sug=k.sug;
  const armas=Object.keys(PJ.armas), arms=Object.keys(PJ.armaduras); const dosM=PJ.armas[S.arma]&&PJ.armas[S.arma][4]==='2';
  if(!S.arma&&!S.armadura&&sug){S.arma=sug.p;S.arma2=sug.s||'';S.armadura=sug.a}
  const usados=S.rasgos.filter(v=>v!==null);
  const resto=[...VALORES];usados.forEach(v=>{const i=resto.indexOf(v);if(i>=0)resto.splice(i,1)});
  const dup=[...S.rasgos].sort().join()!==[...VALORES].sort().join()&&!S.rasgos.includes(null);
  const A=armorSel(), s=stats();
  const wDesc=id=>{const w=PJ.armas[id];return w?`${w[0]} — ${w[1]}, ${w[2]}, ${w[3]}${w[4]==='2'?' (2 manos)':''}`:''};
  return `<h2>Rasgos</h2><p class="muted">Reparte +2, +1, +1, 0, 0 y −1, uno por rasgo. Sugerencia de tu clase: <button class="lnk" id="r-sug">usar la sugerida</button></p>
<div class="traits">${PJ.rasgos.map((r,i)=>`<div class="tr"><label>${r}<select data-r="${i}"><option value="">—</option>${[2,1,0,-1].map(v=>opt(v,fmt(v),S.rasgos[i]===v)).join('')}</select></label><small>${PJ.verbos[i].join(' · ')}</small></div>`).join('')}</div>
<p class="${dup?'err':'muted'}">Te quedan por asignar: ${resto.length?resto.map(fmt).join(', '):'ninguno'}${dup?' — hay valores repetidos de más':''}</p>
<h2>Equipo inicial</h2><div class="grid2">
<label>Arma principal<select id="f-arma">${armas.filter(a=>!esSec(a)).map(a=>opt(a,wDesc(a),a===S.arma)).join('')}</select></label>
<label>Arma secundaria o escudo${dosM?' <small class="muted">(no disponible: tu arma principal es a dos manos)</small>':''}<select id="f-arma2" ${dosM?'disabled':''}><option value="">— ninguna —</option><optgroup label="Escudos (suman a la Armadura)">${armas.filter(a=>esSec(a)&&/Shield/.test(a)).map(a=>opt(a,wDesc(a),a===S.arma2)).join('')}</optgroup><optgroup label="Armas secundarias">${armas.filter(a=>esSec(a)&&!/Shield/.test(a)).map(a=>opt(a,wDesc(a),a===S.arma2)).join('')}</optgroup></select></label>
<label>Armadura<select id="f-armadura">${arms.map(a=>opt(a,PJ.armaduras[a][0]+' — umbrales '+PJ.armaduras[a][1]+'/'+PJ.armaduras[a][2]+', armadura '+PJ.armaduras[a][3],a===S.armadura)).join('')}</select></label>
</div>
<h3>Experiencias</h3><div class="grid2"><label>Experiencia 1 (+2)<input data-e="0" value="${esc(S.exp[0])}" placeholder="p. ej. Marinero del Mar de Kohna"></label><label>Experiencia 2 (+2)<input data-e="1" value="${esc(S.exp[1])}" placeholder="p. ej. Siempre listo para la pelea"></label></div>
${s?`<div class="box stats">Evasión <b>${s.eva}</b> · Puntos de Golpe <b>${s.pg}</b> · Estrés <b>${s.est}</b> · Esperanza <b>2</b> · Armadura <b>${s.score}</b> · Umbrales <b>${s.menor}/${s.mayor}</b></div>`:''}`;
}
const DOM={Arcana:['#8e5bd6','<path d="M24 4l4 14 14 6-14 6-4 14-4-14-14-6 14-6z" fill="currentColor"/>'],
Códice:['#3f8ad9','<path d="M6 10c7-3 13-2 18 2 5-4 11-5 18-2v26c-7-3-13-2-18 2-5-4-11-5-18-2z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M24 12v26" stroke="currentColor" stroke-width="3"/>'],
Esplendor:['#e5c04a','<circle cx="24" cy="24" r="8" fill="currentColor"/><g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/></g>'],
Gracia:['#e07aa8','<path d="M24 42C8 30 6 18 14 12c5-3 9 0 10 4 1-4 5-7 10-4 8 6 6 18-10 30z" fill="currentColor"/>'],
Hoja:['#d9534f','<path d="M24 3l5 28H19z" fill="currentColor"/><path d="M13 31h22M24 31v13" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'],
Hueso:['#b9b09a','<path d="M12 8a5 5 0 0 1 8 2l16 18a5 5 0 1 1 3 8 5 5 0 0 1-8 3L15 21a5 5 0 0 1-3-13z" fill="currentColor"/>'],
Medianoche:['#6b70c4','<path d="M32 6a18 18 0 1 0 10 30A15 15 0 0 1 32 6z" fill="currentColor"/>'],
Sabiduría:['#3fae7a','<path d="M3 24c6-10 14-14 21-14s15 4 21 14c-6 10-14 14-21 14S9 34 3 24z" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="currentColor"/>'],
Valor:['#e08a3c','<path d="M24 4l16 6v14c0 10-7 16-16 20C15 40 8 34 8 24V10z" fill="currentColor"/>']};
function emblema(d,big){const e=DOM[d]||['#999',''];return `<svg class="emb${big?' big':''}" viewBox="0 0 48 48" style="color:${e[0]}" aria-hidden="true">${e[1]}</svg>`}
const ARTK='eryndor_arte_v1';let ARTE={};try{ARTE=JSON.parse(localStorage.getItem(ARTK)||'{}')}catch(e){}
function guardaArte(){try{localStorage.setItem(ARTK,JSON.stringify(ARTE))}catch(e){alert('No cabe más arte en el navegador; quita alguna imagen.')}}
function arteHtml(id,dom){const a=ARTE[id];return `<div class="art" style="--dc:${(DOM[dom]||['#999'])[0]}">${a?`<img src="${a}" alt="">`:emblema(dom,true)}<span class="artb"><button type="button" class="btn s" data-arte="${esc(id)}" title="Poner tu propia ilustración">🖼</button>${a?`<button type="button" class="btn s" data-arte-x="${esc(id)}" title="Quitar la ilustración">✕</button>`:''}</span></div>`}
function pideArte(id){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,420/im.width),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);ARTE[id]=c.toDataURL('image/jpeg',.8);guardaArte();render()};im.src=r.result};r.readAsDataURL(f)};i.click()}
const REG=new RegExp('(?<![\\p{L}])(?:(?:tiradas? de (?:lanzamiento de hechizos|instinto|agilidad|fuerza|presencia|conocimiento|finura|esperanza|reacción))|(?:dados? de (?:esperanza|miedo|dualidad))|(?:espacios? de (?:estrés|punto de golpe|puntos de golpe|armadura))|(?:puntos? de (?:golpe|estrés))|(?:puntuación de armadura)|(?:umbrales? de daño(?: severo| mayor| menor)?)|(?:daño (?:mágico|físico))|(?:esperanzas?|miedos?|estrés|competencia|evasión|dificultad|ventaja|desventaja|vault|experiencias?)|(?:éxitos? críticos?)|(?:con (?:esperanza|miedo))|(?:descansos? (?:cortos?|largos?))|(?:tiempo de descanso))(?![\\p{L}])|(?<![\\p{L}])(?:Cuerpo a Cuerpo|Muy Cerca|Muy Lejos|Cerca|Lejos)(?![\\p{L}])','giu');
const REGCS=/^(?:Cuerpo a Cuerpo|Muy Cerca|Muy Lejos|Cerca|Lejos)$/;
function cursiva(h){return h.split(/(<[^>]+>)/).map(x=>x[0]==='<'?x:x.replace(REG,m=>{if(/^(cuerpo|muy|cerca|lejos)/i.test(m)&&!REGCS.test(m))return m;return '<i>'+m+'</i>'})).join('')}
function fmtTxt(t){
  const lab=/(^|[.!?]\s+)([^.:!?•]{1,45}):\s/g;
  const seg=x=>esc(x).replace(lab,(m,pre,l)=>{if(l.split(/\s+/).length>5||l.indexOf(',')>=0)return m;return (pre?pre.trim()+'</p><p class="sp">':'')+'<b>'+l+':</b> '});
  const parts=t.split(/\s*•\s*/);let h='<p>'+seg(parts[0])+'</p>';
  if(parts.length>1){let cola='';const li=parts.slice(1);const u=li.length-1,m=li[u].match(/^(.*?[.!?])\s+([A-ZÁÉÍÓÚÑ¿¡].*)$/);if(m){li[u]=m[1];cola=m[2]}
    h+='<ul class="bl">'+li.map(x=>'<li>'+seg(x)+'</li>').join('')+'</ul>';if(cola)h+='<p>'+seg(cola)+'</p>'}
  return '<div class="tx">'+cursiva(h)+'</div>'}
function tarjeta(c,acc,cls){
  const col=(DOM[c.dominio]||['#999'])[0];
  return `<article class="card dh ${cls||''}" style="--dc:${col}"><div class="top"><span class="lvl">${c.nivel}</span><span class="tp">${emblema(c.dominio)} ${esc(c.tipo)}</span><span class="rc" title="Coste de Recuperación">⟳ ${c.coste_recuperacion}</span></div>${arteHtml(c.id,c.dominio)}
<header><b>${esc(c.nombre)}</b><small>${esc(c.name_en)} · ${esc(c.dominio)}</small></header>
${fmtTxt(c.texto)}${acc||''}</article>`;
}
function vCartas(){
  const tot=totalCartas(), n=S.cartas.length;
  const disp=cartasClase().filter(c=>c.nivel<=S.nivel).sort((a,b)=>a.nivel-b.nivel);
  const bloq=cartasClase().filter(c=>c.nivel>S.nivel);
  return `<h2>Cartas de dominio</h2>
<div class="box"><p>Nivel <b>${S.nivel}</b>: te corresponden <b>${tot}</b> cartas (2 al empezar y 1 por cada nivel) de los dominios <b>${doms().map(d=>DOMES[d]).join(' y ')}</b>, de nivel ${S.nivel} o inferior. Llevas <b>${n}/${tot}</b>.</p>
<p class="muted">Equipo: máximo 5 cartas activas; el resto va al vault.</p></div>
${msg?`<p class="aviso">${esc(msg)}</p>`:''}
${S.cartas.length?`<h3>Tus cartas (${n})</h3><div class="cards">${S.cartas.map(id=>{const c=cardById[id];return tarjeta(c,`<footer><span class="tag ${S.equipo.includes(id)?'eq':'vt'}">${S.equipo.includes(id)?'Equipo':'Vault'}</span><button class="btn s" data-quitar="${id}">Quitar</button></footer>`)}).join('')}</div>`:''}
${n<tot?`<h3>Disponibles</h3><div class="cards">${disp.filter(c=>!S.cartas.includes(c.id)).map(c=>tarjeta(c,`<footer><button class="btn" data-elegir="${c.id}">Elegir</button></footer>`)).join('')}</div>`:''}
${bloq.length?`<details><summary>Bloqueadas por nivel (${bloq.length})</summary><div class="cards">${bloq.map(c=>tarjeta(c,`<footer><span class="tag lock">Requiere nivel ${c.nivel}</span></footer>`,'lock')).join('')}</div></details>`:''}`;
}
/* ---------- subida de nivel ---------- */
const TIER=n=>n>=8?4:n>=5?3:2;
const OPC=[['rasgos','+1 a dos rasgos sin marcar',{2:3,3:3,4:3},1],['pg','Un espacio de Punto de Golpe',{2:2,3:2,4:2},1],['est','Un espacio de Estrés',{2:2,3:2,4:2},1],
 ['exp','+1 a dos Experiencias',{2:1,3:1,4:1},1],['dom','Una carta de dominio adicional (de tu nivel o inferior)',{2:1,3:1,4:1},1],['eva','+1 a la Evasión',{2:1,3:1,4:1},1],
 ['sub','Carta de subclase mejorada (especialización, luego maestría)',{3:1,4:1},1],['comp','+1 a la Competencia (ocupa las dos elecciones)',{3:1,4:1},2]];
const restantes=(key,L)=>{const o=OPC.find(x=>x[0]===key);let r=0;for(let t=2;t<=TIER(L);t++)r+=(o[2][t]||0)-((S.uso[key+':'+t])||0);return r};
const gastar=(key,L)=>{for(let t=TIER(L);t>=2;t--){const o=OPC.find(x=>x[0]===key);if((o[2][t]||0)-((S.uso[key+':'+t])||0)>0){S.uso[key+':'+t]=(S.uso[key+':'+t]||0)+1;return}}};
const proxSub=()=>!S.subCards.includes('S')?'S':!S.subCards.includes('M')?'M':null;
function costeUp(){const u=S.up;return u.picks.reduce((a,k)=>a+OPC.find(x=>x[0]===k)[3],0)}
function upValido(){
  const u=S.up; if(costeUp()!==2) return false;
  if(u.picks.includes('rasgos')&&u.rasgos.length!==2) return false;
  if(u.picks.includes('exp')&&u.exps.length!==2) return false;
  return true;
}
function vSubir(){
  const u=S.up,L=u.nivel,t=TIER(L),auto=[2,5,8].includes(L);
  const sc=proxSub(), nomSC=sc&&SUBC[S.sub]?SUBC[S.sub][sc].map(f=>f[0]).join(' y '):'';
  const c=costeUp();
  return `<div class="box"><h2 style="margin-top:0">Subida a nivel ${L}</h2>
<p><b>Automático:</b> tus umbrales de daño suben +1${auto?`; ganas una nueva Experiencia a +2 y +1 a la Competencia${L>=5?'; se borran las marcas de los rasgos':''}`:''}. Después tomarás una carta de dominio nueva (nivel ${L} o inferior).</p>
${auto?`<label>Nueva Experiencia (+2)<input id="u-exp" value="${esc(u.expNueva)}" placeholder="p. ej. Siempre listo para la pelea"></label>`:''}
<h3>Elige dos ventajas <small>(llevas ${c}/2)</small></h3>
<div class="clases">${OPC.filter(o=>o[2][t]||o[2][t-1]||o[2][2]).map(o=>{const k=o[0],rest=restantes(k,L);
  const bloq=rest<=0||(k==='sub'&&(!sc||t<3))||(k==='comp'&&t<3);
  const on=u.picks.includes(k);
  const sinEspacio=!on&&c+o[3]>2;
  const lbl=o[1]+(k==='sub'&&nomSC?': '+nomSC:'');
  return `<button class="cl ${on?'on':''}" data-up="${k}" ${bloq||sinEspacio?'disabled':''}><b>${esc(lbl)}</b><em>${bloq?'No disponible':('Quedan '+rest+' hueco(s)')}</em></button>`}).join('')}</div>
${u.picks.includes('rasgos')?`<h3>Rasgos a subir +1 <small>(sin marcar; elige dos)</small></h3><div class="clases">${PJ.rasgos.map((r,i)=>`<button class="cl ${u.rasgos.includes(i)?'on':''}" data-urasgo="${i}" ${S.marcas[i]&&L!==5&&L!==8?'disabled':''}><b>${r} ${fmt(efRasgo(i))}</b><em>${S.marcas[i]&&L!==5&&L!==8?'Marcado':'Sin marcar'}</em></button>`).join('')}</div>`:''}
${u.picks.includes('exp')?`<h3>Experiencias a subir +1 <small>(elige dos)</small></h3><div class="clases">${S.exp.map((e,i)=>`<button class="cl ${u.exps.includes(i)?'on':''}" data-uexp="${i}"><b>${esc(e||'Experiencia '+(i+1))} +${2+(S.expB[i]||0)}</b></button>`).join('')}</div>`:''}
<p class="nav" style="justify-content:flex-start;gap:.6rem"><button class="btn" id="u-ok" ${upValido()?'':'disabled'}>Confirmar subida</button> <button class="btn s" id="u-no">Cancelar</button></p></div>`;
}
function aplicarSubida(){
  const u=S.up,L=u.nivel; S.nivel=L;
  if([2,5,8].includes(L)){S.exp.push(u.expNueva.trim());S.expB.push(0)}
  if(L===5||L===8) S.marcas=S.marcas.map(()=>false);
  u.picks.forEach(k=>{gastar(k,L);
    if(k==='pg')S.pgB++; if(k==='est')S.estB++; if(k==='eva')S.evaB++; if(k==='comp')S.compB++; if(k==='dom')S.extraDom++;
    if(k==='rasgos')u.rasgos.forEach(i=>{S.bono[i]++;S.marcas[i]=true});
    if(k==='exp')u.exps.forEach(i=>{S.expB[i]=(S.expB[i]||0)+1});
    if(k==='sub'){const c=proxSub();if(c)S.subCards.push(c)}});
  S.up=null; S.creada=false; paso=3;
  msg='Has subido al nivel '+L+'. Elige tus cartas de dominio nuevas ('+(totalCartas()-S.cartas.length)+').';
}
function datosPdf(){
  const k=K(),s=stats(),sub=k.sub.find(x=>x[0]===S.sub),nac=NID[S.nacion],dios=G.find(g=>g.id===S.dios),a=ancestria();
  const tr=S.rasgos.map((v,i)=>v+S.bono[i]),w1=PJ.armas[S.arma],w2=w2sel(),A=armorSel();
  const asig=[];
  asig.push([a.mixta?'Ascendencia mixta · carta especial':'Ascendencia',a.nombre+(a.mixta?' ('+a.linaje+')':''),a.feats.map(f=>[f[0]+(a.mixta?' ('+f[2]+')':''),f[1]])]);
  asig.push(['Comunidad',PJ.comunidades[S.com][0],[[PJ.comunidades[S.com][2],PJ.comunidades[S.com][3]]]]);
  asig.push(['Clase',S.clase+' · '+k.en,[[k.esp[0],k.esp[1]],...k.rc.map(f=>[f[0],f[1]])]]);
  asig.push(['Subclase · fundamental',PJ.subes[S.sub]||S.sub,sub[3]]);
  if(S.subCards.includes('S')&&SUBC[S.sub])asig.push(['Subclase · especialización',PJ.subes[S.sub]||S.sub,SUBC[S.sub].S]);
  if(S.subCards.includes('M')&&SUBC[S.sub])asig.push(['Subclase · maestría',PJ.subes[S.sub]||S.sub,SUBC[S.sub].M]);
  const carta=id=>{const c=cardById[id];return {nombre:c.nombre,en:c.name_en,dominio:c.dominio,nivel:c.nivel,tipo:c.tipo,coste:c.coste_recuperacion,texto:c.texto,color:(DOM[c.dominio]||['#888'])[0]}};
  return {nombre:S.nombre||'Personaje',linea:[a.nombre+(a.mixta?' ('+a.linaje+')':''),PJ.comunidades[S.com][0],nac.name,dios?dios.name+' ('+dios.domain+')':''].filter(Boolean).join(' · '),
    clase:S.clase,sub:PJ.subes[S.sub]||S.sub,nivel:S.nivel,rasgos:PJ.rasgos.map((r,i)=>[r,fmt(tr[i]),PJ.verbos[i].join(' · ')]),
    stats:{eva:s.eva,score:s.score,menor:s.menor,mayor:s.mayor,comp:s.comp,pg:s.pg,est:s.est,estres:S.estres},
    armas:[w1,w2].filter(Boolean).map(w=>w[0]+' - '+w[1]+', '+w[2]+', '+w[3]+(w[6]?' ('+w[6]+')':'')),armadura:A[0]+(A[4]?' - '+A[4]:''),
    exps:S.exp.map((e,i)=>e?e+' +'+(2+(S.expB[i]||0)):'').filter(Boolean),asig,equipo:S.equipo.map(carta),vault:S.vault.map(carta)};
}
function cargaJsPdf(cb,err){if(window.jspdf)return cb();const sc=document.createElement('script');sc.src='js/vendor/jspdf.umd.min.js';sc.onload=cb;sc.onerror=err;document.head.appendChild(sc)}
function vFicha(){
  const k=K(),s=stats(),sub=k.sub.find(x=>x[0]===S.sub),A=armorSel();
  const nac=NID[S.nacion],dios=G.find(g=>g.id===S.dios);
  const libre=s.est-S.estres, tr=S.rasgos.map((v,i)=>v+S.bono[i]);
  const w1=PJ.armas[S.arma],w2=w2sel();
  const marks=(n,t,cls)=>Array.from({length:t},(_,i)=>`<i class="pip ${i<n?'on':''} ${cls}"></i>`).join('');
  if(S.up) return `<div class="hoja">${vSubir()}</div>`;
  return `<div class="hoja">
<div class="hh"><div><h2 style="margin:0">${esc(S.nombre)}</h2><p class="muted">${esc(ancestria().nombre)}${ancestria().mixta?' ('+esc(ancestria().linaje)+')':''} · ${esc(PJ.comunidades[S.com][0])} · ${esc(nac.name)} · ${dios?esc(dios.name)+' ('+esc(dios.domain)+')':''}</p>
<p><b>${esc(S.clase)}</b> — ${esc(PJ.subes[S.sub]||S.sub)} · Nivel <b>${S.nivel}</b></p></div>
<div class="btns"><button class="btn" id="b-subir" ${S.nivel>=10?'disabled':''}>▲ Subir de nivel</button> <button class="btn" id="b-pdf">⬇ Descargar PDF</button> <button class="btn s" id="b-nuevo">Nuevo personaje</button></div></div>
<div class="traits">${PJ.rasgos.map((r,i)=>`<div class="tr"><label>${r}</label><b>${fmt(tr[i])}</b><small>${PJ.verbos[i].join(' · ')}</small></div>`).join('')}</div>
<div class="box stats">Evasión <b>${s.eva}</b> · Armadura <b>${s.score}</b> · Umbrales <b>${s.menor}/${s.mayor}</b> · Competencia <b>${s.comp}</b></div>
<div class="grid3"><div class="box"><b>Puntos de Golpe</b><div>${marks(0,s.pg,'')}</div></div>
<div class="box"><b>Estrés (${S.estres}/${s.est})</b><div>${marks(S.estres,s.est,'st')}</div><p><button class="btn s" id="e-mas" ${libre<=0?'disabled':''}>+1</button> <button class="btn s" id="e-menos" ${S.estres<=0?'disabled':''}>−1</button></p></div>
<div class="box"><b>Esperanza</b><div>${marks(2,6,'hp')}</div></div></div>
<div class="grid2"><div class="box"><h3>Armas</h3><p>${esc(w1[0])} — ${esc(w1[1])}, ${esc(w1[2])}, ${esc(w1[3])}</p>${w2?`<p>${esc(w2[0])} — ${esc(w2[1])}, ${esc(w2[2])}, ${esc(w2[3])}${w2[6]?'<br><small class="muted">'+esc(w2[6])+'</small>':''}</p>`:''}<p>${esc(A[0])}${A[4]?' — '+esc(A[4]):''}</p></div>
<div class="box"><h3>Experiencias</h3><p>${S.exp.map((e,i)=>e?esc(e)+' +'+(2+(S.expB[i]||0)):'').filter(Boolean).join('<br>')||'<span class="muted">—</span>'}</p></div></div>
<h2>Cartas asignadas</h2><p class="muted">No se eligen: las fijan tu ascendencia, comunidad, clase y subclase (las cartas de especialización y maestría de la subclase se toman al subir de nivel). Siempre están activas y no cuentan para el máximo de 5 del equipo.</p>
<div class="cards">${cartaAsig(ancestria().mixta?'Ascendencia mixta · carta especial':'Ascendencia',ancestria().nombre,ancestria().feats.map(f=>[f[0]+(ancestria().mixta?' ('+f[2]+')':''),f[1]]),ancestria().mixta?ancestria().linaje:'')}
${cartaAsig('Comunidad',PJ.comunidades[S.com][0],[[PJ.comunidades[S.com][2],PJ.comunidades[S.com][3]]])}
${cartaAsig('Clase',S.clase+' · '+k.en,[[k.esp[0],k.esp[1]],...k.rc.map(f=>[f[0],f[1]])])}
${cartaAsig('Subclase · fundamental',PJ.subes[S.sub]||S.sub,sub[3])}
${S.subCards.includes('S')&&SUBC[S.sub]?cartaAsig('Subclase · especialización',PJ.subes[S.sub]||S.sub,SUBC[S.sub].S):''}${S.subCards.includes('M')&&SUBC[S.sub]?cartaAsig('Subclase · maestría',PJ.subes[S.sub]||S.sub,SUBC[S.sub].M):''}</div>
<h2>Cartas</h2>
<p class="muted">Pasar una carta del vault al equipo cuesta Estrés igual a su Coste de Recuperación, salvo en tiempo de descanso. <label class="chk"><input type="checkbox" id="c-desc" ${S.descanso?'checked':''}> Estoy en tiempo de descanso (sin coste)</label></p>
${msg?`<p class="aviso">${esc(msg)}</p>`:''}
${S.cartas.length<totalCartas()?`<p class="aviso">Tienes que elegir ${totalCartas()-S.cartas.length} carta(s) nueva(s) de nivel ${S.nivel} o inferior. <button class="btn" data-go="3">Elegir carta</button></p>`:''}
<h3>Equipo (${S.equipo.length}/5)</h3><div class="cards">${S.equipo.map(id=>tarjeta(cardById[id],`<footer><button class="btn s" data-vault="${id}">Pasar al vault</button></footer>`)).join('')||'<p class="muted">Vacío</p>'}</div>
<h3>Vault (${S.vault.length})</h3><div class="cards">${S.vault.map(id=>{const c=cardById[id];const coste=S.descanso?0:c.coste_recuperacion;
  const pend=S.pend===id;
  return tarjeta(c,`<footer>${pend?`<span class="muted">¿Cuál sale del equipo?</span> ${S.equipo.map(e=>`<button class="btn s" data-swap="${id}|${e}">${esc(cardById[e].nombre)}</button>`).join(' ')}`:`<button class="btn s" data-equipo="${id}">Pasar al equipo (${coste?'−'+coste+' Estrés':'gratis'})</button>`}</footer>`)}).join('')||'<p class="muted">Vacío</p>'}</div>
</div>`;
}

/* ---------- render ---------- */
function render(){
  const root=$('#fch-app'); let body;
  if(paso===0)body=vIdentidad();else if(paso===1)body=vClase();else if(paso===2)body=K()?vRasgos():vClase();
  else if(paso===3)body=K()?vCartas():vClase();else body=(K()&&S.sub&&S.cartas.length)?vFicha():vCartas();
  const sig=(paso<4&&!S.creada)?`<div class="nav"><button class="btn s" id="b-ant" ${paso===0?'disabled':''}>← Atrás</button><button class="btn" id="b-sig" ${okPaso(paso)?'':'disabled'}>${paso===3?'Crear ficha →':'Siguiente →'}</button></div>`:'';
  let ban='';
  if(aviso==='tomado'&&paso===0) ban='<p class="aviso">Datos tomados del personaje sorteado: revisa cada paso y ponle nombre.</p>';
  if(aviso==='sorteo') ban='<p class="aviso">Tienes una ficha en curso. ¿Qué hacemos con el personaje sorteado? <button class="btn" id="b-usar-sorteo">Empezar con el sorteado (descarta la ficha actual)</button> <button class="btn s" id="b-seguir">Seguir con mi ficha</button></p>';
  root.innerHTML=ban+cabecera()+body+sig; if(aviso!=='sorteo') save();
  enlazar();
}
function enlazar(){
  const root=$('#fch-app');
  root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{paso=+b.dataset.go;msg='';render();window.scrollTo(0,0)});
  const us=$('#b-usar-sorteo'); if(us)us.onclick=()=>{if(window.NUBE)NUBE.olvidaActual();S=window._fichaNueva;window._fichaNueva=null;paso=0;aviso='tomado';render()};
  const sg=$('#b-seguir'); if(sg)sg.onclick=()=>{window._fichaNueva=null;aviso='';render()};
  const mx=$('#f-mix'); if(mx)mx.onchange=()=>{S.mix.on=mx.checked;if(S.mix.on&&!S.mix.a&&S.asc)S.mix.a=S.asc;if(!S.mix.on&&S.mix.a)S.asc=S.mix.a;render()};
  const ma=$('#f-mixa'); if(ma)ma.onchange=()=>{S.mix.a=ma.value;if(S.mix.b===S.mix.a)S.mix.b='';S.asc=S.mix.a;render()};
  const mb=$('#f-mixb'); if(mb)mb.onchange=()=>{S.mix.b=mb.value;render()};
  const mn=$('#f-mixn'); if(mn)mn.oninput=()=>{S.mix.nombre=mn.value;save()};
  const sig=$('#b-sig'); if(sig)sig.onclick=()=>{if(paso===3)S.creada=true;paso++;msg='';render();window.scrollTo(0,0)};
  const ant=$('#b-ant'); if(ant)ant.onclick=()=>{paso--;msg='';render()};
  const v=(id,f)=>{const e=$(id);if(e)e.onchange=e.oninput=()=>{f(e.value);if(e.tagName==='SELECT'||e.id==='')render()}};
  const nom=$('#f-nombre'); if(nom)nom.oninput=()=>{S.nombre=nom.value;save();const b=$('#b-sig');if(b)b.disabled=!okPaso(0)};
  [['#f-nacion','nacion'],['#f-dios','dios'],['#f-asc','asc'],['#f-com','com']].forEach(([id,k])=>{const e=$(id);if(e)e.onchange=()=>{S[k]=e.value;if(k==='nacion'&&!S.dios){const c=credoNacion()[0];if(c)S.dios=c}render()}});
  root.querySelectorAll('[data-clase]').forEach(b=>b.onclick=()=>{if(S.clase!==b.dataset.clase){S.clase=b.dataset.clase;S.sub='';S.cartas=[];S.equipo=[];S.vault=[];S.arma=S.arma2=S.armadura='';S.rasgos=[null,null,null,null,null,null]}render()});
  root.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{S.sub=b.dataset.sub;render()});
  root.querySelectorAll('[data-r]').forEach(e=>e.onchange=()=>{S.rasgos[+e.dataset.r]=e.value===''?null:+e.value;render()});
  const rs=$('#r-sug'); if(rs)rs.onclick=()=>{S.rasgos=[...K().sug.r];render()};
  [['#f-arma','arma'],['#f-arma2','arma2'],['#f-armadura','armadura']].forEach(([id,k])=>{const e=$(id);if(e)e.onchange=()=>{S[k]=e.value;if(k==='arma'&&PJ.armas[S.arma]&&PJ.armas[S.arma][4]==='2')S.arma2='';render()}});
  root.querySelectorAll('[data-e]').forEach(e=>e.oninput=()=>{S.exp[+e.dataset.e]=e.value;save()});
  root.querySelectorAll('[data-elegir]').forEach(b=>b.onclick=()=>{elegir(b.dataset.elegir);render()});
  root.querySelectorAll('[data-arte]').forEach(b=>b.onclick=()=>pideArte(b.dataset.arte));
  root.querySelectorAll('[data-arte-x]').forEach(b=>b.onclick=()=>{delete ARTE[b.dataset.arteX];guardaArte();render()});
  root.querySelectorAll('[data-quitar]').forEach(b=>b.onclick=()=>{quitar(b.dataset.quitar);render()});
  root.querySelectorAll('[data-vault]').forEach(b=>b.onclick=()=>{aVault(b.dataset.vault);render()});
  root.querySelectorAll('[data-equipo]').forEach(b=>b.onclick=()=>{aEquipo(b.dataset.equipo);render()});
  root.querySelectorAll('[data-swap]').forEach(b=>b.onclick=()=>{const[a,s]=b.dataset.swap.split('|');aEquipo(a,s);render()});
  const cd=$('#c-desc'); if(cd)cd.onchange=()=>{S.descanso=cd.checked;render()};
  const em=$('#e-mas'); if(em)em.onclick=()=>{S.estres++;render()};
  const ee=$('#e-menos'); if(ee)ee.onclick=()=>{S.estres--;render()};
  const su=$('#b-subir'); if(su)su.onclick=()=>{
    if(S.cartas.length<totalCartas()){msg='Antes de subir de nivel elige tus cartas de dominio pendientes.';render();return}
    S.up={nivel:S.nivel+1,picks:[],rasgos:[],exps:[],expNueva:''};msg='';render();window.scrollTo(0,0)};
  root.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const k=b.dataset.up,u=S.up,i=u.picks.indexOf(k);if(i>=0){u.picks.splice(i,1);if(k==='rasgos')u.rasgos=[];if(k==='exp')u.exps=[]}else u.picks.push(k);render()});
  root.querySelectorAll('[data-urasgo]').forEach(b=>b.onclick=()=>{const i=+b.dataset.urasgo,a=S.up.rasgos,j=a.indexOf(i);if(j>=0)a.splice(j,1);else if(a.length<2)a.push(i);render()});
  root.querySelectorAll('[data-uexp]').forEach(b=>b.onclick=()=>{const i=+b.dataset.uexp,a=S.up.exps,j=a.indexOf(i);if(j>=0)a.splice(j,1);else if(a.length<2)a.push(i);render()});
  const ue=$('#u-exp'); if(ue)ue.oninput=()=>{S.up.expNueva=ue.value;save()};
  const uo=$('#u-ok'); if(uo)uo.onclick=()=>{aplicarSubida();render();window.scrollTo(0,0)};
  const un=$('#u-no'); if(un)un.onclick=()=>{S.up=null;render()};
  const pf=$('#b-pdf'); if(pf)pf.onclick=()=>{const t=pf.textContent;pf.textContent='Generando…';pf.disabled=true;cargaJsPdf(()=>{try{window.FICHA_PDF(datosPdf())}catch(e){alert('No se pudo generar el PDF: '+e.message)}pf.textContent=t;pf.disabled=false},()=>{alert('No se pudo cargar el generador de PDF.');pf.textContent=t;pf.disabled=false})};
  const nu=$('#b-nuevo'); if(nu)nu.onclick=()=>{if(nu.dataset.ok){if(window.NUBE)NUBE.olvidaActual();S=nuevo();paso=0;msg='';aviso='';render()}else{nu.textContent='¿Seguro? Pulsa otra vez';nu.dataset.ok=1}};
}

/* Datos del personaje sorteado en el generador (#/personaje) */
function desdeSorteo(x){
  const k=PJ.clases[x.clase], n=nuevo(); if(!k) return n;
  n.nacion=x.nat.id; n.asc=x.asc; n.com=x.com&&x.com.id||''; n.clase=x.clase; n.sub=x.sub?x.sub[0]:'';
  n.dios=x.relId&&G.some(g=>g.id===x.relId)?x.relId:'';
  n.rasgos=[...k.sug.r]; n.arma=k.sug.p; n.arma2=k.sug.s||''; n.armadura=k.sug.a;
  (x.cartas||[]).forEach(c=>{const f=CARTAS.find(q=>q.domain_en===c[3]&&norm(q.name_en)===norm(c[0])); if(f&&!n.cartas.includes(f.id)){n.cartas.push(f.id);n.equipo.push(f.id)}});
  return n;
}
function completa(o){const d=nuevo();Object.keys(d).forEach(k=>{if(o[k]===undefined)o[k]=d[k]});return o}
let enSync=false,sorteoPend=false,oyenteSync=false;
function sincroniza(sorteo){
  if(!window.NUBE)return;
  sorteoPend=sorteo;NUBE.sincronizada=false;NUBE.barra();
  if(!oyenteSync){oyenteSync=true;NUBE.alCambiar(()=>{if(NUBE.user&&!NUBE.sincronizada&&$('#fch-app'))hazSync()})}
  NUBE.init().then(hazSync);
}
async function hazSync(){
  if(enSync||!NUBE.user||NUBE.sincronizada)return;enSync=true;
  try{
    let ab=null;try{ab=localStorage.getItem('nube_abrir')}catch(e){}
    if(ab&&NUBE.rol==='master'){
      const f=await NUBE.cargaFicha(ab);
      if(f){const pj=(await NUBE.listaFichas().catch(()=>[])).find(x=>x.id===f.id);NUBE.ajena={id:f.id,jugador:pj?pj.jugador:''};NUBE.cola=null;S=completa(f.datos);firmaUlt='';paso=S.paso||0;msg='';aviso='';NUBE.barra();render();NUBE.sincronizada=true;return}
      try{localStorage.removeItem('nube_abrir')}catch(e){}
    }
    if(sorteoPend){NUBE.idActual=null;NUBE.sincronizada=true;NUBE.guardaFicha(S);return}
    const f=await NUBE.cargaFicha();const local=load();const lv=local&&(local.nombre||local.clase);
    if(f){
      const tc=(f.datos&&f.datos.ts)||0,tl=(local&&local.ts)||0;
      if(!lv||tc>tl){NUBE.cola=null;S=completa(f.datos);firmaUlt='';paso=S.paso||0;msg='';aviso='';try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}render();NUBE.sincronizada=true}
      else{NUBE.sincronizada=true;if(tl>tc)NUBE.guardaFicha(S);else if(NUBE.cola)NUBE.guardaFicha(NUBE.cola)}
    }else{NUBE.sincronizada=true;if(lv)NUBE.guardaFicha(S)}
  }finally{enSync=false}
}
window.FICHA={
  vista:()=>'<p class="eyebrow">Para jugadores</p><h1>Ficha de personaje</h1><div id="nube-bar"></div><div class="fch" id="fch-app"><p class="muted">Cargando…</p></div><p class="muted fch-lic">Cartas de dominio: texto del manual básico de Daggerheart, traducido al español. Daggerheart © Darrington Press LLC; este contenido no está afiliado a Darrington Press.</p>',
  despues:()=>{
    Promise.all([fetch('data/cartas_es.json').then(r=>r.json()),fetch('data/subclases_es.json').then(r=>r.json())]).then(([j,sc])=>{
      SUBC=sc; CARTAS=j; cardById=Object.fromEntries(CARTAS.map(c=>[c.id,c]));
      const pre=window._fichaPre; window._fichaPre=null;
      const guardada=load(); const vacia=!guardada||(!guardada.nombre&&!guardada.clase);
      if(pre){
        const nueva=desdeSorteo(pre);
        if(!vacia){ window._fichaPrevia=guardada; aviso='sorteo'; S=guardada; window._fichaNueva=nueva; paso=guardada.paso||0 }
        else {S=nueva;paso=0;aviso='tomado'}
      } else {S=guardada||nuevo();paso=S.paso||0}
      render();
      sincroniza(aviso==='tomado');
    }).catch(()=>{const a=$('#fch-app'); if(a)a.innerHTML='<p class="err">No se han podido cargar las cartas. Recarga la página.</p>'});
  },
  desdeSorteo
};
window.EXTRA=window.EXTRA||{};window.EXTRA.ficha=window.FICHA.vista;window.EXTRA.ficha.after=window.FICHA.despues;(window.EXTRA.titles=window.EXTRA.titles||{}).ficha='Ficha de personaje';
})();
