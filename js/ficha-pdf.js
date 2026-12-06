/* Genera el PDF de la ficha en el navegador con jsPDF (js/vendor). Recibe los datos de FICHA (datosPdf). */
(function(){
const OK=/[ -ÿ—–‘’“”•…€]/;
const REEM={'−':'-','→':'->','←':'<-','⟳':'','▲':'','≥':'>=','≤':'<=','×':'x','½':'1/2','⅓':'1/3'};
const lim=t=>String(t==null?'':t).replace(/[−→←⟳▲≥≤×½⅓]/g,c=>REEM[c]).split('').filter(c=>OK.test(c)||c==='\n').join('');
const rgb=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
window.FICHA_PDF=function(d){
  const {jsPDF}=window.jspdf, doc=new jsPDF({unit:'mm',format:'a4'});
  const W=210,H=297,M=14,CW=W-2*M,BOT=H-16,INK=[31,36,51],AC=[91,63,160],MUT=[110,110,120];
  let y=M,barX=null,barC=null,seg=0;
  const col=c=>doc.setTextColor(c[0],c[1],c[2]);
  const fnt=(b,sz)=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(sz)};
  const cierraBarra=()=>{if(barX!=null&&y>seg){doc.setFillColor(...barC);doc.rect(barX,seg,1.2,y-seg,'F')}};
  const nueva=()=>{cierraBarra();doc.addPage();y=M;seg=M};
  const ensure=h=>{if(y+h>BOT)nueva()};
  const flow=(runs,x0,w,sz,lead)=>{ // runs: [[texto,negrita]]
    let x=x0;ensure(lead);col(INK);
    runs.forEach(([t,b])=>{fnt(b,sz);lim(t).split(/(\s+)/).forEach(tok=>{if(!tok)return;
      if(/^\s+$/.test(tok)){x+=doc.getTextWidth(' ');return}
      const tw=doc.getTextWidth(tok);
      if(x+tw>x0+w+0.01&&x>x0){y+=lead;ensure(lead);x=x0}
      fnt(b,sz);doc.text(tok,x,y);x+=tw})});
    y+=lead;
  };
  const para=(t,x0,w,sz,lead)=>{
    const lab=/^([^.:!?•]{1,45}):\s+([\s\S]*)$/;
    const seg=s=>{const m=s.match(lab);return (m&&m[1].split(/\s+/).length<=5&&m[1].indexOf(',')<0)?[[m[1]+':',true],[' '+m[2],false]]:[[s,false]]};
    const parts=String(t).split(/\s*•\s*/);
    parts[0].split(/(?<=[.!?])\s+(?=[^.:!?•]{1,45}:\s)/).filter(Boolean).forEach(p=>{flow(seg(p),x0,w,sz,lead);y+=.8});
    parts.slice(1).forEach(p=>{flow([['•  ',false],...seg(p)],x0+2,w-2,sz,lead);y+=.4});
  };
  const caja=(x,yy,w,h,c)=>{doc.setDrawColor(...(c||[200,196,222]));doc.setLineWidth(.3);doc.roundedRect(x,yy,w,h,1.6,1.6,'S')};
  const h2=t=>{ensure(42);y+=3;fnt(true,12.5);col(AC);doc.text(lim(t),M,y);y+=1.6;doc.setDrawColor(200,196,222);doc.setLineWidth(.3);doc.line(M,y,W-M,y);y+=5};
  /* cabecera */
  doc.setFillColor(...AC);doc.rect(0,0,W,30,'F');
  fnt(true,22);doc.setTextColor(255,255,255);doc.text(lim(d.nombre),M,15);
  fnt(false,9.5);doc.text(lim(d.linea),M,21.5);fnt(true,10.5);doc.text(lim(d.clase+' - '+d.sub+'  |  Nivel '+d.nivel),M,27);
  y=38;
  /* rasgos */
  const bw=(CW-5*2)/6;
  d.rasgos.forEach((r,i)=>{const x=M+i*(bw+2);caja(x,y,bw,22);fnt(true,7.5);col(MUT);doc.text(lim(r[0].toUpperCase()),x+bw/2,y+4.5,{align:'center'});
    fnt(true,17);col(INK);doc.text(lim(r[1]),x+bw/2,y+13,{align:'center'});fnt(false,5.8);col(MUT);
    doc.splitTextToSize(lim(r[2]),bw-3).slice(0,2).forEach((l,j)=>doc.text(l,x+bw/2,y+17.5+j*2.6,{align:'center'}))});
  y+=27;
  /* estadísticas */
  const st=d.stats,cells=[['Evasión',st.eva],['Armadura',st.score],['Umbrales',st.menor+' / '+st.mayor],['Competencia',st.comp]];
  const sw=(CW-3*2)/4;
  cells.forEach((c,i)=>{const x=M+i*(sw+2);caja(x,y,sw,14);fnt(false,7.5);col(MUT);doc.text(lim(c[0]),x+sw/2,y+4.5,{align:'center'});fnt(true,14);col(INK);doc.text(lim(String(c[1])),x+sw/2,y+11.5,{align:'center'})});
  y+=19;
  const pips=(label,total,on,x,yy,c,w)=>{fnt(true,8.5);col(INK);doc.text(lim(label),x,yy);const n=total,gap=Math.min(5.2,(w-2)/n);
    for(let i=0;i<n;i++){doc.setDrawColor(...c);doc.setLineWidth(.4);if(i<on){doc.setFillColor(...c);doc.rect(x+i*gap,yy+2,3.6,3.6,'FD')}else doc.rect(x+i*gap,yy+2,3.6,3.6,'S')}};
  const tw3=(CW-2*4)/3;
  caja(M,y,tw3,12);pips('Puntos de Golpe',st.pg,0,M+3,y+4.5,[200,60,60],tw3-6);
  caja(M+tw3+4,y,tw3,12);pips('Estrés ('+st.estres+'/'+st.est+')',st.est,st.estres,M+tw3+7,y+4.5,[217,140,60],tw3-6);
  caja(M+2*(tw3+4),y,tw3,12);pips('Esperanza',6,2,M+2*(tw3+4)+3,y+4.5,[229,192,74],tw3-6);
  y+=17;
  /* armas y experiencias */
  const colw=(CW-4)/2,y0=y;let yl=y,yr=y;
  y=y0;fnt(true,9.5);col(AC);doc.text('Armas y armadura',M+3,y+5);y+=9;d.armas.concat([d.armadura]).forEach(t=>{flow([[t,false]],M+3,colw-6,8.5,4.2);y+=1});yl=y;
  y=y0;fnt(true,9.5);col(AC);doc.text('Experiencias',M+colw+7,y+5);y+=9;(d.exps.length?d.exps:['-']).forEach(t=>{flow([[t,false]],M+colw+7,colw-6,8.5,4.2);y+=1});yr=y;
  const hb=Math.max(yl,yr)-y0+1;caja(M,y0,colw,hb);caja(M+colw+4,y0,colw,hb);y=y0+hb+3;
  /* cartas asignadas */
  h2('Cartas asignadas');
  d.asig.forEach(([tipo,nom,fs])=>{ensure(18);fnt(true,8);col(MUT);doc.text(lim(tipo.toUpperCase()),M,y);y+=4.2;fnt(true,10.5);col(INK);doc.text(lim(nom),M,y);y+=4.8;
    (fs||[]).forEach(f=>{flow([[f[0]+'. ',true],[f[1],false]],M,CW,8.6,4.1);y+=.8});y+=2;doc.setDrawColor(225,222,238);doc.line(M,y-1,W-M,y-1);y+=2});
  /* equipo y vault */
  const cartas=(tit,lst)=>{h2(tit);if(!lst.length){fnt(false,9);col(MUT);doc.text('Vacío',M,y);y+=6;return}
    lst.forEach(c=>{ensure(24);barX=M;barC=rgb(c.color);seg=y-3.5;
      fnt(true,10.5);col(INK);doc.text(lim(c.nombre),M+4,y);const nw=doc.getTextWidth(lim(c.nombre));fnt(false,8);col(MUT);doc.text(lim(c.en),M+4+nw+2.5,y);y+=4.4;
      fnt(true,7.6);col(barC);doc.text(lim(('Nivel '+c.nivel+' | '+c.dominio+' | '+c.tipo+' | Recuperación '+c.coste).toUpperCase()),M+4,y);y+=4.4;
      para(c.texto,M+4,CW-6,8.6,4.1);cierraBarra();barX=null;y+=3})};
  cartas('Equipo ('+d.equipo.length+'/5)',d.equipo);cartas('Vault ('+d.vault.length+')',d.vault);
  /* pie */
  const n=doc.getNumberOfPages();
  for(let i=1;i<=n;i++){doc.setPage(i);fnt(false,7);col(MUT);
    doc.text('La Barrera de Eryndor - Daggerheart. Daggerheart © Darrington Press LLC; contenido no afiliado a Darrington Press.',M,H-8);doc.text(i+' / '+n,W-M,H-8,{align:'right'})}
  const nombre=lim(d.nombre).replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'_')||'Personaje';
  doc.save(nombre+'_Eryndor.pdf');
};
})();
