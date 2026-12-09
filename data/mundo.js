window.LUNAS=[
{id:"luxia",name:"Luxia",god:"Kaelith",domain:"Orden",color:"#bcd2ff",period:2.5,periodText:"2 días y medio",
 look:"Blanco azulada, fría y serena, con vetas plateadas que parecen grietas de hielo. Su luz es pura pero no abrumadora.",
 text:"Luxia representa la ley, la estructura y la claridad. Bajo su brillo los juramentos se hacen sagrados y los templos del orden brillan con luz suave. Es la luna de tamaño intermedio: ocupa en el cielo aproximadamente la mitad del disco que nuestra Luna."},
{id:"ruxo",name:"Ruxo",god:"Anarion",domain:"Caos",color:"#ff7a5c",period:13/3,periodText:"4 días y un tercio",
 look:"Rojiza, ardiente y turbulenta, con manchas oscuras como nubes en movimiento perpetuo. A veces parpadea como un ojo vigilante.",
 text:"Ruxo encarna el cambio, la pasión y la ruptura de límites. En sus noches los sueños son intensos y premonitorios, y los cultos caóticos celebran sus rituales. Es la más pequeña y distante, y la menos influyente sobre las mareas."},
{id:"mixa",name:"Mixa",god:"Nexora",domain:"Elemental",color:"#ffd27a",period:4/3,periodText:"1 día y un tercio",
 look:"Amarilla con vetas rosas, cálida y vibrante, como pétalos flotando en miel. Su luz nutre la tierra y guía a los animales migratorios.",
 text:"Mixa simboliza la vida, la transformación y el flujo natural. Nexora no habita en ella: es la luna misma. Es la mayor y más cercana, y responde de casi tres cuartas partes de la fuerza mareal del sistema."}
];
window.MUNDO={
 intro:["En el vasto vacío flota Zyralis, un mundo donde los elementos cantan, el orden gobierna y el caos desafía. Tres lunas vigilan desde el cielo, y cada una es el hogar de uno de los tres dioses primigenios: fuerzas cósmicas inmortales cuya presencia se siente en cada rincón del planeta."],
 mareas:["La combinación de tres lunas genera un sistema de mareas sin equivalente en mundos de una sola luna. El ritmo base lo marca Mixa, con unas tres pleamares cada dos días; Luxia y Ruxo modulan la intensidad de cada una, de modo que ninguna es igual a la anterior. Las mareas alcanzan su máximo cuando dos o tres lunas se alinean sobre el mismo meridiano, y entonces el mar puede superar en más de la mitad la altura de una pleamar terrestre normal.",
  "Todo el patrón se repite de forma idéntica cada 130 días: es el Gran Ciclo de Mareas, que astrónomos y marineros conocen bien.",
  "Las costas de pendiente suave son zonas de riesgo permanente, porque el mar nunca se retira el tiempo suficiente para considerarlas tierra firme. Por eso los asentamientos costeros se levantan en acantilados y terrazas rocosas, y los puertos se diseñan con muelles flotantes y escalinatas para absorber las variaciones. Los marineros no organizan sus travesías en torno al día solar, sino al ciclo de Mixa; y en muchas tradiciones, los momentos de triple alineación son fechas de puerto cerrado."],
 conjuncion:"Cuando las tres lunas coinciden en el cielo ocurre la Triple Conjunción: las barreras entre los mundos se debilitan, los recuerdos antiguos resurgen y los dioses menores se vuelven más activos. Sucede aproximadamente una vez cada 260 días, aunque algunos sabios aseguran que la Barrera de Eryndor altera esas cifras."
};
window.RELIGION={
 intro:["Tres dioses primigenios, fuerzas abstractas que representan los pilares del universo, habitan las lunas: Kaelith (Orden) en Luxia, Anarion (Caos) en Ruxo y Nexora (lo Elemental) en Mixa. Los primigenios no intervienen directamente en los asuntos mortales.",
 "Se conocen treinta dioses menores, hijos de los primigenios y de una mujer de Zyralis a la que engendraron. Caminan entre los habitantes del mundo y son ellos quienes moldean culturas, religiones e historias, aunque muy raras veces se manifiestan abiertamente: prefieren la sutileza y la influencia inadvertida. Hay quien sospecha que existen más de los que se conocen.",
  "Conviene aclarar que Orden no equivale al bien ni Caos al mal: esas palabras solo indican el comportamiento de sus dioses y a qué panteón pertenecen."],
 primigenios:[
  {name:"Kaelith",domain:"Orden",moon:"Luxia",text:"El tejedor de leyes y equilibrio. Desde Luxia observa el mundo con calma, guiando a quienes buscan armonía y justicia."},
  {name:"Anarion",domain:"Caos",moon:"Ruxo",text:"El agitador de pasiones y cambios. Desde Ruxo desafía el statu quo, inspirando tanto creatividad como destrucción."},
  {name:"Nexora",domain:"Elemental",moon:"Mixa",text:"El corazón pulsante de la naturaleza. Es la propia luna Mixa: alimenta la vida y conecta todo lo que existe."}]
};

