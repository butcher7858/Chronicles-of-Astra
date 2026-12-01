<script>
(function(){'use strict';
/* =====================================================================
   CHRONICLES OF ASTRA · Parte 1: utilidades, datos y generación del mundo
   ===================================================================== */
const TILE=32,W=512,H=384,CHK=16;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rand=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rand(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const lerp=(a,b,t)=>a+(b-a)*t;
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash2(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function vnoise(x,y){
  const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const a=hash2(xi,yi),b=hash2(xi+1,yi),c=hash2(xi,yi+1),d=hash2(xi+1,yi+1);
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  return lerp(lerp(a,b,u),lerp(c,d,u),v);
}
function fbm(x,y){return vnoise(x,y)*0.6+vnoise(x*2.1+9,y*2.1+4)*0.3+vnoise(x*4.3+3,y*4.3+7)*0.1}

/* ---------- Iconos (trazos de 24x24) ---------- */
const IC={
  sword:'<path d="M14.5 4.5l5-1-1 5-9.5 9.5-3.5-3.5zM6 15l3 3M4.5 19.5l2-2"/>',
  strike:'<path d="M4 20L20 4M8 4l12 12M4 8l8 8"/>',
  charge:'<path d="M3 12h13M12 6l6 6-6 6M20 6v12"/>',
  whirl:'<path d="M12 4a8 8 0 108 8M12 8a4 4 0 104 4M20 4v5h-5"/>',
  shout:'<path d="M4 10v4h3l6 4V6L7 10zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',
  heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
  bolt:'<path d="M13 3L5 14h6l-1 7 9-12h-6z"/>',
  fire:'<path d="M12 3c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',
  snow:'<path d="M12 3v18M4 7.5l16 9M20 7.5l-16 9M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  blink:'<path d="M3 12h4M10 12h3M16 12h5M18 8l3 4-3 4"/>',
  barrier:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
  meteor:'<circle cx="16" cy="8" r="4"/><path d="M13 11L3 21M10 8L4 14M16 14l-6 6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  plus:'<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
  renew:'<path d="M19 12a7 7 0 11-3-5.7M19 4v4h-4"/><path d="M12 9v6M9 12h6"/>',
  skull:'<path d="M12 3c5 0 8 4 8 8 0 3-2 5-4 6v3H8v-3c-2-1-4-3-4-6 0-4 3-8 8-8z"/><path d="M9 12h.01M15 12h.01M11 16h2"/>',
  nova:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
  staff:'<path d="M5 21L16 10"/><circle cx="18" cy="8" r="3"/>',
  helm:'<path d="M5 16v-4a7 7 0 0114 0v4zM5 16h14M9 16v3M15 16v3"/>',
  chest:'<path d="M8 4L3 8l3 3 2-1v10h8V10l2 1 3-3-5-4-2 2h-4z"/>',
  boots:'<path d="M8 3h6v9l5 3v4H6v-4l2-1z"/>',
  potion:'<path d="M10 3h4M11 3v5l-5 9a3 3 0 003 4h6a3 3 0 003-4l-5-9V3"/><path d="M8.5 15h7"/>',
  tusk:'<path d="M6 4c8 0 12 6 12 16-5-2-9-6-12-16z"/>',
  silk:'<path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"/>',
  pelt:'<path d="M4 8l4-4 4 2 4-2 4 4-2 6-3 6H9l-3-6z"/>',
  shard:'<path d="M12 3l6 9-6 9-6-9z"/>',
  horse:'<path d="M5 20v-6l3-2 1-5 4-3 3 3-1 3 3 3v7M9 12h4"/>',
  bag:'<path d="M6 8h12l1 12H5zM9 8a3 3 0 016 0"/>',
  herb:'<path d="M12 21V9M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 16c4 0 6-3 6-7-4 0-6 3-6 7z"/>',
  ore:'<path d="M4 15l4-8 6-2 6 6-3 8H8z"/><path d="M9 10l3 3 3-4"/>',
  box:'<path d="M4 10h16v10H4zM4 10l2-5h12l2 5M12 10v4"/>',
  map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  wing:'<path d="M3 8c5-4 9-4 9 0 0-4 4-4 9 0-2 1-3 2-3 5-2-2-4-2-6 0-2-2-4-2-6 0 0-3-1-4-3-5z"/>',
  run:'<circle cx="14" cy="5" r="2"/><path d="M6 20l4-6 3 2 2-6-4-2-3 3M13 16l2 4"/>',
  crown:'<path d="M4 18l-1-10 5 4 4-7 4 7 5-4-1 10z"/>',
  shield:'<path d="M12 3l8 4v5c0 5-4 8.5-8 10-4-1.5-8-5-8-10V7z"/>',
  shoulder:'<path d="M4 15c1-5 4-8 8-8s7 3 8 8M6 14c2-2 5-3 8-1"/>',
  glove:'<path d="M8 19v-7a2 2 0 014 0v1a2 2 0 014 0v2a2 2 0 012 2v2a4 4 0 01-4 4H10a2 2 0 01-2-2z"/>',
  legs:'<path d="M6 3h12l-1 18h-4l-1-10-1 10H7z"/>',
  star:'<polygon points="12 2 15 8.5 22 9.3 17 14.1 18.5 21 12 17.3 5.5 21 7 14.1 2 9.3 9 8.5 12 2"/>',
  bank:'<path d="M3 9l9-7 9 7v2H3V9zM5 11v8M9 11v8M15 11v8M19 11v8M2 21h20v2H2z"/>',
  cup:'<path d="M6 3h12v7a6 6 0 01-12 0V3zM6 6H3a2 2 0 000 4h3M18 6h3a2 2 0 010 4h-3M12 16v5M8 21h8"/>',
  guild:'<path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6zM9 11a3 3 0 106 0 3 3 0 00-6 0z"/>',
  duel:'<path d="M5 4l6 6M4 5l6 6M19 4l-6 6M20 5l-6 6M3 21l8-8M21 21l-8-8"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  judgment:'<path d="M12 2v20M4 7l8-2 8 2M2 13l4-6 4 6a4 4 0 01-8 0zM14 13l4-6 4 6a4 4 0 01-8 0z"/>',
  consecration:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  aegis:'<path d="M12 2l8 3.5v6.5c0 5-3.5 9-8 10-4.5-1-8-5-8-10V5.5zM12 6v12M7.5 10.5h9"/>',
  flying_shield:'<path d="M8 3l11 4v5c0 4.5-3 8-7 9.5L8 20V3z"/><path d="M3 10h4M2 14h4"/>',
  guardian:'<path d="M12 2a4 4 0 014 4v2H8V6a4 4 0 014-4zM5 10h14l-2 11H7L5 10zM9 14h6"/>',
  holy_shock:'<path d="M13 2L4 13h7l-2 9 11-12h-7zM12 7v3M12 14v3"/>',
  shield_bash:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><circle cx="12" cy="11" r="3"/><path d="M12 20l4-3"/>',
  radiant_hammer:'<path d="M15 2l7 7-3 3-7-7zM11 6L2 15l3 3 9-9M12 2v3M22 12h-3"/>',
  celestial_blade:'<path d="M12 2v16M8 14h8M10 22h4M6 5l6-3 6 3"/>'
};
function svg(name,color,sw){return '<svg viewBox="0 0 24 24" fill="none" stroke="'+(color||'currentColor')+'" stroke-width="'+(sw||1.8)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[name]||'')+'</svg>'}

/* ---------- Objetos ---------- */
const RAR=[{n:'Común',c:'#d8d2c0'},{n:'Poco común',c:'#4fd04f'},{n:'Raro',c:'#4aa0ff'},{n:'Épico',c:'#b868ff'},{n:'Legendario',c:'#ffd700'}];
const SLOTS=['head','necklace','shoulders','chest','cape','amulet','relic','gloves','legs','boots','ring','trinket1','trinket2','weapon','shield'];
const SLOT_NAME={
  head:'Casco',necklace:'Collar',shoulders:'Hombreras',chest:'Pechera',cape:'Capa',amulet:'Amuleto',relic:'Reliquia',
  gloves:'Guantes',legs:'Grebas',boots:'Botas',ring:'Anillo',trinket1:'Abalorio I',trinket2:'Abalorio II',
  weapon:'Arma',shield:'Escudo / Mano Izquierda'
};
const SLOT_IC={
  head:'helm',necklace:'crown',shoulders:'shoulder',chest:'chest',cape:'wing',amulet:'star',relic:'skull',
  gloves:'glove',legs:'legs',boots:'boots',ring:'crown',trinket1:'star',trinket2:'bolt',
  weapon:'sword',shield:'shield'
};
const BASES={
  head:['Yelmo','Capucha','Casco','Celada','Corona','Diadema'],
  necklace:['Gargantilla','Collar de gemas','Colgante de oro','Cadena grabada','Collar rúnico','Torque astral'],
  shoulders:['Hombreras','Espaldares','Mantelete','Pauldrons','Guardahombros'],
  chest:['Coraza','Túnica','Cota de malla','Peto','Manto de placas'],
  cape:['Capa de seda','Manto del viento','Capa de terciopelo','Capa de guerra'],
  amulet:['Amuleto del Alba','Colgante astral','Medallón solar','Talismán protector','Ojo del Vacío'],
  relic:['Reliquia sagrada','Tomo de la Plaga','Efigie ancestral','Cáliz de poder','Cráneo runado','Fragmento astral'],
  gloves:['Guantes','Manoplas','Mitones','Guanteletes','Brazales'],
  legs:['Grebas','Pantalones','Faldón','Quijotes','Calzas'],
  boots:['Botas','Grebas','Zapatos','Sabatons','Botines'],
  ring:['Sortija sellada','Anillo de zafiro','Banda de bronce','Anillo rúnico','Sello imperial','Anillo astral'],
  trinket1:['Abalorio de presteza','Talismán de batalla','Medallón de sangre','Piedra filosofal','Emblema de triunfo'],
  trinket2:['Abalorio de presteza','Talismán de batalla','Medallón de sangre','Piedra filosofal','Emblema de triunfo'],
  shield:['Escudo cometa','Rodela','Baluarte','Broquel','Escudo de la orden','Escudo de placas'],
  weapon:{
    war:['Espada','Hacha','Maza','Mandoble'],
    mage:['Bastón','Varita','Cetro'],
    priest:['Maza sagrada','Bastón','Cetro'],
    paladin:['Martillo','Maza sagrada','Martillo de guerra'],
    rogue:['Daga','Puñal','Estilete'],
    hunter:['Arco','Arco largo','Arco de caza'],
    necro:['Bastón negro','Cetro óseo','Vara'],
    druid:['Bastón de roble','Vara viva','Cayado'],
    dk:['Hoja Rúnica','Espada de la Muerte','Guadaña Umbría','Mandoble de Hielo'],
    shaman:['Maza Elemental','Hacha de Tormenta','Bastón Telúrico','Cetro de Rayos']
  }
};
const SUFFIX=[
  ['de Recluta','de Entrenamiento','de Viajero','de Aldeano'],
  ['de Acero','del Vigía','de la Guardia','del Cazador'],
  ['de la Aurora','de Tormenta','del Roble Antiguo','de Cenizas'],
  ['del Rey Caído','de la Eternidad','del Alba Eterna','del Vencedor'],
  ['de los Titanes','del Dragón Ancestral','del Cosmos','del Rey Exánime','de la Falla Astral']
];
const ITEMS={
  hp1:{t:'cons',name:'Poción de vida menor',ic:'potion',col:'#e0554a',heal:70,price:6,desc:'Restaura 70 de vida.'},
  hp2:{t:'cons',name:'Poción de vida',ic:'potion',col:'#e0554a',heal:180,price:22,desc:'Restaura 180 de vida.'},
  hp3:{t:'cons',name:'Poción de vida mayor',ic:'potion',col:'#e0554a',heal:380,price:60,desc:'Restaura 380 de vida.'},
  hp4:{t:'cons',name:'Poción de vida superior',ic:'potion',col:'#e0554a',heal:720,price:140,desc:'Restaura 720 de vida.'},
  hp5:{t:'cons',name:'Elixir de Vida Mítica',ic:'potion',col:'#ff3344',heal:1400,price:280,desc:'Restaura 1400 de vida.'},
  mp1:{t:'cons',name:'Poción de maná menor',ic:'potion',col:'#4a8fe0',mana:60,price:6,desc:'Restaura 60 de maná o 30 de ira/poder.'},
  mp2:{t:'cons',name:'Poción de maná',ic:'potion',col:'#4a8fe0',mana:140,price:22,desc:'Restaura 140 de maná o 50 de ira/poder.'},
  mp3:{t:'cons',name:'Poción de maná mayor',ic:'potion',col:'#4a8fe0',mana:280,price:60,desc:'Restaura 280 de maná o 80 de ira/poder.'},
  mp4:{t:'cons',name:'Poción de maná superior',ic:'potion',col:'#4a8fe0',mana:480,price:140,desc:'Restaura 480 de maná o 100 de ira/poder.'},
  mp5:{t:'cons',name:'Elixir Arcano Supremo',ic:'potion',col:'#6633ff',mana:900,price:280,desc:'Restaura 900 de maná o 100 de ira/poder.'},
  elixir_atk:{t:'cons',name:'Elixir de Furia Titánica',ic:'fire',col:'#ff5522',price:160,atkBuff:0.3,dur:180,desc:'Aumenta el daño de ataque un 30% durante 3 minutos.'},
  elixir_armor:{t:'cons',name:'Elixir de Piel de Hierro',ic:'barrier',col:'#7fa0c0',price:150,armorBuff:0.4,dur:180,desc:'Aumenta la armadura un 40% durante 3 minutos.'},
  elixir_spd:{t:'cons',name:'Poción de Celeridad',ic:'run',col:'#ffe040',price:120,spdBuff:0.35,dur:120,desc:'Aumenta la velocidad de movimiento un 35% durante 2 minutos.'},
  herb:{t:'cons',use:'herb',name:'Hierba curativa',ic:'herb',col:'#6fcf6f',heal:150,price:8,desc:'Restaura 150 de vida. Recarga propia de 10 s.'},
  // Hierbas recolectables
  herb_peace:{t:'misc',name:'Flor de Paz',ic:'herb',col:'#a0f0a0',price:5,desc:'Hierba medicinal común de los Prados.'},
  herb_leaf:{t:'misc',name:'Hoja Plateada',ic:'herb',col:'#c0f0d0',price:12,desc:'Hierba aromática de bosques y colinas.'},
  herb_frost:{t:'misc',name:'Loto de Escarcha',ic:'herb',col:'#80d8ff',price:24,desc:'Flor helada que resiste temperaturas extremas.'},
  herb_fire:{t:'misc',name:'Flor Ígnea',ic:'fire',col:'#ff7030',price:38,desc:'Planta ardiente de las tierras volcánicas.'},
  herb_shadow:{t:'misc',name:'Sombra Nocturna',ic:'moon',col:'#a855f7',price:48,desc:'Rara flor que absorbe la luz en tierras profanas.'},
  herb_astral:{t:'misc',name:'Loto Astral Cósmico',ic:'star',col:'#d0f4ff',price:75,desc:'Hierba legendaria bendecida por las estrellas.'},
  // Minerales recolectables
  ore:{t:'misc',name:'Mineral de hierro',ic:'ore',col:'#9aa6b8',price:14,desc:'Mineral estándar para forjar armas y armaduras.'},
  ore_copper:{t:'misc',name:'Mena de cobre',ic:'ore',col:'#c87d55',price:6,desc:'Mineral maleable para principiantes.'},
  ore_iron:{t:'misc',name:'Mineral de hierro puro',ic:'ore',col:'#9aa6b8',price:16,desc:'Metal sólido para armas y placas de nivel medio.'},
  ore_gold:{t:'misc',name:'Mena de oro',ic:'ore',col:'#f4cf5b',price:32,desc:'Precioso metal conductor para joyería y relicarios.'},
  ore_mithril:{t:'misc',name:'Mineral de mitril',ic:'ore',col:'#60a5fa',price:46,desc:'Metal élfico ultraligero y muy resistente.'},
  ore_darkiron:{t:'misc',name:'Hierro oscuro profano',ic:'ore',col:'#475569',price:60,desc:'Metal pesado templado en fuegos abisales.'},
  ore_astral:{t:'misc',name:'Mineral astral estelar',ic:'ore',col:'#38bdf8',price:85,desc:'Mineral cósmico indestructible con energía estelar.'},
  // Materiales de criaturas y sastrería
  leather_light:{t:'misc',name:'Cuero ligero',ic:'pelt',col:'#b08050',price:8,desc:'Piel curtida para refuerzos de armadura.'},
  leather_thick:{t:'misc',name:'Cuero grueso reforzado',ic:'pelt',col:'#805030',price:22,desc:'Piel dura de bestias de alto nivel.'},
  cloth_linen:{t:'misc',name:'Paño de lino',ic:'silk',col:'#e8e0d0',price:6,desc:'Tela tejida para vendajes y túnicas.'},
  cloth_silk:{t:'misc',name:'Paño de seda de araña',ic:'silk',col:'#dfe6f0',price:18,desc:'Seda mágica suave y resistente.'},
  cloth_rune:{t:'misc',name:'Paño rúnico encantado',ic:'silk',col:'#c084fc',price:40,desc:'Tela imbuida de runas de poder arcano.'},
  essence_fire:{t:'misc',name:'Esencia ígnea pura',ic:'fire',col:'#f97316',price:35,desc:'Energía de fuego elemental concentrada.'},
  essence_frost:{t:'misc',name:'Esencia de escarcha',ic:'snow',col:'#38bdf8',price:35,desc:'Frío elemental puro cristalizado.'},
  essence_void:{t:'misc',name:'Esencia del Vacío',ic:'moon',col:'#7c3aed',price:55,desc:'Fragmento de oscuridad primordial cósmica.'},
  // Botín y misiones clásicos
  tusk:{t:'misc',name:'Colmillo de jabalí',ic:'tusk',col:'#e8dcc0',price:2,quest:true,desc:'Objeto de misión.'},
  sting:{t:'misc',name:'Aguijón de escorpión',ic:'tusk',col:'#c9884a',price:5,quest:true,desc:'Objeto de misión.'},
  pelt:{t:'misc',name:'Piel de lobo',ic:'pelt',col:'#9aa0a8',price:3,desc:'Basura. Se puede vender.'},
  silk:{t:'misc',name:'Seda de araña',ic:'silk',col:'#dfe6f0',price:4,desc:'Basura. Se puede vender.'},
  shard:{t:'misc',name:'Esquirla de hueso',ic:'shard',col:'#d8d0b8',price:6,desc:'Basura. Se puede vender.'},
  wingb:{t:'misc',name:'Ala de murciélago',ic:'wing',col:'#8a7a9a',price:7,desc:'Basura. Se puede vender.'},
  hide:{t:'misc',name:'Cuero escamoso',ic:'pelt',col:'#5d8f55',price:10,desc:'Basura. Se puede vender.'},
  toadleg:{t:'misc',name:'Pata de sapo',ic:'tusk',col:'#7fae5a',price:9,desc:'Basura. Se puede vender.'},
  wrap:{t:'misc',name:'Vendaje antiguo',ic:'silk',col:'#d8c9a0',price:12,desc:'Basura. Se puede vender.'},
  fur:{t:'misc',name:'Piel nívea',ic:'pelt',col:'#e6eef7',price:16,desc:'Basura. Se puede vender.'},
  frost:{t:'misc',name:'Corazón helado',ic:'shard',col:'#8fd6ff',price:24,desc:'Basura. Se puede vender.'},
  dragon_scale:{t:'misc',name:'Escama de dragón',ic:'shield',col:'#ff5533',price:60,desc:'Material legendario de dragón.'},
  magma_core:{t:'misc',name:'Núcleo de magma',ic:'fire',col:'#ff7733',price:45,desc:'Piedra viva con calor volcánico.'},
  crystal_gem:{t:'misc',name:'Gema de cristal',ic:'shard',col:'#a855f7',price:35,desc:'Cristal resonante de las cavernas.'},
  titan_ore:{t:'misc',name:'Mineral de titanio',ic:'ore',col:'#38bdf8',price:28,desc:'Metal pesado de las altas cumbres.'},
  shadow_essence:{t:'misc',name:'Esencia de sombra',ic:'moon',col:'#7c3aed',price:30,desc:'Restos de magia oscura ancestral.'},
  // Recetas para aprender
  rec_hp3:{t:'cons',isRecipe:true,recId:'hp3',name:'Receta: Poción de vida mayor',ic:'map',col:'#e0554a',price:120,desc:'Enseña a elaborar Poción de vida mayor.'},
  rec_hp4:{t:'cons',isRecipe:true,recId:'hp4',name:'Receta: Poción de vida superior',ic:'map',col:'#e0554a',price:240,desc:'Enseña a elaborar Poción de vida superior.'},
  rec_hp5:{t:'cons',isRecipe:true,recId:'hp5',name:'Receta: Elixir de Vida Mítica',ic:'map',col:'#ff3344',price:450,desc:'Enseña a elaborar Elixir de Vida Mítica.'},
  rec_elixir_atk:{t:'cons',isRecipe:true,recId:'elixir_atk',name:'Receta: Elixir de Furia Titánica',ic:'map',col:'#ff5522',price:300,desc:'Enseña a elaborar Elixir de Furia Titánica.'},
  rec_elixir_armor:{t:'cons',isRecipe:true,recId:'elixir_armor',name:'Receta: Elixir de Piel de Hierro',ic:'map',col:'#7fa0c0',price:260,desc:'Enseña a elaborar Elixir de Piel de Hierro.'},
  rec_sword_rare:{t:'cons',isRecipe:true,recId:'gear_axe_mithril',name:'Receta: Hacha de Mitril Rúnico',ic:'map',col:'#4aa0ff',price:350,desc:'Enseña a forjar Hacha de Mitril Rúnico.'},
  rec_chest_epic:{t:'cons',isRecipe:true,recId:'gear_chest_titan',name:'Receta: Coraza de los Titanes',ic:'map',col:'#b868ff',price:750,desc:'Enseña a forjar Coraza de los Titanes.'},
  rec_neck_astral:{t:'cons',isRecipe:true,recId:'gear_neck_astral',name:'Receta: Collar Astral Estelar',ic:'map',col:'#b868ff',price:850,desc:'Enseña a engarzar Collar Astral Estelar.'},
  rec_trinket_phoenix:{t:'cons',isRecipe:true,recId:'gear_trinket_phoenix',name:'Receta: Abalorio del Fénix Renacido',ic:'map',col:'#b868ff',price:900,desc:'Enseña a crear Abalorio del Fénix Renacido.'},
  // Bolsas equipables (hasta 5 mochilas)
  bag_linen:{t:'bag',name:'Bolsa de Lino',ic:'bag',col:'#e8e0d0',slots:6,extraSlots:6,price:25,desc:'Aumenta tu capacidad de mochila en +6 ranuras.'},
  bag_leather:{t:'bag',name:'Bolsa de Cuero Reforzado',ic:'bag',col:'#b08050',slots:10,extraSlots:10,price:80,desc:'Aumenta tu capacidad de mochila en +10 ranuras.'},
  bag_silk:{t:'bag',name:'Bolsa de Seda de Araña',ic:'bag',col:'#dfe6f0',slots:14,extraSlots:14,price:200,desc:'Aumenta tu capacidad de mochila en +14 ranuras.'},
  bag_rune:{t:'bag',name:'Bolsa de Paño Rúnico',ic:'bag',col:'#c084fc',slots:18,extraSlots:18,price:450,desc:'Aumenta tu capacidad de mochila en +18 ranuras.'},
  bag_astral:{t:'bag',name:'Mochila Astral Cósmica',ic:'bag',col:'#38bdf8',slots:24,extraSlots:24,price:1000,desc:'Aumenta tu capacidad de mochila en +24 ranuras.'}
};

/* ---------- Catálogo de Fabricación (Recetas) ---------- */
const RECIPES={
  hp1:{id:'hp1',name:'Poción de vida menor',cat:'alch',lvl:1,mat:{herb_peace:2},out:{t:'cons',key:'hp1',n:2},price:10,desc:'Crea 2 pociones de vida menor.'},
  hp2:{id:'hp2',name:'Poción de vida',cat:'alch',lvl:6,mat:{herb_leaf:2},out:{t:'cons',key:'hp2',n:2},price:30,desc:'Crea 2 pociones de vida.'},
  hp3:{id:'hp3',name:'Poción de vida mayor',cat:'alch',lvl:14,mat:{herb_frost:2,herb_leaf:1},out:{t:'cons',key:'hp3',n:2},price:80,desc:'Crea 2 pociones de vida mayor.'},
  hp4:{id:'hp4',name:'Poción de vida superior',cat:'alch',lvl:25,mat:{herb_fire:2,herb_frost:1},out:{t:'cons',key:'hp4',n:2},price:160,desc:'Crea 2 pociones de vida superior.'},
  hp5:{id:'hp5',name:'Elixir de Vida Mítica',cat:'alch',lvl:40,mat:{herb_astral:2,herb_shadow:2},out:{t:'cons',key:'hp5',n:2},price:300,desc:'Crea 2 elixires de vida mítica (+1400 vida).'},
  mp1:{id:'mp1',name:'Poción de maná menor',cat:'alch',lvl:1,mat:{herb_peace:1,cloth_linen:1},out:{t:'cons',key:'mp1',n:2},price:10,desc:'Crea 2 pociones de maná menor.'},
  mp2:{id:'mp2',name:'Poción de maná',cat:'alch',lvl:6,mat:{herb_leaf:1,cloth_silk:1},out:{t:'cons',key:'mp2',n:2},price:30,desc:'Crea 2 pociones de maná.'},
  mp3:{id:'mp3',name:'Poción de maná mayor',cat:'alch',lvl:14,mat:{herb_frost:1,crystal_gem:1},out:{t:'cons',key:'mp3',n:2},price:80,desc:'Crea 2 pociones de maná mayor.'},
  mp4:{id:'mp4',name:'Poción de maná superior',cat:'alch',lvl:25,mat:{herb_shadow:2,essence_void:1},out:{t:'cons',key:'mp4',n:2},price:160,desc:'Crea 2 pociones de maná superior.'},
  mp5:{id:'mp5',name:'Elixir Arcano Supremo',cat:'alch',lvl:40,mat:{herb_astral:2,essence_void:2},out:{t:'cons',key:'mp5',n:2},price:300,desc:'Crea 2 elixires arcanos supremos (+900 maná/recurso).'},
  elixir_atk:{id:'elixir_atk',name:'Elixir de Furia Titánica',cat:'alch',lvl:28,mat:{herb_fire:3,ore_mithril:2},out:{t:'cons',key:'elixir_atk',n:1},price:200,desc:'Otorga +30% de daño de ataque por 3 min.'},
  elixir_armor:{id:'elixir_armor',name:'Elixir de Piel de Hierro',cat:'alch',lvl:20,mat:{herb_frost:2,ore_iron:3},out:{t:'cons',key:'elixir_armor',n:1},price:150,desc:'Otorga +40% de armadura por 3 min.'},
  elixir_spd:{id:'elixir_spd',name:'Poción de Celeridad',cat:'alch',lvl:15,mat:{herb_leaf:2,essence_fire:1},out:{t:'cons',key:'elixir_spd',n:1},price:120,desc:'Otorga +35% de velocidad por 2 min.'},
  // Herrería
  gear_sword_iron:{id:'gear_sword_iron',name:'Espada de Hierro Templado',cat:'blacksmith',lvl:8,mat:{ore_iron:5,leather_light:2},slot:'weapon',rar:1,price:50,desc:'Arma cuerpo a cuerpo forjada en hierro.'},
  gear_axe_mithril:{id:'gear_axe_mithril',name:'Hacha de Mitril Rúnico',cat:'blacksmith',lvl:28,mat:{ore_mithril:6,essence_fire:2},slot:'weapon',rar:2,price:250,desc:'Arma de mitril azul con filo abrasador.'},
  gear_blade_astral:{id:'gear_blade_astral',name:'Hoja Astral del Infinito',cat:'blacksmith',lvl:52,mat:{ore_astral:8,essence_void:4},slot:'weapon',rar:3,price:750,desc:'Espada legendaria forjada con metal de estrellas.'},
  gear_chest_plate:{id:'gear_chest_plate',name:'Peto de Acero Reforzado',cat:'blacksmith',lvl:15,mat:{ore_iron:6,leather_thick:3},slot:'chest',rar:1,price:90,desc:'Pechera de alta defensa física.'},
  gear_chest_titan:{id:'gear_chest_titan',name:'Coraza de los Titanes',cat:'blacksmith',lvl:46,mat:{ore_darkiron:8,titan_ore:4},slot:'chest',rar:3,price:600,desc:'Armadura épica forjada en los hornos de los Titanes.'},
  gear_shield_aegis:{id:'gear_shield_aegis',name:'Baluarte de la Aurora',cat:'blacksmith',lvl:35,mat:{ore_mithril:5,crystal_gem:3},slot:'shield',rar:2,price:350,desc:'Escudo resplandeciente bendecido por la luz.'},
  // Joyería y Reliquias
  gear_neck_ruby:{id:'gear_neck_ruby',name:'Gargantilla de Rubí Arcano',cat:'jewel',lvl:18,mat:{ore_gold:4,essence_fire:2},slot:'necklace',rar:2,price:180,desc:'Collar con rubí que otorga poder ofensivo.'},
  gear_neck_astral:{id:'gear_neck_astral',name:'Collar Astral Estelar',cat:'jewel',lvl:54,mat:{ore_astral:6,herb_astral:4},slot:'necklace',rar:3,price:680,desc:'Collar épico cargado de fuerza estelar.'},
  gear_ring_shadow:{id:'gear_ring_shadow',name:'Sortija del Ocaso',cat:'jewel',lvl:32,mat:{ore_mithril:4,shadow_essence:3},slot:'ring',rar:2,price:280,desc:'Anillo oscuro que potencia el golpe crítico.'},
  gear_ring_cosmic:{id:'gear_ring_cosmic',name:'Anillo Cósmico de Astra',cat:'jewel',lvl:58,mat:{ore_astral:8,crystal_gem:6},slot:'ring',rar:4,price:1100,desc:'Anillo legendario forjado en la Falla Astral.'},
  gear_amulet_sun:{id:'gear_amulet_sun',name:'Amuleto Solar Sagrado',cat:'jewel',lvl:22,mat:{ore_gold:5,herb_leaf:3},slot:'amulet',rar:2,price:220,desc:'Amuleto bendecido que protege y da vida.'},
  gear_amulet_void:{id:'gear_amulet_void',name:'Amuleto del Vacío Primordial',cat:'jewel',lvl:48,mat:{ore_darkiron:6,essence_void:4},slot:'amulet',rar:3,price:550,desc:'Amuleto que absorbe daño y aumenta crítico.'},
  gear_relic_light:{id:'gear_relic_light',name:'Reliquia de la Primera Luz',cat:'jewel',lvl:26,mat:{ore_gold:4,crystal_gem:3},slot:'relic',rar:2,price:260,desc:'Reliquia sagrada que incrementa poder y vida.'},
  gear_relic_death:{id:'gear_relic_death',name:'Reliquia de las Criptas',cat:'jewel',lvl:44,mat:{ore_darkiron:6,shard:10},slot:'relic',rar:3,price:520,desc:'Reliquia de hueso y hierro oscuro con poder nigromántico.'},
  gear_trinket_haste:{id:'gear_trinket_haste',name:'Abalorio de Celeridad Épica',cat:'jewel',lvl:34,mat:{ore_mithril:5,herb_frost:4},slot:'trinket1',rar:2,price:340,desc:'Abalorio que aumenta la velocidad y el crítico.'},
  gear_trinket_phoenix:{id:'gear_trinket_phoenix',name:'Abalorio del Fénix Renacido',cat:'jewel',lvl:55,mat:{magma_core:5,dragon_scale:4},slot:'trinket2',rar:3,price:850,desc:'Abalorio legendario con el fuego del Fénix.'},
  // Sastrería y Peletería (Mochilas)
  craft_bag_linen:{id:'craft_bag_linen',name:'Bolsa de Lino (+6)',cat:'bags',lvl:3,mat:{cloth_linen:4},out:{t:'bag',key:'bag_linen',slots:6,extraSlots:6,n:1},price:20,desc:'Cose una bolsa de lino de 6 ranuras.'},
  craft_bag_leather:{id:'craft_bag_leather',name:'Bolsa de Cuero (+10)',cat:'bags',lvl:10,mat:{leather_light:6},out:{t:'bag',key:'bag_leather',slots:10,extraSlots:10,n:1},price:60,desc:'Fabrica una bolsa de cuero de 10 ranuras.'},
  craft_bag_silk:{id:'craft_bag_silk',name:'Bolsa de Seda (+14)',cat:'bags',lvl:20,mat:{cloth_silk:6,leather_thick:2},out:{t:'bag',key:'bag_silk',slots:14,extraSlots:14,n:1},price:150,desc:'Cose una bolsa de seda de 14 ranuras.'},
  craft_bag_rune:{id:'craft_bag_rune',name:'Bolsa de Paño Rúnico (+18)',cat:'bags',lvl:35,mat:{cloth_rune:6,crystal_gem:3},out:{t:'bag',key:'bag_rune',slots:18,extraSlots:18,n:1},price:350,desc:'Cose una bolsa de paño rúnico de 18 ranuras.'},
  craft_bag_astral:{id:'craft_bag_astral',name:'Mochila Astral Cósmica (+24)',cat:'bags',lvl:50,mat:{ore_astral:6,essence_void:4,cloth_rune:6},out:{t:'bag',key:'bag_astral',slots:24,extraSlots:24,n:1},price:800,desc:'Crea la mochila legendaria de 24 ranuras.'}
};

function genItem(ilvl,rar,slot,cls){
  slot=slot||pick(SLOTS);
  const base=slot==='weapon'?pick(BASES.weapon[cls]||BASES.weapon.war):pick(BASES[slot]||BASES.chest);
  const bud=ilvl*(1+rar*0.48)+2;
  const it={t:'gear',id:uid(),name:base+' '+pick(SUFFIX[rar]||SUFFIX[0]),slot:slot,rar:rar,lvl:Math.max(1,ilvl),atk:0,armor:0,hp:0,crit:0,bind:(rar>=3?'bop':rar>=1?'boe':'unbound')};
  if(slot==='weapon'){it.atk=Math.round(bud*1.2+3)}
  else if(slot==='shield'){it.armor=Math.round(bud*2.9+3);it.hp=Math.round(bud*rar*2.0)}
  else if(slot==='necklace'||slot==='amulet'||slot==='ring'||slot==='relic'||slot==='trinket1'||slot==='trinket2'){
    it.atk=Math.round(bud*(0.35+rar*0.15));
    it.hp=Math.round(bud*(0.8+rar*1.2));
    if(slot==='relic'||slot==='amulet')it.armor=Math.round(bud*0.6);
    if(rar>=1)it.crit=+(rar*1.1+Math.random()*0.8).toFixed(1);
  }else if(slot==='gloves'||slot==='cape'){
    it.atk=Math.round(bud*(0.22+rar*0.12));
    it.hp=Math.round(bud*rar*1.4);
    it.armor=Math.round(bud*1.0);
  }else{
    it.armor=Math.round(bud*(slot==='chest'?2.7:slot==='head'||slot==='legs'?2.2:1.7)+1);
    it.hp=Math.round(bud*rar*1.8);
    if(rar>=1)it.atk=Math.round(bud*0.18*rar);
  }
  if(rar>=2&&!it.crit)it.crit=+(rar*0.9+Math.random()).toFixed(1);
  it.price=Math.round((it.atk*3+it.armor*1.5+it.hp*0.8+it.crit*10)*0.8+4);
  return it;
}
function namedGear(ilvl,rar,slot,cls,name,boost){
  const it=genItem(ilvl,rar,slot,cls);it.name=name;it.bind='bop';
  if(boost){it.atk=Math.round(it.atk*boost);it.armor=Math.round(it.armor*boost);it.hp=Math.round(it.hp*boost)}
  it.price=Math.round(it.price*1.4);return it;
}

/* ---------- Sistema de Títulos y Logros ---------- */
const TITLES={
  novice:'el Novato',
  explorer:'el Explorador',
  champion_alba:'el Campeón de Alba',
  dragon_slayer:'Matador de Dragones',
  immortal:'el Inmortal',
  master_crafter:'el Gran Artesano',
  gladiator:'el Gladiador',
  unvanquished:'el Invicto',
  void_walker:'Viajero del Vacío',
  lich_slayer:'Salvador de Astra',
  packrat:'el Gran Mochilero',
  tycoon:'el Magnate',
  colossus:'el Titánico',
  crypt_keeper:'el Profanador',
  high_marshal:'Gran Mariscal',
  frost_walker:'el Rompehielos',
  mountaineer:'el Alpinista',
  patriarch:'el Patriarca',
  legend_astra:'Leyenda de Astra'
};
function getTitleName(t){
  if(!t)return '';
  const val=TITLES[t];
  if(!val)return String(t);
  return typeof val==='string'?val:(val.name||String(t));
}

const ACHIEVEMENTS=[
  {id:'lvl5',cat:'prog',name:'Primeros Pasos',desc:'Alcanza el nivel 5 de tu clase.',pts:10,check:p=>p.level>=5,max:5,cur:p=>p.level},
  {id:'lvl20',cat:'prog',name:'Veterano de Alba',desc:'Alcanza el nivel 20.',pts:20,reward:'champion_alba',title:'champion_alba',check:p=>p.level>=20,max:20,cur:p=>p.level},
  {id:'lvl40',cat:'prog',name:'Héroe Legendario',desc:'Alcanza el nivel 40.',pts:35,check:p=>p.level>=40,max:40,cur:p=>p.level},
  {id:'lvl60',cat:'prog',name:'Supremacía Absoluta',desc:'Alcanza el nivel máximo (60).',pts:50,reward:'immortal',title:'immortal',check:p=>p.level>=60,max:60,cur:p=>p.level},
  {id:'gold1k',cat:'prog',name:'Bolsillos Llenos',desc:'Acumula 1.000 de oro.',pts:15,check:p=>p.gold>=1000,max:1000,cur:p=>p.gold},
  {id:'gold10k',cat:'prog',name:'Fortuna Incalculable',desc:'Acumula 10.000 de oro.',pts:30,reward:'tycoon',title:'tycoon',check:p=>p.gold>=10000,max:10000,cur:p=>Math.min(10000,p.gold||0)},
  {id:'kill50',cat:'combat',name:'Defensor Novato',desc:'Abate 50 criaturas en Astra.',pts:10,check:p=>(p.kills||0)>=50,max:50,cur:p=>p.kills||0},
  {id:'kill250',cat:'combat',name:'Azote de Fieras',desc:'Abate 250 criaturas hostiles.',pts:25,check:p=>(p.kills||0)>=250,max:250,cur:p=>p.kills||0},
  {id:'kill1000',cat:'combat',name:'La Muerte Encarnada',desc:'Abate 1.000 criaturas.',pts:50,reward:'high_marshal',title:'high_marshal',check:p=>(p.kills||0)>=1000,max:1000,cur:p=>p.kills||0},
  {id:'crit30',cat:'combat',name:'Golpe Certero',desc:'Alcanza 30% de probabilidad de golpe crítico.',pts:20,check:p=>(p.crit||0)>=30,max:30,cur:p=>Math.min(30,Math.round(p.crit||0))},
  {id:'boss_gorrak',cat:'boss',name:'La Caída de Gorrak',desc:'Derrota a Gorrak, Guardián de la Cueva.',pts:25,check:p=>p.quests&&p.quests.q6&&p.quests.q6.state==='done',max:1,cur:p=>p.quests&&p.quests.q6&&p.quests.q6.state==='done'?1:0},
  {id:'boss_queen',cat:'boss',name:'Invierno Roto',desc:'Derrota a la Reina Escarcha en su palacio.',pts:30,reward:'frost_walker',title:'frost_walker',check:p=>p.quests&&p.quests.q13&&p.quests.q13.state==='done',max:1,cur:p=>p.quests&&p.quests.q13&&p.quests.q13.state==='done'?1:0},
  {id:'boss_ignis',cat:'boss',name:'Fuego Extinguido',desc:'Abate al temible Dragón Ancestral Ignis.',pts:40,reward:'dragon_slayer',title:'dragon_slayer',check:p=>p.quests&&p.quests.q18&&p.quests.q18.state==='done',max:1,cur:p=>p.quests&&p.quests.q18&&p.quests.q18.state==='done'?1:0},
  {id:'boss_titan',cat:'boss',name:'Desmantelar al Titán',desc:'Destruye al Coloso Forjado de los Titanes.',pts:45,reward:'colossus',title:'colossus',check:p=>p.quests&&p.quests.q24&&p.quests.q24.state==='done',max:1,cur:p=>p.quests&&p.quests.q24&&p.quests.q24.state==='done'?1:0},
  {id:'boss_void',cat:'boss',name:'Grieta Cerrada',desc:'Derrota al Terror del Vacío Infinito.',pts:50,reward:'void_walker',title:'void_walker',check:p=>p.quests&&p.quests.q25&&p.quests.q25.state==='done',max:1,cur:p=>p.quests&&p.quests.q25&&p.quests.q25.state==='done'?1:0},
  {id:'boss_lich',cat:'boss',name:'El Fin del Rey Exánime',desc:'Destruye a Malakor, Rey Exánime de la Plaga.',pts:60,reward:'lich_slayer',title:'lich_slayer',check:p=>p.quests&&p.quests.q26&&p.quests.q26.state==='done',max:1,cur:p=>p.quests&&p.quests.q26&&p.quests.q26.state==='done'?1:0},
  {id:'dungeon_clear',cat:'boss',name:'Profanador de Criptas',desc:'Completa una mazmorra grupal de instancia.',pts:35,reward:'crypt_keeper',title:'crypt_keeper',check:p=>p.dungeonsCleared&&p.dungeonsCleared>=1,max:1,cur:p=>p.dungeonsCleared||0},
  {id:'exp_wp3',cat:'exp',name:'Viajero del Telar',desc:'Descubre 3 obeliscos de viaje.',pts:15,check:p=>Object.keys(p.disc||{}).length>=3,max:3,cur:p=>Object.keys(p.disc||{}).length},
  {id:'exp_wpall',cat:'exp',name:'Cartógrafo Imperial',desc:'Descubre 8 obeliscos por toda Astra.',pts:35,reward:'explorer',title:'explorer',check:p=>Object.keys(p.disc||{}).length>=8,max:8,cur:p=>Object.keys(p.disc||{}).length},
  {id:'exp_cap',cat:'exp',name:'La Joya Imperial',desc:'Visita la Gran Ciudad de Astra.',pts:15,check:p=>p.disc&&p.disc.capital,max:1,cur:p=>p.disc&&p.disc.capital?1:0},
  {id:'exp_peaks',cat:'exp',name:'Sobre las Nubes',desc:'Alcanza las altas cumbres de los Titanes.',pts:20,reward:'mountaineer',title:'mountaineer',check:p=>p.disc&&p.disc.titanpeaks,max:1,cur:p=>p.disc&&p.disc.titanpeaks?1:0},
  {id:'craft1',cat:'craft',name:'Primeras Creaciones',desc:'Fabrica tu primera receta en la mesa.',pts:10,check:p=>(p.craftedCount||0)>=1,max:1,cur:p=>p.craftedCount||0},
  {id:'craft15',cat:'craft',name:'Maestro de la Forja',desc:'Elabora 15 recetas de artesanía.',pts:30,reward:'master_crafter',title:'master_crafter',check:p=>(p.craftedCount||0)>=15,max:15,cur:p=>p.craftedCount||0},
  {id:'bags4',cat:'craft',name:'El Gran Mochilero',desc:'Equipa las 4 bolsas adicionales en tu mochila.',pts:25,reward:'packrat',title:'packrat',check:p=>p.bags&&p.bags.filter(b=>!!b).length>=4,max:4,cur:p=>p.bags?p.bags.filter(b=>!!b).length:0},
  {id:'pvp1',cat:'pvp',name:'Primer Duelo',desc:'Gana un duelo honorable contra otro aventurero.',pts:15,check:p=>(p.duelsWon||0)>=1,max:1,cur:p=>p.duelsWon||0},
  {id:'pvp5',cat:'pvp',name:'Gladiador de las Arenas',desc:'Gana 5 duelos JcJ.',pts:35,reward:'gladiator',title:'gladiator',check:p=>(p.duelsWon||0)>=5,max:5,cur:p=>p.duelsWon||0},
  {id:'pvp15',cat:'pvp',name:'El Invicto',desc:'Gana 15 duelos JcJ.',pts:50,reward:'unvanquished',title:'unvanquished',check:p=>(p.duelsWon||0)>=15,max:15,cur:p=>p.duelsWon||0},
  {id:'guild_join',cat:'pvp',name:'Unión de Campeones',desc:'Funda o únete a una hermandad.',pts:15,check:p=>!!p.guild,max:1,cur:p=>p.guild?1:0},
  {id:'guild_perks',cat:'pvp',name:'Patriarca del Clan',desc:'Alcanza el nivel 3 con tu hermandad.',pts:30,reward:'patriarch',title:'patriarch',check:p=>p.guild&&p.guild.level>=3,max:3,cur:p=>p.guild?p.guild.level:0}
];
function bossLoot(kind,cls){
  if(kind==='boss'){
    const wn={war:'Hoja Parte-Rocas',mage:'Bastón de la Brasa Eterna',priest:'Cetro del Amanecer',paladin:'Martillo de la Llama Primera',rogue:'Colmillo de Sombra',hunter:'Arco del Cazador de Estrellas',necro:'Vara de Huesos Cantores',druid:'Cayado de la Raíz Antigua',dk:'Hoja Rúnica de Gorrak',shaman:'Maza de la Roca Telúrica'}[cls]||'Reliquia de Gorrak';
    return [namedGear(11,3,'weapon',cls,wn,1.1),namedGear(11,3,'chest',cls,'Coraza de Gorrak',1.1)];
  }
  if(kind==='ignis'){
    const wn={war:'Espada Volcánica de Ignis',mage:'Báculo de la Llama Primigenia',priest:'Cetro del Fénix Sagrado',paladin:'Martillo Devastador Solar',rogue:'Daga de Obsidiana Ígnea',hunter:'Arco de Fuego Dragónico',necro:'Vara del Apocalipsis Ardiente',druid:'Cayado de Magma Vivo',dk:'Mandoble Devastador de Ignis',shaman:'Hacha de Tormenta Ígnea'}[cls]||'Reliquia de Ignis';
    return [namedGear(25,4,'weapon',cls,wn,1.25),namedGear(25,4,'chest',cls,'Armadura de Placas de Dragón',1.2),namedGear(25,4,'relic',cls,'Reliquia del Fénix de Ignis',1.2)];
  }
  if(kind==='malakor'){
    const wn={war:'Filo del Cataclismo Eterno',mage:'Báculo de la Mente Cósmica',priest:'Cetro de la Resurrección Pura',paladin:'Martillo de los Titanes Sagrados',rogue:'Daga del Segador Silencioso',hunter:'Arco Estelar del Vacío',necro:'Vara del Juicio de Almas',druid:'Cayado de las Estrellas Vivas',dk:'Agonía de Escarcha Rúnica',shaman:'Maza de las Cuatro Tempestades'}[cls]||'Reliquia de Malakor';
    return [namedGear(60,4,'weapon',cls,wn,1.35),namedGear(60,4,'chest',cls,'Armadura Mítica de Astra',1.3),namedGear(60,4,'relic',cls,'Reliquia Suprema del Rey Exánime',1.3),namedGear(60,4,'trinket1',cls,'Abalorio del Dominio Cósmico',1.3)];
  }
  const wn={war:'Filo de la Tormenta Blanca',mage:'Cetro de la Reina Escarcha',priest:'Vara del Invierno Eterno',paladin:'Martillo del Amanecer Gélido',rogue:'Daga del Último Aliento',hunter:'Arco del Viento Blanco',necro:'Cetro del Silencio',druid:'Cayado del Deshielo',dk:'Espada de Hielo Quebrado',shaman:'Martillo de Escarcha Marina'}[cls]||'Reliquia de Escarcha';
  return [namedGear(30,3,'weapon',cls,wn,1.15),namedGear(30,3,'head',cls,'Corona de Escarcha',1.1),namedGear(30,3,'boots',cls,'Botas del Viento Glacial',1.1)];
}

/* ---------- Enemigos ---------- */
const MOBS={
  wolf:{name:'Lobo Gris',lv:[1,3],speed:88,aggro:150,size:12,hpM:1,dmgM:1,atkCd:1.8,kind:'quad',look:{body:'#8e939b',dark:'#5f646c',eye:'#ff3a2a',snout:1,ears:1},junk:'pelt',drops:{pelt:0.6,leather_light:0.5}},
  boar:{name:'Jabalí Salvaje',lv:[2,4],speed:80,aggro:0,passive:true,size:13,hpM:1.15,dmgM:1,atkCd:2,kind:'quad',look:{body:'#7a5a3a',dark:'#4a3520',tusk:1,boar:1},drops:{tusk:0.6,leather_light:0.4}},
  alpha:{name:'Colmillo, el Alfa',lv:[4,4],speed:98,aggro:210,size:17,hpM:3.2,dmgM:1.5,atkCd:1.6,kind:'quad',look:{body:'#dfe3ec',dark:'#8d93a6',eye:'#ffcf3a',snout:1,ears:1},elite:true,rare:true,junk:'pelt',drops:{pelt:1.0,leather_light:1.0}},
  spider:{name:'Araña Tejebosque',lv:[4,6],speed:84,aggro:140,size:12,hpM:1,dmgM:1,atkCd:1.8,kind:'arach',look:{body:'#3d2f4a',dark:'#2a2034',eye:'#ff3a3a'},junk:'silk'},
  bandit:{name:'Bandido del Camino',lv:[5,7],speed:90,aggro:170,size:14,hpM:1.1,dmgM:1.05,atkCd:2,kind:'human',look:{body:'#8a3b2f',trim:'#c9a03a',legs:'#3a2f26',hat:'#3b2b22',hatType:'bandana',weapon:'sword',skin:'#d9b08c',hair:'#2a1c12',hairStyle:1}},
  archer:{name:'Arquero Bandido',lv:[5,7],speed:84,aggro:215,size:14,hpM:0.8,dmgM:0.85,atkCd:2.4,kind:'human',ranged:true,range:210,look:{body:'#5d6b2f',trim:'#8a8a3a',legs:'#3a3a22',hat:'#2f3a1a',hatType:'hood',weapon:'bow',skin:'#d9b08c',hair:'#4a3020',hairStyle:2}},
  coastal_crab:{name:'Cangrejo Pinzaférrea',lv:[9,11],speed:74,aggro:130,size:14,hpM:1.4,dmgM:1.1,atkCd:2.0,kind:'croc',look:{body:'#2b6fa0',dark:'#1b4a70',eye:'#ffe040'},junk:'hide',drops:{leather_light:0.6}},
  corsair:{name:'Corsario de la Costa',lv:[10,12],speed:92,aggro:180,size:14,hpM:1.3,dmgM:1.3,atkCd:1.8,kind:'human',look:{body:'#1c3460',trim:'#d4af37',legs:'#182238',hat:'#1c2838',hatType:'bandana',weapon:'sword',skin:'#c9a07a',hair:'#222',hairStyle:1,shield:1}},
  bear:{name:'Oso Pardo',lv:[5,7],speed:76,aggro:130,size:18,hpM:1.5,dmgM:1.3,atkCd:2.2,kind:'quad',look:{body:'#6b4a2e',dark:'#43301e',eye:'#ffcc66',bear:1,ears:1},junk:'pelt',drops:{pelt:0.8,leather_light:0.6}},
  chief:{name:'Capitán Cuervo',lv:[7,7],speed:92,aggro:200,size:15,hpM:3,dmgM:1.5,atkCd:1.9,kind:'human',scale:1.15,look:{body:'#3a2030',trim:'#d9a21a',legs:'#241820',hat:'#1c1018',hatType:'horns',weapon:'sword',blade:'#c8d0e0',skin:'#c9a07a',hair:'#111',hairStyle:1,pads:'#6a3a50',cape:'#5a1a2a'},elite:true,rare:true},
  goblin:{name:'Goblin Saqueador',lv:[7,9],speed:100,aggro:170,size:11,hpM:0.9,dmgM:1,atkCd:1.6,kind:'human',scale:0.8,look:{body:'#6b5a2a',trim:'#a08a3a',legs:'#44381e',hat:'#5a4a1a',hatType:'bandana',weapon:'dagger',skin:'#79a04e',hair:null,hairStyle:3,eye:'#a00',ears:1}},
  ogre:{name:'Ogro de las Colinas',lv:[7,9],speed:70,aggro:140,size:22,hpM:1.7,dmgM:1.4,atkCd:2.4,kind:'human',scale:1.75,look:{body:'#6a4a2a',trim:'#8a6a3a',legs:'#4a3520',weapon:'club',skin:'#79a04e',hair:null,hairStyle:3,eye:'#a00',belly:1}},
  mountain_dwarf:{name:'Minero Corrupto',lv:[14,16],speed:78,aggro:160,size:14,hpM:1.6,dmgM:1.4,atkCd:2.0,kind:'human',scale:1.05,look:{body:'#482e22',trim:'#8a8076',legs:'#2c1d16',hat:'#3d281e',hatType:'helm',weapon:'hammer',skin:'#d6a67a',hair:'#333',beard:'#333',hairStyle:3}},
  granite_golem:{name:'Gólem de Granito',lv:[17,19],speed:60,aggro:150,size:24,hpM:2.5,dmgM:1.7,atkCd:2.5,kind:'golem',look:{body:'#6b665f',dark:'#4a4640',eye:'#ff9a2a'},drops:{ore_iron:0.8,ore_mithril:0.4}},
  grukk:{name:'Grukk el Triturador',lv:[9,9],speed:78,aggro:190,size:26,hpM:3.4,dmgM:1.7,atkCd:2.2,kind:'human',scale:2.1,look:{body:'#5a2f2a',trim:'#c9a03a',legs:'#3a2420',weapon:'club',skin:'#8aa058',hair:null,hairStyle:3,eye:'#ffcc00',belly:1,hat:'#4a4a4a',hatType:'horns'},elite:true,rare:true},
  skel:{name:'Esqueleto Guardián',lv:[8,10],speed:86,aggro:170,size:14,hpM:1.1,dmgM:1.1,atkCd:2,kind:'human',look:{body:'#cfc8b0',trim:'#9a8f78',legs:'#b9b29a',weapon:'sword',blade:'#9a8f78',skin:'#ece7d4',hair:null,hairStyle:3,eye:'#d33',skel:1},junk:'shard'},
  bat:{name:'Murciélago de Cueva',lv:[8,10],speed:120,aggro:190,size:9,hpM:0.7,dmgM:0.8,atkCd:1.4,kind:'bat',look:{body:'#4a3a58',dark:'#2c2236',eye:'#ff4a4a'},junk:'wingb'},
  boss:{name:'Gorrak, Guardián de la Cueva',lv:[11,11],speed:78,aggro:230,size:30,hpM:12,dmgM:2.2,atkCd:2.2,kind:'human',scale:2.4,look:{body:'#2c2430',trim:'#6a4a8a',legs:'#1c1720',weapon:'sword',blade:'#8a98a8',skin:'#8a6a5a',hat:'#3a3040',hatType:'horns',eye:'#f33',pads:'#4a3a58',cape:'#3a1a3a'},elite:true,boss:true},
  toad:{name:'Sapo del Cieno',lv:[10,12],speed:84,aggro:130,size:13,hpM:1.1,dmgM:1,atkCd:1.9,kind:'toad',look:{body:'#5f8f3a',dark:'#3a5f22',belly:'#b8c870',eye:'#ffd23a'},junk:'toadleg'},
  croc:{name:'Cocodrilo del Pantano',lv:[11,13],speed:78,aggro:150,size:18,hpM:1.5,dmgM:1.35,atkCd:2.2,kind:'croc',look:{body:'#46703a',dark:'#2b4a26',eye:'#ffe040'},junk:'hide',drops:{hide:0.6,leather_light:0.5}},
  witch:{name:'Bruja del Pantano',lv:[12,14],speed:80,aggro:220,size:13,hpM:0.85,dmgM:1.0,atkCd:2.6,kind:'human',ranged:true,range:230,bolt:'#9bff5a',look:{body:'#3b2a5a',trim:'#9bff5a',legs:'#241a3a',hat:'#2a1c48',hatType:'pointy',weapon:'staff',orb:'#9bff5a',skin:'#9bb88a',hair:'#d8d8c8',hairStyle:2}},
  bogking:{name:'Rey Cieno',lv:[13,13],speed:86,aggro:200,size:24,hpM:3.6,dmgM:1.7,atkCd:2.1,kind:'toad',scale:1.7,look:{body:'#7a6a2a',dark:'#4a3f18',belly:'#d8c870',eye:'#ff4a2a',crown:1},elite:true,rare:true,junk:'toadleg'},
  dune_viper:{name:'Víbora de las Dunas',lv:[13,15],speed:96,aggro:160,size:14,hpM:1.1,dmgM:1.3,atkCd:1.7,kind:'quad',look:{body:'#c98a3a',dark:'#7a4e1a',eye:'#ff2200',snout:1},drops:{sting:0.5}},
  scorpion:{name:'Escorpión Gigante',lv:[13,15],speed:90,aggro:150,size:15,hpM:1.2,dmgM:1.15,atkCd:1.9,kind:'arach',look:{body:'#b0602a',dark:'#7a3d18',eye:'#222',scorp:1},drops:{sting:0.6}},
  sand_nomad:{name:'Nómada Renegado',lv:[14,16],speed:92,aggro:180,size:14,hpM:1.3,dmgM:1.3,atkCd:1.9,kind:'human',look:{body:'#7a3a1a',trim:'#f0d070',legs:'#4a2410',hat:'#e8dcc0',hatType:'turban',weapon:'sword',skin:'#c9966a',hair:'#111',hairStyle:3}},
  raider:{name:'Saqueador de Dunas',lv:[14,16],speed:96,aggro:180,size:14,hpM:1.2,dmgM:1.25,atkCd:1.9,kind:'human',look:{body:'#c96a2a',trim:'#f0d070',legs:'#6a3a1a',hat:'#e8dcc0',hatType:'turban',weapon:'sword',blade:'#d8dce4',skin:'#c9966a',hair:'#111',hairStyle:3,shield:1}},
  jungle_raptor:{name:'Raptor de la Jungla',lv:[20,23],speed:108,aggro:200,size:16,hpM:1.4,dmgM:1.5,atkCd:1.6,kind:'quad',look:{body:'#2d7a46',dark:'#164826',eye:'#ffcc00',snout:1},drops:{hide:0.8,tusk:0.5}},
  primal_aberration:{name:'Aberración Primigenia',lv:[60,65],speed:105,aggro:240,size:28,hpM:6.5,dmgM:2.5,atkCd:1.8,kind:'arach',scale:2.2,look:{body:'#0f172a',dark:'#020617',eye:'#38bdf8'},elite:true,drops:{titan_ore:0.8,crystal_gem:0.8}},
  mummy:{name:'Momia Ardiente',lv:[15,17],speed:66,aggro:150,size:15,hpM:1.8,dmgM:1.4,atkCd:2.4,kind:'human',look:{body:'#d8c9a0',trim:'#b8a070',legs:'#cbbd92',weapon:null,skin:'#cbbd92',hair:null,hairStyle:3,eye:'#ff7a1a',wrapped:1},junk:'wrap'},
  scorpk:{name:'Reina Aguijón',lv:[16,16],speed:98,aggro:210,size:24,hpM:3.6,dmgM:1.8,atkCd:1.9,kind:'arach',scale:1.6,look:{body:'#7a1f1a',dark:'#4a100e',eye:'#ffcc00',scorp:1},elite:true,rare:true,drops:{sting:0.5}},
  icewolf:{name:'Lobo Níveo',lv:[16,18],speed:104,aggro:190,size:13,hpM:1.2,dmgM:1.3,atkCd:1.7,kind:'quad',look:{body:'#dfeaf5',dark:'#9db6cc',eye:'#4ad0ff',snout:1,ears:1},junk:'fur'},
  yeti:{name:'Yeti de las Cumbres',lv:[17,19],speed:76,aggro:150,size:22,hpM:2,dmgM:1.6,atkCd:2.3,kind:'human',scale:1.8,look:{body:'#e8f0f8',trim:'#bcd0e0',legs:'#d0dde8',weapon:'club',skin:'#cfe0ee',hair:'#f4f9ff',hairStyle:2,eye:'#3ab0ff',fur:1},junk:'fur'},
  golem:{name:'Gólem de Escarcha',lv:[18,20],speed:62,aggro:140,size:24,hpM:2.6,dmgM:1.8,atkCd:2.8,kind:'golem',look:{body:'#8fc4e0',dark:'#4f86ac',eye:'#c8f4ff'},junk:'frost'},
  yetik:{name:'Brutus, Rey de las Nieves',lv:[19,19],speed:88,aggro:210,size:28,hpM:4,dmgM:1.9,atkCd:2.1,kind:'human',scale:2.2,look:{body:'#cde0f0',trim:'#8fb0d0',legs:'#b0c8dc',weapon:'club',skin:'#b0d0e8',hair:'#ffffff',hairStyle:2,eye:'#ff5a3a',fur:1},elite:true,rare:true,junk:'fur'},
  fskel:{name:'Guardián Helado',lv:[19,20],speed:88,aggro:180,size:14,hpM:1.3,dmgM:1.4,atkCd:2,kind:'human',look:{body:'#9ac8e8',trim:'#d8f2ff',legs:'#7fb0d0',weapon:'sword',blade:'#bfe8ff',skin:'#d8f2ff',hair:null,hairStyle:3,eye:'#3ae0ff',skel:1},junk:'frost'},
  queen:{name:'Reina Escarcha',lv:[25,25],speed:80,aggro:240,size:28,hpM:14,dmgM:2.4,atkCd:2.2,kind:'human',scale:2.3,ranged:false,look:{body:'#5a8fc8',trim:'#d8f2ff',legs:'#3a5f98',weapon:'staff',orb:'#9fe8ff',skin:'#cfe8f8',hair:'#f4fbff',hairStyle:2,hat:'#bfe8ff',hatType:'crown',eye:'#3ae0ff',cape:'#2f5a9a',pads:'#bfe8ff'},elite:true,boss:true},
  abyss_stalker:{name:'Acechador Abisal',lv:[12,14],speed:92,aggro:180,size:14,hpM:1.3,dmgM:1.2,atkCd:1.8,kind:'arach',look:{body:'#241830',dark:'#120a18',eye:'#a030ff'},junk:'shard'},
  abyss_gargoyle:{name:'Gárgola Pétrea',lv:[13,15],speed:85,aggro:190,size:17,hpM:1.6,dmgM:1.4,atkCd:2.0,kind:'quad',look:{body:'#55505c',dark:'#322e38',eye:'#ff5040'},junk:'ore'},
  abyss_boss:{name:'Malok, Tirano del Abismo',lv:[22,22],speed:82,aggro:240,size:32,hpM:13,dmgM:2.3,atkCd:2.1,kind:'human',scale:2.5,look:{body:'#1f152b',trim:'#a040ff',legs:'#120c1c',weapon:'sword',blade:'#c080ff',skin:'#705088',hat:'#2a183d',hatType:'horns',eye:'#c030ff',pads:'#603099',cape:'#3a1050'},elite:true,boss:true},
  mountain_drake:{name:'Draco de las Cumbres',lv:[16,18],speed:102,aggro:210,size:22,hpM:2.2,dmgM:1.6,atkCd:1.9,kind:'quad',look:{body:'#304a60',dark:'#1a2d3c',eye:'#ffaa20',ears:1},elite:true,junk:'shard'},
  crystal_spider:{name:'Araña de Cristal',lv:[12,14],speed:86,aggro:160,size:13,hpM:1.2,dmgM:1.2,atkCd:1.8,kind:'arach',look:{body:'#5b328a',dark:'#371d58',eye:'#c084fc'},drops:{crystal_gem:0.6}},
  shadow_stalker:{name:'Acechador Sombrío',lv:[14,16],speed:94,aggro:190,size:15,hpM:1.4,dmgM:1.3,atkCd:1.8,kind:'arach',look:{body:'#1e1b4b',dark:'#0f172a',eye:'#a855f7'},drops:{shadow_essence:0.55}},
  wyvern:{name:'Wyvern de los Picos',lv:[20,24],speed:106,aggro:220,size:24,hpM:2.5,dmgM:1.7,atkCd:1.8,kind:'quad',look:{body:'#334155',dark:'#1e293b',eye:'#38bdf8',ears:1},drops:{titan_ore:0.5}},
  magma_golem:{name:'Gólem de Magma',lv:[28,32],speed:68,aggro:160,size:26,hpM:3.0,dmgM:1.9,atkCd:2.4,kind:'golem',look:{body:'#7c2d12',dark:'#431407',eye:'#f97316'},drops:{magma_core:0.6}},
  fire_elemental:{name:'Elemental Ígneo',lv:[28,32],speed:92,aggro:200,size:18,hpM:1.8,dmgM:1.8,atkCd:1.7,kind:'human',scale:1.4,look:{body:'#ea580c',trim:'#fbbf24',legs:'#9a3412',weapon:'staff',orb:'#f97316',skin:'#fdba74',eye:'#facc15'},drops:{magma_core:0.5}},
  bandit_warlord:{name:'Lord Malakor el Tirano',lv:[15,15],speed:90,aggro:230,size:26,hpM:12,dmgM:2.2,atkCd:2.0,kind:'human',scale:2.2,look:{body:'#1c1917',trim:'#eab308',legs:'#292524',hat:'#44403c',hatType:'helm',weapon:'axe',blade:'#f59e0b',skin:'#a8a29e',pads:'#eab308',cape:'#7f1d1d'},elite:true,boss:true},
  dragon_ignis:{name:'Ignis, Dragón Ancestral',lv:[35,35],speed:88,aggro:260,size:36,hpM:20,dmgM:2.8,atkCd:2.0,kind:'quad',scale:3.2,look:{body:'#991b1b',dark:'#450a0a',eye:'#fef08a',snout:1,ears:1},elite:true,boss:true,drops:{dragon_scale:1.0}},
  // Enemigos de Alto Nivel (Niveles 22 a 60)
  ghoul:{name:'Gul Devorador',lv:[22,25],speed:95,aggro:180,size:13,hpM:1.3,dmgM:1.4,atkCd:1.7,kind:'human',look:{body:'#3a4030',trim:'#607040',legs:'#202418',weapon:'dagger',skin:'#708060',eye:'#a3e635'},junk:'shard'},
  crypt_fiend:{name:'Criptorrácnido Profanador',lv:[26,30],speed:88,aggro:190,size:18,hpM:1.6,dmgM:1.5,atkCd:1.8,kind:'arach',look:{body:'#1c1917',dark:'#0c0a09',eye:'#00f0ff'},drops:{shadow_essence:0.6}},
  death_knight_foe:{name:'Caballero Maldito de la Plaga',lv:[31,35],speed:92,aggro:210,size:15,hpM:1.9,dmgM:1.7,atkCd:1.8,kind:'human',look:{body:'#0f172a',trim:'#38bdf8',legs:'#020617',weapon:'sword',blade:'#00f0ff',hat:'#0f172a',hatType:'helm',skin:'#94a3b8',eye:'#38bdf8',pads:'#1e293b',cape:'#0284c7'},drops:{cloth_rune:0.6}},
  shadow_wraith:{name:'Espectro del Ocaso',lv:[36,40],speed:100,aggro:200,size:14,hpM:1.7,dmgM:1.8,atkCd:1.6,kind:'human',look:{body:'#1e1b4b',trim:'#a855f7',legs:'#0f172a',weapon:'staff',orb:'#c084fc',skin:'#6b21a8',eye:'#e879f9'},drops:{essence_void:0.6}},
  obsidian_destroyer:{name:'Destructor de Obsidiana',lv:[41,45],speed:80,aggro:220,size:28,hpM:2.8,dmgM:2.2,atkCd:2.0,kind:'golem',look:{body:'#18181b',dark:'#09090b',eye:'#a855f7'},drops:{titan_ore:0.7}},
  storm_elemental:{name:'Señor de las Tormentas',lv:[46,50],speed:98,aggro:230,size:22,hpM:2.5,dmgM:2.4,atkCd:1.7,kind:'human',scale:1.8,look:{body:'#0284c7',trim:'#e0f2fe',legs:'#0369a1',weapon:'staff',orb:'#38bdf8',skin:'#7dd3fc',eye:'#f0fdf4'},drops:{essence_fire:0.6,essence_frost:0.6}},
  void_reaver:{name:'Atracador del Vacío',lv:[51,55],speed:96,aggro:240,size:26,hpM:3.2,dmgM:2.6,atkCd:1.8,kind:'human',scale:2.0,look:{body:'#3b0764',trim:'#d8b4fe',legs:'#1e1b4b',weapon:'sword',blade:'#a855f7',skin:'#581c87',eye:'#c084fc',pads:'#7e22ce'},drops:{essence_void:0.8}},
  titan_colossus:{name:'Coloso Forjado de los Titanes',lv:[55,55],speed:75,aggro:260,size:34,hpM:22,dmgM:3.2,atkCd:2.1,kind:'golem',scale:3.0,look:{body:'#334155',dark:'#0f172a',eye:'#f59e0b'},elite:true,boss:true,drops:{titan_ore:1.0}},
  void_horror:{name:'Terror del Vacío Infinito',lv:[58,58],speed:90,aggro:270,size:36,hpM:25,dmgM:3.5,atkCd:1.9,kind:'arach',scale:3.2,look:{body:'#180e29',dark:'#090412',eye:'#ec4899'},elite:true,boss:true,drops:{essence_void:1.0}},
  lich_malakor:{name:'Rey Exánime Malakor',lv:[60,60],speed:85,aggro:280,size:32,hpM:35,dmgM:4.0,atkCd:1.8,kind:'human',scale:2.8,look:{body:'#020617',trim:'#38bdf8',legs:'#0f172a',weapon:'sword',blade:'#00f0ff',hat:'#020617',hatType:'crown',skin:'#cbd5e1',eye:'#00f0ff',pads:'#1e293b',cape:'#0369a1'},elite:true,boss:true,drops:{dragon_scale:1.0}},
  // Nuevos enemigos para mapa ampliado y mazmorras grupales
  jungle_tiger:{name:'Tigre de Bengala',lv:[20,23],speed:95,aggro:180,size:16,hpM:1.4,dmgM:1.3,atkCd:1.8,kind:'quad',look:{body:'#ea580c',dark:'#9a3412',eye:'#fef08a'},drops:{leather_thick:0.6}},
  jungle_serpent:{name:'Serpiente de Zul',lv:[22,25],speed:90,aggro:170,size:15,hpM:1.3,dmgM:1.4,atkCd:1.6,kind:'quad',look:{body:'#15803d',dark:'#14532d',eye:'#ef4444'},drops:{leather_thick:0.5}},
  zul_witchdoctor:{name:'Médico Brujo de Zul',lv:[25,28],speed:84,aggro:210,size:14,hpM:1.2,dmgM:1.5,atkCd:2.2,kind:'human',ranged:true,range:220,bolt:'#10b981',look:{body:'#065f46',trim:'#34d399',legs:'#047857',hat:'#064e3b',hatType:'horns',weapon:'staff',orb:'#34d399',skin:'#a7f3d0'},drops:{cloth_silk:0.7}},
  cinder_golem:{name:'Gólem de Ceniza',lv:[32,36],speed:70,aggro:180,size:26,hpM:2.5,dmgM:1.8,atkCd:2.4,kind:'golem',look:{body:'#3f3f46',dark:'#18181b',eye:'#f97316'},drops:{ore_darkiron:0.6}},
  ash_stalker:{name:'Acechador de Cenizas',lv:[36,40],speed:98,aggro:200,size:15,hpM:1.6,dmgM:1.7,atkCd:1.7,kind:'arach',look:{body:'#27272a',dark:'#09090b',eye:'#ef4444'},drops:{shadow_essence:0.6}},
  crystal_ancient:{name:'Ancestro de Cristal',lv:[42,46],speed:75,aggro:190,size:28,hpM:2.8,dmgM:2.0,atkCd:2.2,kind:'golem',look:{body:'#4338ca',dark:'#1e1b4b',eye:'#a5b4fc'},drops:{crystal_gem:0.8}},
  vortex_horror:{name:'Horror del Vórtice',lv:[52,56],speed:96,aggro:240,size:28,hpM:3.4,dmgM:2.8,atkCd:1.8,kind:'arach',scale:2.2,look:{body:'#312e81',dark:'#0f172a',eye:'#ec4899'},drops:{essence_void:0.8}},
  astral_chimera:{name:'Quimera Astral',lv:[56,59],speed:102,aggro:250,size:26,hpM:3.6,dmgM:3.0,atkCd:1.7,kind:'quad',scale:2.0,look:{body:'#1e1b4b',dark:'#020617',eye:'#38bdf8'},drops:{ore_astral:0.8}},
  crypt_lord_boss:{name:'Anub’Rek, Señor de las Criptas',lv:[30,30],speed:86,aggro:260,size:32,hpM:18,dmgM:2.6,atkCd:2.0,kind:'arach',scale:2.6,look:{body:'#1c1917',dark:'#09090b',eye:'#22d3ee'},elite:true,boss:true,drops:{cloth_rune:1.0,crystal_gem:1.0}},
  frost_emperor_boss:{name:'Emperador Glacial Arcturus',lv:[50,50],speed:82,aggro:270,size:34,hpM:24,dmgM:3.2,atkCd:2.0,kind:'human',scale:2.8,look:{body:'#0c4a6e',trim:'#bae6fd',legs:'#075985',weapon:'staff',orb:'#38bdf8',skin:'#e0f2fe',eye:'#0284c7',hat:'#0284c7',hatType:'crown',cape:'#0369a1'},elite:true,boss:true,drops:{titan_ore:1.0,essence_frost:1.0}}
};

/* ---------- Misiones ---------- */
const QUESTS={
  q1:{title:'Lobos en los Prados',giver:'elara',lvl:1,pre:null,
    text:'Los lobos grises se acercan demasiado a la aldea y los granjeros ya no se atreven a salir. Abate a seis de ellos en los Prados de Alba, fuera de las murallas de la plaza.',
    done:'Buen trabajo. Los caminos vuelven a ser seguros. Toma esto, te será útil.',
    obj:{kill:['wolf'],n:6,label:'Lobos grises abatidos'},xp:110,gold:12,item:{slot:'weapon',rar:1,lvl:2}},
  q2:{title:'Colmillos de jabalí',giver:'elara',lvl:2,pre:'q1',
    text:'Doran necesita colmillos de jabalí para fabricar herramientas. Los jabalíes no atacan si no los molestas, pero tampoco te los entregarán por las buenas. Consigue cinco.',
    done:'Excelentes piezas. Doran estará encantado. Acepta esta pechera de la guardia.',
    obj:{collect:'tusk',from:['boar'],chance:0.6,n:5,label:'Colmillos de jabalí'},xp:190,gold:20,item:{slot:'chest',rar:1,lvl:3}},
  q3:{title:'Telarañas del Bosque Umbrío',giver:'teo',lvl:4,pre:null,
    text:'Siguiendo el camino al este, el bosque se oscurece y las arañas han tejido sobre los senderos. Mis cazadores no pasan. Elimina ocho arañas tejebosque.',
    done:'El camino respira otra vez. Te has ganado un buen par de botas.',
    obj:{kill:['spider'],n:8,label:'Arañas tejebosque abatidas'},xp:330,gold:34,item:{slot:'boots',rar:1,lvl:5}},
  q4:{title:'La banda del camino',giver:'teo',lvl:5,pre:'q3',
    text:'Una banda de bandidos asalta a las caravanas en el Bosque Umbrío. Hay espadachines y arqueros, y se cubren unos a otros. Acaba con ocho de ellos.',
    done:'Las caravanas pasarán de nuevo. Esto es de mi propio equipo, llévalo con orgullo.',
    obj:{kill:['bandit','archer'],n:8,label:'Bandidos abatidos'},xp:520,gold:50,item:{slot:'head',rar:2,lvl:7}},
  q5:{title:'Ogros en las colinas',giver:'valen',lvl:7,pre:null,
    text:'Más allá del bosque, al norte, las Colinas Rotas tiemblan bajo el paso de los ogros. Algo los empuja hacia abajo, hacia nuestras tierras. Derriba a seis ogros de las colinas.',
    done:'Entonces es cierto: algo los espanta desde la cueva. Toma esta recompensa, la vas a necesitar.',
    obj:{kill:['ogre'],n:6,label:'Ogros de las colinas abatidos'},xp:820,gold:80,item:{slot:'boots',rar:2,lvl:9}},
  q6:{title:'El Guardián de la Cueva',giver:'valen',lvl:8,pre:'q5',
    text:'Gorrak, un antiguo guardián, despertó en la cueva del noreste y arrastra a los muertos tras de sí. Hay que detenerlo antes de que baje a Villa Alba. Entra en su cueva y acaba con él.',
    done:'Villa Alba te debe su existencia. Más al sur, en el Pantano, Nyx pidió ayuda. Quizá puedas ir a verla.',
    obj:{kill:['boss'],n:1,label:'Gorrak, Guardián de la Cueva'},xp:1800,gold:200,item:{slot:'head',rar:3,lvl:11}},
  q7:{title:'Plaga de sapos',giver:'nyx',lvl:10,pre:null,
    text:'Los sapos del Cieno crecen más cada luna y se comen las barcas de la aldea. Acaba con ocho antes de que inunden el camino.',
    done:'Las barcas respiran. Toma, es lo menos que puedo ofrecerte.',
    obj:{kill:['toad'],n:8,label:'Sapos del Cieno abatidos'},xp:1500,gold:110,item:{slot:'weapon',rar:2,lvl:11}},
  q8:{title:'Rituales prohibidos',giver:'nyx',lvl:11,pre:'q7',
    text:'Hay brujas en lo profundo del Pantano que realizan rituales con los muertos. Sus hechizos arden verdes. Acaba con seis de ellas.',
    done:'La magia vuelve a ser limpia. Llévate esta capucha, me la dio mi maestra.',
    obj:{kill:['witch'],n:6,label:'Brujas del Pantano abatidas'},xp:1900,gold:140,item:{slot:'head',rar:2,lvl:13}},
  q9:{title:'Aguijones para el curtidor',giver:'zahir',lvl:13,pre:null,
    text:'Los escorpiones de las dunas tienen un veneno valioso para nuestros curanderos. Tráeme seis aguijones, yo no me atrevo a acercarme a ellos.',
    done:'Un veneno magnífico. Quédate con esta pechera, es de lo mejor que tengo.',
    obj:{collect:'sting',from:['scorpion'],chance:0.6,n:6,label:'Aguijones de escorpión'},xp:2400,gold:170,item:{slot:'chest',rar:2,lvl:15}},
  q10:{title:'Saqueadores de las Dunas',giver:'zahir',lvl:14,pre:'q9',
    text:'Una partida de saqueadores acecha las caravanas del Oasis. Ya no podemos comerciar. Elimina a ocho de ellos o a las momias que los acompañan.',
    done:'Las caravanas volverán. Gracias, viajero. Estas botas te llevarán lejos.',
    obj:{kill:['raider','mummy'],n:8,label:'Saqueadores y momias abatidos'},xp:2900,gold:210,item:{slot:'boots',rar:2,lvl:17}},
  q11:{title:'Aullidos en la nieve',giver:'bruna',lvl:16,pre:null,
    text:'Los lobos níveos cazan en manada y ya han acabado con dos patrullas. Reduce su número abatiendo a ocho de ellos.',
    done:'Esas manadas ya no son una amenaza. Aquí tienes tu parte.',
    obj:{kill:['icewolf'],n:8,label:'Lobos níveos abatidos'},xp:3400,gold:260,item:{slot:'weapon',rar:2,lvl:18}},
  q12:{title:'Pisadas gigantes',giver:'bruna',lvl:17,pre:'q11',
    text:'Los yetis han bajado de las cumbres. Dejan huellas del tamaño de un escudo. Derriba a cinco de ellos.',
    done:'Entonces la Reina los está empujando. Prepárate: queda la última prueba.',
    obj:{kill:['yeti'],n:5,label:'Yetis abatidos'},xp:4000,gold:300,item:{slot:'chest',rar:3,lvl:19}},
  q13:{title:'La Reina Escarcha',giver:'bruna',lvl:19,pre:'q12',
    text:'En el Palacio de Escarcha, al noreste, reina un invierno sin fin. Su señora congela todo lo que se acerca. Entra al palacio y acaba con la Reina Escarcha.',
    done:'El invierno retrocede. Astra te recordará, héroe.',
    obj:{kill:['queen'],n:1,label:'Reina Escarcha'},xp:7000,gold:700,item:{slot:'head',rar:3,lvl:21}},
  q14:{title:'Llamada a la Gran Capital',giver:'elara',lvl:8,pre:'q4',
    text:'El Alto Mando de la Gran Ciudad Imperial de Astra ha oído hablar de tus hazañas. Viaja hacia el este por la Calzada Real y preséntate ante el Gran Mariscal Lord Vane en la Plaza Imperial.',
    done:'¡Bienvenido a la capital de Astra, héroe! Tu espada nos servirá bien en estos tiempos oscuros.',
    obj:{visit:'capital',label:'Llega a la Gran Ciudad de Astra',n:1},xp:1200,gold:150,item:{slot:'cape',rar:2,lvl:9}},
  q15:{title:'Patrulla Imperial',giver:'vane',lvl:9,pre:'q14',
    text:'Los bandidos y saqueadores se atreven a merodear en los accesos de la capital. Demuéstrales el peso de la ley imperial abatiendo a diez de ellos.',
    done:'La calma vuelve a las murallas. Acepta estas hombreras de oficial imperial.',
    obj:{kill:['bandit','archer'],n:10,label:'Forajidos abatidos'},xp:1600,gold:180,item:{slot:'shoulders',rar:2,lvl:10}},
  q16:{title:'Cristales de la Gruta Profunda',giver:'lyra',lvl:12,pre:null,
    text:'En las Cavernas del Abismo y la Gruta de Cristal habitan arañas cubiertas de gemas arcanas. Consígueme cinco gemas de cristal para la alquimia imperial.',
    done:'¡Magnífico brillo! Estas gemas potenciarán los elixires de toda la orden.',
    obj:{collect:'crystal_gem',from:['crystal_spider','abyss_stalker'],chance:0.6,n:5,label:'Gemas de cristal arcanas'},xp:2200,gold:240,item:{slot:'ring',rar:3,lvl:13}},
  q17:{title:'Terror en las Cumbres',giver:'vane',lvl:15,pre:'q15',
    text:'Los exploradores informan de Wyverns alados sobrevolando la Cordillera de los Titanes. Derriba a cuatro de estas bestias.',
    done:'Impresionante coraje. Los cielos de la cordillera son más seguros gracias a ti.',
    obj:{kill:['wyvern','mountain_drake'],n:4,label:'Wyverns de las cumbres abatidos'},xp:3200,gold:320,item:{slot:'amulet',rar:3,lvl:16}},
  q18:{title:'El Despertar de Ignis',giver:'vane',lvl:20,pre:'q17',
    text:'En la Caldera de Ignis, al sureste, el Dragón Ancestral ha despertado y amenaza con consumir Astra en fuego. Reúne todo tu poder y abate a Ignis.',
    done:'¡LO HAS LOGRADO! ¡El Dragón Ancestral ha caído y Astra entra en una era de paz y gloria legendaria!',
    obj:{kill:['dragon_ignis'],n:1,label:'Ignis, Dragón Ancestral abatido'},xp:12000,gold:1500,item:{slot:'weapon',rar:4,lvl:20}},
  q19:{title:'La Amenaza de la Necrópolis',giver:'vane',lvl:22,pre:'q18',
    text:'Una densa niebla profana emana de la Necrópolis Maldita al norte. Se dice que los gules devoradores atacan los puestos de avanzada. Abate a ocho gules.',
    done:'Bien hecho. Has frenado el avance de la carroña. Toma esta recompensa para tus viajes.',
    obj:{kill:['ghoul'],n:8,label:'Gules devoradores abatidos'},xp:14000,gold:600,item:{slot:'necklace',rar:2,lvl:23}},
  q20:{title:'Plaga en las Criptas',giver:'elara',lvl:26,pre:'q19',
    text:'Los criptorrácnidos han invadido los mausoleos de la Necrópolis tejiendo redes de ponzoña oscura. Elimina a seis de estas aberraciones.',
    done:'Las criptas descansan en paz temporalmente. Te entrego esta reliquia sagrada de protección.',
    obj:{kill:['crypt_fiend'],n:6,label:'Criptorrácnidos abatidos'},xp:18000,gold:800,item:{slot:'relic',rar:2,lvl:27}},
  q21:{title:'Caballeros de la Muerte',giver:'vane',lvl:31,pre:'q20',
    text:'Antiguos paladines caídos cabalgan como Caballeros Malditos al servicio de la Plaga. Detén a cinco de ellos antes de que marchen sobre la capital.',
    done:'Has liberado sus almas atormentadas. Toma esta sortija forjada para campeones.',
    obj:{kill:['death_knight_foe'],n:5,label:'Caballeros Malditos derrotados'},xp:24000,gold:1100,item:{slot:'ring',rar:3,lvl:32}},
  q22:{title:'Sombras del Ocaso',giver:'lyra',lvl:36,pre:'q21',
    text:'En las Tierras del Ocaso, espectros etéreos devoran la energía vital de los viajeros. Purifica a ocho espectros sombríos.',
    done:'El éter vuelve a calmarse. Acepta este abalorio de gran celeridad.',
    obj:{kill:['shadow_wraith'],n:8,label:'Espectros sombríos purificados'},xp:32000,gold:1400,item:{slot:'trinket1',rar:3,lvl:37}},
  q23:{title:'Ira de las Tormentas',giver:'vane',lvl:45,pre:'q22',
    text:'En las altas cumbres, los Señores de las Tormentas desatan relámpagos devastadores que parten la roca. Derriba a seis de ellos.',
    done:'Los vientos se rinden ante tu poder. Toma este amuleto forjado con energía de rayo.',
    obj:{kill:['storm_elemental'],n:6,label:'Señores de la Tormenta abatidos'},xp:45000,gold:2000,item:{slot:'amulet',rar:3,lvl:46}},
  q24:{title:'El Coloso Forjado',giver:'vane',lvl:52,pre:'q23',
    text:'En los Picos de los Titanes, un coloso mecánico forjado por los dioses primigenios ha despertado descontrolado. Destrúyelo.',
    done:'¡Hazaña titánica! Pocos héroes en la historia han derrotado a tal constructo. Viste esta coraza épica.',
    obj:{kill:['titan_colossus'],n:1,label:'Coloso Forjado de los Titanes destruido'},xp:60000,gold:3000,item:{slot:'chest',rar:4,lvl:53}},
  q25:{title:'Terror del Vacío Infinito',giver:'lyra',lvl:56,pre:'q24',
    text:'La Falla Astral se está desgarrando y una entidad cósmica de tentáculos estelares intenta devorar nuestra realidad. Desciende a la falla y abátela.',
    done:'Has salvado a Astra del colapso cósmico. Tu nombre será inmortal entre las estrellas.',
    obj:{kill:['void_horror'],n:1,label:'Terror del Vacío Infinito derrotado'},xp:80000,gold:4000,item:{slot:'trinket2',rar:4,lvl:57}},
  q26:{title:'El Juicio de Malakor',giver:'vane',lvl:60,pre:'q25',
    text:'Malakor, Rey Exánime de la Plaga Helada, aguarda en el corazón de la Necrópolis para someter a toda Astra. Reúne tu máximo poder y pon fin a su reinado para siempre.',
    done:'¡¡VICTORIA ABSOLUTA!! ¡El Rey Exánime ha sido derrotado y eres coronado Campeón Supremo de Chronicles of Astra!',
    obj:{kill:['lich_malakor'],n:1,label:'Rey Exánime Malakor destruido'},xp:150000,gold:8000,item:{slot:'weapon',rar:4,lvl:60}},
  q27:{title:'El Misterio de Puerto Astral',giver:'vane',lvl:10,pre:'q14',
    text:'Al este de la capital, el puerto comercial de Astra reporta asaltos de corsarios y extrañas criaturas costeras. Viaja a Puerto Astral y ponte al servicio del Capitán Garrick.',
    done:'¡Bienvenido a los muelles, camarada! El mar de Astra no perdona la debilidad.',
    obj:{visit:'puerto',label:'Llega a Puerto Astral',n:1},xp:2200,gold:220,item:{slot:'boots',rar:2,lvl:10}},
  q28:{title:'Corsarios de la Costa',giver:'marinero_garrick',lvl:11,pre:'q27',
    text:'Los corsarios han bloqueado los almacenes del espigón y robado suministros imperiales. Abate a ocho corsarios y recupera la dársena.',
    done:'Las gaviotas vuelven a cantar en paz. Toma este sable pulido con salitre.',
    obj:{kill:['corsair'],n:8,label:'Corsarios abatidos'},xp:2800,gold:260,item:{slot:'weapon',rar:2,lvl:12}},
  q29:{title:'Pinzas en la Bahía',giver:'marinero_garrick',lvl:11,pre:'q28',
    text:'Cangrejos pinzaférrea gigantes han infestado las redes de pesca y despedazan los cascos de madera. Acaba con seis de ellos.',
    done:'Los pescadores ya pueden faenar de nuevo. Acepta este cinturón reforzado.',
    obj:{kill:['coastal_crab'],n:6,label:'Cangrejos gigantes abatidos'},xp:2600,gold:240,item:{slot:'ring',rar:2,lvl:11}},
  q30:{title:'Fuego en las Forjas',giver:'vane',lvl:14,pre:'q15',
    text:'La Ciudadela Forjaférrea en el norte requiere valientes. Los enanos de la roca se ven asediados por gólems y mineros rebeldes. Viaja a Forjaférrea y preséntate ante el Maestro Thorin.',
    done:'¡Por la barba de los ancestros! Un guerrero digno de pisar nuestro sillar. Toma este trago de bienvenida.',
    obj:{visit:'forja',label:'Llega a la Ciudadela Forjaférrea',n:1},xp:3200,gold:320,item:{slot:'shoulders',rar:2,lvl:14}},
  q31:{title:'Gólems de la Roca',giver:'maestro_thorin',lvl:16,pre:'q30',
    text:'Los riscos que rodean los altos hornos tiemblan bajo el peso de los gólems de granito. Destruye a seis de estos colosos de piedra.',
    done:'El granito no pudo con tu temple. Esta coraza enana resistirá cualquier golpe.',
    obj:{kill:['granite_golem'],n:6,label:'Gólems de granito destruidos'},xp:4200,gold:380,item:{slot:'chest',rar:3,lvl:17}},
  q32:{title:'Mineros en la Oscuridad',giver:'maestro_thorin',lvl:15,pre:'q30',
    text:'Varios mineros cayeron presas de una locura en las profundidades y ahora sabotean la extracción de mithril. Reduce a ocho mineros corruptos.',
    done:'El orden vuelve a las galerías. Te has ganado un martillo forjado en nuestras brasas.',
    obj:{kill:['mountain_dwarf'],n:8,label:'Mineros corruptos neutralizados'},xp:3800,gold:340,item:{slot:'weapon',rar:2,lvl:16}},
  q33:{title:'Venenos de las Dunas',giver:'zahir',lvl:14,pre:'q9',
    text:'Las víboras de las dunas emergen bajo la arena caliente y muerden a los camellos de las caravanas. Abate a ocho víboras.',
    done:'El veneno ha cesado. Toma este elixir purificado del oasis.',
    obj:{kill:['dune_viper'],n:8,label:'Víboras de las dunas abatidas'},xp:3100,gold:250,item:{slot:'amulet',rar:2,lvl:15}},
  q34:{title:'Nómadas de la Arena',giver:'zahir',lvl:15,pre:'q33',
    text:'Una partida de nómadas renegados pretende cortar la Ruta de Solarius. Pon fin a sus emboscadas eliminando a seis de ellos.',
    done:'Las caravanas transitarán libres. Estas botas ligeras de seda te sentarán de maravilla.',
    obj:{kill:['sand_nomad'],n:6,label:'Nómadas renegados abatidos'},xp:3600,gold:300,item:{slot:'boots',rar:3,lvl:16}},
  q35:{title:'Fieras de la Jungla de Zul',giver:'teo',lvl:22,pre:null,
    text:'En el suroeste, la Jungla Prohibida de Zul alberga rapaces salvajes de velocidad asombrosa. Caza a seis raptores de la jungla.',
    done:'Pocos regresan de Zul con vida. Tu destreza es admirable.',
    obj:{kill:['jungle_raptor'],n:6,label:'Raptores de la jungla abatidos'},xp:5800,gold:520,item:{slot:'head',rar:3,lvl:23}},
  q36:{title:'El Señor de las Criptas',giver:'elara',lvl:30,pre:'q20',
    text:'En la Cripta Profanada de Astra, el gran señor Anub’Rek ha despertado tejiendo muerte. Reúne aliados y destrúyelo.',
    done:'¡La cripta ha sido purificada! Viste este manto tejido con magia rúnica antigua.',
    obj:{kill:['crypt_lord_boss'],n:1,label:'Anub’Rek, Señor de las Criptas destruido'},xp:22000,gold:1800,item:{slot:'cape',rar:3,lvl:31}},
  q37:{title:'El Trono de la Escarcha',giver:'vane',lvl:50,pre:'q23',
    text:'En el Palacio Glacial Instanciado mora el Emperador Arcturus, cuyo frío amenaza con congelar el continente entero. Pon fin a su imperio.',
    done:'¡El trono glacial ha caído! Acepta este báculo de escarcha eterna.',
    obj:{kill:['frost_emperor_boss'],n:1,label:'Emperador Glacial Arcturus abatido'},xp:75000,gold:4500,item:{slot:'weapon',rar:4,lvl:51}},
  q38:{title:'Más Allá de las Fronteras',giver:'vane',lvl:60,pre:'q26',
    text:'Más allá de las tierras cartografiadas del continente se extiende la Frontera Salvaje, un mundo infinito habitado por aberraciones primigenias. Aventúrate y abate a diez aberraciones.',
    done:'¡ERES EL CONQUISTADOR DEL INFINITO! No hay frontera que detenga tu leyenda.',
    obj:{kill:['primal_aberration'],n:10,label:'Aberraciones primigenias abatidas'},xp:200000,gold:10000,item:{slot:'trinket1',rar:4,lvl:60}},
  q39:{title:'El Suministro de la Posada',giver:'posadero_bardo',lvl:3,pre:null,
    text:'Los viajeros de Villa Alba vacían nuestras despensas cada noche. Necesito carne fresca y pieles de los jabalíes y lobos de los prados. Abate a cinco lobos o jabalíes.',
    done:'¡Excelente caza! Toma unas monedas y esta capa ligera para el camino.',
    obj:{kill:['wolf','boar'],n:5,label:'Bestias de los Prados abatidas'},xp:210,gold:28,item:{slot:'cape',rar:1,lvl:4}},
  q40:{title:'Guardia en la Muralla Norte',giver:'guardia_alba1',lvl:6,pre:'q1',
    text:'Los osos del Bosque Umbrío han estado rondando el camino norte hacia el Bastión de Piedra. Ahuyéntalos abatiendo a cuatro osos.',
    done:'El camino vuelve a ser seguro para las caravanas. Acepta estas grebas de la guardia.',
    obj:{kill:['bear'],n:4,label:'Osos del bosque abatidos'},xp:640,gold:70,item:{slot:'legs',rar:2,lvl:7}},
  q41:{title:'Bastión bajo Asedio',giver:'capitan_korsak',lvl:12,pre:'q5',
    text:'Desde las Cavernas del Abismo y la Gruta Profunda surgen arañas de cristal y esqueletos que golpean nuestra empalizada. Elimina a ocho enemigos en las grutas del oeste.',
    done:'El Bastión de Piedra resiste un día más gracias a tu acero.',
    obj:{kill:['skel','crystal_spider','bat'],n:8,label:'Amenazas de las grutas abatidas'},xp:2100,gold:210,item:{slot:'shield',rar:2,lvl:13}},
  q42:{title:'Tesoros de Ultramar',giver:'tabernero_marea',lvl:13,pre:'q27',
    text:'Los corsarios robaron barriles de especias de mi taberna en Puerto Astral. Recupera la calma abatiendo a diez corsarios o cangrejos gigantes de la costa.',
    done:'¡Brindemos por ti, corsario honorario! Aquí tienes tu recompensa.',
    obj:{kill:['corsair','coastal_crab'],n:10,label:'Corsarios y cangrejos abatidos'},xp:3100,gold:290,item:{slot:'gloves',rar:2,lvl:14}},
  q43:{title:'Ritos Oscuros de Zul',giver:'teo',lvl:24,pre:'q35',
    text:'En lo profundo de la Jungla Prohibida de Zul, brujos y tigres acechan a los exploradores imperiales. Abate a seis médicos brujos o tigres de la jungla.',
    done:'Has quebrado el poder de los clanes de Zul. Toma este amuleto selvático.',
    obj:{kill:['zul_witchdoctor','jungle_tiger'],n:6,label:'Enemigos de la jungla abatidos'},xp:7200,gold:640,item:{slot:'amulet',rar:3,lvl:25}},
  q44:{title:'Cenizas del Desierto',giver:'zahir',lvl:34,pre:'q34',
    text:'Las Ruinas de las Cenizas arden con gólems de escoria y acechadores oscuros. Limpia la zona abatiendo a ocho enemigos en las ruinas.',
    done:'El desierto vuelve a respirar. Esta pieza forjada en Solarius es tuya.',
    obj:{kill:['cinder_golem','ash_stalker'],n:8,label:'Guardianes de ceniza abatidos'},xp:28000,gold:1350,item:{slot:'chest',rar:3,lvl:35}},
  q45:{title:'Ecos del Bosque de Cristal',giver:'lyra',lvl:43,pre:'q22',
    text:'Los antiguos de cristal del oeste han enloquecido por la corrupción astral. Abate a seis antiguos de cristal para estabilizar el flujo arcano.',
    done:'Los cristales vuelven a cantar en armonía. Toma este anillo rúnico.',
    obj:{kill:['crystal_ancient'],n:6,label:'Antiguos de cristal abatidos'},xp:42000,gold:1900,item:{slot:'ring',rar:3,lvl:44}},
  q46:{title:'Horrores del Vórtice',giver:'lyra',lvl:54,pre:'q24',
    text:'En el Vórtice Astral del Caos, quimeras estelares y horrores desgarran la frontera norte. Abate a ocho de estas criaturas.',
    done:'Tu temple ante el caos cósmico es digno de leyenda.',
    obj:{kill:['vortex_horror','astral_chimera'],n:8,label:'Criaturas del vórtice abatidas'},xp:68000,gold:3400,item:{slot:'cape',rar:4,lvl:55}}
};

const BOUNTIES=[
  {id:'b_alpha',name:'Caza: Colmillo Alfa',zone:'meadow',lvl:4,boss:'alpha',gold:120,xp:800,desc:'Abate a Colmillo el Alfa en los Prados de Alba.'},
  {id:'b_grukk',name:'Caza: Grukk el Triturador',zone:'hills',lvl:9,boss:'grukk',gold:350,xp:2400,desc:'Derrota al ogro Grukk en las Colinas Rotas.'},
  {id:'b_bogking',name:'Caza: Rey Cieno',zone:'swamp',lvl:13,boss:'bogking',gold:600,xp:4500,desc:'Acaba con el Rey Cieno en las aguas del Pantano.'},
  {id:'b_scorpk',name:'Caza: Reina Aguijón',zone:'desert',lvl:16,boss:'scorpk',gold:900,xp:6800,desc:'Destruye a la Reina Aguijón en las Dunas Ardientes.'},
  {id:'b_bandit_wl',name:'Caza: Caudillo Bandido',zone:'forest',lvl:18,boss:'bandit_warlord',gold:1400,xp:11000,desc:'Elimina al líder de los forajidos en el Bosque.'},
  {id:'b_yetik',name:'Caza: Señor de las Cumbres',zone:'snow',lvl:22,boss:'yetik',gold:2000,xp:16000,desc:'Caza al Yeti Gigante en las Cumbres Heladas.'}
];

/* ---------- Mundo ---------- */
const T={GRASS:0,FOREST:1,PATH:2,COBBLE:3,WATER:4,SAND:5,CAVE:6,HILL:7,WALL:8,SWAMP:9,DUNE:10,SNOW:11,ICE:12,BRIDGE:13,BOG:14,CORRUPT:15,LAVA:16,ASTRAL:17,RUINS:18};
const D={OAK:1,PINE:2,ROCK:3,DEAD:4,CACTUS:5,SNOWPINE:6,CRYSTAL:7,BOULDER:8,PALM:9,FLOWER:20,TUFT:21,STONES:22,MUSH:23,REEDS:24,BONES:25,SNOWMOUND:26,LILY:27,SWAMPGRASS:28,SHRUB:29,FERN:30};
const Z=[
  {id:'meadow',name:'Prados de Alba',lv:'Niveles 1 – 4',tile:T.GRASS},
  {id:'forest',name:'Bosque Umbrío',lv:'Niveles 4 – 7',tile:T.FOREST},
  {id:'hills',name:'Colinas Rotas',lv:'Niveles 7 – 10',tile:T.HILL},
  {id:'cave',name:'Cueva de Gorrak',lv:'Niveles 8 – 11'},
  {id:'swamp',name:'Pantano Sombrío',lv:'Niveles 10 – 14',tile:T.SWAMP},
  {id:'desert',name:'Dunas Ardientes',lv:'Niveles 13 – 17',tile:T.DUNE},
  {id:'snow',name:'Cumbres Heladas',lv:'Niveles 16 – 20',tile:T.SNOW},
  {id:'town',name:'Villa Alba',lv:'Zona segura',safe:true},
  {id:'capital',name:'Gran Ciudad de Astra',lv:'Capital Imperial · Zona segura',safe:true},
  {id:'puerto',name:'Puerto Astral',lv:'Ciudad Portuaria · Zona segura',safe:true,tile:T.COBBLE},
  {id:'forja',name:'Ciudadela Forjaférrea',lv:'Baluarte de Montaña · Zona segura',safe:true,tile:T.COBBLE},
  {id:'peaks',name:'Cordillera de los Titanes',lv:'Niveles 15 – 22',tile:T.HILL},
  {id:'deepcave',name:'Gruta de Cristal Profundo',lv:'Niveles 12 – 16'},
  {id:'volcano',name:'Caldera de Ignis',lv:'Niveles 25 – 35',tile:T.DUNE},
  {id:'bastion',name:'Bastión de Piedra',lv:'Zona segura',safe:true},
  {id:'cieno',name:'Aldea Cieno',lv:'Zona segura',safe:true},
  {id:'oasis',name:'Ciudad Oasis de Solarius',lv:'Zona segura',safe:true},
  {id:'cumbre',name:'Campamento Cumbre',lv:'Zona segura',safe:true},
  {id:'abyss',name:'Cavernas del Abismo',lv:'Niveles 12 – 15'},
  {id:'palace',name:'Palacio de Escarcha',lv:'Niveles 22 – 30'},
  {id:'necropolis',name:'Necrópolis Maldita',lv:'Niveles 25 – 38',tile:T.CORRUPT},
  {id:'shadowlands',name:'Tierras del Ocaso',lv:'Niveles 35 – 48',tile:T.FOREST},
  {id:'titanpeaks',name:'Picos de los Titanes',lv:'Niveles 48 – 55',tile:T.HILL},
  {id:'astralvoid',name:'Falla Astral del Vacío',lv:'Niveles 55 – 60',tile:T.ASTRAL},
  {id:'jungle',name:'Jungla Prohibida de Zul',lv:'Niveles 20 – 30',tile:T.FOREST},
  {id:'desert_ruins',name:'Ruinas de las Cenizas',lv:'Niveles 30 – 42',tile:T.DUNE},
  {id:'crystal_woods',name:'Bosque de Cristal',lv:'Niveles 40 – 50',tile:T.FOREST},
  {id:'vortex',name:'Vórtice Astral del Caos',lv:'Niveles 50 – 60',tile:T.ASTRAL},
  {id:'dungeon_crypt',name:'Cripta Profanada de Astra',lv:'Mazmorra Grupal · Nivel 30'},
  {id:'dungeon_frost',name:'Palacio de Escarcha Instanciado',lv:'Mazmorra Grupal · Nivel 50'},
  {id:'frontier',name:'Frontera Salvaje',lv:'Tierras Infinitas · Niveles 60+',tile:T.RUINS}
];
const ZI={};Z.forEach((z,i)=>{ZI[z.id]=i});
const AREAS={
  town:{x:60,y:160,w:46,h:36},
  capital:{x:220,y:150,w:72,h:60},
  puerto:{x:390,y:220,w:56,h:48},
  forja:{x:330,y:50,w:54,h:44},
  oasis:{x:130,y:290,w:52,h:42},
  bastion:{x:190,y:60,w:30,h:24},
  cieno:{x:230,y:290,w:26,h:20},
  cumbre:{x:420,y:100,w:26,h:20},
  cave:{x:160,y:30,w:28,h:22},
  deepcave:{x:100,y:30,w:28,h:22},
  abyss:{x:50,y:60,w:28,h:22},
  palace:{x:460,y:110,w:32,h:26},
  volcano:{x:430,y:310,w:36,h:30},
  necropolis:{x:260,y:70,w:34,h:26},
  shadowlands:{x:320,y:140,w:34,h:28},
  titanpeaks:{x:450,y:40,w:34,h:26},
  astralvoid:{x:40,y:90,w:32,h:26},
  jungle:{x:40,y:240,w:38,h:32},
  desert_ruins:{x:320,y:300,w:34,h:28},
  crystal_woods:{x:30,y:130,w:32,h:26},
  vortex:{x:30,y:20,w:34,h:28},
  dungeon_crypt:{x:210,y:100,w:32,h:26},
  dungeon_frost:{x:460,y:30,w:32,h:26}
};
const WAYPOINTS=[
  {id:'town',name:'Villa Alba',tx:83,ty:178,gx:83,gy:180},
  {id:'capital',name:'Gran Ciudad de Astra',tx:256,ty:180,gx:256,gy:182},
  {id:'puerto',name:'Puerto Astral',tx:418,ty:244,gx:418,gy:246},
  {id:'forja',name:'Ciudadela Forjaférrea',tx:357,ty:72,gx:357,gy:74},
  {id:'oasis',name:'Ciudad Oasis de Solarius',tx:156,ty:311,gx:156,gy:313},
  {id:'bastion',name:'Bastión de Piedra',tx:205,ty:72,gx:205,gy:74},
  {id:'cieno',name:'Aldea Cieno',tx:243,ty:300,gx:243,gy:302},
  {id:'cumbre',name:'Campamento Cumbre',tx:433,ty:110,gx:433,gy:112},
  {id:'volcano',name:'Caldera de Ignis',tx:448,ty:325,gx:448,gy:327},
  {id:'necropolis',name:'Necrópolis Maldita',tx:277,ty:83,gx:277,gy:85},
  {id:'palace',name:'Palacio de Escarcha',tx:476,ty:123,gx:476,gy:125},
  {id:'titanpeaks',name:'Picos de los Titanes',tx:467,ty:53,gx:467,gy:55},
  {id:'astralvoid',name:'Falla Astral del Vacío',tx:56,ty:103,gx:56,gy:105},
  {id:'jungle',name:'Jungla de Zul',tx:59,ty:256,gx:59,gy:258},
  {id:'desert_ruins',name:'Ruinas de Ceniza',tx:337,ty:314,gx:337,gy:316},
  {id:'crystal_woods',name:'Bosque de Cristal',tx:46,ty:143,gx:46,gy:145},
  {id:'vortex',name:'Vórtice Astral',tx:47,ty:34,gx:47,gy:36},
  {id:'dungeon_crypt',name:'Cripta de Astra (Mazmorra)',tx:226,ty:113,gx:226,gy:115},
  {id:'dungeon_frost',name:'Palacio Escarcha (Mazmorra)',tx:476,ty:43,gx:476,gy:45}
];
const BOSS1={x:174*TILE+16,y:41*TILE+16},BOSS2={x:476*TILE+16,y:123*TILE+16},BOSS3={x:226*TILE+16,y:113*TILE+16},BOSS_DRAGON={x:448*TILE+16,y:325*TILE+16};
const BOSS_MALAKOR={x:277*TILE+16,y:83*TILE+16},BOSS_TITAN={x:467*TILE+16,y:53*TILE+16},BOSS_VOID={x:56*TILE+16,y:103*TILE+16};
const BOSS_CRYPT={x:226*TILE+16,y:113*TILE+16},BOSS_FROST_EMP={x:476*TILE+16,y:43*TILE+16};
const SPAWN_P={x:83*TILE+16,y:180*TILE+16};
const tiles=new Uint8Array(W*H),block=new Uint8Array(W*H),deco=new Uint8Array(W*H),shade=new Uint8Array(W*H),zmap=new Uint8Array(W*H);
const shore=new Uint8Array(W*H),wdepth=new Uint8Array(W*H),pathNear=new Uint8Array(W*H),keep=new Uint8Array(W*H);
const BUILD=[],PROPS=[],LAMPS=[],NODES=[],ZCENTER={};
const idx=(x,y)=>y*W+x;
const inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const inRect=(r,x,y)=>x>=r.x&&y>=r.y&&x<r.x+r.w&&y<r.y+r.h;

function biomeBase(x,y){
  const wx=x+(fbm(x*0.02,y*0.02)-0.5)*32,wy=y+(fbm(x*0.02+40,y*0.02+40)-0.5)*32;
  if(wx>=380&&wy<140)return ZI.snow;
  if(wx>=340&&wy>=140&&wy<225)return ZI.peaks;
  if(wy>=240&&wx>=290)return ZI.volcano;
  if(wy>=250&&wx>=100&&wx<220)return ZI.desert;
  if(wy>=240&&wx<290)return ZI.swamp;
  if(wy<120)return ZI.hills;
  if(wx>=165&&wy>=120&&wy<240)return ZI.forest;
  return ZI.meadow;
}
function lake(cx,cy,rx,ry,inner,rim){
  for(let y=Math.floor(cy-ry-3);y<=cy+ry+3;y++)for(let x=Math.floor(cx-rx-3);x<=cx+rx+3;x++){
    if(!inb(x,y))continue;
    const d=Math.pow((x-cx)/rx,2)+Math.pow((y-cy)/ry,2)+(fbm(x*0.22,y*0.22)-0.5)*0.55;
    const i=idx(x,y);
    if(d<1)tiles[i]=inner;
    else if(d<1.5&&tiles[i]!==inner&&rim!==null&&tiles[i]!==T.WATER&&tiles[i]!==T.ICE)tiles[i]=rim;
  }
}
function brushLine(pts,r,fn,wob){
  for(let s=0;s<pts.length-1;s++){
    const a=pts[s],b=pts[s+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(len*2));
    const px=-(b[1]-a[1])/len,py=(b[0]-a[0])/len;
    for(let k=0;k<=n;k++){
      const t=k/n;let x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t);
      const w=(fbm(x*0.12,y*0.12)-0.5)*(wob||3)*Math.sin(t*Math.PI);
      x+=px*w;y+=py*w;
      const cx=Math.round(x),cy=Math.round(y),R=Math.ceil(r);
      for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){
        if(dx*dx+dy*dy>r*r)continue;
        const xx=cx+dx,yy=cy+dy;if(inb(xx,yy))fn(idx(xx,yy),xx,yy);
      }
    }
  }
}
function river(pts,r){
  const cells=[];
  brushLine(pts,r,(i)=>{tiles[i]=T.WATER;cells.push(i)},4);
  for(const i of cells){
    const x=i%W,y=(i/W)|0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      const xx=x+dx,yy=y+dy;if(!inb(xx,yy))continue;
      const j=idx(xx,yy);
      if(tiles[j]!==T.WATER&&tiles[j]!==T.ICE)tiles[j]=T.SAND;
    }
  }
}
function carve(pts,r){
  brushLine(pts,r||1.4,(i)=>{
    const t=tiles[i];
    if(t===T.WATER||t===T.BOG||t===T.ICE)tiles[i]=T.BRIDGE;
    else if(t!==T.COBBLE&&t!==T.WALL&&t!==T.CAVE&&t!==T.BRIDGE)tiles[i]=T.PATH;
  },3);
}
function dungeon(r,floor,z,cy){
  if(!r)return;
  for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){
    const e=Math.min(x-r.x,r.x+r.w-1-x,y-r.y,r.y+r.h-1-y);
    const thick=2+(hash2(x,y)>0.62?1:0);
    const i=idx(x,y);
    tiles[i]=e<thick?T.WALL:floor;zmap[i]=z;
  }
  for(let x=r.x-4;x<=r.x+3;x++)for(let y=cy-1;y<=cy+1;y++){
    const i=idx(x,y);
    if(x<r.x){tiles[i]=T.PATH}else{tiles[i]=floor;zmap[i]=z}
  }
}
function addBuilding(b){
  BUILD.push(b);
  for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){block[idx(x,y)]=1;deco[idx(x,y)]=0}
  for(let y=b.y-1;y<b.y+b.h+2;y++)for(let x=b.x-1;x<b.x+b.w+1;x++)if(inb(x,y))keep[idx(x,y)]=1;
}
function addProp(type,tx,ty,blocks,extra){
  const p=Object.assign({t:type,tx:tx,ty:ty,x:tx*TILE+16,y:ty*TILE+16},extra||{});
  PROPS.push(p);
  if(blocks!==false){block[idx(tx,ty)]=1;deco[idx(tx,ty)]=0}
  for(let y=ty-1;y<=ty+1;y++)for(let x=tx-1;x<=tx+1;x++)if(inb(x,y))keep[idx(x,y)]=1;
  return p;
}
function fillTiles(x0,y0,x1,y1,t){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(inb(x,y))tiles[idx(x,y)]=t}
function ellipseTiles(cx,cy,rx,ry,t){
  for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){
    if(!inb(x,y))continue;
    if(Math.pow((x-cx)/rx,2)+Math.pow((y-cy)/ry,2)<=1)tiles[idx(x,y)]=t;
  }
}
function addWallRect(x0,y0,x1,y1,doors){
  for(let x=x0;x<=x1;x++){
    if(!doors.some(d=>d[0]===x&&d[1]===y0)){const i=idx(x,y0);tiles[i]=T.WALL;block[i]=1}
    if(!doors.some(d=>d[0]===x&&d[1]===y1)){const i=idx(x,y1);tiles[i]=T.WALL;block[i]=1}
  }
  for(let y=y0;y<=y1;y++){
    if(!doors.some(d=>d[0]===x0&&d[1]===y)){const i=idx(x0,y);tiles[i]=T.WALL;block[i]=1}
    if(!doors.some(d=>d[0]===x1&&d[1]===y)){const i=idx(x1,y);tiles[i]=T.WALL;block[i]=1}
  }
}
const blocksDeco={1:1,2:1,3:1,4:1,5:1,6:1,7:1,8:1,9:1};
function setDeco(i,c){deco[i]=c;if(blocksDeco[c])block[i]=1}

