SD.InputController=class{
 constructor(canvas,game){this.canvas=canvas;this.game=game;this.aim={x:SD.Config.worldWidth/2+200,y:SD.Config.groundY-180};this.firing=false;this.pointerId=null;this.dragButton=null;this.last=null;this.mode='shoot';this.keys=new Set();
  canvas.addEventListener('pointermove',e=>this.onMove(e));
  canvas.addEventListener('pointerdown',e=>{if(game.state!==SD.GameState.PLAYING)return;
   const touch=e.pointerType!=='mouse';
   // Обзор: ЛКМ для перемещения. Огонь: ЛКМ стреляет, ПКМ перемещает карту.
   const pan=touch?this.mode==='normal':(this.mode==='normal'?e.button===0:e.button===2);
   const shoot=touch?this.mode==='shoot':(this.mode==='shoot'&&e.button===0);
   if(!pan&&!shoot||this.pointerId!==null)return;
   e.preventDefault();this.pointerId=e.pointerId;this.dragButton=pan?'pan':'shoot';
   canvas.setPointerCapture?.(e.pointerId);this.last=this.screen(e);
   if(shoot){this.aim=game.world.camera.screenToWorld(this.last);this.firing=true;}

  });
  const end=e=>{if(this.pointerId===e.pointerId){this.pointerId=null;this.dragButton=null;this.firing=false;this.last=null}};
  canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
  canvas.addEventListener('lostpointercapture',end);
  canvas.addEventListener('wheel',e=>{if(game.state!==SD.GameState.PLAYING)return;e.preventDefault();const cam=game.world.camera;cam.setZoom(cam.zoom*Math.exp(-e.deltaY*.0012),this.screen(e));game.hud.update(0)},{passive:false});
  window.addEventListener('blur',()=>{this.reset();game.pause()});
  window.addEventListener('keydown',e=>{if(e.key==='Escape'){game.togglePause();return}if(game.state!==SD.GameState.PLAYING)return;
   const target=e.target;if(target&&['INPUT','TEXTAREA','SELECT'].includes(target.tagName))return;
   const k=this.keyName(e);if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();this.keys.add(k)}
   if(e.repeat)return;if(k==='r')game.weapons.reload();if(k==='m')this.setMode(this.mode==='normal'?'shoot':'normal');if(k==='0')game.world.camera.reset();if(k==='i')game.ui.openInventory();
  });
  window.addEventListener('keyup',e=>this.keys.delete(this.keyName(e)));
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
 }
 keyName(e){
  // event.code is tied to the physical key and works for both RU and EN layouts.
  const physical={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',KeyR:'r',KeyM:'m',KeyI:'i',Digit0:'0',Numpad0:'0',ArrowUp:'arrowup',ArrowDown:'arrowdown',ArrowLeft:'arrowleft',ArrowRight:'arrowright'};
  if(physical[e.code])return physical[e.code];
  const letters={'ц':'w','ф':'a','ы':'s','в':'d','к':'r','ь':'m','ш':'i'};
  const symbol=String(e.key||'').toLowerCase();return letters[symbol]||symbol;
 }
 screen(e){const r=this.canvas.getBoundingClientRect();return{x:SD.MathUtils.clamp((e.clientX-r.left)/r.width*960,0,960),y:SD.MathUtils.clamp((e.clientY-r.top)/r.height*540,0,540)}}
 onMove(e){const s=this.screen(e);if(this.pointerId===e.pointerId&&this.dragButton==='pan'){if(this.last)this.game.world.camera.panScreen(s.x-this.last.x,s.y-this.last.y);this.last=s;return;}if(this.pointerId===null||this.pointerId===e.pointerId){this.aim=this.game.world.camera.screenToWorld(s);if(this.pointerId!==null)this.last=s}}
 update(dt){let x=0,y=0;const k=this.keys;if(k.has('a')||k.has('arrowleft'))x--;if(k.has('d')||k.has('arrowright'))x++;if(k.has('w')||k.has('arrowup'))y--;if(k.has('s')||k.has('arrowdown'))y++;if(x||y){const cam=this.game.world.camera,unit=600*dt/cam.zoom/(Math.hypot(x,y)||1);cam.x+=x*unit;cam.y+=y*unit;cam.clamp()}}
 setMode(mode){this.mode=mode==='shoot'?'shoot':'normal';this.firing=false;this.pointerId=null;this.dragButton=null;this.last=null;this.canvas.style.cursor=this.mode==='shoot'?'crosshair':'grab';this.game.hud.update(0)}
 reset(){this.firing=false;this.pointerId=null;this.dragButton=null;this.last=null;this.keys.clear()}
};