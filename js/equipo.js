/* Equipo y monedas: precios por tier en monedas de Eryndor, equivalencias y cambio. */
(function(){
const M=window.MONEDAS; if(!M||!window.EXTRA) return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
const C=Object.fromEntries(M.monedas.map(c=>[c.id,c]));
const NATS=window.NACIONES||[]; const NID=Object.fromEntries(NATS.map(n=>[n.id,n]));
const PREF=/^(Reino|Gran Ducado|Divino Ducado|Ducado|Horda|Hordas Unidas|Tribus Unidas|Triunvirato|Federación|Khanato|Clanes|Imperio|República|Principado|Condado) de /;
const sh=id=>NID[id]?NID[id].name.replace(PREF,''):id;
const fmt=x=>{const r=Math.abs(x)>=100?Math.round(x):Math.round(x*10)/10;return r.toLocaleString('es-ES',{maximumFractionDigits:1})};
const FEM={Espada:1,Hacha:1,Maza:1,Daga:1,Alabarda:1,Lanza:1,Ballesta:1,Varita:1,Armadura:1};
const ADJ=['',['mejorado','mejorada'],['avanzado','avanzada'],['legendario','legendaria']];
const nameT=(n,t)=>{if(t===1)return n;const f=FEM[n.split(' ')[0]]?1:0;const p=n.split(' ');
  // «Armadura de cuero» → «Armadura de cuero mejorada»; «Gambesón» → «Gambesón mejorado»
  return n+' '+ADJ[t][f];};
const rangeH=t=>M.tiers[t-1].h;
const priceSiclos=(t,p)=>{const [lo,hi]=rangeH(t),h=lo+p*(hi-lo),s=h*10;return t===1?Math.round(s):t===2?Math.round(s/5)*5:Math.round(s/10)*10;};
const cell=(s,own)=>`<td class="num">${fmt(s)}</td><td class="num">${fmt(s/C.garra.v)}</td><td class="num">${fmt(s/own.v)}</td>`;
const coinName=(c,n)=>n===1?c.n:c.pl;

/* ---- datos por nación (se usan también en la ficha de cada nación) ---- */
window.monedaRows=id=>{const d=M.naciones[id]; if(!d) return [];
  const m=C[d.m], rows=[['Moneda local',`${m.n} (${m.metal}); 1 ${m.n.toLowerCase()} = ${fmt(m.v)} siclo${m.v===1?'':'s'} = ${fmt(m.v/C.garra.v)} garra${m.v/C.garra.v===1?'':'s'}`]];
  if(d.a.length) rows.push(['También acepta',d.a.map(x=>C[x].pl).join(', ')]);
  if(d.r.length) rows.push(['No acepta (enemistad)',d.r.map(x=>`${C[x[0]].pl} de ${x[1].map(sh).join(', ')}`).join('; ')+'. Solo se pueden cambiar en una casa de cambio, con una comisión del '+M.cambio.enemistado]);
  if(d.e.length) rows.push(['Enemistada con',d.e.map(sh).join(', ')]);
  return rows;};

/* ---- vista ---- */
const GOLD='Daggerheart mide el oro en puñados, bolsas y cofres. Aquí lo traducimos a monedas para que cada compra tenga su precio sin salirse de las horquillas del manual: el equipo de Tier 1 cuesta de 1 a 5 puñados, el de Tier 2 de 1 a 2 bolsas, el de Tier 3 de 5 a 10 bolsas y el de Tier 4 de 1 a 2 cofres. Para el cálculo, 1 puñado = 10 monedas, 1 bolsa = 10 puñados y 1 cofre = 10 bolsas, y la moneda de referencia es el siclo.';
function tablaMonedas(){
  const ord=[...M.monedas].sort((a,b)=>a.v-b.v);
  return `<h2>Equivalencias entre monedas</h2>
<p class="prose">Se toman dos monedas de referencia: el <strong>siclo</strong> para Dirianur (la moneda de los Dail, con 13 estados, y la aceptada en toda la costa oriental) y la <strong>garra</strong> para Numaria (la moneda de los Katari, que también reúnen 13 estados). <strong>1 garra = 5 siclos.</strong> Las demás se expresan en ambas.</p>
<div style="overflow-x:auto"><table class="eq"><thead><tr><th>Moneda</th><th>Pueblo</th><th>Metal</th><th>En siclos</th><th>En garras</th><th>Se usa como</th></tr></thead><tbody>${ord.map(c=>`<tr><td><strong>${esc(c.n)}</strong></td><td>${esc(c.pueblo)}</td><td>${esc(c.metal)}</td><td class="num">${fmt(c.v)}</td><td class="num">${fmt(c.v/C.garra.v)}</td><td>${esc(c.nota)}</td></tr>`).join('')}</tbody></table></div>
<h3>Convertidor</h3><div class="pj-fix" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));align-items:end"><label>Cantidad<input id="cv-q" type="number" min="0" step="any" value="10" style="width:100%;padding:.4rem;font:inherit"></label>
<label>De<select id="cv-a">${ord.map(c=>`<option value="${c.id}"${c.id==='siclo'?' selected':''}>${esc(c.pl)}</option>`).join('')}</select></label>
<label>A<select id="cv-b">${ord.map(c=>`<option value="${c.id}"${c.id==='garra'?' selected':''}>${esc(c.pl)}</option>`).join('')}</select></label></div>
<p id="cv-o" class="lead" style="margin:.4rem 0"></p>
<p class="muted">Esta conversión es sin comisión. Cambiar en una casa de cambio cuesta ${M.cambio.normal} del valor cambiado (más cerca del 2 % si es entre pueblos vecinos y aliados, más cerca del 5 % si hay que traer la moneda de lejos) y ${M.cambio.enemistado} si se cambian monedas de naciones enemistadas. Los bancos de Glomia, Simberia y Orkugi cambian entre cualquier pareja de monedas.</p>`;}
function reglas(){return `<h2>Qué moneda se acepta dónde</h2><div class="prose"><p>Cada nación comercia con una moneda local. Además, en sus mercados se aceptan las monedas de los vecinos y las de uso extendido de su zona: el siclo en la costa oriental de Dirianur, el koban en la Liga del Hielo Marino, el dinar en el Mar de Kohna y el marco de hierro en las montañas. <strong>Dos naciones enemistadas no aceptan la moneda de la otra</strong> en sus mercados, pero sí permiten cambiarla en las casas de cambio, con una comisión del ${M.cambio.enemistado} en lugar del ${M.cambio.normal} habitual. La ficha de cada nación indica su moneda, las que acepta y las que rechaza.</p><p>Los Mozgur y los Kolvorn no acuñan: los Mozgur pagan con colmillos tasados por peso, con armas y con botín, y los Kolvorn con piezas de madera selladas. Se tratan aquí como monedas para poder dar precios.</p></div>`;}
function tablaEquipo(pid,tier){
  const P=M.pueblos.find(x=>x.p===pid); const own=C[P.m]; const t=+tier;
  const arm=P.arm.map(i=>M.armaduras.find(a=>a.id===i)), arms=P.arma.map(i=>M.armas.find(a=>a.id===i));
  const head=`<thead><tr><th>Objeto</th><th>Rasgo</th><th>Alcance</th><th>Daño</th><th>Manos</th><th>Efecto</th><th>Siclos</th><th>Garras</th><th>${esc(own.pl)}</th></tr></thead>`;
  const ah=`<thead><tr><th>Armadura</th><th>Umbrales</th><th>Puntuación</th><th>Efecto</th><th>Siclos</th><th>Garras</th><th>${esc(own.pl)}</th></tr></thead>`;
  const rowsA=arm.map(a=>{const b=a.base[t-1];return `<tr><td><strong>${esc(nameT(a.n,t))}</strong></td><td class="num">${b[0]} / ${b[1]}</td><td class="num">${b[2]}</td><td>${esc(a.esp)}</td>${cell(priceSiclos(t,a.p),own)}</tr>`}).join('');
  const rowsW=arms.map(a=>`<tr><td><strong>${esc(nameT(a.n,t))}</strong></td><td>${esc(a.rasgo)}</td><td>${esc(a.alc)}</td><td class="num">${a.dano[t-1]} ${a.tipo==='mag'?'mág.':'fís.'}</td><td>${esc(a.manos)}</td><td>${esc(a.esp)}</td>${cell(priceSiclos(t,a.p),own)}</tr>`).join('');
  const rowsS=M.sec.map(a=>`<tr><td><strong>${esc(nameT(a.n,t))}</strong></td><td>${esc(a.rasgo)}</td><td>${esc(a.alc)}</td><td class="num">${a.dano[t-1]} fís.</td><td>${esc(a.manos)}</td><td>${esc(a.esp)}</td>${cell(priceSiclos(t,a.p),own)}</tr>`).join('');
  const [lo,hi]=rangeH(t);
  return `<p class="muted">Tier ${t} (${M.tiers[t-1].lv}): el manual sitúa el equipo entre ${fmt(lo)} y ${fmt(hi)} puñados, es decir, entre ${fmt(lo*10)} y ${fmt(hi*10)} siclos (${fmt(lo*2)} a ${fmt(hi*2)} garras).</p>
<h3>Armaduras</h3><div style="overflow-x:auto"><table class="eq">${ah}<tbody>${rowsA}</tbody></table></div>
<h3>Armas principales</h3><div style="overflow-x:auto"><table class="eq">${head}<tbody>${rowsW}</tbody></table></div>
<h3>Armas secundarias (de cualquier pueblo)</h3><div style="overflow-x:auto"><table class="eq">${head}<tbody>${rowsS}</tbody></table></div>
<p class="muted">Las armas y armaduras únicas o con rasgos especiales cuestan lo mismo que el extremo alto de su tier, o más si el Director de Juego lo decide.</p>`;}

function tablaTransporte(pid){const P=M.pueblos.find(x=>x.p===pid), own=C[P.m];
  const mids=(M.mpueblos||{})[pid]||[], MT=Object.fromEntries(M.monturas.map(m=>[m.id,m]));
  const T=(titulo,rows,extra)=>`<h3>${titulo}</h3><div style="overflow-x:auto"><table class="eq"><thead><tr><th>Concepto</th><th>Notas</th><th>Siclos</th><th>Garras</th><th>${esc(own.pl)}</th></tr></thead><tbody>${rows.map(r=>`<tr><td><strong>${esc(r.n)}</strong></td><td>${esc(r.nota||'')}</td>${cell(r.p,own)}</tr>`).join('')}</tbody></table></div>${extra||''}`;
  const mont=mids.length?T('Monturas que puede usar este pueblo',mids.map(i=>MT[i]),'<p class="muted">El manual fija la montura corriente en 3 bolsas (300 siclos). El resto de precios son sugerencias para el Director de Juego.</p>'):`<h3>Monturas</h3><p class="prose">${esc(pname(pid))} no suele montar: viaja a pie, en barco o en carro.</p>`;
  return `<h2>Transporte</h2>${mont}${T('Carros y carromatos',M.vehiculos)}${T('Barcos',M.barcos,'<p class="muted">Un barco es una fortuna: 1 cofre (1.000 siclos) es lo mínimo. La tripulación se paga aparte.</p>')}
<h3>Pasajes por distancia base</h3><p class="prose">El precio es por <strong>cada 100 km</strong> en una ruta segura y por persona. Durante la partida se multiplica por la peligrosidad de la ruta: ${M.peligro.map(x=>`×${String(x[1]).replace('.',',')} ${x[0].toLowerCase()}`).join('; ')}.</p>
<div style="overflow-x:auto"><table class="eq"><thead><tr><th>Pasaje</th><th>Km por día</th><th>Siclos</th><th>Garras</th><th>${esc(own.pl)}</th></tr></thead><tbody>${M.pasajes.map(r=>`<tr><td><strong>${esc(r.n)}</strong></td><td class="num">${r.km}</td>${cell(r.p,own)}</tr>`).join('')}</tbody></table></div>
<h3>Calculadora de pasaje</h3><div class="pj-fix" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));align-items:end"><label>Pasaje<select id="ps-t">${M.pasajes.map((r,i)=>`<option value="${i}">${esc(r.n)}</option>`).join('')}</select></label>
<label>Distancia (km)<input id="ps-d" type="number" min="0" step="10" value="300" style="width:100%;padding:.4rem;font:inherit"></label>
<label>Personas<input id="ps-n" type="number" min="1" step="1" value="1" style="width:100%;padding:.4rem;font:inherit"></label>
<label>Peligrosidad<select id="ps-p">${M.peligro.map((x,i)=>`<option value="${i}">×${String(x[1]).replace('.',',')} · ${esc(x[0])}</option>`).join('')}</select></label></div><p id="ps-o" class="lead" style="margin:.4rem 0"></p>`;}
function tablaGeneral(pid){const own=C[M.pueblos.find(x=>x.p===pid).m];
  return `<h3>Gastos habituales</h3><div style="overflow-x:auto"><table class="eq"><thead><tr><th>Concepto</th><th>Siclos</th><th>Garras</th><th>${esc(own.pl)}</th></tr></thead><tbody>${M.general.map(g=>`<tr><td>${esc(g[0])}</td>${cell(g[1],own)}</tr>`).join('')}</tbody></table></div>`;}

const PUEBLOS=window.PUEBLOS||[];
const pname=id=>{const x=PUEBLOS.find(q=>q.id===id);return x?(x.name_short||x.name):id};
function viewEquipo(sel){
  const pid=(sel&&M.pueblos.some(p=>p.p===sel))?sel:'dail';
  return `<p class="eyebrow">Jugar con Daggerheart</p><h1>Equipo y monedas</h1><p class="lead prose">${esc(GOLD)}</p>
<div class="pj-fix"><label>Pueblo<select id="eq-p" onchange="location.hash='#/equipo/'+this.value">${M.pueblos.map(p=>`<option value="${p.p}"${p.p===pid?' selected':''}>${esc(pname(p.p))}</option>`).join('')}</select></label>
<label>Tier<select id="eq-t">${M.tiers.map(t=>`<option value="${t.t}">Tier ${t.t} · ${esc(t.lv)}</option>`).join('')}</select></label></div>
<p>Moneda propia de ${esc(pname(pid))}: <strong>${esc(C[M.pueblos.find(x=>x.p===pid).m].n)}</strong> (1 = ${fmt(C[M.pueblos.find(x=>x.p===pid).m].v)} siclos).</p>
<div id="eq-out"></div>${tablaGeneral(pid)}${tablaTransporte(pid)}${tablaMonedas()}${reglas()}
<style>table.eq{border-collapse:collapse;width:100%;font-size:.88rem;margin:.4rem 0 1rem}table.eq th,table.eq td{border:1px solid var(--line);padding:.3rem .5rem;text-align:left;vertical-align:top}table.eq th{background:rgba(165,139,255,.15)}table.eq td.num{text-align:right;white-space:nowrap}</style>`;}
viewEquipo.after=sel=>{
  const pid=(sel&&M.pueblos.some(p=>p.p===sel))?sel:'dail', out=$('#eq-out');
  const draw=()=>{out.innerHTML=tablaEquipo(pid,$('#eq-t').value)};$('#eq-t').onchange=draw;draw();
  const cv=()=>{const q=parseFloat($('#cv-q').value)||0,a=C[$('#cv-a').value],b=C[$('#cv-b').value];$('#cv-o').textContent=`${fmt(q)} ${coinName(a,q)} equivalen a ${fmt(q*a.v/b.v)} ${coinName(b,q*a.v/b.v)}.`};
  ['#cv-q','#cv-a','#cv-b'].forEach(s=>$(s).oninput=cv);cv();
  const ps=()=>{const own=C[M.pueblos.find(x=>x.p===pid).m],r=M.pasajes[+$('#ps-t').value],d=parseFloat($('#ps-d').value)||0,n=Math.max(1,parseInt($('#ps-n').value)||1),k=M.peligro[+$('#ps-p').value][1];
    const base=r.p*d/100*n,tot=base*k,dias=d/r.km;
    $('#ps-o').textContent=`${fmt(tot)} siclos = ${fmt(tot/C.garra.v)} garras = ${fmt(tot/own.v)} ${own.pl.toLowerCase()} (base ${fmt(base)} siclos × ${String(k).replace('.',',')}). Duración aproximada: ${fmt(dias)} días.`};
  ['#ps-t','#ps-d','#ps-n','#ps-p'].forEach(x=>{$(x).oninput=ps;$(x).onchange=ps});ps();};
window.EXTRA.equipo=viewEquipo; window.EXTRA.titles.equipo='Equipo y monedas';
})();
