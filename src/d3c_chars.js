
/* =====================================================================
   d3c_chars.js · Personajes Humanoides de Alta Fidelidad
   - Ciclo de marcha, armas detalladas, capas con viento, accesorios
   - Ojos expresivos, peinados estilizados, armaduras visibles en capas
   ===================================================================== */
function lim(g,x1,y1,x2,y2,w,col){
  g.lineCap='round';
  g.strokeStyle=OUT;g.lineWidth=w+1.8;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
  g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
}
function rr(g,x,y,w,h,r,fill,st){
  g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}
  if(st!==false){g.strokeStyle=OUT;g.lineWidth=1;g.stroke()}
}
function poly(g,pts,fill,st){
  g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}
  if(st!==false){g.strokeStyle=OUT;g.lineWidth=1;g.stroke()}
}
function disc(g,x,y,r,fill,st){
  g.beginPath();g.arc(x,y,r,0,6.283);
  if(fill){g.fillStyle=fill;g.fill()}
  if(st!==false){g.strokeStyle=OUT;g.lineWidth=1;g.stroke()}
}

/* ---------- Monturas: Sistema visual completo (11 Modelos) ---------- */
function drawMount(g,t,mv,fast,mId){
  mId=mId||'horse';
  const ph=mv?t*(fast?16:12):0;
  
  if(mId==='wolf'){
    // LOBO HUARGO DE LAS CUMBRES
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,18,5,0,0,6.283);g.fill();
    const wc1='#4f5564',wc2='#343a47';
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?7:0),l=Math.max(0,Math.cos(ph+s))*(mv?3:0);
      lim(g,x,-12,x+a,-5-l,3.5,col);lim(g,x+a,-5-l,x+a*1.2,-0.5-l*0.4,2.8,col);
      rr(g,x+a*1.2-2,-2-l*0.4,4,2.5,1,'#181a20');
    };
    leg(-10,0,wc2);leg(10,Math.PI,wc2);
    g.strokeStyle=wc1;g.lineWidth=4.5;g.beginPath();g.moveTo(-14,-16);g.quadraticCurveTo(-22,-12+Math.sin(ph)*3,-24,-2);g.stroke();
    g.fillStyle=wc1;g.beginPath();g.ellipse(0,-16,16,7,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    poly(g,[10,-18,18,-28,26,-26,20,-14],wc1);
    poly(g,[16,-28,28,-26,30,-20,22,-18],wc1);
    poly(g,[16,-28,17,-35,21,-28],wc2);
    disc(g,24,-24,1.4,'#4ae0ff',false);
    leg(-7,Math.PI,wc1);leg(12,0,wc1);
  } else if(mId==='tiger'){
    // TIGRE DIENTES DE SABLE
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,19,5.5,0,0,6.283);g.fill();
    const tc1='#d9882a',tc2='#9c5a14';
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?6.5:0),l=Math.max(0,Math.cos(ph+s))*(mv?3:0);
      lim(g,x,-12,x+a,-5-l,4,col);lim(g,x+a,-5-l,x+a*1.2,-0.5-l*0.4,3.2,col);
      rr(g,x+a*1.2-2,-2-l*0.4,4.2,2.5,1,'#1a1005');
    };
    leg(-10,0,tc2);leg(10,Math.PI,tc2);
    g.strokeStyle=tc1;g.lineWidth=3.8;g.beginPath();g.moveTo(-14,-16);g.quadraticCurveTo(-24,-18+Math.sin(ph)*2,-22,-6);g.stroke();
    g.fillStyle=tc1;g.beginPath();g.ellipse(0,-16,17,7.5,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    g.strokeStyle='rgba(0,0,0,0.4)';g.lineWidth=1.5;
    g.beginPath();g.moveTo(-6,-20);g.lineTo(-4,-12);g.moveTo(0,-20);g.lineTo(2,-12);g.moveTo(6,-20);g.lineTo(8,-12);g.stroke();
    poly(g,[10,-18,17,-28,26,-26,20,-14],tc1);
    disc(g,23,-22,5,tc1);
    g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(25,-20);g.lineTo(26,-13);g.stroke();
    disc(g,23,-24,1.3,'#ffe040',false);
    leg(-7,Math.PI,tc1);leg(12,0,tc1);
  } else if(mId==='drake'){
    // DRACO DE FUEGO CARMESÍ
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,16,5,0,0,6.283);g.fill();
    const dc1='#d94a28',dc2='#8a2410';
    g.fillStyle=dc1;g.beginPath();g.ellipse(0,-16,15,7,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    g.strokeStyle=dc2;g.lineWidth=4;g.beginPath();g.moveTo(-14,-15);g.quadraticCurveTo(-24,-12+Math.sin(ph)*3,-26,-18);g.stroke();
    const wFlap=Math.sin(t*8)*12;
    poly(g,[-4,-20,8,-36+wFlap,18,-20],'#ff804a');
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    poly(g,[10,-18,20,-28,26,-22,18,-15],dc1);
    g.strokeStyle='#ffcf40';g.lineWidth=2;g.beginPath();g.moveTo(18,-28);g.lineTo(14,-36);g.stroke();
    disc(g,22,-24,1.4,'#ffe840',false);
    lim(g,-8,-12,-8,-2,3,dc2);lim(g,8,-12,8,-2,3,dc2);
  } else if(mId==='stag'){
    // CIERVO ASTRAL ESPECTRAL
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,18,5,0,0,6.283);g.fill();
    const sc='#4a7c59',sg='#78d596';
    lim(g,-8,-12,-8,-2,3,'#2d4c36');lim(g,8,-12,8,-2,3,'#2d4c36');
    g.fillStyle=sc;g.beginPath();g.ellipse(0,-16,15,6.5,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    g.strokeStyle=sg;g.lineWidth=2;g.beginPath();
    g.moveTo(18,-27);g.lineTo(15,-38);g.lineTo(11,-35);g.moveTo(15,-38);g.lineTo(20,-42);
    g.stroke();
    poly(g,[10,-18,18,-27,24,-24,18,-15],sc);
    disc(g,20,-24,1.3,'#b0ffb0',false);
    lim(g,-6,-12,-6,-2,3,'#2d4c36');lim(g,10,-12,10,-2,3,'#2d4c36');
  } else if(mId==='ram'){
    // CARNERO DE GUERRA BLINDADO
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,18,5,0,0,6.283);g.fill();
    const rc1='#d8e4ee',rc2='#a8b8c8';
    lim(g,-9,-12,-9,-2,3.5,'#3a3a40');lim(g,9,-12,9,-2,3.5,'#3a3a40');
    g.fillStyle=rc1;g.beginPath();g.ellipse(0,-16,16,8.5,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    poly(g,[10,-18,18,-26,24,-22,18,-14],rc2);
    g.strokeStyle='#8a6a40';g.lineWidth=3;g.beginPath();g.arc(17,-22,6,Math.PI*0.3,Math.PI*1.8);g.stroke();
    disc(g,20,-22,1.3,'#222',false);
    lim(g,-6,-12,-6,-2,3.5,'#3a3a40');lim(g,11,-12,11,-2,3.5,'#3a3a40');
  } else if(mId==='panther'){
    // PANTERA SOMBRÍA DE ÉBANO
    g.fillStyle='rgba(0,0,0,0.35)';g.beginPath();g.ellipse(0,1,19,5,0,0,6.283);g.fill();
    const pc1='#1a1824',pc2='#0f0e16';
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?7:0),l=Math.max(0,Math.cos(ph+s))*(mv?3:0);
      lim(g,x,-12,x+a,-5-l,3.6,col);lim(g,x+a,-5-l,x+a*1.2,-0.5-l*0.4,2.8,col);
      rr(g,x+a*1.2-2,-2-l*0.4,4,2.5,1,'#08080c');
    };
    leg(-10,0,pc2);leg(10,Math.PI,pc2);
    g.strokeStyle=pc1;g.lineWidth=3.8;g.beginPath();g.moveTo(-14,-16);g.quadraticCurveTo(-24,-14+Math.sin(ph)*3,-22,-4);g.stroke();
    g.fillStyle=pc1;g.beginPath();g.ellipse(0,-16,17,7,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    poly(g,[10,-18,18,-28,26,-26,20,-14],pc1);
    disc(g,23,-24,1.4,'#c084fc',false);
    leg(-7,Math.PI,pc1);leg(12,0,pc1);
  } else if(mId==='griffon'){
    // GRIFO IMPERIAL DORADO
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,18,5,0,0,6.283);g.fill();
    const gc1='#e6b84a',gc2='#9a782a';
    lim(g,-9,-12,-9,-2,3.5,gc2);lim(g,9,-12,9,-2,3.5,'#b88a24');
    g.fillStyle=gc1;g.beginPath();g.ellipse(0,-16,16,8,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    const wFlap=Math.sin(t*7.5)*11;
    poly(g,[-5,-20,6,-36+wFlap,18,-20],'#f3d078');
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    poly(g,[10,-18,18,-28,26,-24,18,-15],gc1);
    poly(g,[24,-26,30,-22,23,-20],'#ffd700'); // pico
    disc(g,22,-24,1.4,'#1a1005',false);
    lim(g,-6,-12,-6,-2,3.5,gc2);lim(g,11,-12,11,-2,3.5,'#b88a24');
  } else if(mId==='phoenix'){
    // FÉNIX RENACIDO CELESTIAL
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,17,5,0,0,6.283);g.fill();
    const fc1='#ff5722',fc2='#ff9800';
    g.fillStyle=fc1;g.beginPath();g.ellipse(0,-17,15,7.5,0,0,6.283);g.fill();
    const wFlap=Math.sin(t*9)*13;
    poly(g,[-6,-20,8,-39+wFlap,20,-20],fc2);
    g.strokeStyle='#ffe600';g.lineWidth=1.2;g.stroke();
    poly(g,[10,-19,19,-30,27,-25,18,-16],fc1);
    poly(g,[25,-27,31,-23,24,-21],'#ffd700');
    disc(g,23,-25,1.5,'#fff',false);
    g.strokeStyle=fc2;g.lineWidth=2.5;
    g.beginPath();g.moveTo(-14,-16);g.quadraticCurveTo(-26,-22,-28,-10+Math.sin(ph)*3);g.stroke();
    lim(g,-7,-12,-7,-2,2.8,'#d84315');lim(g,8,-12,8,-2,2.8,'#d84315');
  } else if(mId==='bear'){
    // OSO COLOSAL ACORAZADO
    g.fillStyle='rgba(0,0,0,0.35)';g.beginPath();g.ellipse(0,1,20,6,0,0,6.283);g.fill();
    const bc1='#4a3020',bc2='#2e1c12';
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?5.5:0),l=Math.max(0,Math.cos(ph+s))*(mv?2.5:0);
      lim(g,x,-12,x+a,-5-l,5,col);lim(g,x+a,-5-l,x+a*1.2,-0.5-l*0.4,4.2,col);
      rr(g,x+a*1.2-3,-2-l*0.4,5.4,3,1.2,'#1a100a');
    };
    leg(-10,0,bc2);leg(10,Math.PI,bc2);
    g.fillStyle=bc1;g.beginPath();g.ellipse(0,-16,18,9.5,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1.2;g.stroke();
    // Placas de armadura con remaches
    rr(g,-8,-22,16,10,2,'#707884');
    disc(g,-5,-20,1,'#ffd700',false);disc(g,5,-20,1,'#ffd700',false);
    disc(g,-5,-14,1,'#ffd700',false);disc(g,5,-14,1,'#ffd700',false);
    // Cabeza masiva
    poly(g,[10,-18,17,-28,26,-24,20,-12],bc1);
    disc(g,22,-22,4.5,bc1);
    disc(g,16,-28,2.2,bc2); // oreja
    disc(g,23,-24,1.3,'#111',false); // ojo
    leg(-7,Math.PI,bc1);leg(12,0,bc1);
  } else if(mId==='steed'){
    // CORCEL DEL OCASO VIOLETA
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,19,5,0,0,6.283);g.fill();
    const sc1='#1e1628',sc2='#120c1a';
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?6:0),l=Math.max(0,Math.cos(ph+s))*(mv?3:0);
      lim(g,x,-13,x+a,-6-l,3.6,col);lim(g,x+a,-6-l,x+a*1.2,-0.5-l*0.4,3,col);
      rr(g,x+a*1.2-2,-2-l*0.4,4.4,2.6,1,'#a855f7');
    };
    leg(-11,0,sc2);leg(10,Math.PI,sc2);
    // Cola espectral violeta
    g.strokeStyle='#a855f7';g.lineWidth=3.8;g.beginPath();g.moveTo(-15,-20);g.quadraticCurveTo(-25,-14+Math.sin(ph)*2,-23,-3);g.stroke();
    g.fillStyle=sc1;g.beginPath();g.ellipse(0,-17,16,8,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1.1;g.stroke();
    // Armadura de placas del ocaso
    rr(g,-7,-25,14,5,2,'#4c1d95');
    // Crin brillante violeta
    g.fillStyle='#c084fc';g.beginPath();g.moveTo(15,-36);g.quadraticCurveTo(9,-30,10,-22);g.lineTo(13,-24);g.quadraticCurveTo(13,-30,17,-34);g.fill();
    poly(g,[10,-22,17,-34,23,-33,17,-18],sc1);
    poly(g,[16,-34,26,-34,31,-26,29,-23,22,-26],sc1);
    disc(g,28.5,-25,1.4,'#c084fc',false);
    leg(-8,Math.PI,sc1);leg(13,0,sc1);
  } else if(mId==='voidstalker'){
    // ACECHADOR DEL VACÍO
    g.fillStyle='rgba(0,0,0,0.35)';g.beginPath();g.ellipse(0,1,18,5,0,0,6.283);g.fill();
    const vc1='#0b0614',vg='#9333ea';
    g.fillStyle=vc1;g.beginPath();g.ellipse(0,-16,16,7,0,0,6.283);g.fill();g.strokeStyle='#7c3aed';g.lineWidth=1.2;g.stroke();
    const wFlap=Math.sin(t*8.5)*12;
    poly(g,[-5,-20,8,-38+wFlap,20,-20],vg);
    poly(g,[10,-18,20,-28,26,-22,18,-15],vc1);
    g.strokeStyle='#c084fc';g.lineWidth=2;g.beginPath();g.moveTo(18,-28);g.lineTo(13,-36);g.stroke();
    disc(g,22,-24,1.4,'#f43f5e',false);
    lim(g,-8,-12,-8,-2,3.2,'#1a0c20');lim(g,8,-12,8,-2,3.2,'#1a0c20');
  } else if(mId==='mech'){
    // ZANCUDO DE VAPOR ENANO
    g.fillStyle='rgba(0,0,0,0.3)';g.beginPath();g.ellipse(0,1,16,5,0,0,6.283);g.fill();
    const leg=(x,s)=>{
      const a=Math.sin(ph+s)*(mv?7:0);
      lim(g,x,-14,x+a,-6,3.5,'#6d5a42');lim(g,x+a,-6,x+a*1.1,-1,3,'#c89838');
    };
    leg(-7,0);leg(7,Math.PI);
    rr(g,-13,-24,26,12,5,'#a87a2a');
    rr(g,-10,-22,20,8,3,'#4a5568');
    disc(g,12,-24,5,'#c89838');disc(g,14,-25,1.6,'#38bdf8',false);
    g.fillStyle='#555';g.fillRect(-10,-32,4,8);
    if(Math.sin(t*10)>0){disc(g,-8,-35+Math.sin(t*12)*2,2.5,'rgba(220,235,245,0.6)',false)}
  } else if(mId==='unicorn'){
    // UNICORNIO ASTRAL
    g.fillStyle='rgba(0,0,0,0.28)';g.beginPath();g.ellipse(0,1,19,5,0,0,6.283);g.fill();
    const uc1='#e8f6ff',uc2='#b8dff8';
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?6.5:0),l=Math.max(0,Math.cos(ph+s))*(mv?3:0);
      lim(g,x,-13,x+a,-6-l,3.5,col);lim(g,x+a,-6-l,x+a*1.2,-0.5-l*0.4,2.8,col);
    };
    leg(-11,0,uc2);leg(10,Math.PI,uc2);
    g.strokeStyle='#7dd3fc';g.lineWidth=4;g.beginPath();g.moveTo(-15,-20);g.quadraticCurveTo(-24,-14+Math.sin(ph)*2,-22,-3);g.stroke();
    g.fillStyle=uc1;g.beginPath();g.ellipse(0,-17,16,8,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    poly(g,[10,-22,17,-34,23,-33,17,-18],uc1);
    poly(g,[16,-34,26,-34,31,-26,29,-23,22,-26],uc1);
    g.strokeStyle='#ffd700';g.lineWidth=2.4;g.beginPath();g.moveTo(23,-33);g.lineTo(31,-43);g.stroke();
    disc(g,27,-28,1.3,'#38bdf8',false);
    leg(-8,Math.PI,uc1);leg(13,0,uc1);
  } else if(mId==='wyvern_mount'){
    // DRACO DE OBSIDIANA
    g.fillStyle='rgba(0,0,0,0.34)';g.beginPath();g.ellipse(0,1,18,5,0,0,6.283);g.fill();
    const wc1='#2e1a47',wc2='#1b0f2e';
    g.fillStyle=wc1;g.beginPath();g.ellipse(0,-16,15,7,0,0,6.283);g.fill();g.strokeStyle='#9333ea';g.lineWidth=1;g.stroke();
    g.strokeStyle=wc2;g.lineWidth=4;g.beginPath();g.moveTo(-14,-15);g.quadraticCurveTo(-24,-12+Math.sin(ph)*3,-26,-18);g.stroke();
    const wFlap=Math.sin(t*8)*12;
    poly(g,[-4,-20,8,-37+wFlap,18,-20],'#7e22ce');
    poly(g,[10,-18,20,-28,26,-22,18,-15],wc1);
    disc(g,22,-24,1.5,'#f97316',false);
    lim(g,-8,-12,-8,-2,3,wc2);lim(g,8,-12,8,-2,3,wc2);
  } else {
    // CORCEL DE ALBA (BÁSICO)
    const c1='#8a5a32',c2='#5a3a1e';
    g.fillStyle='rgba(0,0,0,0.28)';g.beginPath();g.ellipse(0,1,19,5,0,0,6.283);g.fill();
    const leg=(x,s,col)=>{
      const a=Math.sin(ph+s)*(mv?6:0),l=Math.max(0,Math.cos(ph+s))*(mv?3:0);
      lim(g,x,-13,x+a,-6-l,3.6,col);lim(g,x+a,-6-l,x+a*1.2,-0.5-l*0.4,3,col);
      rr(g,x+a*1.2-2,-2-l*0.4,4.4,2.6,1,'#2a1c10');
    };
    leg(-11,0,c2);leg(10,Math.PI,c2);
    g.strokeStyle=OUT;g.lineWidth=5.2;g.beginPath();g.moveTo(-15,-20);g.quadraticCurveTo(-24,-14+Math.sin(ph)*2,-22,-3);g.stroke();
    g.strokeStyle='#2a1c10';g.lineWidth=3.4;g.stroke();
    g.fillStyle=c1;g.beginPath();g.ellipse(0,-17,16,8,0,0,6.283);g.fill();g.strokeStyle=OUT;g.lineWidth=1.1;g.stroke();
    g.fillStyle='rgba(255,230,190,0.22)';g.beginPath();g.ellipse(-1,-20,11,3.4,0,0,6.283);g.fill();
    poly(g,[10,-22,17,-34,23,-33,17,-18],c1);
    poly(g,[16,-34,26,-34,31,-26,29,-23,22,-26],c1);
    disc(g,28.5,-25,1.4,'#1a1008',false);
    g.fillStyle='#2a1c10';g.beginPath();g.moveTo(15,-36);g.quadraticCurveTo(9,-30,10,-22);g.lineTo(13,-24);g.quadraticCurveTo(13,-30,17,-34);g.fill();
    poly(g,[18,-34,19,-39,21.5,-34],c1);
    disc(g,22,-31.5,1.1,'#1a1008',false);
    leg(-8,Math.PI,c1);leg(13,0,c1);
    rr(g,-7,-26,14,5,2,'#7a2a22');rr(g,-8,-22,16,2.4,1,'#d9b44a',false);
  }
}
const drawHorse=(g,t,mv,fast)=>drawMount(g,t,mv,fast,(P&&(P.mount||P.mountType))||'horse');

