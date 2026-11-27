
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
  cv.addEventListener('pointerdown',e=>{
    if(!G.started||P.dead)return;
    if(e.pointerType==='touch')document.body.classList.add('touch');
    const isTouch=e.pointerType==='touch'||document.body.classList.contains('touch');
    const w=screenToWorld(e.clientX,e.clientY);
    clickWorld(w.x,w.y,e.button===2||isTouch);
    hideTip();
    if(e.button===2 && P.target && (P.target.isPlayer || P.target.bot)){
      const tm=$('targetMenu');
      if(tm){
        const t=P.target;
        const canGuildInvite=t&&P.guild&&Array.isArray(P.guild.members)&&(P.guild.members.find(m=>m.name===P.name)?.rank==='Líder'||P.guild.members.find(m=>m.name===P.name)?.rank==='Oficial'||P.guild.members[0]?.name===P.name);
        tm.innerHTML='<div style="background:#140e08;padding:6px 10px;font-weight:700;color:var(--gold);border-bottom:1px solid var(--line);font-size:12px">'+esc(t.name)+'</div>'+
          '<button id="tmWhisper">'+svg('shout','#ff7ae8')+' Susurrar</button>'+
          '<button id="tmParty">'+svg('shield','#5cd0ff')+' Invitar a Grupo</button>'+
          (canGuildInvite?'<button id="tmGuildInv">'+svg('guild','#5ee88a')+' Invitar a Hermandad</button>':'')+
          '<button id="tmDuel">'+svg('duel','#ff5544')+' Duelo</button>'+
          '<button id="tmTrade">'+svg('bag','#e8c24a')+' Comerciar</button>'+
          '<button id="tmInspect">'+svg('eye','#9ae0ff')+' Inspeccionar</button>';
        tm.style.left=Math.min(window.innerWidth-160,e.clientX)+'px';
        tm.style.top=Math.min(window.innerHeight-180,e.clientY)+'px';
        tm.hidden=false;
        if(tm.querySelector('#tmWhisper'))tm.querySelector('#tmWhisper').onclick=()=>{tm.hidden=true;openWhisper(t.name)};
        if(tm.querySelector('#tmParty'))tm.querySelector('#tmParty').onclick=()=>{tm.hidden=true;partyInvite(t.name)};
        if(tm.querySelector('#tmGuildInv'))tm.querySelector('#tmGuildInv').onclick=()=>{tm.hidden=true;guildInvitePlayer(t.name)};
        if(tm.querySelector('#tmDuel'))tm.querySelector('#tmDuel').onclick=()=>{tm.hidden=true;startDuel(t)};
        if(tm.querySelector('#tmTrade'))tm.querySelector('#tmTrade').onclick=()=>{tm.hidden=true;startTrade(t)};
        if(tm.querySelector('#tmInspect'))tm.querySelector('#tmInspect').onclick=()=>{tm.hidden=true;openInspector(t)};
      }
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
  window.addEventListener('resize',resize);
  window.addEventListener('beforeunload',saveOnExit);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveOnExit()});
  setInterval(()=>{if(G.started)save(false)},20000);
}

