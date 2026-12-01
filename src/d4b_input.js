
/* =====================================================================
   Entrada, guardado, pantalla de inicio y arranque
   ===================================================================== */
function syncToggles(){
  const set=(id,v)=>$(id).setAttribute('aria-pressed',v?'true':'false');
  set('tgLoot',G.autoLoot);set('tgSound',G.sfxOn);set('tgRun',G.sprintToggle);set('tgShake',!G.shakeOff);
}

/* ---------- Eventos de paneles ---------- */
function bindPanels(){
  document.addEventListener('click',e=>{
    const c=e.target.closest('[data-close]');if(c){closePanel(c.getAttribute('data-close'))}
    const b=e.target.closest('button');if(b&&b.id!=='chatIn')b.blur();
  });
  if($('invGrid')){
    $('invGrid').addEventListener('click',e=>{
      const b=e.target.closest('[data-i]');if(!b)return;
      const idx=+b.dataset.i;
      if($('pBank')&&!$('pBank').hidden){
        if(typeof bankTab!=='undefined'&&bankTab==='personal')bankDepositItem(idx);
        else guildBankDepositItem(idx);
        hideTip();return;
      }
      if(typeof TRADE_SESSION!=='undefined'&&TRADE_SESSION&&$('pTrade')&&!$('pTrade').hidden){
        const it=P.inv[idx];
        if(it&&typeof tradeAddItem==='function')tradeAddItem(it);
        hideTip();return;
      }
      useInv(idx);hideTip();
    });
    $('invGrid').addEventListener('dragstart',e=>{
      const b=e.target.closest('[data-i]');if(!b)return;
      const idx=+b.dataset.i;
      const it=P.inv[idx];
      if(it&&it.key){
        e.dataTransfer.setData('text/plain','item:'+it.key);
      }
    });
  }
  if($('bagSlotsRow'))$('bagSlotsRow').addEventListener('click',e=>{
    const b=e.target.closest('[data-bag-idx]');
    if(b&&b.classList.contains('equipped')){unequipBag(+b.dataset.bagIdx);hideTip()}
  });
  const onEqClick=e=>{const b=e.target.closest('[data-i]');if(b){unequip(b.dataset.i);hideTip()}};
  if($('eqGrid'))$('eqGrid').addEventListener('click',onEqClick);
  if($('eqLeft'))$('eqLeft').addEventListener('click',onEqClick);
  if($('eqRight'))$('eqRight').addEventListener('click',onEqClick);
  if($('btnSort'))$('btnSort').onclick=sortInv;
  if($('btnJunk'))$('btnJunk').onclick=sellJunk;
  const bDepGold=$('btnBankDepGold');
  if(bDepGold)bDepGold.onclick=()=>{
    const amt=prompt('¿Cuánto oro deseas depositar en '+(typeof bankTab!=='undefined'&&bankTab==='guild'?'la hermandad':'tu banco')+'?',String(P.gold));
    if(amt){
      if(typeof bankTab!=='undefined'&&bankTab==='guild')guildBankDepositGold(+amt);
      else bankDepositGold(+amt);
    }
  };
  const bWithGold=$('btnBankWithGold')||$('btnBankWdGold');
  if(bWithGold)bWithGold.onclick=()=>{
    const curBank=(typeof bankTab!=='undefined'&&bankTab==='guild')?(GUILD_BANK.gold||0):(P.bankGold||0);
    const amt=prompt('¿Cuánto oro deseas retirar de '+(typeof bankTab!=='undefined'&&bankTab==='guild'?'la hermandad':'tu banco')+'?',String(curBank));
    if(amt){
      if(typeof bankTab!=='undefined'&&bankTab==='guild')guildBankWithdrawGold(+amt);
      else bankWithdrawGold(+amt);
    }
  };
  if($('btnGbankDepGold'))$('btnGbankDepGold').onclick=()=>{
    const amt=prompt('¿Cuánto oro deseas depositar en la hermandad?',String(P.gold));
    if(amt)guildBankDepositGold(+amt);
  };
  if($('btnGbankWdGold'))$('btnGbankWdGold').onclick=()=>{
    const amt=prompt('¿Cuánto oro deseas retirar de la hermandad?',String(GUILD_BANK.gold||0));
    if(amt)guildBankWithdrawGold(+amt);
  };
  if($('dlgBody'))$('dlgBody').addEventListener('click',e=>{
    const n=G.dlgNpc;if(!n)return;
    const qid=e.target.closest('[data-qid]'),act=e.target.closest('[data-q]'),sh=e.target.closest('[data-shop]');
    if(sh){openShop(n);return}
    if(e.target.closest('[data-bank]')){closePanel('pDlg');showPanel('pBank');return}
    if(e.target.closest('[data-barber]')){closePanel('pDlg');showPanel('pBarber');return}
    if(e.target.closest('[data-rank]')){closePanel('pDlg');showPanel('pRankings');return}
    if(e.target.closest('[data-guild]')){closePanel('pDlg');showPanel('pGuild');return}
    if(e.target.closest('[data-stable]')){const sn=n;closePanel('pDlg');G.stableNpc=sn;showPanel('pMounts');return}
    if(qid){dlgView={id:qid.dataset.qid};renderDlg();return}
    if(act){
      const a=act.dataset.q;
      if(a==='close')closePanel('pDlg');
      else if(a==='back'){dlgView=null;renderDlg()}
      else if(a==='accept'){acceptQuest(dlgView.id);dlgView=null;renderDlg()}
      else if(a==='complete'){const id=dlgView.id;completeQuest(id);dlgView={id:id,done:true};renderDlg()}
    }
  });
  if($('shopStock'))$('shopStock').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(b){buyStock(shopStock(G.shopNpc)[+b.dataset.buy])}});
  if($('shopBag'))$('shopBag').addEventListener('click',e=>{const b=e.target.closest('[data-sell]');if(b){sellInv(+b.dataset.sell);hideTip()}});
  if($('lootBody'))$('lootBody').addEventListener('click',e=>{
    const m=G.lootM;if(!m)return;
    const g=e.target.closest('[data-lg]'),i=e.target.closest('[data-li]');
    if(g)takeLootGold(m);else if(i){takeLootItem(m,+i.dataset.li);hideTip()}
  });
  if($('btnLootAll'))$('btnLootAll').onclick=()=>{if(G.lootM)lootAll(G.lootM)};
  if($('mapCv'))$('mapCv').addEventListener('click',mapClick);
  if($('miniWrap'))$('miniWrap').onclick=openMap;
  if($('btnRevive'))$('btnRevive').onclick=revive;
  const tg=(id,fn)=>{const el=$(id);if(el)el.addEventListener('click',()=>{const v=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',v?'true':'false');fn(v)})};
  tg('tgLoot',v=>{G.autoLoot=v});tg('tgSound',v=>{G.sfxOn=v});tg('tgRun',v=>{G.sprintToggle=v});tg('tgShake',v=>{G.shakeOff=!v});
  if($('btnSave'))$('btnSave').onclick=()=>save(true);
  if($('btnSwitch'))$('btnSwitch').onclick=()=>switchChar();
  if($('btnLogout'))$('btnLogout').onclick=()=>doLogout();
  if($('bInv'))$('bInv').onclick=()=>togglePanel('pInv');
  if($('bChar'))$('bChar').onclick=()=>togglePanel('pChar');
  if($('bQuest'))$('bQuest').onclick=()=>togglePanel('pQuest');
  if($('bMap'))$('bMap').onclick=openMap;
  if($('bOpts'))$('bOpts').onclick=()=>togglePanel('pOpts');
  if($('bSpells'))$('bSpells').onclick=()=>togglePanel('pSpells');
  if($('bCraft'))$('bCraft').onclick=()=>togglePanel('pCraft');
  if($('bTal'))$('bTal').onclick=()=>togglePanel('pTalents');
  if($('bGuild'))$('bGuild').onclick=()=>togglePanel('pGuild');
  if($('bAchieve'))$('bAchieve').onclick=()=>togglePanel('pAchieve');
  if($('bRankings'))$('bRankings').onclick=()=>togglePanel('pRankings');
  if($('bBank'))$('bBank').onclick=()=>togglePanel('pBank');
  if($('bMount'))$('bMount').onclick=e=>{if(e.shiftKey)togglePanel('pMounts');else toggleMount()};
  if($('bStable'))$('bStable').onclick=()=>togglePanel('pMounts');
  if($('btnMountNow'))$('btnMountNow').onclick=()=>{toggleMount();if($('pMounts'))closePanel('pMounts')};
  if($('bFull'))$('bFull').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});else document.exitFullscreen().catch(()=>{})};
  if($('bChat'))$('bChat').onclick=()=>{if($('chat'))$('chat').classList.toggle('open')};
  if($('btnChatSend'))$('btnChatSend').onclick=()=>{const ci=$('chatIn');if(ci&&ci.value.trim()){chatSend(ci.value);ci.value='';ci.blur()}};
  if($('btnChatClose'))$('btnChatClose').onclick=()=>{if($('chat'))$('chat').classList.remove('open')};
  if($('chatTabs')){
    $('chatTabs').addEventListener('click',e=>{
      const b=e.target.closest('button[data-cf]');if(!b)return;
      $('chatTabs').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));
      const logEl=$('chatLog');
      if(logEl){
        const f=b.dataset.cf;
        if(f==='all')delete logEl.dataset.filter;
        else logEl.dataset.filter=f;
        logEl.scrollTop=logEl.scrollHeight;
      }
    });
  }
}