/* ---------- Dibujado de Armas Detalladas ---------- */
function weaponDraw(g,hx,hy,wa,L,bowFix){
  const w=L.weapon;if(!w)return;
  g.save();g.translate(hx,hy);g.rotate(bowFix?0:Math.PI/2-wa);
  g.lineCap='round';
  const bl=L.blade||'#e2e8f0',trim=L.trim||'#d9a73a';
  const isDK=L.cls==='dk'||(L.blade&&L.blade==='#00f0ff')||(L.trim==='cyan');
  const isShaman=L.cls==='shaman'||(L.orb&&L.orb==='#38bdf8');
  
  if(w==='sword'){
    const len=22;
    // empuñadura y pomo
    rr(g,-5,-1.6,6.5,3.2,1,'#4a3018');
    disc(g,-5,0,2.2,trim);
    // gavilanes de la guarda
    rr(g,1.5,-5.5,3,11,1.2,trim);
    disc(g,3,0,1.8,isDK?'#38bdf8':isShaman?'#f59e0b':'#d43a2a',false); // gema central
    // hoja de acero con filo y brillo
    poly(g,[4,-2.2,4+len,-1.6,6+len,0,4+len,1.6,4,2.2],bl);
    g.strokeStyle='rgba(255,255,255,0.85)';g.lineWidth=0.8;g.beginPath();g.moveTo(5,-0.5);g.lineTo(4+len,-0.2);g.stroke();
    // Runas para Caballero de la Muerte o armas épicas
    if(isDK){
      g.save();g.globalCompositeOperation='lighter';
      g.strokeStyle='#38bdf8';g.lineWidth=1.5;
      g.beginPath();g.moveTo(7,0);g.lineTo(4+len,0);g.stroke();
      for(let r=0;r<3;r++){
        disc(g,8+r*6,0,1.2,'#e0f2fe',false);
      }
      g.restore();
    }else if(isShaman){
      g.save();g.globalCompositeOperation='lighter';
      g.strokeStyle='#60a5fa';g.lineWidth=1.2;
      g.beginPath();g.moveTo(6,-1);g.lineTo(12,1);g.lineTo(18,-1);g.lineTo(4+len,0);g.stroke();
      g.restore();
    }else if(L.rarity>=2||L.aura){
      g.strokeStyle=L.aura||'rgba(140,200,255,0.7)';g.lineWidth=1.6;
      g.beginPath();g.moveTo(6,0);g.lineTo(4+len,0);g.stroke();
    }
  }else if(w==='dagger'){
    const len=13;
    rr(g,-4,-1.3,5,2.6,1,'#2c1f14');
    rr(g,1,-3.5,2.4,7,1,trim);
    poly(g,[3,-1.6,6,-2.4,10,-1.2,3+len,0,10,1.2,6,2.4,3,1.6],bl);
    g.strokeStyle='#ffffff';g.lineWidth=0.6;g.beginPath();g.moveTo(4,0);g.lineTo(2+len,0);g.stroke();
    if(L.rarity>=2||L.aura){
      g.strokeStyle=L.aura||'#4ade80';g.lineWidth=1.2;
      g.beginPath();g.moveTo(5,0);g.lineTo(2+len,0);g.stroke();
    }
  }else if(w==='club'||w==='hammer'){
    rr(g,-4,-1.6,20,3.2,1,'#5a3a1e');
    rr(g,12,-7,10,14,2,'#7a8292');
    rr(g,13,-6,3,12,1,trim,false);
    g.fillStyle='#e8e0c8';disc(g,17,0,1.8,isShaman?'#f59e0b':'#e8e0c8',false); // runa sagrada o elemental
    if(isShaman){
      g.strokeStyle='#38bdf8';g.lineWidth=1.4;
      g.beginPath();g.arc(17,0,4,0,6.283);g.stroke();
    }
  }else if(w==='axe'){
    rr(g,-4,-1.5,22,3,1,'#5a3a1e');
    poly(g,[12,-1.8,14,-11,22,-9,23,0,22,9,14,11,12,1.8],bl);
    g.strokeStyle='#fff';g.lineWidth=0.9;g.beginPath();g.moveTo(21,-8);g.quadraticCurveTo(23,0,21,8);g.stroke();
    disc(g,15,0,2.2,trim);
    if(isDK){
      g.strokeStyle='#38bdf8';g.lineWidth=1.4;g.beginPath();g.moveTo(17,-6);g.lineTo(21,0);g.lineTo(17,6);g.stroke();
    }
  }else if(w==='staff'){
    lim(g,-10,0,24,0,3,'#5a3e24');
    rr(g,19,-4,5,8,1.5,trim);
    const oc=L.orb||(isShaman?'#38bdf8':isDK?'#00f0ff':'#b68cff');
    g.save();g.globalCompositeOperation='lighter';
    const gr=g.createRadialGradient(27,0,0,27,0,12);gr.addColorStop(0,rgba(oc,0.85));gr.addColorStop(1,rgba(oc,0));
    g.fillStyle=gr;g.fillRect(14,-13,26,26);g.restore();
    disc(g,27,0,4.2,oc);disc(g,26,-1,1.5,'#ffffff',false);
    g.strokeStyle=trim;g.lineWidth=1.5;g.beginPath();g.arc(26,0,6.5,-Math.PI*0.6,Math.PI*0.6);g.stroke();
    // Elementos orbitales para chamán
    if(isShaman){
      disc(g,20,-6,1.4,'#ef4444',false); // fuego
      disc(g,34,-6,1.4,'#3b82f6',false); // agua
      disc(g,27,7,1.4,'#eab308',false); // rayo
    }
  }else if(w==='bow'){
    g.strokeStyle=OUT;g.lineWidth=4;g.beginPath();g.moveTo(1,-15);g.quadraticCurveTo(11,0,1,15);g.stroke();
    g.strokeStyle='#7c4c22';g.lineWidth=2.4;g.stroke();
    disc(g,1,-15,1.6,trim);disc(g,1,15,1.6,trim);
    g.strokeStyle='rgba(255,255,240,0.85)';g.lineWidth=0.8;g.beginPath();g.moveTo(1,-15);g.lineTo(1,15);g.stroke();
    g.strokeStyle='#d8ceb4';g.lineWidth=1.2;g.beginPath();g.moveTo(-4,0);g.lineTo(12,0);g.stroke();
    poly(g,[11,-2,15,0,11,2],'#b8bec8',false);
  }else if(w==='spear'){
    lim(g,-14,0,26,0,2.8,'#5a3a1e');
    poly(g,[18,-3.5,30,0,18,3.5],bl);
    rr(g,16,-2,3,4,1,trim);
    poly(g,[15,-2,11,-7,17,-4],'#d9382a',false);
  }
  g.restore();
}