function genWorld(){
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=idx(x,y),z=biomeBase(x,y);
    zmap[i]=z;tiles[i]=Z[z].tile;shade[i]=Math.floor(hash2(x,y)*4);
  }
  for(const id of ['town','capital','puerto','forja','oasis','cieno','cumbre','bastion','necropolis','shadowlands','titanpeaks','astralvoid','jungle','desert_ruins','crystal_woods','vortex']){
    const r=AREAS[id];
    if(!r)continue;
    for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){
      const i=idx(x,y);zmap[i]=ZI[id];
      tiles[i]=(id==='town'||id==='capital'||id==='puerto'||id==='forja'||id==='bastion')?T.GRASS:id==='cieno'?T.SWAMP:id==='oasis'||id==='desert_ruins'?T.DUNE:id==='cumbre'?T.SNOW:id==='necropolis'||id==='shadowlands'?T.CORRUPT:id==='astralvoid'||id==='vortex'?T.ASTRAL:id==='jungle'||id==='crystal_woods'?T.FOREST:T.HILL;
    }
  }
  // Lagos y Ríos
  lake(320,180,24,14,T.WATER,T.SAND);
  lake(430,245,18,12,T.WATER,T.SAND);
  lake(90,210,12,7,T.WATER,T.SAND);
  lake(156,314,9,5.5,T.WATER,T.SAND);
  lake(440,130,18,9,T.ICE,null);
  river([[170,70],[210,110],[240,140],[290,170],[320,180],[360,210],[390,230],[420,245]],2.0);

  // Mazmorras y Cuevas
  dungeon(AREAS.cave,T.CAVE,ZI.cave,41);
  dungeon(AREAS.palace,T.ICE,ZI.palace,123);
  dungeon(AREAS.abyss,T.CAVE,ZI.abyss,71);
  dungeon(AREAS.deepcave,T.CAVE,ZI.deepcave,41);
  dungeon(AREAS.volcano,T.DUNE,ZI.volcano,325);
  dungeon(AREAS.necropolis,T.CORRUPT,ZI.necropolis,83);
  dungeon(AREAS.shadowlands,T.CORRUPT,ZI.shadowlands,154);
  dungeon(AREAS.titanpeaks,T.HILL,ZI.titanpeaks,53);
  dungeon(AREAS.astralvoid,T.ASTRAL,ZI.astralvoid,103);
  dungeon(AREAS.dungeon_crypt,T.CORRUPT,ZI.dungeon_crypt,113);
  dungeon(AREAS.dungeon_frost,T.ICE,ZI.dungeon_frost,43);

  // Obeliscos
  addProp('obelisk',277,83,true,{wp:'necropolis'});
  addProp('obelisk',476,123,true,{wp:'palace'});
  addProp('obelisk',467,53,true,{wp:'titanpeaks'});
  addProp('obelisk',56,103,true,{wp:'astralvoid'});
  addProp('obelisk',448,325,true,{wp:'volcano'});
  addProp('obelisk',59,256,true,{wp:'jungle'});
  addProp('obelisk',337,314,true,{wp:'desert_ruins'});
  addProp('obelisk',46,143,true,{wp:'crystal_woods'});
  addProp('obelisk',47,34,true,{wp:'vortex'});
  addProp('obelisk',226,113,true,{wp:'dungeon_crypt'});
  addProp('obelisk',476,43,true,{wp:'dungeon_frost'});

  // Gran Red de Caminos Reales
  carve([[83,178],[120,178],[160,180],[200,180],[256,180]],2.2);
  carve([[256,180],[300,195],[350,215],[390,235],[418,244]],2.0);
  carve([[256,180],[280,140],[310,105],[340,80],[357,72]],2.0);
  carve([[256,180],[230,220],[195,260],[170,290],[156,311]],2.0);
  carve([[83,178],[85,130],[110,90],[150,70],[190,65],[205,72]],1.8);
  carve([[205,72],[220,70],[240,75],[260,75],[277,83]],1.8);
  carve([[357,72],[390,85],[420,100],[433,110]],1.8);
  carve([[433,110],[450,118],[476,123]],1.8);
  carve([[156,311],[190,305],[220,302],[243,300]],1.8);
  carve([[243,300],[280,305],[320,310],[337,314],[390,320],[448,325]],1.8);
  carve([[83,178],[70,200],[55,225],[59,256]],1.8);

  /* --- CIUDAD 1: VILLA ALBA (Abierta en los 4 lados) --- */
  fillTiles(62,162,104,194,T.COBBLE);
  carve([[83,162],[83,145]],1.6);carve([[83,194],[83,210]],1.6);carve([[62,178],[45,178]],1.6);
  const hsAlba=[
    {x:66,y:165,w:7,h:5,roof:'#8a3a30',wall:'#b7a98c',name:'Cuartel de Alba'},
    {x:88,y:165,w:8,h:5,roof:'#3f5068',wall:'#a79d88',name:'Herrería de Doran'},
    {x:66,y:184,w:7,h:5,roof:'#3f6e4c',wall:'#b0a78e',name:'Alquimia de Mira'},
    {x:88,y:184,w:9,h:5,roof:'#7a5430',wall:'#b9a88a',name:'Posada El Descanso'},
    {x:75,y:165,w:5,h:4,roof:'#6b3a5a',wall:'#c1b496'},{x:75,y:185,w:5,h:4,roof:'#4a6a8a',wall:'#c4b799'},
    {x:99,y:170,w:5,h:4,roof:'#5a7a3a',wall:'#bcae90'},{x:99,y:182,w:5,h:4,roof:'#8a4a3a',wall:'#b0a38a'}
  ];
  for(const h of hsAlba){h.type='house';addBuilding(h)}
  addProp('fountain',83,175,true);
  addProp('obelisk',83,178,true,{wp:'town'});
  addProp('noticeboard',85,178,true);
  addProp('anvil',87,171,true);
  addProp('stall',77,175,true,{col:'#3f8a5c'});
  addProp('stall',89,175,true,{col:'#a0452a'});
  for(const l of [[76,170],[90,170],[76,180],[90,180],[83,168],[83,186]]){LAMPS.push({x:l[0],y:l[1]});addProp('lamp',l[0],l[1],true)}

  /* --- CIUDAD 2: GRAN CIUDAD DE ASTRA (Abierta en los 4 lados) --- */
  fillTiles(222,152,290,208,T.COBBLE);
  const capBuildings = [
    {x:248,y:152,w:16,h:8,roof:'#1c3460',wall:'#ded6c4',name:'Palacio Imperial'},
    {x:226,y:153,w:11,h:7,roof:'#644e82',wall:'#e0d8cb',name:'Catedral Celestial'},
    {x:274,y:153,w:11,h:7,roof:'#482e22',wall:'#8a8076',name:'Gran Forja Imperial'},
    {x:226,y:193,w:12,h:7,roof:'#1e4a30',wall:'#c8beaa',name:'Sede de Hermandades'},
    {x:273,y:193,w:12,h:7,roof:'#5c2850',wall:'#c2b6a0',name:'Academia Arcana'},
    {x:242,y:195,w:10,h:6,roof:'#6b4c1e',wall:'#cbbfae',name:'Cámara Comercial'},
    {x:260,y:195,w:10,h:6,roof:'#2e3846',wall:'#9c948c',name:'Guardia Real'}
  ];
  for(const h of capBuildings){h.type='house';addBuilding(h)}
  addProp('fountain',256,176,true);
  addProp('obelisk',256,180,true,{wp:'capital'});
  addProp('noticeboard',259,180,true);
  addProp('anvil',272,162,true);
  addProp('stall',246,174,true,{col:'#a02a2a'});addProp('stall',246,182,true,{col:'#2a60a0'});
  addProp('stall',266,174,true,{col:'#2ea050'});addProp('stall',266,182,true,{col:'#d4af37'});
  for(const l of [[246,166],[266,166],[246,188],[266,188],[236,180],[276,180]]){LAMPS.push({x:l[0],y:l[1]});addProp('lamp',l[0],l[1],true)}

  /* --- CIUDAD 3: PUERTO ASTRAL (Abierto en los 4 lados) --- */
  fillTiles(392,222,444,266,T.COBBLE);
  const hsPuerto=[
    {x:396,y:224,w:10,h:6,roof:'#1b4a70',wall:'#ded6c4',name:'Capitanía de Puerto'},
    {x:424,y:224,w:11,h:6,roof:'#2a6fa0',wall:'#c8beaa',name:'Gran Lonja Mercante'},
    {x:396,y:254,w:10,h:6,roof:'#4a3020',wall:'#9c8a78',name:'Almacenes de Ultramar'},
    {x:424,y:254,w:11,h:6,roof:'#7a2a1a',wall:'#bfa890',name:'Taberna La Marea'},
    {x:411,y:256,w:8,h:5,roof:'#1c2838',wall:'#8a7860',name:'Astillero Imperial'}
  ];
  for(const h of hsPuerto){h.type='house';addBuilding(h)}
  addProp('obelisk',418,244,true,{wp:'puerto'});
  addProp('noticeboard',421,244,true);
  addProp('stall',408,242,true,{col:'#2e6fa0'});addProp('stall',428,242,true,{col:'#d4af37'});
  for(const l of [[408,235],[428,235],[408,250],[428,250]]){LAMPS.push({x:l[0],y:l[1]});addProp('lamp',l[0],l[1],true)}

  /* --- CIUDAD 4: CIUDADELA FORJAFÉRREA (Abierta en los 4 lados) --- */
  fillTiles(332,52,382,92,T.COBBLE);
  const hsForja=[
    {x:336,y:54,w:12,h:7,roof:'#3d281e',wall:'#6a5e54',name:'Bastión de los Clanes'},
    {x:364,y:54,w:12,h:7,roof:'#8a3a20',wall:'#5a4e44',name:'Alto Horno Central'},
    {x:336,y:78,w:11,h:6,roof:'#482e22',wall:'#7a6e64',name:'Fundición de Mithril'},
    {x:364,y:78,w:11,h:6,roof:'#2e3846',wall:'#8a8076',name:'Gran Armería Imperial'}
  ];
  for(const h of hsForja){h.type='house';addBuilding(h)}
  addProp('anvil',354,68,true);
  addProp('anvil',360,68,true);
  addProp('obelisk',357,72,true,{wp:'forja'});
  addProp('noticeboard',360,72,true);
  addProp('campfire',357,65,true);
  for(const l of [[346,65],[368,65],[346,78],[368,78]]){LAMPS.push({x:l[0],y:l[1]});addProp('lamp',l[0],l[1],true)}

  /* --- CIUDAD 5: CIUDAD OASIS DE SOLARIUS (Abierta en los 4 lados) --- */
  fillTiles(132,292,180,330,T.DUNE);
  ellipseTiles(156,311,18,12,T.PATH);
  const hsSolarius=[
    {x:134,y:294,w:10,h:6,roof:'#a86520',wall:'#dfcbb0',name:'Palacio del Emir'},
    {x:166,y:294,w:11,h:6,roof:'#2e6fa0',wall:'#dfcbb0',name:'Bazar de Especias'},
    {x:134,y:320,w:9,h:5,roof:'#7a3a8a',wall:'#dfcbb0',name:'Casa de Caravanas'},
    {x:167,y:320,w:10,h:5,roof:'#c0502e',wall:'#dfcbb0',name:'Baños del Oasis'}
  ];
  for(const h of hsSolarius){h.type='tent';addBuilding(h)}
  addProp('obelisk',156,311,true,{wp:'oasis'});
  addProp('noticeboard',159,311,true);
  addProp('campfire',156,316,true);
  for(const p of [[150,306],[162,306],[150,318],[162,318],[146,312],[166,312]]){const i=idx(p[0],p[1]);if(tiles[i]!==T.WATER){deco[i]=D.PALM;block[i]=1}}

  /* Bastión de Piedra */
  fillTiles(194,62,216,82,T.COBBLE);
  addBuilding({x:196,y:64,w:9,h:6,roof:'#444e5a',wall:'#7a746e',type:'house',name:'Fortaleza del Bastión'});
  addBuilding({x:207,y:65,w:7,h:5,roof:'#8a3a30',wall:'#8a847e',type:'house',name:'Herrería'});
  addProp('obelisk',205,72,true,{wp:'bastion'});
  addProp('noticeboard',207,72,true);
  addProp('campfire',205,76,true);

  /* Aldea Cieno */
  ellipseTiles(243,300,10,7,T.PATH);
  for(const h of [{x:234,y:293,w:5,h:4},{x:248,y:293,w:5,h:4},{x:234,y:303,w:5,h:4},{x:248,y:303,w:5,h:4}])addBuilding(Object.assign(h,{type:'hut',roof:'#a8873a',wall:'#6a4a2a'}));
  addProp('obelisk',243,300,true,{wp:'cieno'});addProp('noticeboard',246,300,true);addProp('campfire',243,304,true);

  /* Campamento Cumbre */
  ellipseTiles(433,110,10,7,T.PATH);
  for(const h of [{x:424,y:103,w:6,h:4},{x:436,y:103,w:6,h:4}])addBuilding(Object.assign(h,{type:'cabin',roof:'#6a4a3a',wall:'#8a6a4a'}));
  for(const h of [{x:425,y:113,w:5,h:4,roof:'#3a6a9a'},{x:437,y:113,w:5,h:4,roof:'#9a3a3a'}])addBuilding(Object.assign(h,{type:'tent',wall:'#d8e4ee'}));
  addProp('obelisk',433,110,true,{wp:'cumbre'});addProp('campfire',433,114,true);

  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=idx(x,y),t=tiles[i];
    if(t===T.WATER||t===T.BOG||t===T.WALL)block[i]=1;
    if(t===T.PATH||t===T.COBBLE||t===T.BRIDGE){
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(inb(x+dx,y+dy))pathNear[idx(x+dx,y+dy)]=1;
    }
  }
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=idx(x,y),t=tiles[i];
    if(t===T.BRIDGE)block[i]=0;
    if(t!==T.WATER&&t!==T.BOG)continue;
    let d=4;
    for(let r=1;r<=3&&d===4;r++)for(let dy=-r;dy<=r&&d===4;dy++)for(let dx=-r;dx<=r;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
      const nt=inb(x+dx,y+dy)?tiles[idx(x+dx,y+dy)]:T.WATER;
      if(nt!==T.WATER&&nt!==T.BOG&&nt!==T.BRIDGE){d=r;break}
    }
    wdepth[i]=d;
    let m=0;
    const land=(xx,yy)=>{if(!inb(xx,yy))return false;const q=tiles[idx(xx,yy)];return q!==T.WATER&&q!==T.BOG&&q!==T.BRIDGE};
    if(land(x,y-1))m|=1;if(land(x+1,y))m|=2;if(land(x,y+1))m|=4;if(land(x-1,y))m|=8;
    shore[i]=m;
  }
  const lair1={x:174,y:41},lair2={x:476,y:123};
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){
    const i=idx(x,y),t=tiles[i],z=zmap[i],zid=Z[z].id;
    if(block[i]||keep[i])continue;
    const r=hash2(x+500,y+900),r2=hash2(x+77,y+11),c=fbm(x*0.07+11,y*0.07+5),np=pathNear[i];
    const nearWater=()=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=tiles[idx(x+dx,y+dy)];if(q===T.WATER||q===T.BOG)return true}return false};
    if(t===T.GRASS){
      if(zid==='town'||zid==='capital'||zid==='puerto'||zid==='forja'){if(r2<0.08)deco[i]=D.FLOWER;else if(r2<0.2)deco[i]=D.TUFT;continue}
      if(!np){if(c>0.56&&r<0.09)setDeco(i,D.OAK);else if(r<0.007)setDeco(i,D.OAK);else if(r>0.993)setDeco(i,D.ROCK)}
      if(!block[i]){if(r2<0.05)deco[i]=D.FLOWER;else if(r2<0.2)deco[i]=D.TUFT;else if(r2<0.22)deco[i]=D.STONES}
    }else if(t===T.FOREST){
      if(!np&&((c>0.38&&r<0.24)||r<0.04))setDeco(i,r2<0.72?D.PINE:D.OAK);
      if(!block[i]){if(r2<0.05)deco[i]=D.MUSH;else if(r2<0.13)deco[i]=D.FERN;else if(r2<0.3)deco[i]=D.TUFT}
    }else if(t===T.HILL||zid==='peaks'){
      if(!np){if(r<0.028)setDeco(i,D.ROCK);else if(r<0.034)setDeco(i,D.BOULDER);else if(r<0.04)setDeco(i,D.DEAD);else if(c>0.6&&r<0.09)setDeco(i,D.PINE)}
      if(!block[i]){if(r2<0.1)deco[i]=D.STONES;else if(r2<0.25)deco[i]=D.TUFT;else if(r2>0.98)deco[i]=D.CRYSTAL}
    }else if(t===T.SWAMP){
      if(zid==='cieno'){if(r2<0.1)deco[i]=D.SWAMPGRASS;continue}
      if(!np){if((c>0.42&&r<0.10)||r<0.012)setDeco(i,D.DEAD)}
      if(!block[i]){if(nearWater()&&r2<0.4)deco[i]=D.REEDS;else if(r2<0.1)deco[i]=D.SWAMPGRASS;else if(r2<0.14)deco[i]=D.MUSH}
    }else if(t===T.DUNE||zid==='volcano'){
      if(zid==='oasis'){if(r2<0.06)deco[i]=D.SHRUB;continue}
      if(!np){if(r<0.02)setDeco(i,D.CACTUS);else if(r<0.035)setDeco(i,D.ROCK);else if(r<0.045)setDeco(i,D.BOULDER)}
      if(!block[i]){if(r2<0.03)deco[i]=D.BONES;else if(r2<0.07)deco[i]=D.SHRUB}
    }else if(t===T.SNOW){
      if(zid==='cumbre'){if(r2<0.08)deco[i]=D.SNOWMOUND;continue}
      if(!np){if(c>0.42&&r<0.11)setDeco(i,D.SNOWPINE);else if(r<0.013)setDeco(i,D.ROCK);else if(r>0.996)setDeco(i,D.CRYSTAL)}
      if(!block[i]){if(r2<0.06)deco[i]=D.SNOWMOUND;else if(r2<0.09)deco[i]=D.STONES}
    }else if(t===T.SAND){
      if(nearWater()&&r2<0.3)deco[i]=D.REEDS;else if(r2<0.03)deco[i]=D.STONES;
    }
  }
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=idx(x,y);if(tiles[i]===T.WATER&&wdepth[i]>=2&&hash2(x+3,y+8)<0.05&&zmap[i]!==ZI.snow)deco[i]=D.LILY}

  const acc={};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const z=Z[zmap[idx(x,y)]].id;
    if(!acc[z])acc[z]={x:0,y:0,n:0};
    acc[z].x+=x;acc[z].y+=y;acc[z].n++;
  }
  for(const k in acc)ZCENTER[k]={x:acc[k].x/acc[k].n,y:acc[k].y/acc[k].n};
  const goodTile=t=>t===T.GRASS||t===T.FOREST||t===T.HILL||t===T.SWAMP||t===T.DUNE||t===T.SNOW||t===T.CAVE||t===T.ICE||t===T.CORRUPT||t===T.ASTRAL;
  function nodeSpot(zid){
    for(let k=0;k<400;k++){
      const x=ri(4,W-5),y=ri(4,H-5),i=idx(x,y);
      if(zmap[i]!==ZI[zid]||block[i]||!goodTile(tiles[i])||pathNear[i])continue;
      let ok=true;
      for(let dy=-1;dy<=1&&ok;dy++)for(let dx=-1;dx<=1;dx++)if(block[idx(x+dx,y+dy)]){ok=false;break}
      if(!ok)continue;
      if(zid==='cave'&&Math.hypot(x-lair1.x,y-lair1.y)<7)continue;
      if(zid==='palace'&&Math.hypot(x-lair2.x,y-lair2.y)<8)continue;
      return {x:x*TILE+16,y:y*TILE+16};
    }
    return null;
  }
  const plan=[
    ['meadow','chest',8],['meadow','herb',14],['forest','chest',8],['forest','herb',12],['hills','chest',8],['hills','ore',14],
    ['cave','chest',4],['cave','ore',8],['deepcave','chest',6],['deepcave','ore',12],
    ['swamp','chest',8],['swamp','herb',12],['desert','chest',8],['desert','ore',12],['snow','chest',8],['snow','ore',12],
    ['palace','chest',4],['capital','chest',8],['peaks','chest',8],['peaks','ore',14],['volcano','chest',8],['volcano','ore',14],
    ['necropolis','chest',6],['necropolis','herb',10],['necropolis','ore',8],
    ['shadowlands','chest',6],['shadowlands','herb',10],['shadowlands','ore',8],
    ['titanpeaks','chest',6],['titanpeaks','ore',12],
    ['astralvoid','chest',6],['astralvoid','herb',10],['astralvoid','ore',10]
  ];
  for(const p of plan)for(let k=0;k<p[2];k++){const s=nodeSpot(p[0]);if(s)NODES.push({id:uid(),type:p[1],z:p[0],x:s.x,y:s.y})}
}
genWorld();