/* ---------- Chat ---------- */
function chatSend(txt){
  txt=txt.trim();if(!txt)return;
  if(txt[0]==='/'){
    const c=txt.slice(1).toLowerCase().split(' ')[0];
    if(c==='ayuda'||c==='help')log('Comandos: /ayuda · /hora · /pos · /guardar · /bailar · /quien','sys');
    else if(c==='hora')log('Son las '+clockText()+' en Astra.','sys');
    else if(c==='pos')log('Estás en '+(G.zone?G.zone.name:'?')+' ('+Math.floor(P.x/TILE)+', '+Math.floor(P.y/TILE)+')','sys');
    else if(c==='guardar')save(true);
    else if(c==='quien'||c==='who'){const n=Object.values(MP.remote).map(e=>e.name);log('En línea: '+esc([P.name].concat(n).join(', ')),'sys')}
    else if(c==='bailar'){P.dance=3;burst(P.x,P.y-30,'#ffe08a',10,80);log(esc(P.name)+' baila alegremente.','sys')}
    else log('Comando desconocido. Prueba /ayuda','sys');
    return;
  }
  MP.chat(txt.slice(0,200));
}

/* ---------- Teclado y ratón ---------- */
function keyName(e){return e.key.length===1?e.key.toLowerCase():e.key}
function bindInput(){
  const chatIn=$('chatIn');
  window.addEventListener('keydown',e=>{
    if(!G.started)return;
    const isInput=document.activeElement&&(document.activeElement.tagName==='INPUT'||document.activeElement.tagName==='TEXTAREA'||document.activeElement.isContentEditable);
    if(isInput){
      if(e.key==='Enter'){
        if(document.activeElement===chatIn){chatSend(chatIn.value);chatIn.value=''}
        document.activeElement.blur();
      }else if(e.key==='Escape'){
        if(document.activeElement===chatIn){chatIn.value=''}
        document.activeElement.blur();
      }
      return;
    }

    let boundAct=null;
    if(typeof comboFromEvent==='function'&&typeof KEYBINDS!=='undefined'){
      const combo=comboFromEvent(e);
      if(combo){
        for(const act in KEYBINDS){
          if(KEYBINDS[act].toLowerCase()===combo.toLowerCase()){boundAct=act;break}
        }
      }
    }

    const k=keyName(e);
    if(e.repeat&&k!=='Tab'){G.keys[k]=true;return}
    G.keys[k]=true;
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Tab'].indexOf(e.key)>=0)e.preventDefault();
    if(P.dead)return;

    if(boundAct&&typeof dispatchBoundAction==='function'){
      dispatchBoundAction(boundAct);
      return;
    }

    if(k>='1'&&k<='9'){
      if(e.shiftKey)tryUse(+k-1+12);
      else tryUse(+k-1);
    }
    else if(k==='0'){
      if(e.shiftKey)tryUse(9+12);
      else tryUse(9);
    }
    else if(k==='-'){
      if(e.shiftKey)tryUse(10+12);
      else tryUse(10);
    }
    else if(k==='='){
      if(e.shiftKey)tryUse(11+12);
      else tryUse(11);
    }
    else if(k==='q'&&typeof useQuick==='function')useQuick(0);
    else if(k==='r'&&typeof useQuick==='function')useQuick(1);
    else if(k==='t'&&typeof useQuick==='function')useQuick(2);
    else if(k===' ')dodge();
    else if(k==='Tab')cycleTarget();
    else if(k==='f'||k==='e'){if(typeof checkNoticeBoardInteract!=='function'||!checkNoticeBoardInteract())interact()}
    else if(k==='z'){if(typeof lootNearby==='function'&&!lootNearby())toast('No hay botín cerca')}
    else if(k==='h')toggleMount();
    else if(k==='m')openMap();
    else if(k==='b')togglePanel('pInv');
    else if(k==='c')togglePanel('pChar');
    else if(k==='l')togglePanel('pQuest');
    else if(k==='o')togglePanel('pOpts');
    else if(k==='p')togglePanel('pSpells');
    else if(k==='k')togglePanel('pCraft');
    else if(k==='n')togglePanel('pTalents');
    else if(k==='g')togglePanel('pGuild');
    else if(k==='j'||k==='y')togglePanel('pAchieve');
    else if(k==='u')togglePanel('pRankings');
    else if(k==='Escape'){let any=false;for(const id of PANELS)if(!$(id).hidden){closePanel(id);any=true}if(!any){P.target=null;P.autoAtk=false}}
    else if(k==='Enter'){$('chat').classList.add('open');chatIn.focus();e.preventDefault()}
  });
  window.addEventListener('keyup',e=>{G.keys[keyName(e)]=false;if(e.key==='Shift')G.keys.Shift=false});
  window.addEventListener('blur',()=>{G.keys={}});
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  let lastTapT=0,lastTapTgt=null;
  cv.addEventListener('pointerdown',e=>{
    if(!G.started||P.dead)return;
    const tm=$('targetMenu');
    if(tm&&!tm.hidden&&e.button!==2)tm.hidden=true;
    if(e.pointerType==='touch')document.body.classList.add('touch');
    const isTouch=e.pointerType==='touch'||document.body.classList.contains('touch');
    const w=screenToWorld(e.clientX,e.clientY);
    clickWorld(w.x,w.y,e.button===2||isTouch);
    hideTip();
    if(P.target&&(P.target.isPlayer||P.target.bot)){
      const now=Date.now();
      const isDoubleTap=isTouch&&(lastTapTgt===P.target)&&(now-lastTapT<380);
      lastTapT=now;lastTapTgt=P.target;
      if((e.button===2||isDoubleTap)&&typeof openPlayerTargetMenu==='function'){
        openPlayerTargetMenu(P.target,e.clientX,e.clientY);
      }
    }else{
      lastTapTgt=null;
    }
  });
  cv.addEventListener('dblclick',e=>{
    if(!G.started||P.dead)return;
    const w=screenToWorld(e.clientX,e.clientY);
    clickWorld(w.x,w.y,true);
    if(P.target&&(P.target.isPlayer||P.target.bot)&&typeof openPlayerTargetMenu==='function'){
      openPlayerTargetMenu(P.target,e.clientX,e.clientY);
    }
  });
  cv.addEventListener('wheel',e=>{
    if(!G.started)return;e.preventDefault();
    G.zoom=clamp(G.zoom*(e.deltaY<0?1.08:0.926),0.55,1.5);ZM=G.zoom*(Math.min(vw,vh)<560?0.8:1);
  },{passive:false});
  // joystick táctil ergonómico con anillo exterior de sprint
  const joy=$('joy'),knob=$('joyKnob');let jid=null;
  const jmove=e=>{
    const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R=r.width/2;
    let dx=(e.clientX-cx)/R,dy=(e.clientY-cy)/R;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
    G.sprintToggle=(l>0.72);
    G.joy={on:l>0.15,x:dx,y:dy};knob.style.transform='translate('+dx*R*0.52+'px,'+dy*R*0.52+'px)';
  };
  joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);document.body.classList.add('touch');jmove(e);e.preventDefault()});
  joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
  const jend=e=>{if(e.pointerId===jid){jid=null;G.joy=null;G.sprintToggle=false;knob.style.transform=''}};
  joy.addEventListener('pointerup',jend);joy.addEventListener('pointercancel',jend);
  
  const bindTap=(id,fn)=>{
    const el=$(id);if(!el)return;
    el.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch')document.body.classList.add('touch');
      e.preventDefault();e.stopPropagation();
      fn();
    });
  };
  bindTap('tbAtk',()=>{P.autoAtk=true;if(!P.target)cycleTarget()});
  bindTap('tbAct',()=>{if(typeof checkNoticeBoardInteract!=='function'||!checkNoticeBoardInteract())interact()});
  bindTap('tbDodge',dodge);
  bindTap('tbMountM',toggleMount);
  bindTap('tbTargetM',cycleTarget);
  bindTap('tbQuick1',()=>{if(typeof useQuick==='function')useQuick(0);else usePotion('hp')});
  bindTap('tbRun',()=>{G.sprintToggle=!G.sprintToggle;syncToggles()});

  bindTap('bChatMobile',()=>{if($('chat'))$('chat').classList.toggle('open');const m=$('menu');if(m)m.classList.remove('open')});
  bindTap('bQuestMobile',()=>{togglePanel('pQuest');const m=$('menu');if(m)m.classList.remove('open')});
  bindTap('bInvMobile',()=>{togglePanel('pInv');const m=$('menu');if(m)m.classList.remove('open')});

  const mToggle=$('btnMobileMenuToggle');
  if(mToggle){
    mToggle.addEventListener('pointerdown',e=>{
      e.preventDefault();e.stopPropagation();
      const menu=$('menu');
      if(menu){
        menu.hidden=false;
        menu.classList.toggle('open');
        mToggle.style.color=menu.classList.contains('open')?'#fff':'var(--gold)';
      }
    });
  }
  const menuEl=$('menu');
  if(menuEl){
    menuEl.addEventListener('click',e=>{
      if(document.body.classList.contains('touch')&&e.target.closest('.mb')){
        menuEl.classList.remove('open');
        if(mToggle)mToggle.style.color='var(--gold)';
      }
    });
  }
  try{if(window.matchMedia('(pointer:coarse)').matches||('ontouchstart'in window&&window.innerWidth<1024))document.body.classList.add('touch')}catch(e){}
  initGamepad();
  window.addEventListener('resize',resize);
  window.addEventListener('beforeunload',saveOnExit);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveOnExit()});
  setInterval(()=>{if(G.started)save(false)},20000);
}