/* ---------- Peinados Detallados (11 Estilos) ---------- */
function hairDraw(g,L,hy){
  const hc=L.hair;if(!hc)return;
  const hs=L.hairStyle===undefined?1:L.hairStyle,dk=tint(hc,-0.3),lt=tint(hc,0.32);
  if(hs===0)return; // Calvo

  if(hs===1){ // Corto estilizado con flequillo lacio
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-0.5,7.2,Math.PI*1.02,Math.PI*1.98);
    g.lineTo(6.5,hy-2.5);g.quadraticCurveTo(2,hy-5,-1,hy-1.5);g.quadraticCurveTo(-4,hy-2,-6.8,hy);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
    // mechón de brillo
    g.strokeStyle=lt;g.lineWidth=1.2;g.beginPath();g.arc(0,hy-3,5,Math.PI*1.2,Math.PI*1.65);g.stroke();
    // patilla
    poly(g,[-6.8,hy-1,-8.5,hy+3,-5.2,hy+1],hc);
  }else if(hs===2){ // Melena larga sedosa
    poly(g,[-7,hy-1,-10,hy+13,-4,hy+15,-1,hy+4],dk);
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-0.5,7.2,Math.PI*1.02,Math.PI*1.98);
    g.lineTo(7,hy+6);g.quadraticCurveTo(4,hy+2,2,hy-1);g.quadraticCurveTo(-3,hy+2,-6.8,hy+7);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
    g.strokeStyle=lt;g.lineWidth=1;g.beginPath();g.moveTo(-4,hy+1);g.lineTo(-6,hy+10);g.stroke();
  }else if(hs===3){ // Tupé noble / caballero
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-1,7,Math.PI*0.95,Math.PI*1.95);
    g.quadraticCurveTo(4,hy-10,0,hy-12);g.quadraticCurveTo(-5,hy-8,-6.8,hy-2);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
    g.fillStyle=lt;g.beginPath();g.ellipse(0,hy-6,4,2,0.2,0,6.283);g.fill();
  }else if(hs===4){ // Cresta gladiador / mohicano
    g.fillStyle=dk;g.beginPath();g.arc(0,hy-0.5,6.6,Math.PI*1.1,Math.PI*1.9);g.lineTo(5,hy-3.4);g.lineTo(-5,hy-3.4);g.closePath();g.fill();
    poly(g,[-6,hy-4,-4.4,hy-13,-1.6,hy-7,0.6,hy-15,3,hy-7,5.2,hy-12,6.4,hy-3.4],hc);
    g.strokeStyle=OUT;g.lineWidth=0.8;g.stroke();
  }else if(hs===5){ // Coleta samurái / guerrero
    g.strokeStyle=OUT;g.lineWidth=4.8;g.beginPath();g.moveTo(-5,hy-3);g.quadraticCurveTo(-14,hy+1,-11,hy+11);g.stroke();
    g.strokeStyle=dk;g.lineWidth=3.2;g.stroke();
    disc(g,-6,hy-2,2,'#d9a73a'); // lazo dorado
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-0.5,7,Math.PI*1.02,Math.PI*1.98);g.lineTo(6.5,hy-2);g.lineTo(-6.5,hy-2);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
  }else if(hs===6){ // Puntas manga / anime
    poly(g,[-7,hy-3,-10,hy-9,-4,hy-7],hc);
    poly(g,[-4,hy-7,-2,hy-15,2,hy-7],hc);
    poly(g,[1,hy-7,6,hy-14,7,hy-4],hc);
    poly(g,[5,hy-4,9,hy-8,8,hy-1],hc);
    poly(g,[-7,hy-1,-11,hy+3,-6,hy+2],hc);
    g.fillStyle=lt;disc(g,0,hy-6,2,lt,false);
  }else if(hs===7){ // Coletas gemelas (Twin Tails)
    poly(g,[-6,hy-2,-12,hy+5,-7,hy+12,-5,hy+4],dk);
    poly(g,[6,hy-2,12,hy+5,7,hy+12,5,hy+4],dk);
    disc(g,-7,hy+1,1.8,'#ff6888');disc(g,7,hy+1,1.8,'#ff6888'); // lazos rosas
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-0.5,7,Math.PI*1.02,Math.PI*1.98);g.lineTo(6,hy-1);g.lineTo(-6,hy-1);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
  }else if(hs===8){ // Trenzas nórdicas
    poly(g,[-6,hy-1,-9,hy+10,-7,hy+14,-4,hy+8],dk);
    poly(g,[5,hy-1,8,hy+10,6,hy+14,3,hy+8],dk);
    disc(g,-7,hy+12,1.6,'#d9a73a');disc(g,6,hy+12,1.6,'#d9a73a'); // cuentas
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-0.5,7,Math.PI*1.02,Math.PI*1.98);g.lineTo(6.5,hy-2);g.lineTo(-6.5,hy-2);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
  }else if(hs===9){ // Ondulado salvaje
    poly(g,[-7,hy-2,-12,hy+8,-6,hy+13,-2,hy+6],dk);
    poly(g,[6,hy-2,11,hy+7,5,hy+13,1,hy+5],dk);
    g.fillStyle=hc;g.beginPath();g.arc(0,hy-0.5,7.3,Math.PI*1.0,Math.PI*2.0);
    g.quadraticCurveTo(4,hy-5,0,hy-2);g.quadraticCurveTo(-4,hy-4,-7,hy);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
  }else if(hs===10){ // Rizo noble / Afro corto
    g.fillStyle=dk;g.beginPath();g.arc(0,hy-1,8.5,Math.PI*0.9,Math.PI*2.1);g.closePath();g.fill();
    g.fillStyle=hc;for(let a=0;a<6;a++){disc(g,-5+a*2,hy-7+(a%2)*2,2.8,hc,false)}
    g.strokeStyle=OUT;g.lineWidth=0.9;g.stroke();
  }
}