const WORLD_SEED=1337;
function frontierTile(tx,ty){
  const n=fbm(tx*0.035,ty*0.035);
  const n2=hash2(tx+WORLD_SEED,ty-WORLD_SEED);
  if(n>0.68)return T.WATER;
  if(n>0.58)return T.BOG;
  if(Math.abs(tx)>750||Math.abs(ty)>600)return n2>0.5?T.ASTRAL:T.CORRUPT;
  if(ty>=H)return n>0.4?T.DUNE:T.SWAMP;
  if(ty<0)return n>0.4?T.SNOW:T.HILL;
  if(tx>=W)return n>0.45?T.SAND:T.FOREST;
  return n>0.4?T.FOREST:T.GRASS;
}

function frontierSolid(tx,ty){
  const t=frontierTile(tx,ty);
  if(t===T.WATER||t===T.BOG)return true;
  return hash2(tx*31+WORLD_SEED,ty*17-WORLD_SEED)<0.04;
}

function frontierDecor(tx,ty){
  if(frontierSolid(tx,ty))return null;
  const h=hash2(tx*23+WORLD_SEED,ty*29+WORLD_SEED);
  if(h>=0.04)return null;
  const t=frontierTile(tx,ty);
  if(t===T.SNOW||t===T.ICE)return {d:D.SNOWPINE,z:'snow'};
  if(t===T.DUNE||t===T.SAND)return {d:h<0.02?D.CACTUS:D.PALM,z:'desert'};
  if(t===T.ASTRAL||t===T.CORRUPT)return {d:D.CRYSTAL,z:'astralvoid'};
  if(t===T.SWAMP)return {d:D.DEAD,z:'swamp'};
  return {d:h<0.025?D.OAK:D.PINE,z:'forest'};
}

