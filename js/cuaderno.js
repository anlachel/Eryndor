/* Cuaderno del Máster: sesiones preparadas/jugadas y fichas de todos los jugadores (requiere cuenta con rol master). */
(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(s,r=document)=>r.querySelector(s);
let tab='sesiones',sesiones=[],fichas=[],sel=null,msg='';
const vista=()=>'<p class="eyebrow">Para el Máster</p><h1>Cuaderno del Máster</h1><div id="nube-bar"></div><div id="cua-app" class="cua"><p class="muted">Cargando…</p></div>';
function pintaApp(){
  const a=$('#cua-app');if(!a)return;const N=window.NUBE;
  if(!N.user){a.innerHTML='<p class="muted">Entra con tu cuenta de Máster para ver y editar tu cuaderno.</p>';return}
  if(N.rol!=='master'){a.innerHTML='<p class="err">Esta sección es solo para el Máster. Tu cuenta es de jugador.</p>';return}
  a.innerHTML='<div class="cua-tabs"><button class="btn'+(tab==='sesiones'?'':' s')+'" data-t="sesiones">📓 Sesiones</button><button class="btn'+(tab==='fichas'?'':' s')+'" data-t="fichas">🧙 Fichas de los jugadores</button></div><p class="muted" id="cua-msg">'+esc(msg)+'</p><div id="cua-cont"></div>';
  a.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;msg='';pintaApp()});
  if(tab==='sesiones')pintaSesiones();else pintaFichas();
}
function diga(t){msg=t;const m=$('#cua-msg');if(m)m.textContent=t}
async function pintaSesiones(){
  const c=$('#cua-cont');if(!c)return;
  try{sesiones=await NUBE.listaSesiones()}catch(e){c.innerHTML='<p class="err">No se han podido cargar las sesiones: '+esc(e.message||e)+'. ¿Has ejecutado el script SQL en Supabase?</p>';return}
  const s=sel&&sesiones.find(x=>x.id===sel)||null;
  c.innerHTML='<div class="cua-grid"><div class="cua-lista"><button class="btn" id="cua-nueva">+ Nueva sesión</button>'+
    (sesiones.map(x=>'<button class="cua-it'+(x.id===sel?' on':'')+'" data-id="'+x.id+'"><b>'+(x.numero!=null?'Sesión '+esc(x.numero):'Sesión')+'</b> '+esc(x.titulo||'(sin título)')+'<br><span class="muted">'+esc(x.fecha||'sin fecha')+'</span></button>').join('')||'<p class="muted">Aún no hay sesiones.</p>')+'</div>'+
    '<div class="cua-ed">'+(sel===0||s?'<div class="cua-fila"><label>Nº<input id="cs-n" type="number" value="'+esc(s?s.numero:'')+'"></label><label>Título<input id="cs-t" value="'+esc(s?s.titulo:'')+'"></label><label>Fecha<input id="cs-f" type="date" value="'+esc(s?s.fecha:'')+'"></label></div>'+
    '<label>Preparación (escenas, PNJ, pistas, criaturas…)<textarea id="cs-p" rows="10">'+esc(s?s.preparacion:'')+'</textarea></label>'+
    '<label>Notas de lo ocurrido<textarea id="cs-o" rows="8">'+esc(s?s.notas:'')+'</textarea></label>'+
    '<div class="cua-bt"><button class="btn" id="cs-g">Guardar</button>'+(s?' <button class="btn s" id="cs-b">Borrar</button>':'')+'</div>':'<p class="muted">Elige una sesión o crea una nueva.</p>')+'</div></div>';
  $('#cua-nueva').onclick=()=>{sel=0;const n=sesiones.reduce((m,x)=>Math.max(m,x.numero||0),0)+1;pintaSesiones().then(()=>{const e=$('#cs-n');if(e)e.value=n})};
  c.querySelectorAll('.cua-it').forEach(b=>b.onclick=()=>{sel=b.dataset.id;pintaSesiones()});
  const g=$('#cs-g');if(g)g.onclick=async()=>{
    try{const r=await NUBE.guardaSesion({id:s?s.id:null,numero:$('#cs-n').value,titulo:$('#cs-t').value,fecha:$('#cs-f').value,preparacion:$('#cs-p').value,notas:$('#cs-o').value});sel=r.id;msg='Guardado '+new Date().toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'});await pintaSesiones();diga(msg)}
    catch(e){diga('No se ha podido guardar: '+(e.message||e))}};
  const b=$('#cs-b');if(b)b.onclick=async()=>{
    if(!confirm('¿Borrar esta sesión? No se puede deshacer.'))return;
    try{await NUBE.borraSesion(s.id);sel=null;msg='Sesión borrada.';await pintaSesiones();diga(msg)}catch(e){diga('No se ha podido borrar: '+(e.message||e))}};
}
async function pintaFichas(){
  const c=$('#cua-cont');if(!c)return;
  try{fichas=await NUBE.listaFichas()}catch(e){c.innerHTML='<p class="err">No se han podido cargar las fichas: '+esc(e.message||e)+'</p>';return}
  if(!fichas.length){c.innerHTML='<p class="muted">Todavía no hay fichas guardadas en la nube.</p>';return}
  c.innerHTML='<div class="cua-tab"><table><thead><tr><th>Jugador</th><th>Personaje</th><th>Clase</th><th>Nivel</th><th>Actualizada</th><th></th></tr></thead><tbody>'+
    fichas.map(f=>{const d=f.datos||{};return '<tr><td>'+esc(f.jugador)+'</td><td>'+esc(f.nombre||'(sin nombre)')+'</td><td>'+esc(d.clase||'—')+(d.sub?' · '+esc(d.sub):'')+'</td><td>'+esc(d.nivel||1)+'</td><td>'+esc(new Date(f.actualizada).toLocaleString('es',{dateStyle:'short',timeStyle:'short'}))+'</td><td><button class="btn s" data-f="'+f.id+'">Abrir</button></td></tr>'}).join('')+'</tbody></table></div>';
  c.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('nube_abrir',b.dataset.f)}catch(e){}location.hash='#/ficha'});
}
const despues=()=>{const N=window.NUBE;N.barra();N.init().then(()=>{pintaApp();N.alCambiar(()=>{if($('#cua-app'))pintaApp()})})};
window.EXTRA=window.EXTRA||{};window.EXTRA.cuaderno=vista;window.EXTRA.cuaderno.after=despues;(window.EXTRA.titles=window.EXTRA.titles||{}).cuaderno='Cuaderno del Máster';
})();