/* ---------- Cascos, Gorros y Coronas Visibles ---------- */
function hatDraw(g,L,hy){
  const h=L.hat,tp=L.hatType;if(!h||!tp)return;
  const trim=L.trim||'#d9a73a';
  
  if(tp==='helm'){
    // Gran Yelmo de Caballero con visera y cresta
    g.fillStyle=h;g.beginPath();g.arc(0,hy-0.5,7.6,Math.PI,0);g.lineTo(7.6,hy+2.5);g.lineTo(-7.6,hy+2.5);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    // cresta superior
    poly(g,[-2,hy-8,0,hy-13,2,hy-8,1,hy],trim);
    // visera metálica con ranura de visión resplandeciente
    g.fillStyle='#120f0c';g.fillRect(1,hy-1.5,6,2.2);
    disc(g,3,hy-0.4,0.9,'#7fe0ff',false); // resplandor ocular
    g.fillStyle=trim;g.fillRect(-7.6,hy+1,15.2,1.6);
  }else if(tp==='crown'){
    // Corona de la realeza con gemas engarzadas
    g.fillStyle='#ffd700';
    poly(g,[-7.5,hy-3,-8,hy-12,-4,hy-7,0,hy-14,4,hy-7,8,hy-12,7.5,hy-3],'#ffd700');
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    disc(g,0,hy-7,1.6,'#ff3b30',false); // rubí central
    disc(g,-5,hy-6,1.2,'#007aff',false); // zafiro
    disc(g,5,hy-6,1.2,'#34c759',false); // esmeralda
    g.fillStyle=trim;g.fillRect(-7.5,hy-3,15,1.5);
  }else if(tp==='pointy'){
    // Sombrero de archimago
    poly(g,[-10,hy-3,10,hy-3,3,hy-9,6,hy-23,-2,hy-18,-5,hy-9],h);
    g.fillStyle=trim;g.fillRect(-9,hy-4.5,18,2.4);
    disc(g,0,hy-3.5,1.8,'#7fe8ff',false); // hebilla mágica
    g.beginPath();g.ellipse(0,hy-3,11.5,2.8,0,0,6.283);g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
  }else if(tp==='hood'){
    // Capucha misteriosa de pícaro / sombra
    g.fillStyle=h;g.beginPath();g.arc(-0.5,hy,8.6,Math.PI*0.85,Math.PI*2.08);g.lineTo(6.5,hy+3.5);g.quadraticCurveTo(-3,hy+7,-9,hy+5.5);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    // sombra profunda en la mirada
    g.fillStyle='rgba(5,5,10,0.65)';g.beginPath();g.ellipse(2.5,hy+0.6,5,5.2,0,0,6.283);g.fill();
    g.strokeStyle=trim;g.lineWidth=0.8;g.beginPath();g.moveTo(-8.5,hy+4);g.lineTo(6,hy+3);g.stroke();
  }else if(tp==='horns'){
    // Cuernos ancestrales de señor de la guerra
    g.fillStyle=h;g.beginPath();g.arc(0,hy-0.5,7.6,Math.PI*1.02,Math.PI*1.98);g.lineTo(7.4,hy+1.5);g.lineTo(-7.4,hy+1.5);g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    const hornc='#ece4d0';
    poly(g,[-6.5,hy-3,-13,hy-7,-14,hy-14,-9,hy-8,-4.5,hy-6],hornc);
    poly(g,[6.5,hy-3,13,hy-7,14,hy-14,9,hy-8,4.5,hy-6],hornc);
    g.strokeStyle='#7a5a3a';g.lineWidth=0.8;g.beginPath();g.moveTo(-11,hy-10);g.lineTo(-7,hy-7);g.moveTo(11,hy-10);g.lineTo(7,hy-7);g.stroke();
  }else if(tp==='bandana'){
    g.fillStyle=h;g.beginPath();g.arc(0,hy-0.5,7.4,Math.PI*1.03,Math.PI*1.97);g.lineTo(7,hy-2);g.lineTo(-7,hy-2);g.closePath();g.fill();
    poly(g,[-6.5,hy-2,-13,hy+1,-10,hy+4,-5,hy],h);
  }else if(tp==='circlet'){
    // Diadema élfica
    g.strokeStyle=trim;g.lineWidth=1.8;g.beginPath();g.arc(0,hy-0.5,7.2,Math.PI*1.05,Math.PI*1.95);g.stroke();
    disc(g,4,hy-2.5,1.8,'#7fe0ff');disc(g,4,hy-2.5,0.8,'#fff',false);
  }
}