function frontierEntitiesForChunk(a,b){
  const mobs=[],nodes=[],CKSZ=8,x0=a*CKSZ,y0=b*CKSZ;
  const h0=hash2(a*97+WORLD_SEED,b*131-WORLD_SEED);
  const cx=x0+4,cy=y0+4;
  const d=Math.hypot(cx-W/2,cy-H/2);
  const lv=clamp(Math.floor(55+(d-280)/18),55,100);
  const t=frontierTile(cx,cy);
  const pool=(t===T.SNOW||t===T.ICE)?['yeti','golem','icewolf']:
             (t===T.DUNE||t===T.SAND)?['cinder_golem','ash_stalker','scorpion']:
             (t===T.ASTRAL||t===T.CORRUPT)?['void_reaver','vortex_horror','astral_chimera']:
             ['obsidian_destroyer','storm_elemental','crystal_ancient'];
  const mobCount=h0<0.25?0:h0<0.72?1:2;
  for(let k=0;k<mobCount;k++){
    const tx=x0+Math.floor(hash2(a*17+k,b*31)*CKSZ),ty=y0+Math.floor(hash2(a*29,b*43+k)*CKSZ);
    if(!frontierSolid(tx,ty)){
      const type=pool[Math.floor(hash2(tx,ty+k)*pool.length)%pool.length];
      mobs.push({type:type,x:tx*TILE+16,y:ty*TILE+16,level:lv});
    }
  }
  const h1=hash2(a*53-WORLD_SEED,b*71+WORLD_SEED);
  if(h1<0.35){
    const nx=x0+Math.floor(hash2(a*11,b*19)*CKSZ),ny=y0+Math.floor(hash2(a*23,b*37)*CKSZ);
    if(!frontierSolid(nx,ny)){
      const ntype=h1<0.12?'chest':(t===T.FOREST||t===T.GRASS||t===T.SWAMP?'herb':'ore');
      nodes.push({id:'fc_'+a+'_'+b,type:ntype,z:'frontier',x:nx*TILE+16,y:ny*TILE+16});
    }
  }
  return {mobs:mobs,nodes:nodes};
}

