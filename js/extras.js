/* Herramientas abiertas: buscador, nombres, cronología, relaciones, y la puerta de la sección del máster. */
(function(){
'use strict';
const N=window.NACIONES||[], P=window.PUEBLOS||[], G=window.GODS||[];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’‘`´]/g,"'");
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=Math.random, pk=a=>a[Math.floor(R()*a.length)], cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const PREF=/^(Reino|Gran Ducado|Divino Ducado|Ducado|Horda|Hordas Unidas|Tribus Unidas|Triunvirato|Federación|Khanato|Clanes|Imperio|República|Principado|Condado) de /;
const short=n=>n.name.replace(PREF,'');
const NID=Object.fromEntries(N.map(n=>[n.id,n]));
const sentences=t=>String(t||'').split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ«"])/).map(s=>s.trim()).filter(Boolean);
const nText=n=>[...(n.history||[]),n.notes||''].join(' ');
const slink=n=>`<a href="#/naciones/${n.id}">${esc(n.name)}</a>`;
const yr=y=>y<0?`${-y} a.B.`:y===0?'Año 0 (la Barrera)':`${y} d.B.`;

/* ================= NOMBRES ================= */
const A=(...x)=>x;
const DW={
  m:[[['Gul','Khaz','Gru','Gol','Bar','Dur','Nar','Bun','Kaz','Dro','Thor','Bal'],['mil','rak','than','in','dun','rim','zz','gar','dok','grim']]],
  f:[[['Gul','Khaz','Gru','Gol','Bar','Dur','Nar','Bun','Kaz','Dro','Bal'],['ra','ni','da','gunda','dis','hild','ri']]],
  s:[[['Bunz','Nabar','Khahar','Bundar','Garag','Dur','Thrak','Kaz'],['adkar','dun','din','agzar','gdun','kar','bar','durm','zul']]],
  l:[[['Bunz','Nabar','Khahar','Bundar','Garag','Dur','Kaz','Thrak'],['addzinb','','dun','agz','ar','az','heim']]]};
const RUL={
 mozgur:{n:'Mozgur (orcos)',
  d:['Sonidos guturales: grupos «gr, kr, dr, vr, zr, gh», vocales oscuras (a, o, u) y finales duros (-ath, -ak, -ar, -nar, -ok).','Las mujeres acaban en -ga, -sha, -ra o -ka.','El apellido es el nombre del linaje: raíz + -vek, -vorn, -mor, -ghor o -rul; también hay compuestos duros (Ironskull) y apellidos con «Bed-» para los linajes reales.','Las capitales y ciudades toman la raíz del linaje fundador (Zord → Zordvek, Merkrun → Merkrunvek).'],
  mo:['los Pantanos','la Sangre','las Hogueras','la Justicia','los Colmillos'],
  m:[[['Gr','Kr','Dr','Vr','Br','Gor','Urg','Mor','Sk','Fr','Zr','Gh'],['a','o','u'],['g','k','r','th','gn','kk','rm','sh'],['ath','ak','ar','nar','ok','an','ash']]],
  f:[[['Gr','Kr','Dr','Vr','Br','Gor','Urg','Mor','Sk','Zr','Gh'],['a','o','u'],['g','k','r','th','gn','sh'],['ga','sha','ra','ka']]],
  s:[[['Gr','Kr','Dr','Zr','Mer','Lud','Ag','Zor','Dru','Bak'],['a','o','u'],['g','k','z','d','r','m'],['vek','vorn','mor','ghor','dvek','rul']],[['Iron','Skull','Blood','Bone','Doom','Grim','Black','Rot'],['skull','mor','fist','fang','hide','jaw']],['Bed-',['Zar','Chil','Gor','Mur','Drag'],['ag','','il']]],
  l:[[['Gr','Kr','Dr','Zr','Mer','Lud','Ag','Zor','Dru','Bak'],['a','o','u'],['g','k','z','d','r'],['','','ur','oz','kh','ak']]]},
 shardak:{n:'Shar’dak (katari)',
  d:['Nombres con apóstrofe interno que separa raíz y terminación: Thal’on, Kyl’mar. Es el sello de los katari.','Las mujeres usan raíces en -y (Vy, Sy, Ly) y acaban en -ela, -ara, -ys, -iel, -ana.','El apellido es una raíz + apóstrofe + sufijo de linaje (-aras, -kalan, -minal, -aran, -alar).','Las ciudades repiten la raíz con -sel, -gal, -dak, -val, -ar; los ríos y sus desembocaduras suelen dar el nombre.'],
  mo:['el Río','la Marea','la Desembocadura','las Selvas','los Pantanos'],
  m:[[['Thal','Kyl','Myn','Khal','Hral','Rav','Sar','Vhar','Nor','Dor','Syl','Chy','Lor'],['’'],['on','mar','rek','ven','an','dak','rel','van']]],
  f:[[['Vy','Sy','Ly','My','Hy','Ny','Cly'],['’'],['ela','ara','ys','iel','ana','ira']]],
  s:[[['Myn','Ash','Chy','D','Fag','Ruala','Lorn','Narn','Rauven','Sarprak','Vreth','Vhar'],['’'],['aras','kalan','minal','aran','kar','alar','nar','dakl']]],
  l:[[['Dorn','Lorn','Orn','Storn','Pron','Norn','Rorn','Drorn','Scor'],['’'],['sel','gal','ar','dak','val','ak','dar','ond']]]},
 dail:{n:'Dail (humanos)',
  d:['Mezcla de tres raíces: púnico-cartaginesa (Hanno, Himilco, Hamilcar), latina (Ulinus, Tarrico) e ibérico-griega (Iberan, Lysando).','Las mujeres acaban en -ca, -na, -andra, -ia, -ina, -ela.','Los apellidos nobles son compuestos del mar y la costa (-mourne, -bourne, -marsh, -rock) o latinos con -iumar, -ilumar.','Las ciudades acaban en -ium, -um, -ia, -ion, -rion (Imerium, Vildevium, Feravia); las costeras, en -alkes, -rock.'],
  mo:['la Llama','el Naufragio','el Faro','los Mares','la Costa'],
  m:[[['Han','Him','Ham','Asdr','Mag','Bod','Ith'],['no','ilco','ilcar','ubal','o','ibal','mon']],[['Ul','Lin','Til','Tarr','Aur','Cass','Lucr','Sert'],['inus','io','ius','ico','anio','ilio']],[['Iber','Lys','Dem','Arist','Sand','Alk','Teod','Zen'],['an','ando','ias','ios','oro','es']]],
  f:[[['Himil','Han','Lys','Aur','Iber','Cass','Teod','Sert','Alk'],['ca','na','andra','ia','ina','ela']]],
  s:[[['West','Might','Sandhol','Lost','Fears','Raven','Stone','Hart','Bright','Gil','Bav'],['mourne','bourne','marsh','rock','darth','holm','ridge']],[['Imer','Rust','Vild','Casp','Fer','Lastr','Mitac'],['iumar','ilumar','iummar','oniummar']]],
  l:[[['Imer','Rust','Vild','Casp','Fer','Lastr','Mitac','Bav'],['ium','um','ia','ion','inum','arnum','rion']],[['Held','Vest','Sandhol','Stip','Gil'],['alkes','rion','rock','ecarna','ar']]]},
 kaorianos:{n:'Kaorianos (humanos)',
  d:['Estética de Extremo Oriente inventada: sílabas abiertas consonante + vocal (ta, ke, ni, shi, ryu…) encadenadas.','Los hombres acaban en -nori, -ro, -ji, -ke, -hiko, -maru; las mujeres, en -ko, -mi, -ne, -hime.','Los apellidos son largos (3-4 sílabas) y acaban en -maru, -kuren, -jirayan, -mura, -saka.','Las ciudades acaban en -ku, -ro, -kai, -gi, -zan, -raka y suelen coincidir con el nombre del linaje que las funda.'],
  mo:['el Caballo','el Mar','el Hielo','las Dos Mareas','el Paso'],
  m:[[['ta','ke','ni','hi','yo','ka','shi','ru','ki','mi','no','su','ma','to','ya','zu','ro','ko','fu','ha'],['ta','ke','ni','hi','yo','ka','shi','ru','ki','mi','no','su','ma','to','ya','zu'],['nori','ro','ji','ke','shi','hiko','to','ya','maru','nobu']]],
  f:[[['ta','ke','ni','hi','yo','ka','shi','ru','ki','mi','no','su','ma','to','ya','zu'],['ta','ke','ni','hi','yo','ka','shi','ru','ki','mi','no','su'],['ko','mi','ne','e','ka','yo','hime','ri']]],
  s:[[['Ko','Ta','Shi','Ki','Na','Ni','Is','Go','Ku','Re'],['ro','wa','ra','ka','bu','zu','mi','ji','ni','yo'],['ta','ya','ma','ni','ra','ki','yu','ha'],['maru','jirayan','kuren','jin','mura','saka','gawa','zawa','yan']]],
  l:[[['Ko','Ta','Shi','Ki','Na','Ni','Is','Go','Ku','Re','Ta'],['ro','wa','ra','ka','bu','zu','mi','ji','ni','yo'],['ku','ro','kai','gi','zan','ya','wa','raka','yo']]]},
 larthalas:{n:'Larthalas (elfos)',
  d:['Nombres largos, vocálicos y líquidos (l, r, th, n): Aldorion, Thalorion, Elintha.','Los hombres acaban en -dor, -orion, -andor, -ario; las mujeres, en -intha, -ia, -wen, -iel, -aris.','Los apellidos son sílabas melodiosas con -alath, -andil, -iel, -mala, -delath; a veces se cita la dinastía.','Las ciudades suenan a poema: Imluguall, Ummarlon, Thalunadarno; abundan -lon, -uall, -el, -adarno.'],
  mo:['las Estrellas','los Bosques','el Mármol','la Memoria','las Hojas'],
  m:[[['Al','Thal','Ael','El','Ar','Lor','Ill','Ima','Thel','Aen','Sil','Fae','Anl'],['dor','orion','andor','ach','ario','ael','arin','ion','el']]],
  f:[[['Al','Thal','Ael','El','Ar','Lor','Ill','Ima','Thel','Aen','Sil','Fae','Anl'],['intha','ia','wen','iel','aris','ira','anwe','eth']]],
  s:[[['Dun','Lach','Dir','Thran','Thir','Al','Mor','Ill'],['alath','mala','iel','andil','delath','dal','ierin','ilmar']]],
  l:[[['Ummar','Imlug','Lair','Ull','Thalun','Unor','Elian','Sperbor'],['lon','uall','el','sad','adarno','aleandor','iel','rin']]]},
 kelaq:{n:'Kelaq (elfos)',
  d:['Primos de los larthalas, pero más secos y con apóstrofe en el apellido: Lornath, Gilthanas.','Los hombres acaban en -dor, -ath, -alas, -anas; las mujeres, en -ariel, -ielle, -wyn, -alis.','Los apellidos usan apóstrofe + -ath, -aran, -ar (Mathal’aran, Unora’ath).','Las ciudades acaban en -rala, -kole, -thetha, -nocrin, -enor.'],
  mo:['la Nobleza','los Linajes','las Torres','el Mar de Sangre','las Costas'],
  m:[[['Aelin','Faelin','Caelin','Lorn','Lenth','Thurn','Ilian','Gilth'],['dor','ath','alas','anas','ael','iron']]],
  f:[[['Aelin','Faelin','Caelin','Lorn','Lenth','Thurn','Ilian','Gilth'],['ariel','ielle','wyn','alis','ana','ethe']]],
  s:[[['Inem','Lylr','Mathal','Nalyu','Ten','Thet','Unor','Yaltuk'],["'ath","'aran","'ar","'alath"]]],
  l:[[['Ased','Lauk','Hloim','Hindes','Dran','Nelv','Elian'],['rala','kole','yho’an','thetha','nocrin','enor','senalos']]]},
 anor:{n:'Anor (humanos)',
  d:['Aire germánico: raíces guerreras (Wulf-, Sig-, God-, Ragn-, Har-) + -ric, -ald, -mund, -helm, -win, -bert.','Las mujeres acaban en -rid, -hild, -run, -gund, -wyn (Sigrid, Hildegund).','Los apellidos son compuestos de naturaleza o destino con terminación de linaje: Lightvane, Coldmere, Sunhelmervan, Fatepoundhar.','Las ciudades toman el apellido del fundador sin la terminación: Goldbrechar → Goldbreach, Sunhelmervan → Sunhelmer.'],
  mo:['las Llanuras','el Hielo','el Pantano','las Costas','la Tormenta'],
  m:[[['Wulf','Sig','God','Ed','Ragn','Har','Ger','Ulf','Bern','Dag','Osw','Leof','Wig','Hild'],['ric','ar','ald','mund','helm','win','gar','bert','olf','mar']]],
  f:[[['Sig','Hild','Gis','Ragn','Thor','Edi','Brun','Wulf','Frey'],['rid','hild','run','a','gund','th','wyn','elda']]],
  s:[[['Light','Sun','Bear','Moss','Gold','Fate','Heart','Cold','Dread','Storm','Iron','Wolf','Raven','Frost','Ash','Oak','Stone','Hound'],['vane','mourne','holdar','heldar','brechar','mere','helm','ward','ridge','wood','hart','garth','vern','pound']],[['Sun','Moss','Gold','Clif','Fate','Heart','Elley','Curow'],['hel','hold','heldar','brech','ront','pound','le','ard'],['ar','an','van','har','mer']]],
  l:[[['Light','Sun','Bear','Moss','Gold','Fate','Heart','Cliff','Cur','Elle','Stil'],['le','hol','shell','ard','front','pond','breach','ide','er','mide','ow','yard']]]},
 halflings:{n:'Halflings',
  d:['Nombres cotidianos anglosajones, cortos y cariñosos: Milla, Rosie, Bramble. Terminan en diminutivo (-y, -ie, -bin, -wick).','Los apellidos son oficios o paisajes caseros: Thistlebrook, Bridgebander, Honeybarrow.','Los pueblos y ciudades se nombran por lo que tienen: Whitvault, Wilport, Bridgeband.','No usan títulos hereditarios; los cargos se eligen y se acompañan de un mote que ellos mismos se ponen.'],
  mo:['el Camino','la Cocina','los Puentes','el Puerto','las Colinas'],
  m:[[['Bram','Pip','Tob','Wil','Hob','Mer','Fen','Lob','Perr','Dod','Fro','Sam','Ted','Wob'],['ble','py','bin','mot','by','ry','dle','ley','wick','fo']]],
  f:[[['Mil','Ros','Pop','Dai','Nell','Bel','Prim','Lil','Hol','Pen','Til','Marg'],['la','ie','sy','y','ula','ette','ia','bell','a']]],
  s:[[['Thistle','Barley','Honey','Pudding','Fern','Under','Bridge','Tea','Apple','Green','Brown','Hill','Rose'],['brook','moor','bander','foot','hill','wick','wood','dell','barrow','bottom','berry','cake']]],
  l:[[['White','Will','Bridge','Barley','Mill','Fern','Hob','Tea','Apple'],['vault','port','band','ford','dell','ton','ham','burrow','hollow','wick']]]},
 phax:{n:'Phax (goblins)',
  d:['Cortos y ásperos: una o dos sílabas con z, k, x, q, gg (Bazzik, Thurr, Mornok).','Las mujeres añaden -ixa, -eka, -za; los apellidos acaban en -zik, -aal, -vek, -xar, -qeek.','Las ciudades son nombres brevísimos (Gaxi, Brid) o largos si la horda es antigua (Eszbiard).','El nombre cambia con facilidad: es normal que un phax adopte un mote como nombre de uso.'],
  mo:['el Mar de Sangre','las Hordas','las Mareas','el Botín','la Sabana'],
  m:[[['Bazz','Thurr','Mor','Gon','Esz','Krik','Zix','Vok','Grix','Nok','Haq','Skaz','Rek','Pozk'],['ik','ok','ak','ed','ix','uk','az','et','']]],
  f:[[['Bazz','Thurr','Mor','Gon','Esz','Krik','Zix','Vok','Grix','Nok','Haq'],['ixa','eka','za','ika','aq']]],
  s:[[['Graz','Gon','Brid','Hobl','Kriz','Xaq','Vozk'],['zik',"ok'aal",'aal','eqeevar','vek','xar','qeek','aq']]],
  l:[[['Gax','Brid','Hobl','Esz','Zok','Kriq','Vuz'],['i','eqee','iard','ok','ax','ux','']]]},
 yundur:{n:'Yundur (humanos)',
  d:['Aire túrquico-mongol inventado: Beyamir, Teymaral, Alptarkin. Vocales claras, k, r, l, y.','Las mujeres acaban en -ay, -gul, -ece, -nur, -sen.','Los apellidos acaban en -kar, -tarkin, -beyli, -han: indican el clan.','Las ciudades acaban en -beyir, -tarla, -selen, -kent; la estepa y el golfo dan nombre.'],
  mo:['la Estepa','el Golfo','los Clanes','el Caballo','los Delfines'],
  m:[[['Bey','Tey','Dog','Er','Alp','Asl','Bur','Tur','Kaan','Oz','Tim','Cag','Yal'],['amir','maral','an','do','tarkin','kan','tay','eren','ur']]],
  f:[[['Bey','Tey','Dog','Er','Alp','Asl','Bur','Tur','Oz','Tim','Yal'],['ay','gul','ece','nur','sen','ira']]],
  s:[[['Asl','Desens','Alp','Buyv','Kar','Tarq','Yalt'],['kar','elkar','tarkin','arkar','sul','beyli','han','ukar']]],
  l:[[['Aman','Dezs','Alp','Buyv','Yal','Eth','Kar'],['beyir','elen','tarla','arsul','kent','ukur','abat']]]},
 edorianos:{n:'Edorianos (humanos)',
  d:['Estirpe de un imperio desaparecido; nombres de estepa y glaciar inventados: Temujal, Bayan-Gor.','Los hombres acaban en -ujal, -bayar, -tai, -gei; las mujeres, en -tuya, -gerel, -maa, -nara.','El apellido se escribe con guion: raíz + «-Gor, -Tei, -Sar, -Khan».','Las ciudades repiten la raíz del linaje: Bayan, Altorium.'],
  mo:['el Glaciar','la Memoria Perdida','el Imperio','la Nieve','las Estepas'],
  m:[[['Tem','Bat','Bor','Och','Khu','Ugu','Del','Jam','Tog','Sor','Mon'],['ujal','bayar','tai','gei','uun','dei','ar','ge']]],
  f:[[['Tem','Bat','Bor','Och','Khu','Ugu','Del','Jam','Tog','Sor'],['tuya','gerel','maa','hua','suren','nara']]],
  s:[[['Bayan','Khar','Tsagaan','Chin','Del','Naran','Altan'],['-Gor','-Tei','-Sar','-Tal','-Ar','-Dei','-Khan']]],
  l:[[['Bayan','Khar','Tsag','Ulaan','Naran','Alt'],['','gor','tal','sar','ar','um','orium']]]},
 kolvorn:{n:'Kolvorn (gigantes)',
  d:['Lentos y graves, con grupos «mn, lm, gn, rn» al final: Brumnak, Grulmnak, Brolgnak.','Las mujeres acaban en -mna, -lmna, -gna, -kra.','Los apellidos acaban en -zar, -ukkar, -teckar, -ruchar y se repiten en el nombre de la capital.','No hay apodos burlones: un gigante lleva su apodo como un título.'],
  mo:['la Montaña','el Trueno','el Pacto','la Piedra','el Sur'],
  m:[[['Br','Gr','Gro','Vol','Bar','Kal','Th','Bro','Gul'],['um','ul','ol','ur','er'],['mnak','lmnak','gnak','rnak','kak','rn','ron']]],
  f:[[['Br','Gr','Gro','Vol','Bar','Kal','Th','Bro'],['um','ul','ol','ur','er'],['mna','lmna','gna','kra']]],
  s:[[['Bam','Vol','Brol','Gar','Keg','Thur'],['unz','ukk','ugg','ateck','imruch','olm'],['ar']]],
  l:[[['Bam','Vol','Brol','Gar','Keg','Thur'],['unz','ukk','ugg','atec','imruch','olm'],['','hil','z','']]]},
 kharargun:{n:'Kharargun (enanos)',
  d:['Nombres duros y rúnicos: Gulmil, Khaz, Gruthan. Consonantes oclusivas, z doble, terminación -dun, -grim, -rak.','Las mujeres acaban en -ra, -ni, -da, -hild, -gunda.','Los apellidos acaban en -adkar, -dun, -din, -agzar y siempre suenan a roca.','Las ciudades repiten la raíz con -addzinb, -ar, -agz, -heim.'],
  mo:['el Viento','la Piedra','las Runas','las Forjas','la Montaña'],...DW},
 khazadur:{n:'Khazadur (enanos)',
  d:['Enanos de las minas profundas: raíces Khaz-, Kaz-, Dur- y finales -ad, -ur, -um, -ugal.','Las mujeres acaban en -ra, -ni, -da, -hild, -gunda.','Los apellidos acaban en -adkar, -dun, -din, -agzar.','Los topónimos acaban en -heim, -dun, -ar.'],
  mo:['las Minas','el Fuego','las Forjas','la Profundidad','las Gemas'],...DW,
  m:[[['Khaz','Kaz','Dur','Zad','Thor','Bal'],['ad','ur','um','adur','ak','ugal','in']]]},
 gunzirba:{n:'Gunzirba (enanos)',
  d:['Enanos de acentos redondeados con -zir, -ba, -bar: Gunzirba, Zunbar.','Las mujeres acaban en -ra, -ni, -da, -hild, -gunda.','Los apellidos acaban en -adkar, -dun, -din.','Los topónimos acaban en -heim, -dun, -ar.'],
  mo:['las Minas','la Piedra','el Hierro','las Montañas','el Oro'],...DW,
  m:[[['Gun','Zir','Bar','Zun','Ghul','Dur'],['zir','ba','bar','dun','grim','zak','in']]]},
 gatharb:{n:'Gatharb (enanos)',
  d:['Enanos de los glaciares: Golrak, Garagdun; raíces en g y r, aire frío y áspero.','Las mujeres acaban en -ra, -ni, -da, -hild, -gunda.','Los apellidos acaban en -gdun, -dun, -kar.','Los topónimos acaban en -ar, -dun, -heim.'],
  mo:['los Glaciares','el Hielo','la Nieve','el Silencio','la Aurora'],...DW,
  m:[[['Gol','Gar','Gru','Gro','Thrak','Is','Kor'],['rak','ag','dun','mir','grim','than','gor']]]},
 smot:{n:'Smot (faerie)',
  d:['Nombres diminutos, risueños y con aire de insecto o flor: Pipwick, Tinibel, Nimkin. Suenan a campanilla.','Las mujeres acaban en -ella, -abel, -ina, -elle, -ewyn.','Los apellidos son compuestos de naturaleza: Dewdrop, Mothwing, Thistledown.','Los lugares acaban en -glade, -ling, -bell, -hollow.'],
  mo:['el Rocío','las Hojas','el Valle','el Alba','las Flores'],
  m:[[['Pip','Wis','Tin','Nim','Twi','Zeph','Mol','Dew','Puc','Fen','Lil'],['wick','pin','ibel','kin','iss','ellin','drop','o','i','fly']]],
  f:[[['Pip','Wis','Tin','Nim','Twi','Zeph','Mol','Dew','Puc','Fen','Lil'],['ella','abel','ina','a','elle','ewyn']]],
  s:[[['Dew','Moth','Glim','Reed','Thistle','Honey','Star','Mist','Cobweb','Dusk','Petal'],['drop','wing','mer','whisper','down','bell','glow','dancer','song']]],
  l:[[['Dew','Moth','Glim','Reed','Fern','Mist','Dusk'],['glade','ling','bell','hollow','down','nook']]]}
};
const GRP2PU={Mozgur:'mozgur',Katari:'shardak',Dail:'dail',Kaoriano:'kaorianos',Larthalas:'larthalas',Kelaq:'kelaq',Anor:'anor',Halfling:'halflings',Phax:'phax',Yundur:'yundur',Edoriano:'edorianos',Kolvorn:'kolvorn',Kharargun:'kharargun',Gatharb:'gatharb'};
const BUILD=(pat)=>cap(pat.map(x=>typeof x==='string'?x:pk(x)).join(''));
/* corpus de nombres ya existentes (gobernantes, capitales, naciones): no se repiten (regla del canon) */
const EXIST=new Set(), RULERS={};
N.forEach(n=>{
  const m=(n.ruler||'').match(/^(.*?)\s*["“«]([^"”»]+)["”»]\s*(.*)$/); const pu=GRP2PU[n.group];
  EXIST.add(norm(short(n))); EXIST.add(norm((n.capital||'').split(/ \(/)[0]));
  if(!m) return;
  const pre=m[1].split(/\s+/); const words=pre.filter(w=>/^[A-ZÁÉÍÓÚ]/.test(w)&&!/^[IVXL]+$/.test(w));
  const given=words[words.length-1]; const ti=pre.slice(0,pre.indexOf(given)).join(' ').trim();
  const sur=m[3].split(/\s*[(,]/)[0].trim();
  EXIST.add(norm(given)); EXIST.add(norm(sur));
  if(pu){(RULERS[pu]=RULERS[pu]||[]).push({ti,given,ep:m[2],sur,full:n.ruler,nat:n,num:(pre.find(w=>/^[IVXL]+$/.test(w))||'')})}
});
const ADJ=[['Sabio','Sabia'],['Cruel','Cruel'],['Justo','Justa'],['Callado','Callada'],['Viejo','Vieja'],['Rápido','Rápida'],['Valiente','Valiente'],['Astuto','Astuta'],['Sombrío','Sombría'],['Piadoso','Piadosa'],['Terco','Terca'],['Cojo','Coja'],['Silencioso','Silenciosa'],['Implacable','Implacable'],['Generoso','Generosa']];
const NOUN=[['El','Azote'],['El','Escudo'],['La','Voz'],['La','Sombra'],['La','Llama'],['El','Martillo'],['La','Lanza'],['La','Marea'],['La','Ceniza'],['El','Cuervo'],['La','Mano'],['El','Guardián']];
function epithet(pu,f){const r=RUL[pu],mo=(r&&r.mo)||['el Norte','la Noche','las Tormentas'];
  if(R()<.45){const a=pk(ADJ);return (f?'La ':'El ')+(f?a[1]:a[0])}
  const n=pk(NOUN);return `${n[0]} ${n[1]} de ${pk(mo)}`.replace(/ de el /,' del ')}
function genName(pu,o){o=o||{};const r=RUL[pu];if(!r)return null;
  const f=o.f===undefined?R()<.5:o.f; let nom,ap,lug;
  for(let i=0;i<30;i++){nom=BUILD(pk(f?r.f:r.m)); if(!EXIST.has(norm(nom)))break}
  for(let i=0;i<30;i++){ap=BUILD(pk(r.s)); if(!EXIST.has(norm(ap)))break}
  for(let i=0;i<30;i++){lug=BUILD(pk(r.l)); if(!EXIST.has(norm(lug)))break}
  return {f,nom,ap,lug,ep:epithet(pu,f)};
}
const ROM=['I','II','III','IV','V','VI','VII','VIII'];
function genRuler(pu,f){const r=RUL[pu],base=RULERS[pu]||[];const g=genName(pu,{f});
  const titles=[...new Set(base.map(b=>b.ti).filter(Boolean))];
  let ti=titles.find(t=>f?/(Reina|Duquesa|Presidenta|Anciana|Jefa|Conciliadora|Líder)/.test(t):/^(Rey|Gran Duque|Gran Jefe|Gran Anciano|Gran Conciliador|Gran Capitán|Gran Khan|Khan|Duque)/.test(t));
  if(f&&!ti) ti=pk(['Reina','Duquesa','Gran Jefa']); if(!f&&!ti) ti=pk(titles.length?titles:['Rey','Gran Jefe']);
  const hered=/^(Rey|Reina|Duque|Duquesa|Gran Duque|Gran Duquesa|Emperador)/.test(ti);
  return `${ti} ${g.nom}${hered?' '+pk(ROM.slice(1,6)):''} “${g.ep}” ${g.ap}`;}
window.NOMBRES={gen:genName,ruler:genRuler,rules:RUL};

function viewNombres(){
  const opts=P.filter(p=>RUL[p.id]).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
  return `<p class="eyebrow">Para jugadores y Director de Juego</p><h1>Nombres por pueblo</h1>
<p class="lead prose">Genera nombres, apellidos de linaje, apodos, nombres de lugar y gobernantes que suenen a cada pueblo de Eryndor. Las reglas salen de los gobernantes, capitales y naciones que ya existen en el mapa, y no repiten ninguno de ellos.</p>
<div class="pj-fix"><label>Pueblo<select id="nm-p">${opts}</select></label>
<label>Género<select id="nm-g"><option value="">Mezclado</option><option value="m">Masculino</option><option value="f">Femenino</option></select></label>
<label>Cantidad<select id="nm-n"><option>6</option><option>10</option><option>20</option></select></label></div>
<p><button class="btn" id="nm-go">🎲 Generar</button> <button class="btn" id="nm-cp">Copiar</button></p>
<div id="nm-out" class="card" style="display:block"></div>
<h2>Reglas de este pueblo</h2><div id="nm-rules" class="prose"></div>
<h2>Ejemplos ya existentes en el mapa</h2><div id="nm-ex" class="prose muted"></div>
<details class="gobwrap"><summary>Reglas comunes a todos los pueblos</summary><div class="prose"><ul>
<li>Un nombre completo es <em>Nombre</em> + <em>Apellido de linaje</em>; los nobles añaden un apodo entre comillas.</li>
<li>Los títulos hereditarios (Rey, Duque, Gran Duque) llevan numeral romano; los no hereditarios (Gran Jefe, Khan…) solo se distinguen por el apodo.</li>
<li>Los nombres de ciudades suelen derivar de la raíz del linaje que las fundó o de un accidente geográfico.</li>
<li>Ningún nombre generado coincide con un gobernante, capital o nación ya existentes.</li></ul></div></details>`;}
viewNombres.after=()=>{
  const go=()=>{const pu=$('#nm-p').value,g=$('#nm-g').value,n=+$('#nm-n').value;const rows=[];
    for(let i=0;i<n;i++){const f=g===''?undefined:g==='f';const x=genName(pu,{f});rows.push(`<tr><td>${esc(x.nom)} ${esc(x.ap)}</td><td>“${esc(x.ep)}”</td><td>${x.f?'F':'M'}</td></tr>`)}
    const gob=[genRuler(pu,false),genRuler(pu,true)];const lug=[1,2,3,4].map(()=>genName(pu).lug);
    $('#nm-out').innerHTML=`<table class="tbl"><thead><tr><th>Nombre</th><th>Apodo</th><th></th></tr></thead><tbody>${rows.join('')}</tbody></table><p><strong>Gobernantes:</strong> ${gob.map(esc).join(' · ')}</p><p><strong>Lugares:</strong> ${[...new Set(lug)].map(esc).join(', ')}</p>`;
    window._nmLast=[...$$('#nm-out tbody tr')].map(tr=>tr.cells[0].textContent+' '+tr.cells[1].textContent).join('\n');
    const r=RUL[pu];$('#nm-rules').innerHTML='<ul>'+r.d.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>';
    const ex=(RULERS[pu]||[]).slice(0,6).map(b=>`${esc(b.full)} (${slink(b.nat)})`);
    $('#nm-ex').innerHTML=ex.length?'<ul>'+ex.map(t=>`<li>${t}</li>`).join('')+'</ul>':'<p>Este pueblo aún no tiene gobernantes en el mapa; sus reglas son enteramente nuevas.</p>';};
  $('#nm-go').onclick=go;$('#nm-p').onchange=go;$('#nm-g').onchange=go;$('#nm-n').onchange=go;
  $('#nm-cp').onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(window._nmLast||''):Promise.reject()).catch(()=>{})};go();};

/* ================= BUSCADOR ================= */
let IDX=null;
function flat(o,acc){if(typeof o==='string')acc.push(o);else if(Array.isArray(o))o.forEach(x=>flat(x,acc));else if(o&&typeof o==='object')Object.values(o).forEach(x=>flat(x,acc));return acc}
function buildIdx(){if(IDX)return IDX;IDX=[];
  N.forEach(n=>IDX.push({k:'Nación',t:n.name,u:'#/naciones/'+n.id,x:flat([n.loc,n.capital,n.ruler,n.geo,n.rel,n.borders,n.eths,n.history,n.notes],[]).join(' · ')}));
  P.forEach(p=>IDX.push({k:'Pueblo',t:p.name,u:'#/pueblos/'+p.id,x:flat([p.epithet,p.intro,p.fields],[]).join(' · ')}));
  G.forEach(g=>IDX.push({k:'Dios',t:g.name+' ('+g.domain+')',u:'#/religion/'+g.id,x:flat([g.domain,g.race,g.pantheon,g.text],[]).join(' · ')}));
  ((window.RELIGION||{}).primigenios||[]).forEach(g=>IDX.push({k:'Dios primigenio',t:g.name,u:'#/religion/'+norm(g.name),x:flat(g,[]).join(' · ')}));
  (window.HISTORIA||[]).forEach(h=>IDX.push({k:'Historia',t:(h.era||'')+' — '+(h.title||''),u:'#/historia',x:flat([h.when,h.text],[]).join(' · ')}));
  const M=window.MUNDO||{};IDX.push({k:'El Mundo',t:'El Mundo',u:'#/mundo',x:flat(M,[]).join(' · ')});
  IDX.forEach(i=>{i.nt=norm(i.t);i.nx=norm(i.x)});return IDX;}
function viewBuscar(q){q=decodeURIComponent(q||'');
  return `<p class="eyebrow">Buscador</p><h1>Buscar en Eryndor</h1>
<form id="bq" class="pj-fix" style="grid-template-columns:1fr auto;align-items:end"><label>Buscar<input id="bq-i" type="search" value="${esc(q)}" placeholder="un nombre, un dios, un río, un año…" style="width:100%;padding:.5rem;font:inherit"></label><button class="btn" type="submit">Buscar</button></form>
<div id="bq-out"></div>`;}
viewBuscar.after=q=>{
  const run=txt=>{const out=$('#bq-out');const toks=norm(txt).split(/\s+/).filter(t=>t.length>1);
    if(!toks.length){out.innerHTML='<p class="muted">Escribe al menos dos letras.</p>';return}
    const res=buildIdx().map(i=>{if(!toks.every(t=>i.nt.includes(t)||i.nx.includes(t)))return null;
      let s=0;toks.forEach(t=>{if(i.nt.includes(t))s+=20;s+=Math.min(10,i.nx.split(t).length-1)});return {i,s}}).filter(Boolean).sort((a,b)=>b.s-a.s).slice(0,40);
    const mark=(t)=>{let o=esc(t);toks.forEach(k=>{o=o.replace(new RegExp('('+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>')});return o};
    const snip=i=>{const k=toks.find(t=>i.nx.includes(t));const p=i.nx.indexOf(k);const a=Math.max(0,p-70);return (a>0?'…':'')+i.x.slice(a,p+110)+'…'};
    out.innerHTML=res.length?`<p class="muted">${res.length}${res.length===40?'+':''} resultados</p>`+res.map(({i})=>`<div class="card" style="display:block;margin:.5rem 0"><p class="muted" style="margin:0">${esc(i.k)}</p><h3 style="margin:.1rem 0"><a href="${i.u}">${esc(i.t)}</a></h3><p style="margin:.2rem 0">${mark(snip(i))}</p></div>`).join(''):'<p>No se ha encontrado nada. Prueba con menos palabras.</p>';};
  $('#bq').onsubmit=e=>{e.preventDefault();const v=$('#bq-i').value;history.replaceState(null,'','#/buscar/'+encodeURIComponent(v));run(v)};
  run(decodeURIComponent(q||''));if(!q)$('#bq-i').focus();};

/* ================= CRONOLOGÍA ================= */
let EVT=null;
const GEN_CR=new Set(['durante','guerra','horda','hordas','reino','campana','gran','invasion','tratado','unidas','historia','mayor','derrota','crisis','batalla']);
const capsCr=s=>new Set((s.replace(/^\S+\s/,'').match(/[A-ZÁÉÍÓÚÑ][\wáéíóúñ’']{4,}/g)||[]).map(norm).filter(t=>!GEN_CR.has(t)));
const mentCr=(s,n)=>{const k=norm(short(n));return k.length>=4&&new RegExp('(^|[^a-z])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)').test(norm(s))};
const nearCr=(a,b)=>a.y===b.y||(a.y2&&b.y<=a.y2&&b.y>=a.y)||(b.y2&&a.y<=b.y2&&b.y>=a.y);
function buildEvents(){if(EVT)return EVT;const raw=[];
  N.forEach(n=>sentences(nText(n)).forEach((s,idx)=>{
    let y=null,y2=null,m;
    if((m=s.match(/\((\d{1,3}) d\.B\.\)/)))y=+m[1];
    else if((m=s.match(/años (\d{1,3})\s*-\s*(\d{1,3}) d\.B\./))){y=+m[1];y2=+m[2]}
    else if((m=s.match(/(\d{1,3}) d\.B\./)))y=+m[1];
    else if((m=s.match(/([\d.]+) a\.B\./)))y=-parseInt(m[1].replace(/\./g,''),10);
    else if((m=s.match(/hace (?:aproximadamente |casi |más de |unos |alrededor de )?([\d.]+) años/)))y=315-parseInt(m[1].replace(/\./g,''),10);
    else if((m=s.match(/hace (?:aproximadamente |casi |más de |unos )?(\w+) años/))){const w={dos:2,tres:3,cuatro:4,cinco:5,diez:10,veinte:20,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100}[m[1]];if(w)y=315-w}
    if(y!==null&&!isNaN(y)) raw.push({y,y2,n,s,idx});
  }));
  /* Un mismo hecho contado desde varias naciones (o en varias frases de una) se fusiona en una sola entrada */
  const par=raw.map((_,i)=>i),f=i=>par[i]===i?i:(par[i]=f(par[i]));
  for(let i=0;i<raw.length;i++)for(let j=i+1;j<raw.length;j++){const a=raw[i],b=raw[j];if(!nearCr(a,b))continue;
    if(a.n!==b.n&&a.y<0&&!/d\.B\./.test(a.s))continue;
    const A=capsCr(a.s),B=capsCr(b.s);let k=0;A.forEach(t=>B.has(t)&&k++);let ok=false;
    if(a.n!==b.n)ok=mentCr(a.s,b.n)&&mentCr(b.s,a.n)&&k>=1;
    else ok=a.y===b.y;
    if(ok)par[f(j)]=f(i)}
  const G=new Map();raw.forEach((e,i)=>{const r=f(i);(G.get(r)||G.set(r,[]).get(r)).push(e)});
  EVT=[...G.values()].map(g=>{const main=g.reduce((a,b)=>b.s.length>a.s.length?b:a);const ns=[];g.forEach(e=>{if(!ns.includes(e.n))ns.push(e.n)});
    return {y:Math.min(...g.map(e=>e.y)),y2:main.y2,n:main.n,ns,s:main.s,alts:g.filter(e=>e!==main),all:g};});
  EVT.sort((a,b)=>a.y-b.y);return EVT;}
function viewCrono(){
  return `<p class="eyebrow">Historia</p><h1>Cronología por nación</h1>
<p class="lead prose">Todos los hechos fechados de la historia de las naciones, en orden. La Barrera es el año 0; los pueblos llegaron unos mil años antes; hoy es el año 315 d.B.</p>
<div class="pj-fix"><label>Nación<select id="cr-n"><option value="">Todas</option>${[...N].sort((a,b)=>a.name.localeCompare(b.name,'es')).map(n=>`<option value="${n.id}">${esc(n.name)}</option>`).join('')}</select></label>
<label>Desde<select id="cr-a"><option value="-5000">El principio</option><option value="-1000">La llegada (−1000)</option><option value="0">La Barrera (0)</option><option value="100">Año 100</option><option value="200">Año 200</option><option value="280">Año 280</option></select></label>
<label>Hasta<select id="cr-b"><option value="400">Hoy (315)</option><option value="-1">Antes de la Barrera</option><option value="100">Año 100</option><option value="200">Año 200</option><option value="280">Año 280</option></select></label>
<label>Texto<input id="cr-t" type="search" placeholder="guerra, tratado, río…" style="width:100%;padding:.35rem;font:inherit"></label></div>
<p class="muted" id="cr-c"></p><div id="cr-out"></div>`;}
viewCrono.after=()=>{const E=buildEvents();
  const run=()=>{const n=$('#cr-n').value,a=+$('#cr-a').value,b=+$('#cr-b').value,t=norm($('#cr-t').value.trim());
    const l=E.filter(e=>(!n||e.ns.some(x=>x.id===n))&&e.y>=a&&e.y<=b&&(!t||e.all.some(x=>norm(x.s).includes(t)||norm(x.n.name).includes(t))));
    $('#cr-c').textContent=l.length+' hechos';
    const mark=[[-1000,'Llegada de los pueblos'],[0,'La Barrera'],[315,'Hoy']].filter(m=>m[0]>=a&&m[0]<=b&&!n&&!t);
    const rows=l.map(e=>({y:e.y,h:`<div class="card" style="display:block;margin:.4rem 0"><p class="muted" style="margin:0"><strong>${yr(e.y)}${e.y2?` – ${yr(e.y2)}`:''}</strong> · ${e.ns.map(slink).join(' · ')}</p><p style="margin:.2rem 0">${esc(e.s)}</p>${e.alts.length?`<details style="margin:.2rem 0"><summary class="muted">Cómo lo cuentan otras versiones (${e.alts.length})</summary>${e.alts.map(x=>`<p style="margin:.3rem 0"><span class="muted">${slink(x.n)}:</span> ${esc(x.s)}</p>`).join('')}</details>`:''}</div>`}));
    mark.forEach(m=>rows.push({y:m[0]-.5,h:`<h2 style="margin:1rem 0 .2rem">${esc(m[1])} · ${yr(m[0])}</h2>`}));
    rows.sort((x,y)=>x.y-y.y);$('#cr-out').innerHTML=rows.map(r=>r.h).join('')||'<p>Sin resultados.</p>';};
  ['#cr-n','#cr-a','#cr-b'].forEach(s=>$(s).onchange=run);$('#cr-t').oninput=run;run();};

/* ================= RELACIONES ================= */
let REL=null;
function buildRel(){if(REL)return REL;
  const byShort=new Map();N.forEach(n=>{byShort.set(norm(short(n)),n);byShort.set(norm(n.name),n)});
  const adj=new Map(N.map(n=>[n.id,new Set()]));const other=new Map(N.map(n=>[n.id,[]]));
  N.forEach(n=>{const txt=(n.borders||'').replace(/\([^)]*\)/g,',');txt.split(/,|\sy\s/).map(s=>s.trim()).filter(Boolean).forEach(tok=>{const m=byShort.get(norm(tok));if(m&&m.id!==n.id){adj.get(n.id).add(m.id);adj.get(m.id).add(n.id)}else other.get(n.id).push(tok)})});
  const men=new Map(N.map(n=>[n.id,[]]));
  N.forEach(n=>{const ss=sentences(nText(n));N.forEach(o=>{if(o.id===n.id)return;const k=norm(short(o));if(k.length<4)return;ss.forEach(s=>{const re=new RegExp('(^|[^a-z])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)');if(re.test(norm(s)))men.get(n.id).push({o,s})})})});
  REL={adj,other,men};return REL;}
const TAGS=[['⚔ conflicto',/guerra|batalla|conflicto|ofensiva|invasi|anex|asedio|disputa|rival|amenaz|incursion|hostil/i],['🤝 pacto',/alianza|liga|tratado|pacto|acuerdo|coalici|cooperaci|diplomacia|federa|protecci/i],['🌱 origen',/se separ|surgi|escisi|dividi|fundad|fundó/i],['💰 comercio',/comerci|ruta|puerto|mercad|peaje|tasas/i]];
const tags=s=>TAGS.filter(t=>t[1].test(s)).map(t=>t[0]);
function egoSvg(n,nei){const W=560,H=360,cx=W/2,cy=H/2,r=Math.min(150,60+nei.length*10);let s=`<svg viewBox="0 0 ${W} ${H}" style="max-width:100%;background:rgba(255,255,255,.03);border-radius:12px" role="img" aria-label="Fronteras de ${esc(n.name)}">`;
  nei.forEach((o,i)=>{const a=(i/nei.length)*Math.PI*2-Math.PI/2,x=cx+Math.cos(a)*r*1.5,y=cy+Math.sin(a)*r*.95;s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#a58bff" stroke-opacity=".6"/><a href="#/relaciones/${o.id}"><circle cx="${x}" cy="${y}" r="5" fill="#ffd27a"/><text x="${x}" y="${y-9}" text-anchor="middle" font-size="11" fill="#e8e6f5">${esc(short(o))}</text></a>`});
  return s+`<circle cx="${cx}" cy="${cy}" r="9" fill="#a58bff"/><text x="${cx}" y="${cy+24}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${esc(short(n))}</text></svg>`;}
