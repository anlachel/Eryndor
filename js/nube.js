/* Conexión con Supabase: cuentas, fichas en la nube y cuaderno del Máster. La anon/publishable key es pública por diseño;
   lo que protege los datos son las reglas (RLS) de la base de datos. */
(function(){
'use strict';
const URL_='https://cgqrvnabuebqviwasjje.supabase.co',KEY_='sb_publishable_OJGsZdWpYmuLPNzMdjd1PQ_lPG2vsXe';
const N=window.NUBE={sincronizada:false,user:null,rol:null,idActual:null,ajena:null,estado:'',cola:null};
let sb=null,ready=null,timer=null,oyentes=[],avisoLogin='';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const avisa=()=>oyentes.slice().forEach(f=>{try{f()}catch(e){}});
N.alCambiar=f=>{oyentes.push(f)};

async function sesion(ses){
  const u=ses&&ses.user||null;
  if(u&&N.user&&u.id===N.user.id&&N.rol)return;
  if(!u||!N.user||u.id!==N.user.id)N.sincronizada=false;
  N.user=u;N.rol=null;
  if(u&&sb){try{const r=await sb.from('perfiles').select('rol').eq('id',u.id).maybeSingle();N.rol=r.data?r.data.rol:'jugador'}catch(e){N.rol='jugador'}}
  if(!u){N.idActual=null;N.ajena=null}
  if(u){try{const v=localStorage.getItem('nube_vuelta');if(v){localStorage.removeItem('nube_vuelta');location.hash=v}}catch(e){}}
  avisa();
}
N.init=function(){
  if(ready)return ready;
  ready=new Promise(res=>{
    const go=()=>{
      try{sb=window.supabase.createClient(URL_,KEY_,{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}})}catch(e){sb=null;return res(null)}
      sb.auth.onAuthStateChange((ev,ses)=>{setTimeout(()=>{sesion(ses)},0)});
      sb.auth.getSession().then(({data})=>sesion(data.session)).then(()=>res(sb),()=>res(sb));
    };
    if(window.supabase)return go();
    const s=document.createElement('script');s.src='js/vendor/supabase.umd.js';s.onload=go;s.onerror=()=>res(null);document.head.appendChild(s);
  });
  return ready;
};
const base=()=>location.origin+location.pathname;
N.enlace=async(email)=>{await N.init();if(!sb)throw new Error('Sin conexión');try{localStorage.setItem('nube_vuelta',location.hash||'#/ficha')}catch(e){}
  const r=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:base()}});if(r.error)throw r.error};
N.entrar=async(email,pwd)=>{await N.init();if(!sb)throw new Error('Sin conexión');const r=await sb.auth.signInWithPassword({email,password:pwd});if(r.error)throw r.error;await sesion(r.data.session)};
N.registro=async(email,pwd)=>{await N.init();if(!sb)throw new Error('Sin conexión');const r=await sb.auth.signUp({email,password:pwd,options:{emailRedirectTo:base()}});if(r.error)throw r.error;
  if(r.data.session){await sesion(r.data.session);return 'ok'}return 'confirmar'};
N.salir=async()=>{await N.init();if(sb)await sb.auth.signOut();N.user=null;N.rol=null;N.idActual=null;N.ajena=null;try{localStorage.removeItem('nube_abrir')}catch(e){}avisa()};