function zoneAt(tx,ty){
  if(inb(tx,ty)){
    return Z[zmap[ty*W+tx]]||Z[0];
  }
  const d=Math.hypot(tx-W/2,ty-H/2);
  const lv=Math.min(100,Math.floor(60+(d-320)/20));
  return {id:'frontier',name:'Frontera Salvaje',lv:'Nivel '+lv+' · Tierras Infinitas',tile:frontierTile(tx,ty)};
}
function zoneIdAt(tx,ty){
  if(inb(tx,ty)){
    return Z[zmap[ty*W+tx]]?Z[zmap[ty*W+tx]].id:'meadow';
  }
  return 'frontier';
}
function solidAt(px,py){
  const tx=Math.floor(px/TILE),ty=Math.floor(py/TILE);
  if(inb(tx,ty)){
    return block[ty*W+tx]===1;
  }
  return frontierSolid(tx,ty);
}
function hitsWall(x,y,r){return solidAt(x-r,y-r*0.5)||solidAt(x+r,y-r*0.5)||solidAt(x-r,y+r*0.6)||solidAt(x+r,y+r*0.6)}
function onRoad(px,py){
  const tx=Math.floor(px/TILE),ty=Math.floor(py/TILE);
  if(!inb(tx,ty))return false;
  const t=tiles[idx(tx,ty)];
  return t===T.PATH||t===T.COBBLE||t===T.BRIDGE;
}
function lineClear(ax,ay,bx,by,r){
  const d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/10));
  for(let k=1;k<=n;k++){const t=k/n;if(hitsWall(lerp(ax,bx,t),lerp(ay,by,t),r||9))return false}
  return true;
}
function spotIn(zid,avoid,tries){
  const zi=ZI[zid],ar=AREAS[zid];
  const minX=ar?Math.max(3,ar.x):3,maxX=ar?Math.min(W-4,ar.x+ar.w-1):W-4;
  const minY=ar?Math.max(3,ar.y):3,maxY=ar?Math.min(H-4,ar.y+ar.h-1):H-4;
  for(let k=0;k<(tries||600);k++){
    const tx=ri(minX,maxX),ty=ri(minY,maxY),i=idx(tx,ty);
    if(zmap[i]!==zi||block[i])continue;
    const t=tiles[i];
    if(t===T.PATH||t===T.COBBLE||t===T.BRIDGE||t===T.SAND)continue;
    if(pathNear[i]&&Math.random()<0.7)continue;
    if(avoid&&avoid(tx,ty))continue;
    return {x:tx*TILE+16,y:ty*TILE+16};
  }
  return null;
}