function viewRel(id){const rel=buildRel();
  const sorted=[...N].sort((a,b)=>a.name.localeCompare(b.name,'es'));
  const head=`<p class="eyebrow">Mundo</p><h1>Fronteras y relaciones</h1><p class="lead prose">Con quién limita cada nación y qué dice la historia de sus vecinos: conflictos, pactos, orígenes comunes y comercio.</p>
<div class="pj-fix"><label>Nación<select id="rl-n" onchange="location.hash='#/relaciones/'+this.value"><option value="">— Elige una —</option>${sorted.map(n=>`<option value="${n.id}"${n.id===id?' selected':''}>${esc(n.name)}</option>`).join('')}</select></label></div>`;
  if(!id||!NID[id]){const top=[...N].sort((a,b)=>rel.adj.get(b.id).size-rel.adj.get(a.id).size).slice(0,10);
    const hot=[...N].sort((a,b)=>rel.men.get(b.id).filter(m=>tags(m.s).includes('⚔ conflicto')).length-rel.men.get(a.id).filter(m=>tags(m.s).includes('⚔ conflicto')).length).slice(0,8);
    return head+`<h2>Las naciones con más fronteras</h2><ol>${top.map(n=>`<li><a href="#/relaciones/${n.id}">${esc(n.name)}</a> · ${rel.adj.get(n.id).size} vecinos</li>`).join('')}</ol>
<h2>Las que más conflictos citan en su historia</h2><ol>${hot.map(n=>`<li><a href="#/relaciones/${n.id}">${esc(n.name)}</a></li>`).join('')}</ol>`;}
  const n=NID[id],nei=[...rel.adj.get(id)].map(x=>NID[x]).sort((a,b)=>a.name.localeCompare(b.name,'es'));
  const mine=rel.men.get(id),thr=[];N.forEach(o=>{rel.men.get(o.id).filter(m=>m.o.id===id).forEach(m=>thr.push({o,s:m.s}))});
  const row=(o,s)=>`<li><a href="#/relaciones/${o.id}">${esc(short(o))}</a> ${tags(s).map(t=>`<span class="muted">${t}</span>`).join(' ')}<br><span class="muted">${esc(s)}</span></li>`;
  return head+`<h2>${slink(n)}</h2><p class="muted">Frontera declarada: ${esc(n.borders||'—')}</p>${egoSvg(n,nei)}
<h3>Vecinos (${nei.length})</h3><p>${nei.map(o=>`<a href="#/relaciones/${o.id}">${esc(o.name)}</a>`).join(' · ')||'Ninguno registrado.'}${rel.other.get(id).length?`<br><span class="muted">También: ${rel.other.get(id).map(esc).join(', ')}</span>`:''}</p>
<h3>Lo que su historia cuenta de otras naciones (${mine.length})</h3><ul>${mine.map(m=>row(m.o,m.s)).join('')||'<li class="muted">Nada.</li>'}</ul>
<h3>Lo que otras historias cuentan de ella (${thr.length})</h3><ul>${thr.map(m=>row(m.o,m.s)).join('')||'<li class="muted">Nada.</li>'}</ul>`;}

