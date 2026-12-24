SD.UIManager=class{
 constructor(game){
  this.game=game;const by=id=>document.getElementById(id);this.by=by;
  this.menu=by('menu');this.pauseScreen=by('pause');this.over=by('gameOver');this.help=by('help');this.hud=by('hud');
  this.teamScreen=by('teamScreen');this.mapScreen=by('mapScreen');this.settingsScreen=by('settingsScreen');this.profileScreen=by('profileScreen');this.leaderboardScreen=by('leaderboardScreen');this.shopScreen=by('shopScreen');this.inventoryScreen=by('inventoryScreen');this.npcScreen=by('npcScreen');this.npcManagerTab='inventory';this.previousOverlay='';
  by('playButton').onclick=()=>this.openMap();
  by('blueTeamButton').onclick=()=>this.chooseTeam('blue');by('redTeamButton').onclick=()=>this.chooseTeam('red');
  by('mapBackButton').onclick=()=>this.showMenu();by('teamBackButton').onclick=()=>this.showMenu();
  by('level0Button').onclick=()=>game.start();
  by('settingsButton').onclick=()=>this.openExtra('settingsScreen');by('profileButton').onclick=()=>this.openExtra('profileScreen');by('leaderboardButton').onclick=()=>this.openExtra('leaderboardScreen');
  for(const id of ['settingsBackButton','profileBackButton','leaderboardBackButton'])by(id).onclick=()=>this.showMenu();
  by('resetProgressButton').onclick=()=>{by('resetConfirmScreen').hidden=false;by('cancelResetProgressButton').focus()};
  by('cancelResetProgressButton').onclick=()=>{by('resetConfirmScreen').hidden=true;by('resetProgressButton').focus()};
  by('confirmResetProgressButton').onclick=()=>{by('resetConfirmScreen').hidden=true;game.save.resetProgress();game.setupWorld();game.input.reset();game.state=SD.GameState.MENU;this.showMenu();game.hud.update(0)};
  by('saveSettingsButton').onclick=()=>{const d=game.save;d.set('language',by('languageSelect').value);d.set('music',Number(by('musicSlider').value));d.set('effects',Number(by('effectsSlider').value));this.showMenu()};
  by('pauseSettingsButton').onclick=()=>this.openPauseSettings();by('closePauseSettingsButton').onclick=()=>this.closePauseSettings(true);by('savePauseSettingsButton').onclick=()=>this.closePauseSettings(false);
  by('nicknameInput').addEventListener('change',()=>game.save.set('nickname',by('nicknameInput').value.trim().slice(0,20)||'Защитник'));
  by('backButton').onclick=()=>game.pause();by('resumeButton').onclick=()=>game.resume();by('restartButton').onclick=()=>game.start();by('menuPauseButton').onclick=()=>game.goMenu();by('menuOverButton').onclick=()=>game.goMenu();
  by('reloadButton').onclick=()=>game.weapons.reload();
  by('normalModeButton').onclick=()=>game.input.setMode('normal');by('shootModeButton').onclick=()=>game.input.setMode('shoot');
  const cam=()=>game.world.camera;
  by('panX').oninput=e=>{const c=cam();c.x=Number(e.target.value)/1000*Math.max(0,c.worldWidth-960/c.zoom);c.clamp()};
  by('panY').oninput=e=>{const c=cam();c.y=Number(e.target.value)/1000*Math.max(0,c.worldHeight-540/c.zoom);c.clamp()};
  by('zoomSlider').min=(cam().minZoom*100).toFixed(3);
  by('zoomSlider').oninput=e=>cam().setZoom(Number(e.target.value)/100);
  by('resetZoomButton').onclick=()=>{cam().reset();game.hud.update(0)};
  by('openShopButton').onclick=()=>this.openShop();by('pauseShopButton').onclick=()=>this.openShop();by('closeShopButton').onclick=()=>this.closeShop();by('openInventoryButton').onclick=()=>this.openInventory();by('inventoryButton').onclick=()=>this.openInventory();by('pauseInventoryButton').onclick=()=>this.openInventory();by('closeInventoryButton').onclick=()=>this.closeInventory();this.activeCategory='weapons';by('shopCategories').querySelectorAll('[data-category]').forEach(button=>button.onclick=()=>this.selectShopCategory(button.dataset.category));
  by('buyBinocularButton').onclick=()=>{if(game.save.buyEquipment('binocular',160)){by('shopStatus').textContent='БИНОКЛЬ ПРИОБРЕТЁН · ВКЛЮЧИ В ИНВЕНТАРЕ'}else by('shopStatus').textContent='НЕДОСТАТОЧНО ДЕНЕГ ИЛИ УЖЕ КУПЛЕНО';this.updateShop();game.hud.update(0)};
  by('buyRifleButton').onclick=()=>{if(game.save.buy('rifle',120)){by('shopStatus').textContent='АВТОМАТ ПРИОБРЕТЁН! Выбери его в инвентаре.'}else by('shopStatus').textContent='НЕДОСТАТОЧНО ДЕНЕГ ИЛИ УЖЕ КУПЛЕНО';this.updateShop();game.hud.update(0)};
  for(const [id,item,price] of [['buyUniformButton','uniform',90],['buyVestButton','vest',180]])by(id).onclick=()=>{if(game.save.buyEquipment(item,price)){by('shopStatus').textContent='ЭКИПИРОВКА ПРИОБРЕТЕНА · ВЫБЕРИ В ИНВЕНТАРЕ'}else by('shopStatus').textContent='НЕДОСТАТОЧНО ДЕНЕГ ИЛИ УЖЕ КУПЛЕНО';this.updateShop();game.hud.update(0)};
  by('hireSoldierButton').onclick=()=>{if(game.save.hireSoldier()){game.world.soldiers.push(new SD.Soldier(game.world.soldiers.length));by('shopStatus').textContent='NPC НАНЯТ'}else by('shopStatus').textContent='Недостаточно денег или лимит 6 NPC';this.updateShop();game.hud.update(0)};
  by('manageNPCShopButton').onclick=()=>this.openNPCManager('shop');
  by('manageNPCInventoryButton').onclick=()=>this.openNPCManager('inventory');
  by('closeNPCManagerButton').onclick=()=>this.closeNPCManager();
  by('npcManagerSelect').onchange=()=>this.updateNPCManager();
  by('npcInventoryTab').onclick=()=>{this.npcManagerTab='inventory';this.updateNPCManager()};
  by('npcShopTab').onclick=()=>{this.npcManagerTab='shop';this.updateNPCManager()};
  by('helpButton').onclick=()=>{this.help.hidden=false};by('closeHelpButton').onclick=()=>{this.help.hidden=true};
  this.sync();
 }
 openPauseSettings(){if(this.game.state!==SD.GameState.PAUSED)return;this.pauseScreen.hidden=true;this.by('pauseSettingsScreen').hidden=false;this.by('pauseMusicSlider').value=this.game.save.data.music;this.by('pauseEffectsSlider').value=this.game.save.data.effects}
 closePauseSettings(cancel){if(!cancel){this.game.save.set('music',Number(this.by('pauseMusicSlider').value));this.game.save.set('effects',Number(this.by('pauseEffectsSlider').value))}this.by('pauseSettingsScreen').hidden=true;this.pauseScreen.hidden=false}
 selectShopCategory(category){this.activeCategory=category;this.by('shopCategories').querySelectorAll('[data-category]').forEach(b=>{const active=b.dataset.category===category;b.classList.toggle('active',active);b.setAttribute('aria-selected',active?'true':'false')});this.shopScreen.querySelectorAll('[data-shop-panel]').forEach(panel=>panel.hidden=panel.dataset.shopPanel!==category)}
 openShop(){if(this.game.state!==SD.GameState.PLAYING&&this.game.state!==SD.GameState.PAUSED)return;this.previousOverlay=this.game.state===SD.GameState.PAUSED?'pause':'game';this.game.pause();this.pauseScreen.hidden=true;this.inventoryScreen.hidden=true;this.npcScreen.hidden=true;this.shopScreen.hidden=false;this.selectShopCategory(this.activeCategory);this.updateShop()}
 closeShop(){this.shopScreen.hidden=true;if(this.previousOverlay==='pause'){this.pauseScreen.hidden=false}else this.game.resume()}
 openInventory(){if(this.game.state!==SD.GameState.PLAYING&&this.game.state!==SD.GameState.PAUSED)return;this.previousOverlay=this.game.state===SD.GameState.PAUSED?'pause':'game';this.game.pause();this.pauseScreen.hidden=true;this.shopScreen.hidden=true;this.npcScreen.hidden=true;this.inventoryScreen.hidden=false;this.updateInventory()}
 closeInventory(){this.inventoryScreen.hidden=true;if(this.previousOverlay==='pause'){this.pauseScreen.hidden=false}else this.game.resume()}
 updateInventory(){const d=this.game.save.data,root=this.by('inventoryContents');root.replaceChildren();const make=(tag,cls,content)=>{const el=document.createElement(tag);el.className=cls;el.textContent=content;return el};root.appendChild(make('h3','','ОРУЖИЕ'));for(const id of ['stone','rifle']){const w=SD.weapons[id];if(!this.game.save.owns(id))continue;const row=make('div','inventory-item','');row.appendChild(make('span','',`${w.label} · ${w.range} м · ${w.damage} HP`));const b=make('button','secondary',this.game.weapons.id===id?'ПОКАЗАТЬ ДАЛЬНОСТЬ':'ВЫБРАТЬ');b.onclick=()=>{this.game.weapons.select(id);this.game.showWeaponRange();this.by('inventoryStatus').textContent='ДАЛЬНОСТЬ: '+w.range+' м (5 секунд)';this.closeInventory();this.game.hud.update(0)};row.appendChild(b);root.appendChild(row)}if(!d.ownedWeapons.includes('rifle'))root.appendChild(make('p','muted','Автомат пока не приобретён — доступен в магазине.'));root.appendChild(make('h3','','СРЕДСТВА ОБНАРУЖЕНИЯ'));if(this.game.save.ownsEquipment('binocular')){const row=make('div','inventory-item','');row.appendChild(make('span','','БИНОКЛЬ · ОБНАРУЖЕНИЕ 500 М'));const enabled=this.game.world.visibility.binocular;const b=make('button','secondary',enabled?'ВЫКЛЮЧИТЬ':'ВКЛЮЧИТЬ');b.onclick=()=>{this.game.setBinocular(!enabled);this.updateInventory();this.game.hud.update(0)};row.appendChild(b);root.appendChild(row)}else root.appendChild(make('p','muted','Бинокль не приобретён. Доступен в магазине → Обнаружение.'));root.appendChild(make('h3','','ФОРМА И БРОНЯ'));
 for(const [item,slot,label,details] of [['uniform','uniform','ПОЛЕВАЯ ФОРМА','+20 макс. HP'],['vest','armor','БРОНЕЖИЛЕТ','−25% входящего урона']]){
  if(!this.game.save.ownsEquipment(item)){root.appendChild(make('p','muted',`${label} — не приобретён (магазин → ${slot==='armor'?'Броня':'Форма'}).`));continue}
  const row=make('div','inventory-item','');const active=this.game.save.isEquipped(item);
  row.appendChild(make('span','',`${label} · ${details} · ${active?'ЭКИПИРОВАНО':'В ИНВЕНТАРЕ'}`));
  const button=make('button','secondary',active?'СНЯТЬ':'НАДЕТЬ');
  button.onclick=()=>{this.game.save.selectEquipment(item);this.game.applyEquipment();this.updateInventory();this.game.hud.update(0)};
  row.appendChild(button);root.appendChild(row);
 }
 root.appendChild(make('h3','','ОТРЯД'));root.appendChild(make('p','muted',`Солдаты: ${d.soldiers.length}/6 · нажми «ИНВЕНТАРЬ NPC / ОТРЯД» ниже.`))}
 openNPCManager(tab='inventory'){
  if(this.game.state!==SD.GameState.PAUSED&&this.game.state!==SD.GameState.PLAYING)return;
  this.npcReturn=this.shopScreen.hidden?(this.inventoryScreen.hidden?'pause':'inventory'):'shop';
  if(this.game.state===SD.GameState.PLAYING)this.game.pause();
  this.shopScreen.hidden=true;this.inventoryScreen.hidden=true;this.pauseScreen.hidden=true;
  this.npcManagerTab=tab;this.npcScreen.hidden=false;this.updateNPCManager();
 }
 closeNPCManager(){
  this.npcScreen.hidden=true;
  if(this.npcReturn==='shop'){this.shopScreen.hidden=false;this.updateShop()}
  else if(this.npcReturn==='inventory'){this.inventoryScreen.hidden=false;this.updateInventory()}
  else this.pauseScreen.hidden=false;
 }
 updateNPCManager(){
  const d=this.game.save.data,select=this.by('npcManagerSelect'),old=select.value;
  select.replaceChildren();d.soldiers.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`Солдат №${i+1}`;select.append(o)});
  select.value=old!==''&&Number(old)<d.soldiers.length?old:'0';
  const idx=Number(select.value),s=d.soldiers[idx],root=this.by('npcManagerContents');root.replaceChildren();
  this.by('npcInventoryTab').classList.toggle('active',this.npcManagerTab==='inventory');
  this.by('npcShopTab').classList.toggle('active',this.npcManagerTab==='shop');
  this.by('npcManagerMoney').textContent=`Баланс: ${d.money} ₽ · Солдат ${s?idx+1:'не выбран'}`;
  const make=(tag,cls,label)=>{const e=document.createElement(tag);e.className=cls;e.textContent=label;return e};
  if(!s){root.append(make('p','muted','Солдаты ещё не наняты. Найми NPC в магазине → NPC.'));return}
  this.game.save.normalizeSoldier(s);
  const add=(name,detail,action,disabled,onClick)=>{
   const row=make('div','inventory-item','');const span=make('span','',`${name} · ${detail}`);row.append(span);
   const btn=make('button','secondary',action);btn.disabled=disabled;btn.onclick=onClick;row.append(btn);root.append(row);
  };
  if(this.npcManagerTab==='shop'){
   for(const [id,name,price] of [['rifle','АВТОМАТ · 300 М',120],['uniform','ПОЛЕВАЯ ФОРМА · +20 HP',90],['vest','БРОНЕЖИЛЕТ · −25% УРОНА',180]]){
    const owned=(id==='rifle'?s.ownedWeapons:s.ownedEquipment).includes(id);
    add(name,`${price} ₽`,owned?'КУПЛЕНО':`КУПИТЬ · ${price} ₽`,owned||d.money<price,()=>{
      if(this.game.save.soldierBuy(idx,id,price)){this.by('npcManagerStatus').textContent='Куплено для солдата №'+(idx+1)+'. Выбери в инвентаре NPC.';this.updateNPCManager();this.game.hud.update(0)}
    });
   }
  }else{
   root.append(make('h3','','ОРУЖИЕ'));
   for(const id of s.ownedWeapons){const active=s.equipped.weapon===id;
    add(SD.weapons[id].label,`${SD.weapons[id].range} м · ${active?'В РУКАХ':'В ИНВЕНТАРЕ'}`,active?'ВЫБРАНО':'ВЫБРАТЬ',active,()=>this.selectNPCEquipment(idx,'weapon',id));
   }
   root.append(make('h3','','ФОРМА'));
   add('БЕЗ ФОРМЫ','стандартные HP',s.equipped.uniform===null?'ВЫБРАНО':'СНЯТЬ',s.equipped.uniform===null,()=>this.selectNPCEquipment(idx,'uniform',null));
   if(s.ownedEquipment.includes('uniform'))add('ПОЛЕВАЯ ФОРМА','+20 HP',s.equipped.uniform==='uniform'?'ВЫБРАНО':'НАДЕТЬ',s.equipped.uniform==='uniform',()=>this.selectNPCEquipment(idx,'uniform','uniform'));
   root.append(make('h3','','БРОНЯ'));
   add('БЕЗ БРОНИ','нет защиты',s.equipped.armor===null?'ВЫБРАНО':'СНЯТЬ',s.equipped.armor===null,()=>this.selectNPCEquipment(idx,'armor',null));
   if(s.ownedEquipment.includes('vest'))add('БРОНЕЖИЛЕТ','−25% урона',s.equipped.armor==='vest'?'ВЫБРАНО':'НАДЕТЬ',s.equipped.armor==='vest',()=>this.selectNPCEquipment(idx,'armor','vest'));
   root.append(make('p','muted','Не купленные предметы доступны во вкладке «МАГАЗИН NPC».'));
  }
 }
 selectNPCEquipment(index,slot,item){
  if(!this.game.save.soldierSelect(index,slot,item))return;
  const old=this.game.world.soldiers[index],next=new SD.Soldier(index,this.game.save.data.soldiers[index]);
  if(old){next.hp=Math.min(next.maxHP,old.hp+Math.max(0,next.maxHP-old.maxHP));next.cooldown=old.cooldown;}
  this.game.world.soldiers[index]=next;this.by('npcManagerStatus').textContent='Снаряжение солдата №'+(index+1)+' изменено';this.updateNPCManager();
 }
 updateShop(){const d=this.game.save.data;const hire=this.by('hireSoldierButton');hire.disabled=d.money<250||d.soldiers.length>=6;hire.textContent=`НАНЯТЬ 250 ₽ · ${d.soldiers.length}/6`;this.by('shopMoney').textContent=d.money;const b=this.by('buyRifleButton'),owned=this.game.save.owns('rifle');b.textContent=owned?'КУПЛЕНО':`КУПИТЬ ЗА 120 ₽ (У ВАС ${d.money} ₽)`;b.disabled=owned||d.money<120;for(const [id,item,price] of [['buyUniformButton','uniform',90],['buyVestButton','vest',180]]){const el=this.by(id),has=this.game.save.ownsEquipment(item);el.disabled=has||d.money<price;el.textContent=has?'КУПЛЕНО':`КУПИТЬ ЗА ${price} ₽`}const bb=this.by('buyBinocularButton'),hasBinocular=this.game.save.ownsEquipment('binocular');bb.disabled=hasBinocular||d.money<160;bb.textContent=hasBinocular?'КУПЛЕНО':`КУПИТЬ ЗА 160 ₽`;this.by('shopStatus').textContent=owned?'Автомат доступен в инвентаре.':`Баланс: ${d.money} ₽ · До покупки: ${Math.max(0,120-d.money)} ₽`}
 syncCamera(){const c=this.game.world.camera;this.by('panX').value=Math.round(Math.max(0,c.x)/Math.max(1,c.worldWidth-960/c.zoom)*1000);this.by('panY').value=Math.round(Math.max(0,c.y)/Math.max(1,c.worldHeight-540/c.zoom)*1000);this.by('zoomSlider').value=(c.zoom*100).toFixed(2);this.by('zoomLabel').textContent=(c.zoom<.1?(c.zoom*100).toFixed(1):Math.round(c.zoom*100))+'%';this.by('normalModeButton').classList.toggle('active',this.game.input.mode==='normal');this.by('shootModeButton').classList.toggle('active',this.game.input.mode==='shoot')}
 hideExtras(){for(const el of [this.teamScreen,this.mapScreen,this.settingsScreen,this.profileScreen,this.leaderboardScreen])el.hidden=true}
 showMenu(){this.hideExtras();this.menu.hidden=false;this.game.state=SD.GameState.MENU;this.sync()}
 openMap(){this.menu.hidden=true;this.hideExtras();if(!this.game.save.data.team){this.teamScreen.hidden=false;return}this.mapScreen.hidden=false;this.updateMap()}
 chooseTeam(team){if(this.game.save.data.team)return;this.game.save.set('team',team);this.openMap()}
 updateMap(){const d=this.game.save.data;const badge=this.by('teamMapText');badge.textContent=d.team==='red'?'КРАСНАЯ КОМАНДА · старт справа, движение влево':'СИНЯЯ КОМАНДА · старт слева, движение вправо';this.by('mapTrack').classList.toggle('team-red',d.team==='red');this.by('mapTrack').classList.toggle('team-blue',d.team==='blue')}
 openExtra(id){this.menu.hidden=true;this.hideExtras();this.by(id).hidden=false;const d=this.game.save.data;
  if(id==='settingsScreen'){this.by('languageSelect').value=d.language;this.by('musicSlider').value=d.music;this.by('effectsSlider').value=d.effects}
  if(id==='profileScreen'){this.by('nicknameInput').value=d.nickname;this.by('profileTeam').textContent=d.team==='red'?'КРАСНАЯ':d.team==='blue'?'СИНЯЯ':'НЕ ВЫБРАНА';this.by('profileLevel').textContent=this.game.save.level+' · '+this.game.save.rank;this.by('profileMoney').textContent=d.money+' ₽ · '+d.xp+' XP';this.by('profileKills').textContent=d.kills;this.by('profileRounds').textContent=d.rounds;this.by('profileBest').textContent=d.best}
  if(id==='leaderboardScreen'){this.by('localLeaderboard').textContent='Личный рекорд: '+d.best+' целей за раунд. Онлайн-рейтинг будет добавлен с интеграцией Yandex Games SDK.'}
 }
 sync(){const s=this.game.state;if(s!==SD.GameState.MENU)this.hideExtras();this.menu.hidden=s!==SD.GameState.MENU;this.pauseScreen.hidden=s!==SD.GameState.PAUSED;this.over.hidden=s!==SD.GameState.GAME_OVER;this.hud.hidden=s===SD.GameState.MENU;this.shopScreen.hidden=true;this.npcScreen.hidden=true;this.inventoryScreen.hidden=true;this.by('pauseSettingsScreen').hidden=true;}
};
