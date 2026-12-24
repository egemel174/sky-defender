SD.Soldier=class extends SD.Entity{
 constructor(index,loadout={}){
  super(SD.Config.worldWidth/2+((index%2)?1:-1)*(65+Math.ceil(index/2)*45),SD.Config.groundY-32,15);
  this.index=index;this.loadout=loadout;
  const equipped=loadout.equipped||{weapon:loadout.rifle?'rifle':'stone',uniform:loadout.uniform?'uniform':null,armor:loadout.vest?'vest':null};
  this.weapon=equipped.weapon==='rifle'?'rifle':'stone';this.uniform=equipped.uniform==='uniform';this.vest=equipped.armor==='vest';
  this.maxHP=100+(this.uniform?20:0);this.hp=this.maxHP;this.armorReduction=this.vest?.25:0;
  this.cooldown=0;this.reload=0;this.ammo=SD.weapons[this.weapon].magazine;
 }
 // Intercept a constant-velocity target with a projectile travelling at known speed.
 static lead(origin,target,projectileSpeed){
  const vx=target.vx??target.dir*target.speed,vy=target.vy??0;
  const rx=target.x-origin.x,ry=target.y-origin.y;
  const a=vx*vx+vy*vy-projectileSpeed*projectileSpeed;
  const b=2*(rx*vx+ry*vy),c=rx*rx+ry*ry;
  let t=Math.sqrt(c)/projectileSpeed;
  if(Math.abs(a)>1e-8){const discriminant=b*b-4*a*c;if(discriminant>=0){const d=Math.sqrt(discriminant),ts=[(-b-d)/(2*a),(-b+d)/(2*a)].filter(n=>n>0);if(ts.length)t=Math.min(...ts)}}else if(Math.abs(b)>1e-8&&-c/b>0)t=-c/b;
  t=Math.min(t,5);return {x:target.x+vx*t,y:target.y+vy*t};
 }
 update(dt,world){
  if(this.hp<=0)return;const w=SD.weapons[this.weapon];this.cooldown=Math.max(0,this.cooldown-dt);
  if(this.reload>0){this.reload=Math.max(0,this.reload-dt);if(this.reload===0)this.ammo=w.magazine;return}
  const maxRange=w.range*SD.Config.metersToPixels;
  const target=world.enemies.filter(e=>e.alive&&world.visibility.canSee(e,world.player)&&Math.hypot(e.x-this.x,e.y-this.y)<=maxRange).sort((a,b)=>Math.hypot(a.x-this.x,a.y-this.y)-Math.hypot(b.x-this.x,b.y-this.y))[0];
  if(!target||this.cooldown>0)return;
  if(this.ammo<=0){this.reload=w.reload;return}
  const start={x:this.x,y:this.y-5};
  // Diving drones have a dynamic trajectory: estimate velocity from previous frame when available.
  const aim=SD.Soldier.lead(start,target,w.projectileSpeed);
  // Every fifth shot on average deliberately passes close to the predicted interception point.
  // Use a lateral offset based on the drone's collision radius, not an arbitrary
  // angular spread (which used to send shots far away at long distances).
  const missed=Math.random()<0.20;
  let aimX=aim.x,aimY=aim.y;
  if(missed){
   const dx=aim.x-start.x,dy=aim.y-start.y;
   const length=Math.hypot(dx,dy)||1;
   const side=Math.random()<0.5?-1:1;
   const clearance=target.radius+w.radius+5+Math.random()*10;
   aimX+=side*(-dy/length)*clearance;
   aimY+=side*(dx/length)*clearance;
  }
  const angle=Math.atan2(aimY-start.y,aimX-start.x);
  const projectile=new SD.Projectile().reset(start.x,start.y,Math.cos(angle)*w.projectileSpeed,Math.sin(angle)*w.projectileSpeed,w,'npc');
  // The chosen miss cannot damage its intended target, but can naturally hit
  // another drone if its actual trajectory intersects one.
  projectile.missedShot=missed;
  projectile.missTarget=missed?target:null;
  world.projectiles.push(projectile);
  this.ammo--;this.cooldown=1/w.fireRate;if(this.ammo===0)this.reload=w.reload;
 }
 render(ctx){const x=this.x,y=this.y;ctx.save();ctx.fillStyle=this.uniform?'#728c64':'#627b63';ctx.fillRect(x-11,y-5,22,28);if(this.vest){ctx.fillStyle='#414c46';ctx.fillRect(x-9,y,18,14)}ctx.fillStyle='#c89c73';ctx.fillRect(x-7,y-21,14,15);ctx.fillStyle='#526c58';ctx.fillRect(x-11,y-24,22,6);ctx.fillStyle='#344347';ctx.fillRect(x-8,y+22,6,9);ctx.fillRect(x+3,y+22,6,9);ctx.fillStyle='#f0da9a';ctx.fillRect(x-11,y-33,22*Math.max(0,this.hp/this.maxHP),3);ctx.restore()}
};