/* ================= HERRAMIENTAS ================= */
const HERR=[['#/origen','🧭 Origen habitual','Elige una raza y una comunidad y ve qué etnia, nación y religiones son las más habituales en Eryndor.'],['#/personaje','🎲 Personaje aleatorio','Sortea un personaje y genera su ficha de Daggerheart.'],['#/ficha','🧾 Crear ficha de personaje','Crea tu personaje paso a paso (nación, religión, clase, cartas de dominio) con las reglas aplicadas.'],['#/nombres','📜 Nombres por pueblo','Nombres, apodos, lugares y gobernantes con las reglas de cada cultura.'],['#/buscar','🔎 Buscador','Busca en naciones, pueblos, dioses e historia.'],['#/cronologia','⏳ Cronología','Los hechos fechados de cada nación, en orden.'],['#/relaciones','🗺 Fronteras y relaciones','Vecinos, conflictos y pactos entre naciones.'],['#/equipo','⚔ Equipo y monedas','Precios del equipo de Daggerheart en las monedas de Eryndor, equivalencias y comisiones de cambio.'],['#/master','🔒 Sección del máster','PNJ, rumores y encuentros. Acceso con contraseña.']];
const viewHerr=()=>`<p class="eyebrow">Para jugadores y Director de Juego</p><h1>Herramientas</h1><div class="cards">${HERR.map(h=>`<a class="card" href="${h[0]}" style="display:block"><h3 style="margin-top:0">${h[1]}</h3><p class="muted">${esc(h[2])}</p></a>`).join('')}</div>`;

