SD.Drone=class extends SD.Enemy{
 constructor(x,y,dir){super(x,y,'drone',dir);this.entered=false}
 update(dt){const oldX=this.x,oldY=this.y;super.update(dt);this.x+=this.dir*this.speed*dt;this.y=this.baseY+Math.sin(this.age*1.6+this.phase)*9;
  this.vx=dt>0?(this.x-oldX)/dt:this.dir*this.speed;this.vy=dt>0?(this.y-oldY)/dt:0;
  if(this.x>=0&&this.x<=SD.Config.worldWidth)this.entered=true;
  if(this.entered&&(this.x< -this.radius||this.x>SD.Config.worldWidth+this.radius))this.exited=true;
 }
};