/* ---------- Búsqueda de rutas (A*) ---------- */
const gS=new Float32Array(W*H),came=new Int32Array(W*H),seen=new Uint32Array(W*H),done=new Uint8Array(W*H);
let searchId=0;
function nearestFree(tx,ty){
  if(inb(tx,ty)&&!block[idx(tx,ty)])return {x:tx,y:ty};
  for(let r=1;r<=8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
    if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
    const x=tx+dx,y=ty+dy;if(inb(x,y)&&!block[idx(x,y)])return {x:x,y:y};
  }
  return null;
}
function findPath(sx,sy,gx,gy){
  let s=nearestFree(clamp(Math.floor(sx/TILE),0,W-1),clamp(Math.floor(sy/TILE),0,H-1));
  let g=nearestFree(clamp(Math.floor(gx/TILE),0,W-1),clamp(Math.floor(gy/TILE),0,H-1));
  if(!s||!g)return null;
  const si=idx(s.x,s.y),gi=idx(g.x,g.y);
  if(si===gi)return [{x:gx,y:gy}];
  if(searchId>=4294967000){searchId=0;seen.fill(0)}
  searchId++;
  const heap=[],hf=[];
  function push(i,f){heap.push(i);hf.push(f);let c=heap.length-1;while(c>0){const p=(c-1)>>1;if(hf[p]<=hf[c])break;[heap[p],heap[c]]=[heap[c],heap[p]];[hf[p],hf[c]]=[hf[c],hf[p]];c=p}}
  function pop(){
    const top=heap[0],last=heap.pop(),lf=hf.pop();
    if(heap.length){heap[0]=last;hf[0]=lf;let c=0;for(;;){let l=c*2+1,r=l+1,m=c;if(l<heap.length&&hf[l]<hf[m])m=l;if(r<heap.length&&hf[r]<hf[m])m=r;if(m===c)break;[heap[m],heap[c]]=[heap[c],heap[m]];[hf[m],hf[c]]=[hf[c],hf[m]];c=m}}
    return top;
  }
  const h=(x,y)=>{const dx=Math.abs(x-g.x),dy=Math.abs(y-g.y);return (Math.max(dx,dy)+0.414*Math.min(dx,dy))*0.7};
  seen[si]=searchId;gS[si]=0;came[si]=-1;done[si]=0;
  push(si,h(s.x,s.y));
  let expanded=0,found=false;
  while(heap.length&&expanded<30000){
    const cur=pop();
    if(done[cur]&&seen[cur]===searchId)continue;
    done[cur]=1;expanded++;
    if(cur===gi){found=true;break}
    const cx=cur%W,cy=(cur/W)|0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if(!dx&&!dy)continue;
      const nx=cx+dx,ny=cy+dy;if(!inb(nx,ny))continue;
      const ni=idx(nx,ny);if(block[ni])continue;
      if(dx&&dy&&(block[idx(cx+dx,cy)]||block[idx(cx,cy+dy)]))continue;
      const t=tiles[ni],mult=(t===T.PATH||t===T.COBBLE||t===T.BRIDGE)?0.75:1;
      const ng=gS[cur]+(dx&&dy?1.414:1)*mult;
      if(seen[ni]!==searchId){seen[ni]=searchId;done[ni]=0;gS[ni]=1e9}
      if(ng<gS[ni]){gS[ni]=ng;came[ni]=cur;push(ni,ng+h(nx,ny))}
    }
  }
  if(!found)return null;
  const raw=[];
  for(let c=gi;c!==-1;c=came[c])raw.push({x:(c%W)*TILE+16,y:((c/W)|0)*TILE+16});
  raw.reverse();
  const out=[];let a={x:sx,y:sy},k=0;
  while(k<raw.length){
    let far=k;
    for(let j=raw.length-1;j>k;j--)if(lineClear(a.x,a.y,raw[j].x,raw[j].y,9)){far=j;break}
    out.push(raw[far]);a=raw[far];k=far+1;
  }
  if(out.length&&g.x===clamp(Math.floor(gx/TILE),0,W-1)&&g.y===clamp(Math.floor(gy/TILE),0,H-1))out[out.length-1]={x:gx,y:gy};
  return out;
}