/* ================= SECCIÓN DEL MÁSTER (contenido cifrado) ================= */
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function descifrar(pw){const E=window.MASTER_ENC;if(!E)throw new Error('sin datos');
  const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(E.s),iterations:E.n,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(E.i)},key,b64(E.c));return new TextDecoder().decode(pt);}
function loadScript(src){return new Promise((ok,ko)=>{if(document.querySelector('script[data-s="'+src+'"]'))return ok();const s=document.createElement('script');s.src=src;s.dataset.s=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
function loadCapas(){return window.CAPAS?Promise.resolve():loadScript('data/capas.js')}
const viewMaster=()=>`<p class="eyebrow">Solo para el Director de Juego</p><h1>Sección del máster</h1>
<div id="ms-gate"><p class="lead prose">Esta sección contiene generadores de PNJ, rumores por nación y encuentros por región. Introduce la contraseña.</p>
<form id="ms-f" class="pj-fix" style="grid-template-columns:minmax(200px,320px) auto;align-items:end"><label>Contraseña<input id="ms-p" type="password" autocomplete="current-password" style="width:100%;padding:.5rem;font:inherit"></label><button class="btn" type="submit">Entrar</button></form><p id="ms-e" class="muted" role="alert"></p></div>
<div id="ms-body"></div>`;
viewMaster.after=()=>{
  const open=async pw=>{const code=await descifrar(pw);
    await loadCapas();
    const mod=new Function('ctx',code)({N,P,G,esc,norm,pk,short,sentences,nText,NOMBRES:window.NOMBRES,genName,loadCapas,pjGen:window.pjGen,slink,egoRel:buildRel});
    $('#ms-gate').hidden=true;mod.render($('#ms-body'));
    const b=document.createElement('p');b.innerHTML='<button class="btn" id="ms-x" type="button">Cerrar sesión del máster</button>';$('#ms-body').prepend(b);
    $('#ms-x').onclick=()=>{try{sessionStorage.removeItem('ms')}catch(e){}location.reload()};};
  $('#ms-f').onsubmit=async e=>{e.preventDefault();const pw=$('#ms-p').value;$('#ms-e').textContent='Comprobando…';
    try{await loadScript('data/master.enc.js');await open(pw);try{sessionStorage.setItem('ms',pw)}catch(x){}}catch(err){$('#ms-e').textContent='Contraseña incorrecta.'}};
  let saved=null;try{saved=sessionStorage.getItem('ms')}catch(e){}
  if(saved)loadScript('data/master.enc.js').then(()=>open(saved)).catch(()=>{try{sessionStorage.removeItem('ms')}catch(e){}});};

(function(){const f=document.getElementById('gs');if(f)f.onsubmit=e=>{e.preventDefault();const v=document.getElementById('gs-i').value.trim();if(v){location.hash='#/buscar/'+encodeURIComponent(v);document.getElementById('gs-i').blur()}}})();
window.EXTRA={
  herramientas:viewHerr,
  nombres:viewNombres,buscar:viewBuscar,cronologia:viewCrono,relaciones:viewRel,master:viewMaster,
  titles:{herramientas:'Herramientas',nombres:'Nombres',buscar:'Buscar',cronologia:'Cronología',relaciones:'Relaciones',master:'Máster'}
};
})();