/* ---------- Soporte Universal de Mandos (Gamepad API) ---------- */
const GAMEPAD={
  active:false,
  profile:'generic',
  prevBtns:[],
  barSlot:0,
  cursor:{x:400,y:300,visible:false,idleT:0},
  navCooldown:0,
  detectProfile(id){
    id=(id||'').toLowerCase();
    if(/playstation|dualshock|dualsense|054c|sony/.test(id))return 'ps';
    if(/nintendo|switch|pro controller|joy-con|057e/.test(id))return 'nintendo';
    if(/xbox|xinput|045e|microsoft/.test(id))return 'xbox';
    return 'generic';
  },
  labels(){
    if(this.profile==='ps')return {a:'✕',b:'○',x:'□',y:'△',lb:'L1',rb:'R1',lt:'L2',rt:'R2',name:'PlayStation'};
    if(this.profile==='nintendo')return {a:'B',b:'A',x:'Y',y:'X',lb:'L',rb:'R',lt:'ZL',rt:'ZR',name:'Switch'};
    if(this.profile==='xbox')return {a:'A',b:'B',x:'X',y:'Y',lb:'LB',rb:'RB',lt:'LT',rt:'RT',name:'Xbox'};
    return {a:'Btn1',b:'Btn2',x:'Btn3',y:'Btn4',lb:'L1',rb:'R1',lt:'L2',rt:'R2',name:'Mando'};
  },
  rumble(ms,strong,weak){
    try{
      const pads=navigator.getGamepads?navigator.getGamepads():[];
      for(const p of pads){
        if(p&&p.connected&&p.vibrationActuator&&p.vibrationActuator.playEffect){
          p.vibrationActuator.playEffect('dual-rumble',{startDelay:0,duration:ms||90,weakMagnitude:weak||0.3,strongMagnitude:strong||0.4}).catch(()=>{});
          break;
        }
      }
    }catch(e){}
  }
};
function padRumble(ms,strong,weak){GAMEPAD.rumble(ms,strong,weak)}

