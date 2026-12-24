// Kamikaze drones visually match regular drones. No guns; random defender target.
SD.AttackingDrone=class extends SD.Enemy{
 constructor(x,y,dir){super(x,y,'attacker',dir);this.dive=false;this.entered=false;this.diveSpeed=this.speed;this.aimX=0;this.aimY=0;this.miss=false;this.target=null}
 update(dt,defendersOrTarget){
  super.update(dt);const lastX=this.x,lastY=this.y;
  const data=SD.enemyData.attacker;
  const defenders=Array.isArray(defendersOrTarget)?defendersOrTarget:[defendersOrTarget];
  if(!this.dive){
   const candidates=defenders.filter(d=>d&&d.hp>0&&Math.hypot(d.x-this.x,d.y-this.y)<=data.diveTriggerRange);
   if(candidates.length){
    this.target=candidates[Math.floor(Math.random()*candidates.length)];this.dive=true;
    const fraction=Math.max(0,Math.min(1,this.hp/this.maxHP));
    this.miss=Math.random()>=(.10+.84*fraction);
    this.aimX=this.target.x+(this.miss?(Math.random()<.5?-1:1)*(105+Math.random()*115):0);
    this.aimY=this.target.y+(this.miss?35:0);
   }
  }
  if(this.dive){
   this.diveSpeed=Math.min(this.speed*data.diveMaxMultiplier,this.diveSpeed+data.diveAcceleration*dt);
   const dx=this.aimX-this.x,dy=this.aimY-this.y,dist=Math.hypot(dx,dy),step=Math.min(this.diveSpeed*dt,dist);
   if(dist>0){this.x+=dx/dist*step;this.y+=dy/dist*step}
   if(dist<=step+.01)this.exited=true;
  }else{this.x+=this.dir*this.speed*dt;this.y=this.baseY+Math.sin(this.age*1.6+this.phase)*9}
  this.vx=dt>0?(this.x-lastX)/dt:this.dir*this.speed;this.vy=dt>0?(this.y-lastY)/dt:0;
  if(this.x>=0&&this.x<=SD.Config.worldWidth)this.entered=true;
  if(!this.dive&&this.entered&&(this.x<-this.radius||this.x>SD.Config.worldWidth+this.radius))this.exited=true;
 }
};
