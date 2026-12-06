/* Herramienta «Origen habitual»: elige raza (ascendencia) y comunidad y muestra qué etnias,
   naciones y religiones son las más habituales en Eryndor. Usa los mismos datos y pesos que el
   generador de personajes. */
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pc=v=>{const x=v*100;return (x>=10?Math.round(x):x>=1?x.toFixed(1):x>0?'<1':'0').toString().replace('.',',')+' %'};
const razas=()=>{const m=(window.JUEGO&&JUEGO.ascendencias.mapa)||[];return {comunes:m.map(x=>x[0]),raras:(window.pjRaros||[]).map(r=>r[0])}};
function cargarCapas(cb){if(window.CAPAS)return cb();const s=document.createElement('script');s.src='data/capas.js';s.onload=cb;document.head.appendChild(s)}
function celdas(asc,com){
  const C=window.CAPAS,N=window.NACIONES;
  const m=JUEGO.ascendencias.mapa.find(x=>x[0]===asc), rara=!m;
  const eid=id=>+Object.keys(window.pjET).find(k=>window.pjET[k]===id);
  const pcOf=(n,pid)=>{const e=C.est[n.id],x=e&&e.c.find(q=>q[0]===eid(pid));return x?x[1]:0};
  const cw={};N.forEach(n=>{const o=window.pjComW(n,asc);cw[n.id]=com?o.w[com]/o.tot:1});
  const base=[];
  if(rara)N.forEach(n=>base.push([null,n,1/N.length]));
  else m[1].forEach(pid=>{const l=N.filter(n=>pcOf(n,pid)>0),t=l.reduce((s,n)=>s+pcOf(n,pid),0);l.forEach(n=>base.push([pid,n,(1/m[1].length)*pcOf(n,pid)/t]))});
  const out=[];let tot=0;
  base.forEach(([pid,n,w])=>{const q=w*cw[n.id];tot+=q;const rs=new Map();(C.est[n.id].r||[]).forEach(([rid,pct])=>{const nm=C.rn[rid];rs.set(nm,(rs.get(nm)||0)+pct/100)});rs.forEach((f,nm)=>out.push({p:pid,n:n.id,r:nm,w:q*f}))});
  return {cells:out,total:tot,rara};
}
function marginal(cells,dim,f){
  const mp=new Map();let t=0;
  cells.forEach(c=>{if((dim!=='p'&&f.p&&c.p!==f.p)||(dim!=='n'&&f.n&&c.n!==f.n)||(dim!=='r'&&f.r&&c.r!==f.r))return;t+=c.w;const k=c[dim];if(k==null)return;mp.set(k,(mp.get(k)||0)+c.w)});
  return [...mp].map(([k,v])=>[k,v/t]).sort((a,b)=>b[1]-a[1]);
}
const lista=(t,filas,vacio)=>`<section class="card" style="margin:.8rem 0"><h3 style="margin-top:0">${t}</h3>${filas.length?filas.map(([n,v,h])=>`<div class="org-f"><span>${h?`<a href="${h}">${esc(n)}</a>`:esc(n)}</span><i class="org-b"><u style="width:${Math.max(2,Math.min(100,v*100))}%"></u></i><b>${pc(v)}</b></div>`).join(''):`<p class="muted">${vacio}</p>`}</section>`;
function vista(){
  const r=razas(),CM=(window.PJ&&PJ.comunidades)||{};
  return `<p class="eyebrow">Para jugadores y Director de Juego</p><h1>Origen habitual</h1>
<p>Elige una <strong>raza</strong> (ascendencia) y, si quieres, una <strong>comunidad</strong>. Después puedes fijar la <strong>etnia</strong>, la <strong>nación</strong> o la <strong>religión</strong>: al elegir una, las otras dos se reducen a lo que es posible y muestran lo más habitual en Eryndor. También puedes pulsar cualquier fila de las listas para fijarla.</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.8rem">
<label>Raza<select id="or-r"><optgroup label="Habituales">${r.comunes.map(a=>`<option>${esc(a)}</option>`).join('')}</optgroup><optgroup label="Poco comunes">${r.raras.map(a=>`<option>${esc(a)}</option>`).join('')}</optgroup></select></label>
<label>Comunidad<select id="or-c"><option value="">Cualquiera</option>${Object.keys(CM).map(k=>`<option value="${esc(k)}">${esc(CM[k][0])} (${esc(k)})</option>`).join('')}</select></label>
<label>Etnia<select id="or-p"></select></label>
<label>Nación<select id="or-n"></select></label>
<label>Religión<select id="or-g"></select></label></div>
<p><button class="btn s" id="or-x" type="button">Quitar etnia, nación y religión</button></p>
<div id="or-out" aria-live="polite"><p class="muted">Cargando datos…</p></div>
<details class="gobwrap"><summary>¿Cómo se calcula?</summary><div class="prose"><p>Para las razas habituales, cada una agrupa uno o varios pueblos (etnias) con la misma probabilidad; la nación depende del porcentaje de ese pueblo en cada nación. La comunidad pesa más en las naciones cuya geografía encaja (costa para <em>Seaborne</em>, montaña para <em>Ridgeborne</em>…), igual que en el generador de personajes. La religión sale de la composición religiosa de cada nación. Al fijar una de las tres (etnia, nación, religión) se descartan las combinaciones imposibles y los porcentajes de las otras dos se recalculan. Las razas poco comunes no tienen etnia propia y pueden aparecer en cualquier nación.</p></div></details>`;
}
vista.after=()=>{
  const $=s=>document.querySelector(s);
  cargarCapas(()=>{
    const N=window.NACIONES,P=window.PUEBLOS,G=window.GODS,CM=PJ.comunidades;
    const nombreN=id=>(N.find(n=>n.id===id)||{}).name,nombreP=id=>{const p=P.find(x=>x.id===id);return p?(p.name_short||p.name):id};
    const relLink=nm=>{const g=G.find(x=>x.name===nm),p=(window.RELIGION&&RELIGION.primigenios||[]).find(x=>x.name===nm);return g?g.id:p?window.pjNorm(p.name):null};
    const relName=nm=>window.pjRel?window.pjRel(nm):nm;
    let cache=null,key='';
    const fila=(dim,k,v,sel,nm,h)=>`<div class="org-f${sel?' sel':''}" data-d="${dim}" data-k="${esc(k)}" role="button" tabindex="0"><span>${esc(nm)}${h?` <a href="${h}" title="Abrir ficha">↗</a>`:''}</span><i class="org-b"><u style="width:${Math.max(2,Math.min(100,v*100))}%"></u></i><b>${pc(v)}</b></div>`;
    const caja=(t,filas,vacio)=>`<section class="card" style="margin:.8rem 0"><h3 style="margin-top:0">${t}</h3>${filas||`<p class="muted">${vacio}</p>`}</section>`;
    const pinta=()=>{
      const asc=$('#or-r').value,com=$('#or-c').value;
      if(key!==asc+'|'+com){cache=celdas(asc,com);key=asc+'|'+com}
      const f={p:$('#or-p').value||'',n:$('#or-n').value||'',r:$('#or-g').value||''};
      let mp,mn,mr;
      for(let i=0;i<3;i++){mp=marginal(cache.cells,'p',f);mn=marginal(cache.cells,'n',f);mr=marginal(cache.cells,'r',f);
        const ok=(f.p?mp.some(x=>x[0]===f.p):true)&&(f.n?mn.some(x=>x[0]===f.n):true)&&(f.r?mr.some(x=>x[0]===f.r):true);
        if(ok)break; if(f.p&&!mp.some(x=>x[0]===f.p))f.p=''; else if(f.n&&!mn.some(x=>x[0]===f.n))f.n=''; else f.r=''}
      const opt=(arr,nm,sel,tx)=>`<option value="">${tx}</option>`+arr.map(([k,v])=>`<option value="${esc(k)}"${k===sel?' selected':''}>${esc(nm(k))} (${pc(v)})</option>`).join('');
      $('#or-p').innerHTML=cache.rara?'<option value="">No aplica (especie poco común)</option>':opt(mp,nombreP,f.p,'Cualquiera');$('#or-p').disabled=cache.rara;
      $('#or-n').innerHTML=opt(mn,nombreN,f.n,'Cualquiera');$('#or-g').innerHTML=opt(mr,relName,f.r,'Cualquiera');
      const cm=com?`<p class="muted">Entre las personas de esta raza, la comunidad <strong>${esc(CM[com][0])}</strong> aparece con una probabilidad del <strong>${pc(cache.total)}</strong> sobre el total de su raza.</p>`:'';
      const rp=mp.slice(0,8).map(([k,v])=>fila('p',k,v,k===f.p,nombreP(k),'#/pueblos/'+k)).join('');
      const rn=mn.slice(0,10).map(([k,v])=>fila('n',k,v,k===f.n,nombreN(k),'#/naciones/'+k)).join('');
      const rr=mr.slice(0,8).map(([k,v])=>{const id=relLink(k);return fila('r',k,v,k===f.r,relName(k),id?'#/religion/'+id:null)}).join('');
      $('#or-out').innerHTML=cm+caja('Etnia',rp,'Las razas poco comunes no tienen etnia propia.')+caja('Nación',rn,'')+caja('Religión',rr,'');
      $$('#or-out .org-f').forEach(el=>{const sel=()=>{const m={p:'#or-p',n:'#or-n',r:'#or-g'}[el.dataset.d];$(m).value=$(m).value===el.dataset.k?'':el.dataset.k;pinta()};el.onclick=e=>{if(e.target.closest('a'))return;sel()};el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel()}}});
    };
    const $$=s=>[...document.querySelectorAll(s)];
    const lim=()=>{['#or-p','#or-n','#or-g'].forEach(i=>$(i).value='')};
    $('#or-r').onchange=()=>{lim();pinta()};$('#or-c').onchange=pinta;['#or-p','#or-n','#or-g'].forEach(i=>$(i).onchange=pinta);
    $('#or-x').onclick=()=>{lim();pinta()};pinta();
  });
};
window.EXTRA=window.EXTRA||{};window.EXTRA.origen=vista;(window.EXTRA.titles=window.EXTRA.titles||{}).origen='Origen habitual';
})();