window.MUNDO.calendario={
 "intro": [
  "Eryndor cuenta el tiempo con un único calendario común, el Cómputo de Yaltukur. El día dura 24 horas, como el nuestro. El año dura 368 días, tres más que el terrestre, y se divide en cuatro estaciones de 92 días: Brote (primavera), Estío (verano), Cosecha (otoño) e Invernía (invierno). Cada estación tiene tres meses, de 31, 31 y 30 días, que se nombran por su orden dentro de la estación («el tercer mes de la Cosecha»). Los años se cuentan desde la noche de la Barrera: el año actual es el 315 d.B. (después de la Barrera).",
  "La semana dura cuatro días, el tiempo que tarda Mixa en dar tres vueltas a Zyralis; es la semana de los mercados, las guardias de puerto y los turnos de trabajo. Los templos de Kaelith celebran sus oficios cada dos vueltas de Luxia (cinco días) y los de Anarion cada tres de Ruxo (trece días). Como 260 días son exactamente 65 semanas, la Triple Conjunción cae siempre al comienzo de una semana. El año no es múltiplo de 260, así que la Conjunción recorre las estaciones: solo vuelve a caer el mismo día del año cada 65 años."
 ],
 "climaIntro": "Las estaciones no son iguales en todas partes. El mapa abarca desde unos 43° de latitud norte hasta unos 28° de latitud sur, así que el clima cambia mucho de norte a sur, y la altitud lo altera aún más.",
 "clima": [
  [
   "Norte (templado y húmedo)",
   "Costas de selva templada y bosques caducifolios, con cuatro estaciones bien marcadas. Inviernos fríos, con nevadas en las tierras altas; veranos suaves y lluvias abundantes en primavera y otoño."
  ],
  [
   "Centro-norte (praderas y bosques templados)",
   "Inviernos frescos y veranos cálidos, con lluvias repartidas y buenas cosechas de cereal. Es la franja de grandes llanuras y de caballerías."
  ],
  [
   "Centro (sabana, praderas y desiertos)",
   "El Estío es largo, seco y caluroso, y la Invernía fresca y seca. Las lluvias llegan en dos periodos breves, en el Brote y en la Cosecha. En los desiertos fríos las noches son heladas."
  ],
  [
   "Sur (bosque estacional tropical, sabana y selva)",
   "Calor casi constante y solo dos estaciones prácticas, la de lluvias y la seca. En las sabanas la estación lluviosa trae grandes tormentas eléctricas."
  ],
  [
   "Montañas y altiplanos",
   "Allí manda la altitud y no la latitud. Los macizos con glaciares y los altiplanos fríos del Khanato de Edorium y de los pueblos enanos tienen inviernos largos y veranos cortos aunque estén en latitudes templadas."
  ],
  [
   "Federación de Cildan",
   "A unos 29° de latitud norte, con tierras bajas y casi la mitad del territorio en la costa. Clima suave y húmedo, con bosque templado y selva templada. El Brote es templado y lluvioso (siembra); el Estío, cálido y húmedo, con días largos y tormentas de tarde (fruta y primera cosecha); la Cosecha sigue templada y con las lluvias de vuelta (la gran siega, ferias y fiestas); la Invernía es fresca y húmeda, con nieblas por la mañana, heladas ligeras muy raras y casi sin nieve. Llueve todo el año."
  ]
 ],
 "antesIntro": "Antes de la Barrera cada pueblo medía el tiempo a su manera, ligado a lo que más le importaba.",
 "antes": [
  [
   "Anor",
   "Contaban los años por inviernos sobrevividos, y las estaciones por el trabajo del campo y de la guerra."
  ],
  [
   "Dail",
   "Medían el tiempo por las mareas y por las temporadas de navegación, con los meses de puerto cerrado marcados por las conjunciones."
  ],
  [
   "Kaorianos",
   "Calendario lunar de meses de Luxia y años contados por el reinado de cada emperador de Miroku."
  ],
  [
   "Larthalas",
   "Seguían la floración y la caída de las hojas de sus bosques; contaban por generaciones más que por años."
  ],
  [
   "Kelaq",
   "Contaban por ciclos de la copa de los árboles, y el Concilio del Silencio fijaba las fechas de los consejos por la llegada de las hojas nuevas."
  ],
  [
   "Mozgur",
   "Dividían el año en la marcha (campaña) y la invernada, y contaban por años de campaña desde la última gran incursión."
  ],
  [
   "Halflings",
   "Iban de cosecha en cosecha y de una fiesta de las Dos Suertes a la siguiente."
  ],
  [
   "Phax",
   "Contaban por la estación de tormentas de Timetus y por las mareas del Mar de Sangre."
  ],
  [
   "Katari y Yundur",
   "Los Katari por las lluvias y las crecidas de los ríos, y los Yundur por las migraciones de la estepa y los deshielos."
  ],
  [
   "Edorianos y enanos",
   "Los Edorianos por los pastos y los inviernos de la estepa, y los enanos por los turnos de forja y de mina, sin importar el cielo."
  ]
 ],
 "acuerdo": "El calendario común nació en la cumbre de Yaltukur, unos cincuenta años antes de la Barrera. De los veintidós acuerdos preliminares, doce acabaron violados; el Acuerdo del Cómputo fue uno de los que nunca se rompieron. Era práctico y a nadie costaba nada: los puertos necesitaban fechas comunes para sus contratos, y los templos de Ramois, que elaboran las tablas del Gran Ciclo de Mareas, necesitaban un cómputo que todos entendieran. Los templos de Dus, guardianes de la memoria, se encargaron de conservar el cómputo patrón. Cuando llegó la Barrera, empezaron a contar los años desde aquella noche, y desde entonces se dice «año tantos d.B.». Cada pueblo conserva sus fiestas y su forma antigua de contar, que se usan en lo local y en lo religioso."
};