function initGamepad(){
  const updateBadge=()=>{
    let b=$('padBadge');
    if(!b&&$('hud')){
      b=document.createElement('div');
      b.id='padBadge';
      b.style.cssText='position:fixed;bottom:8px;left:10px;z-index:25;padding:3px 8px;border-radius:12px;background:rgba(16,12,8,.82);border:1px solid rgba(224,169,61,.45);color:var(--gold);font-size:11px;font-weight:600;pointer-events:none;display:none';
      $('hud').appendChild(b);
    }
    if(b){
      if(GAMEPAD.active){b.textContent='🎮 '+GAMEPAD.labels().name;b.style.display='block'}
      else b.style.display='none';
    }
  };
  const syncBarHighlight=()=>{
    const bar=$('actionbar');if(!bar)return;
    const slots=bar.querySelectorAll('.slot');
    slots.forEach((s,idx)=>s.classList.toggle('pad-sel',GAMEPAD.active&&idx===GAMEPAD.barSlot));
  };
  const getCursorEl=()=>{
    let el=$('padCursor');
    if(!el&&document.body){
      el=document.createElement('div');el.id='padCursor';document.body.appendChild(el);
      GAMEPAD.cursor.x=Math.round(window.innerWidth/2);
      GAMEPAD.cursor.y=Math.round(window.innerHeight/2);
    }
    return el;
  };
  const clickAtCursor=(rightClick)=>{
    const cx=GAMEPAD.cursor.x,cy=GAMEPAD.cursor.y;
    const el=document.elementFromPoint(cx,cy);
    if(el&&el.id!=='cv'){el.click();return}
    if(typeof screenToWorld==='function'&&typeof clickWorld==='function'){
      const w=screenToWorld(cx,cy);
      clickWorld(w.x,w.y,!!rightClick);
      if(rightClick&&P&&P.target&&(P.target.isPlayer||P.target.bot)&&typeof openPlayerTargetMenu==='function'){
        openPlayerTargetMenu(P.target,cx,cy);
      }
    }
  };
  window.addEventListener('gamepadconnected',e=>{
    GAMEPAD.active=true;
    GAMEPAD.profile=GAMEPAD.detectProfile(e.gamepad&&e.gamepad.id);
    GAMEPAD.prevBtns=[];
    updateBadge();
    if(typeof toast==='function')toast('Mando conectado: '+GAMEPAD.labels().name,'success');
  });
  window.addEventListener('gamepaddisconnected',()=>{
    const pads=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[];
    if(!pads.length){
      GAMEPAD.active=false;
      G.padMove=null;
      updateBadge();
      if(typeof toast==='function')toast('Mando desconectado','info');
    }
  });

  let lastT=(typeof performance!=='undefined'?performance.now():Date.now());
  function poll(now){
    if(typeof requestAnimationFrame==='function')requestAnimationFrame(poll);
    now=now||(typeof performance!=='undefined'?performance.now():Date.now());
    const dt=Math.min(0.05,(now-lastT)/1000||0.016);lastT=now;
    if(!navigator.getGamepads)return;
    const list=navigator.getGamepads();
    let pad=null;
    for(let i=0;i<list.length;i++){if(list[i]&&list[i].connected){pad=list[i];break}}
    if(!pad){if(GAMEPAD.active){GAMEPAD.active=false;G.padMove=null;updateBadge()}return}
    if(!GAMEPAD.active){GAMEPAD.active=true;GAMEPAD.profile=GAMEPAD.detectProfile(pad.id);updateBadge()}
    if(!G.started)return;

    const btn=i=>!!(pad.buttons[i]&&(pad.buttons[i].pressed||pad.buttons[i].value>0.45));
    const ax=i=>(pad.axes&&pad.axes[i]!==undefined)?pad.axes[i]:0;
    const isStd=pad.mapping==='standard';
    // Soporte D-Pad por ejes en mandos Android/DirectInput (axes 6/7)
    const dpadUp=btn(12)||(!isStd&&ax(7)<-0.5);
    const dpadDown=btn(13)||(!isStd&&ax(7)>0.5);
    const dpadLeft=btn(14)||(!isStd&&ax(6)<-0.5);
    const dpadRight=btn(15)||(!isStd&&ax(6)>0.5);
    const btnState=i=>i===12?dpadUp:i===13?dpadDown:i===14?dpadLeft:i===15?dpadRight:btn(i);
    const just=i=>btnState(i)&&!GAMEPAD.prevBtns[i];

    // Movimiento analógico (stick izquierdo o cruceta en mandos no estándar)
    let lx=ax(0),ly=ax(1);
    if(Math.hypot(lx,ly)<0.16){lx=0;ly=0}
    if(!isStd&&lx===0&&ly===0&&pad.axes.length>=6){
      const hx=ax(4),hy=ax(5);
      if(Math.abs(hx)>0.4)lx=hx;
      if(Math.abs(hy)>0.4)ly=hy;
    }
    const mag=Math.hypot(lx,ly);
    if(mag>0.16){
      const cl=Math.min(1,mag);
      G.padMove={on:true,x:lx/mag*cl,y:ly/mag*cl};
      G.sprintToggle=(cl>0.88)||btn(10);
    }else{
      if(G.padMove&&G.padMove.on){G.padMove=null;G.sprintToggle=false}
    }

    // Stick derecho: puntero virtual fluido en pantalla
    const rx=ax(2),ry=ax(3);
    const rMag=Math.hypot(rx,ry);
    const curEl=getCursorEl();
    if(rMag>0.16){
      const spd=540*dt*Math.min(1,rMag);
      GAMEPAD.cursor.x=clamp(GAMEPAD.cursor.x+(rx/rMag)*spd,4,window.innerWidth-4);
      GAMEPAD.cursor.y=clamp(GAMEPAD.cursor.y+(ry/rMag)*spd,4,window.innerHeight-4);
      GAMEPAD.cursor.visible=true;
      GAMEPAD.cursor.idleT=0;
    }else if(GAMEPAD.cursor.visible){
      GAMEPAD.cursor.idleT+=dt;
      if(GAMEPAD.cursor.idleT>6)GAMEPAD.cursor.visible=false;
    }
    if(curEl){
      curEl.style.display=GAMEPAD.cursor.visible?'block':'none';
      if(GAMEPAD.cursor.visible){curEl.style.left=GAMEPAD.cursor.x+'px';curEl.style.top=GAMEPAD.cursor.y+'px'}
    }
    syncBarHighlight();

    // Detectar si hay panel abierto para navegación por menú
    const openP=(typeof PANELS!=='undefined')?PANELS.find(id=>$(id)&&!$(id).hidden):null;
    const tm=$('targetMenu');
    const menuOpen=tm&&!tm.hidden;
    GAMEPAD.navCooldown=Math.max(0,GAMEPAD.navCooldown-dt);

    if(just(1)){ // B / Círculo: cerrar menú/panel o esquivar
      if(menuOpen){tm.hidden=true}
      else if(openP){closePanel(openP)}
      else if(!P.dead&&typeof dodge==='function'){dodge()}
    }
    if(just(0)){ // A / Cruz: clic en puntero / confirmar / ataque básico
      if(menuOpen){
        const b=tm.querySelector('button:focus')||tm.querySelector('button');
        if(b)b.click();
      }else if(openP){
        const b=$(openP).querySelector('button:focus')||$(openP).querySelector('button:not([data-close])');
        if(b)b.click();
      }else if(GAMEPAD.cursor.visible){
        clickAtCursor(false);
      }else if(!P.dead){
        if(!P.target&&typeof cycleTarget==='function')cycleTarget();
        if(typeof tryUse==='function')tryUse(0);
      }
    }

    // Navegación D-Pad dentro de paneles/menú
    if((openP||menuOpen)&&(dpadUp||dpadDown||dpadLeft||dpadRight)&&GAMEPAD.navCooldown<=0){
      GAMEPAD.navCooldown=0.18;
      const root=menuOpen?tm:$(openP);
      const btns=Array.from(root.querySelectorAll('button:not([disabled])'));
      if(btns.length){
        const cur=btns.indexOf(document.activeElement);
        const dir=(dpadDown||dpadRight)?1:-1;
        const next=(cur<0?0:(cur+dir+btns.length)%btns.length);
        btns[next].focus();
      }
    }else if(!openP&&!menuOpen&&!P.dead){
      if(just(4)){ // L1 / LB: seleccionar poder anterior en la barra
        GAMEPAD.barSlot=(GAMEPAD.barSlot+11)%12;
        syncBarHighlight();
        if(typeof sfx==='function')sfx('swing');
      }
      if(just(5)){ // R1 / RB: seleccionar siguiente poder en la barra
        GAMEPAD.barSlot=(GAMEPAD.barSlot+1)%12;
        syncBarHighlight();
        if(typeof sfx==='function')sfx('swing');
      }
      if(just(7)){ // R2 / RT: lanzar poder seleccionado en la barra
        if(typeof tryUse==='function')tryUse(GAMEPAD.barSlot);
      }
      if(just(6)){ // L2 / LT: cambiar objetivo cercano
        if(typeof cycleTarget==='function')cycleTarget();
      }
      if(just(2)){ // X / Cuadrado: interactuar o saquear
        if(typeof checkNoticeBoardInteract!=='function'||!checkNoticeBoardInteract())interact();
      }
      if(just(3)){ // Y / Triángulo: montura
        if(typeof toggleMount==='function')toggleMount();
      }
      if(just(11)){ // R3 (clic stick derecho): menú contextual / clic secundario en puntero
        clickAtCursor(true);
      }
      // Cruceta: accesos rápidos (pociones / zoom / mochila)
      if(just(12)&&typeof useQuick==='function')useQuick(0);
      if(just(13)&&typeof useQuick==='function')useQuick(1);
      if(just(14)&&typeof togglePanel==='function')togglePanel('pInv');
      if(just(15)&&typeof togglePanel==='function')togglePanel('pChar');
    }

    if(just(8)){ // Select / Back: Mapa
      if(typeof openMap==='function')openMap();
    }
    if(just(9)){ // Start: Opciones / Pausa
      if(typeof togglePanel==='function')togglePanel('pOpts');
    }

    for(let i=0;i<Math.max(16,pad.buttons.length);i++)GAMEPAD.prevBtns[i]=btnState(i);
  }
  if(typeof window!=='undefined'){
    // Respaldo de teclas Android Gamepad (KeyEvent 96-105)
    window.addEventListener('keydown',e=>{
      if(!G.started||P.dead)return;
      const kc=e.keyCode;
      if(kc===96){if(!GAMEPAD.active){GAMEPAD.active=true;updateBadge()}if(typeof tryUse==='function')tryUse(0)}
      else if(kc===97&&typeof dodge==='function')dodge();
      else if(kc===99)interact();
      else if(kc===100&&typeof toggleMount==='function')toggleMount();
      else if(kc===102){GAMEPAD.barSlot=(GAMEPAD.barSlot+11)%12;syncBarHighlight()}
      else if(kc===103){GAMEPAD.barSlot=(GAMEPAD.barSlot+1)%12;syncBarHighlight()}
      else if(kc===105&&typeof tryUse==='function')tryUse(GAMEPAD.barSlot);
    });
  }
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(poll);
}