/* ---------- Humanoides: Jugador, NPCs y Enemigos ---------- */
/* o: {dir,t,moving,scale,sw (ataque),cast,mounted,fast,rollA,dead,noAura} */
function drawHuman(g,x,y,L,o){
  o=o||{};
  const sc=o.scale||1,dir=o.dir||1,t=o.t||0,mv=!!o.moving,ph=mv?t*(o.fast?13:9):0,mounted=!!o.mounted;
  g.save();g.translate(x,y);g.scale(sc*dir,sc);
  if(o.rollA){g.translate(0,-10);g.rotate(o.rollA);g.translate(0,10)}
  if(o.dance>0){
    const da=Math.sin(t*14)*0.22;
    g.rotate(da);
    g.translate(Math.sin(t*10)*4,Math.abs(Math.sin(t*14))*-5);
  }
  const isDK=L.cls==='dk'||(L.blade&&L.blade==='#00f0ff')||(L.trim==='cyan');
  const isShaman=L.cls==='shaman'||(L.orb&&L.orb==='#38bdf8');

  if(mounted){drawMount(g,t,mv,o.fast,o.mountType||(P&&(P.mountType||P.mount))||'horse');g.translate(0,-12)}
  else{
    g.fillStyle='rgba(0,0,0,0.34)';g.beginPath();g.ellipse(0,1.5,11.5,3.8,0,0,6.283);g.fill();
    g.fillStyle='rgba(0,0,0,0.16)';g.beginPath();g.ellipse(0,1.5,14.5,4.8,0,0,6.283);g.fill();
    if(isDK){
      g.save();g.globalCompositeOperation='lighter';
      g.fillStyle='rgba(56,189,248,0.28)';g.beginPath();g.ellipse(0,1,16,5.5,0,0,6.283);g.fill();
      g.restore();
    }
  }
  const breathe=mv?0:Math.sin(t*3.2)*0.75;
  const bob=mounted?(mv?Math.sin(ph*1.2)*-1.4:Math.sin(t*2.4)*-0.4):(mv?-Math.abs(Math.sin(ph))*2.0:Math.sin(t*2.2)*-0.6);
  const lean=mv?(o.fast?0.12:0.065):(o.cast?-0.04:0);
  g.translate(0,bob);
  if(lean)g.rotate(lean);

  const body=L.body||'#6b7280',trim=L.trim||'#d9a73a',legc=L.legs||'#374151',skin=L.skin||'#e8c09a';
  const boot=L.bootColor||tint(legc,-0.35),sw=o.sw||0;

  // Aura mágica / divina por conjunto o rareza alta
  if((L.aura||isDK||isShaman)&&!o.noAura){
    g.save();g.globalCompositeOperation='lighter';
    const ac=isDK?'#38bdf8':isShaman?'#f59e0b':(L.aura||'#ffd700');
    const gr=g.createRadialGradient(0,-18,4,0,-18,28);
    gr.addColorStop(0,'rgba(255,255,255,0.18)');gr.addColorStop(0.7,rgba(ac,0.3));gr.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gr;g.fillRect(-28,-46,56,56);
    // partículas de aura flotantes
    if(isShaman){
      const ang=t*2.8;
      disc(g,Math.cos(ang)*18,-20+Math.sin(ang)*6,2.2,'#ef4444',false);
      disc(g,Math.cos(ang+2.09)*18,-20+Math.sin(ang+2.09)*6,2.2,'#3b82f6',false);
      disc(g,Math.cos(ang+4.18)*18,-20+Math.sin(ang+4.18)*6,2.2,'#eab308',false);
    }else if(isDK){
      const ang=-t*2.2;
      for(let r=0;r<3;r++){
        const ra=ang+r*2.09;
        disc(g,Math.cos(ra)*17,-22+Math.sin(ra)*5,1.8,'#38bdf8',false);
      }
    }else{
      const aSin=Math.sin(t*4)*5;
      disc(g,-10+aSin,-26,1.4,ac,false);disc(g,8-aSin,-22,1.2,ac,false);
    }
    g.restore();
  }

  // 1. Capa trasera con física de viento y oleaje
  if(L.cape){
    const wind=o.fast?12:(mv?8:3);
    const fl=mv?Math.sin(ph*0.8)*4.5:Math.sin(t*2.5)*2.4;
    const fl2=mv?Math.cos(ph*0.8)*3.0:Math.cos(t*2.1)*1.8;
    g.fillStyle=L.cape;
    g.beginPath();
    g.moveTo(-4,-27+breathe*0.4);
    g.lineTo(4,-27+breathe*0.4);
    g.quadraticCurveTo(2-wind*0.4,-14,3-wind+fl,-3);
    g.quadraticCurveTo(-4-wind+fl2,-1.5,-10-wind*0.8+fl,-3);
    g.quadraticCurveTo(-7-wind*0.3,-15,-4,-27+breathe*0.4);
    g.closePath();g.fill();
    g.strokeStyle=OUT;g.lineWidth=1;g.stroke();
    g.fillStyle='rgba(0,0,0,0.22)';g.beginPath();g.moveTo(-4,-26);g.lineTo(-1,-26);g.lineTo(-4-wind*0.5+fl*0.6,-4);g.lineTo(-8-wind*0.6+fl,-3.5);g.closePath();g.fill();
    g.strokeStyle=trim;g.lineWidth=0.9;g.beginPath();g.moveTo(-9-wind*0.8+fl,-3.2);g.lineTo(2.5-wind+fl,-3.2);g.stroke();
  }

  // 2. Brazo trasero y escudo
  const bs=mv&&!sw?Math.sin(ph+Math.PI)*0.55:0;
  const backA=-0.2+bs,bshx=-5,bshy=-24+breathe*0.4;
  lim(g,bshx,bshy,bshx+10*Math.sin(backA),bshy+10*Math.cos(backA),4.4,skin);
  const bhx=bshx+10*Math.sin(backA),bhy=bshy+10*Math.cos(backA);
  // guantelete trasero
  if(L.glove){disc(g,bhx,bhy,2.4,L.glove)}

  if(L.shield){
    poly(g,[bhx-6,bhy-9,bhx+8,bhy-9,bhx+6,bhy+6,bhx,bhy+11,bhx-6,bhy+6],L.trim||'#c5a038');
    poly(g,[bhx-4,bhy-7,bhx+6,bhy-7,bhx+4,bhy+4,bhx,bhy+8,bhx-4,bhy+4],body,false);
    disc(g,bhx+1,bhy-1,2.5,'#ffd700');disc(g,bhx+1,bhy-1,1.2,'#ff3a2a',false);
  }

  // 3. Piernas y Grebas
  if(mounted){
    lim(g,-3,-14,-9,-7,5,legc);lim(g,-9,-7,-7,-1,4.4,boot);
    lim(g,3,-14,9,-7,5.4,tint(legc,0.08));lim(g,9,-7,8,-1,4.6,boot);
  }else{
    const s1=mv?Math.sin(ph)*5.5:0,s2=-s1,l1=mv?Math.max(0,Math.cos(ph))*2.6:0,l2=mv?Math.max(0,-Math.cos(ph))*2.6:0;
    lim(g,-3,-14,-3+s2,-3-l2,5,legc);rr(g,-3+s2-3,-3.4-l2,6.8,3.6,1.4,boot);
    lim(g,3,-14,3+s1,-3-l1,5.4,tint(legc,0.08));
    disc(g,3+s1*0.5,-8-l1*0.5,2.4,trim);
    rr(g,3+s1-3,-3.4-l1,7.2,3.8,1.4,boot);
    g.fillStyle=trim;g.fillRect(3+s1+1,-3.4-l1+1,2.2,2);
  }

  // 4. Torso y Coraza con respiración
  const bw=L.belly?10.5:7.6;
  rr(g,-bw,-28+breathe*0.5,bw*2,15+breathe*0.4,4,body);
  g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(-bw+1.2,-27.5+breathe*0.5,bw*1.2,3.2);
  g.fillStyle='rgba(0,0,0,0.18)';g.fillRect(-bw+1,-16.5,bw*2-2,2);
  g.fillStyle='#3a2414';g.fillRect(-bw,-16,bw*2,3);
  rr(g,-2.5,-16.5,5,4,1,trim);
  disc(g,0,-14.5,1,'#ff3b30',false);

  // hombreras / pauldrons
  if(L.pads){
    disc(g,-bw+1,-26+breathe*0.6,4.6,L.pads);disc(g,-bw+1,-26+breathe*0.6,2.2,trim,false);
    disc(g,bw-1,-26+breathe*0.6,4.6,L.pads);disc(g,bw-1,-26+breathe*0.6,2.2,trim,false);
  }

  // 5. Cabeza y Rostro Expresivo con parpadeo
  const hy=-33.5+breathe*0.7;
  if(L.ears){poly(g,[-5.5,hy-1,-12,hy-5,-6.5,hy+3],skin);poly(g,[5,hy-1,10,hy-5,6,hy+3],skin)}
  else{disc(g,-6,hy,2,skin,false);disc(g,6,hy,2,skin,false)}
  
  disc(g,0,hy,6.8,skin);
  g.fillStyle='rgba(255,255,255,0.22)';g.beginPath();g.ellipse(-1.8,hy-2.4,3.4,2,0,0,6.283);g.fill();

  // Rostro / Ojos
  if(L.skel){
    g.fillStyle='#120f0c';disc(g,2,hy-0.6,2,'#120f0c',false);disc(g,5.4,hy-0.6,1.8,'#120f0c',false);
    disc(g,2.2,hy-0.6,1,isDK?'#38bdf8':(L.eye||'#ff3333'),false);disc(g,5.5,hy-0.6,1,isDK?'#38bdf8':(L.eye||'#ff3333'),false);
    g.fillStyle='#120f0c';for(let k=0;k<4;k++)g.fillRect(1.5+k*1.6,hy+3.4,0.7,2);
  }else{
    const ec=isDK?'#38bdf8':(L.eye||'#2563eb');
    g.fillStyle='rgba(255,120,120,0.24)';
    g.beginPath();g.ellipse(1.5,hy+1.8,2,1.2,0,0,6.283);g.ellipse(6.2,hy+1.8,2,1.2,0,0,6.283);g.fill();

    const isBlink=!mv&&(Math.floor(t*1.6)%6===0&&(t*1.6)%1<0.18);
    if(isBlink){
      g.strokeStyle='#181008';g.lineWidth=1.2;
      g.beginPath();g.moveTo(1.0,hy-0.3);g.lineTo(3.4,hy-0.3);g.moveTo(4.6,hy-0.3);g.lineTo(7.0,hy-0.3);g.stroke();
    }else{
      disc(g,2.2,hy-0.4,1.4,'#ffffff',false);disc(g,5.6,hy-0.4,1.4,'#ffffff',false);
      disc(g,2.4,hy-0.3,1.1,ec,false);disc(g,5.8,hy-0.3,1.1,ec,false);
      disc(g,2.5,hy-0.2,0.6,'#09090b',false);disc(g,5.9,hy-0.2,0.6,'#09090b',false);
      disc(g,2.0,hy-0.7,0.45,'#ffffff',false);disc(g,5.4,hy-0.7,0.45,'#ffffff',false);
      disc(g,2.8,hy,0.25,'#ffffff',false);disc(g,6.2,hy,0.25,'#ffffff',false);
    }

    // pestañas / delineado superior
    g.strokeStyle='#181008';g.lineWidth=0.8;
    g.beginPath();g.moveTo(0.9,hy-1.2);g.quadraticCurveTo(2.3,hy-1.9,3.6,hy-0.9);g.stroke();
    g.beginPath();g.moveTo(4.4,hy-1.2);g.quadraticCurveTo(5.7,hy-1.9,7.0,hy-0.9);g.stroke();

    // cejas expresivas
    g.strokeStyle=L.hair?tint(L.hair,-0.2):'#3a2010';g.lineWidth=0.9;
    g.beginPath();g.moveTo(1.2,hy-2.4);g.lineTo(3.4,hy-2.1);g.moveTo(4.6,hy-2.1);g.lineTo(6.8,hy-2.4);g.stroke();

    // boca con linda sonrisa / determinación
    g.strokeStyle='rgba(140,50,40,0.85)';g.lineWidth=0.8;
    g.beginPath();g.moveTo(3.2,hy+3.2);g.quadraticCurveTo(4.4,hy+4.0,5.6,hy+3.2);g.stroke();
  }

  // barba si aplica
  if(L.beard){
    const bd=[0,3,6.5,10][L.beardLen===undefined?2:L.beardLen];
    g.fillStyle=L.beard;g.beginPath();g.moveTo(-5,hy+1.4);g.quadraticCurveTo(0,hy+1.4+bd*2,6.2,hy+1.4);g.quadraticCurveTo(1,hy+3.6,-5,hy+1.4);g.fill();
    g.strokeStyle=OUT;g.lineWidth=0.8;g.stroke();
  }

  // marcas / cicatrices / runas
  if(L.mark===1){
    // cicatriz heroica
    g.strokeStyle='rgba(180,40,40,0.85)';g.lineWidth=0.9;g.beginPath();g.moveTo(6.4,hy-3.4);g.lineTo(4.6,hy+2.8);g.stroke();
  }else if(L.mark===2){
    // runa arcana dorada
    g.strokeStyle=trim;g.lineWidth=1.2;
    g.beginPath();g.moveTo(3.8,hy-4);g.lineTo(3.8,hy-1.5);g.moveTo(2.6,hy-2.8);g.lineTo(5.0,hy-2.8);g.stroke();
  }

  // colmillos de orco si aplica
  if(L.belly){
    g.fillStyle='#fefae0';g.fillRect(3.2,hy+2.8,1.2,2.4);g.fillRect(5.8,hy+2.8,1.2,2.4);
  }

  // 6. Peinado y Casco
  hairDraw(g,L,hy);
  hatDraw(g,L,hy);

  // 7. Brazo delantero y Arma
  const shx=5,shy=-24;
  let a;
  if(o.cast)a=2.5+Math.sin(t*14)*0.12;
  else if(sw>0)a=2.9-(1-sw)*2.6;
  else a=0.45+(mv?Math.sin(ph)*0.55:Math.sin(t*2)*0.04);
  const fx=shx+10.5*Math.sin(a),fy=shy+10.5*Math.cos(a);

  // brazo delantero
  lim(g,shx,shy,fx,fy,4.8,skin);
  if(L.glove){disc(g,fx,fy,2.6,L.glove)} // guantelete delantero

  const wp=L.weapon;
  if(wp==='bow'){
    lim(g,shx,shy,shx+9,shy+3+(o.cast||sw?-2:0),4.6,skin);
    weaponDraw(g,shx+10,shy+3,0,L,true);
  }else{
    if(wp){
      const wa=o.cast?a+1.7:a+(sw>0?1.15:1.9);
      weaponDraw(g,fx,fy,wa,L,false);
      // arco de corte luminoso con estela al atacar
      if(sw>0.04&&(wp==='sword'||wp==='axe'||wp==='club'||wp==='hammer'||wp==='dagger'||wp==='spear')){
        g.save();g.globalCompositeOperation='lighter';
        const trailCol=isDK?'rgba(56,189,248,0.7)':isShaman?'rgba(245,158,11,0.7)':(L.blade?rgba(L.blade,0.65):'rgba(255,255,255,0.7)');
        g.strokeStyle=trailCol;g.lineWidth=3.6*(sw/0.28);
        g.beginPath();g.arc(fx-2,fy-3,28,-0.7-(1-sw)*1.4,1.1-(1-sw)*1.4);g.stroke();
        g.restore();
      }
    }
    if(o.cast||!wp)disc(g,fx,fy,2.5,skin);
  }

  g.restore();
}