/* ---------- fichas ---------- */
N.cargaFicha=async(id)=>{
  await N.init();if(!sb||!N.user)return null;
  let q=sb.from('fichas').select('id,owner,nombre,datos,actualizada');
  q=id?q.eq('id',id):q.eq('owner',N.user.id).order('actualizada',{ascending:false}).limit(1);
  const r=await q.maybeSingle();
  if(r.error||!r.data)return null;
  N.idActual=r.data.id;return r.data;
};
N.olvidaActual=()=>{N.idActual=null;N.ajena=null;try{localStorage.removeItem('nube_abrir')}catch(e){}};
function estado(t){N.estado=t;avisa()}
N.guardaFicha=function(datos){
  if(!N.user||!sb)return;
  N.cola=datos;if(!N.sincronizada)return;clearTimeout(timer);estado('Guardando…');
  timer=setTimeout(async()=>{
    const d=N.cola;N.cola=null;
    try{
      const fila={nombre:d.nombre||'',datos:d};
      let r;
      if(N.idActual){r=await sb.from('fichas').update(fila).eq('id',N.idActual)}
      else{r=await sb.from('fichas').insert({...fila,owner:N.user.id}).select('id').single();if(r.data)N.idActual=r.data.id}
      if(r.error)throw r.error;
      estado('☁ Guardado '+new Date().toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'}));
    }catch(e){estado('⚠ No se ha podido guardar en la nube (se conserva la copia local)')}
  },1200);
};

/* ---------- Máster ---------- */
N.listaFichas=async()=>{await N.init();
  const f=await sb.from('fichas').select('id,owner,nombre,datos,actualizada').order('actualizada',{ascending:false});
  const p=await sb.from('perfiles').select('id,email,nombre');
  if(f.error)throw f.error;
  const m=Object.fromEntries((p.data||[]).map(x=>[x.id,x]));
  return (f.data||[]).map(x=>({...x,jugador:(m[x.owner]||{}).email||'(desconocido)'}));
};
N.listaSesiones=async()=>{await N.init();const r=await sb.from('sesiones').select('*').order('numero',{ascending:false,nullsFirst:false});if(r.error)throw r.error;return r.data||[]};
N.guardaSesion=async(s)=>{await N.init();const fila={numero:s.numero===''||s.numero==null?null:Number(s.numero),titulo:s.titulo||'',fecha:s.fecha||null,preparacion:s.preparacion||'',notas:s.notas||''};
  const r=s.id?await sb.from('sesiones').update(fila).eq('id',s.id).select('*').single():await sb.from('sesiones').insert(fila).select('*').single();
  if(r.error)throw r.error;return r.data};
N.borraSesion=async(id)=>{await N.init();const r=await sb.from('sesiones').delete().eq('id',id);if(r.error)throw r.error};

/* ---------- barra de cuenta (se pinta donde haya <div id="nube-bar">) ---------- */
function msgErr(e){const m=String(e&&e.message||e);
  if(/Invalid login/i.test(m))return 'Email o contraseña incorrectos.';
  if(/rate limit|too many/i.test(m))return 'Demasiados intentos o correos enviados; espera un rato o entra con contraseña.';
  if(/already registered|already been/i.test(m))return 'Ese email ya tiene cuenta: entra con tu contraseña.';
  if(/password/i.test(m)&&/6|short|least/i.test(m))return 'La contraseña debe tener al menos 6 caracteres.';
  if(/Email not confirmed/i.test(m))return 'Falta confirmar el email: revisa tu correo.';
  return m}
N.barra=function(){
  const el=document.getElementById('nube-bar');if(!el)return;
  const pinta=()=>{
    const e2=document.getElementById('nube-bar');if(!e2)return;
    if(N.user){
      let h='<div class="nube-ok"><span>☁ <b>'+esc(N.user.email)+'</b>'+(N.rol==='master'?' · <b>Máster</b>':'')+'</span> <span class="muted" id="nube-est">'+esc(N.estado)+'</span> ';
      if(N.rol==='master')h+='<a class="btn s" href="#/cuaderno">📓 Cuaderno del Máster</a> ';
      h+='<button class="btn s" id="nube-salir">Cerrar sesión</button></div>';
      if(N.ajena)h+='<div class="nube-aj">Estás editando la ficha de <b>'+esc(N.ajena.jugador||'otro jugador')+'</b> como Máster. <button class="btn s" id="nube-mia">Volver a la mía</button></div>';
      e2.innerHTML=h;
      const s=document.getElementById('nube-salir');if(s)s.onclick=async()=>{await N.salir();location.reload()};
      const m=document.getElementById('nube-mia');if(m)m.onclick=()=>{N.olvidaActual();location.reload()};
    }else{
      e2.innerHTML='<details class="nube-in"><summary>☁ Entrar para guardar tu ficha en la nube y abrirla desde cualquier dispositivo</summary>'+
        '<div class="nube-f"><input type="email" id="nube-em" placeholder="tu email" autocomplete="email"><input type="password" id="nube-pw" placeholder="contraseña (solo si usas cuenta con contraseña)" autocomplete="current-password">'+
        '<div class="nube-bt"><button class="btn" id="nube-lnk">Enviarme un enlace por email</button><button class="btn s" id="nube-ent">Entrar con contraseña</button><button class="btn s" id="nube-reg">Crear cuenta con contraseña</button></div>'+
        '<p class="muted" id="nube-msg">'+esc(avisoLogin)+'</p></div></details>';
      const val=()=>({e:document.getElementById('nube-em').value.trim(),p:document.getElementById('nube-pw').value});
      const say=t=>{avisoLogin=t;const m=document.getElementById('nube-msg');if(m)m.textContent=t};
      const run=(f)=>async()=>{const {e,p}=val();if(!e){say('Escribe tu email.');return}try{say('…');await f(e,p)}catch(x){say(msgErr(x))}};
      document.getElementById('nube-lnk').onclick=run(async(e)=>{await N.enlace(e);say('Te he enviado un enlace a '+e+'. Ábrelo en este mismo navegador.')});
      document.getElementById('nube-ent').onclick=run(async(e,p)=>{if(!p){say('Escribe la contraseña.');return}await N.entrar(e,p)});
      document.getElementById('nube-reg').onclick=run(async(e,p)=>{if(!p){say('Elige una contraseña (mínimo 6 caracteres).');return}const r=await N.registro(e,p);say(r==='confirmar'?'Cuenta creada. Revisa tu email para confirmarla y luego entra.':'')});
    }
  };
  pinta._barra=true;oyentes=oyentes.filter(f=>!f._barra);oyentes.push(pinta);pinta();N.init();
};
})();
