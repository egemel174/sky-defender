SD.CombatSystem=class{
  constructor(world,damage,weapons){this.world=world;this.damage=damage;this.weapons=weapons;this.attackArea=new SD.AttackAreaSystem(world,damage)}
  update(dt){
    const world=this.world;
    for(const e of world.enemies){
      if(!e.alive)continue;
      if(e.kind==='attacker'&&!this.weapons.unlocked('rifle')){
        Object.setPrototypeOf(e,SD.Drone.prototype);e.kind='drone';e.dive=false;e.exited=false;
        e.update(dt);
      }else if(e.kind==='attacker'){
        const oldX=e.x,oldY=e.y;
        e.update(dt,this.attackArea.getDefenders());
        const p=e.target;
        // Swept collision: a fast dive cannot skip the player between frames.
        if(e.alive&&!e.miss&&p&&p.hp>0&&SD.CollisionSystem.segmentCircle(oldX,oldY,e.x,e.y,p.x,p.y,e.radius+p.radius)){
          e.alive=false;
          this.attackArea.apply(e,e.x,e.y,p);
          world.explode(e.x,e.y,1.3);
        }
        if(e.alive&&e.exited&&e.dive){e.alive=false;world.explode(e.x,e.y,1.1)}
      }else e.update(dt);
    }
    for(const p of world.projectiles){
      if(!p.alive)continue;
      const a={x:p.x,y:p.y};p.update(dt);
      if(!p.alive)continue;
      if(p.owner==='player'||p.owner==='npc'){
        for(const e of world.enemies){
          if(e.alive&&e!==p.missTarget&&SD.CollisionSystem.segmentCircle(a.x,a.y,p.x,p.y,e.x,e.y,e.radius+p.radius)){
            p.alive=false;this.damage.hitEnemy(e,p.damage,p.owner);break;
          }
        }
      }else{
        // Reserved for possible future enemies with projectile attacks.
        const player=world.player;
        if(SD.CollisionSystem.segmentCircle(a.x,a.y,p.x,p.y,player.x,player.y,player.radius+p.radius)){
          p.alive=false;this.damage.hitPlayer(p.damage);
        }
      }
    }
    for(const p of world.projectiles)if(!p.alive&&p.owner==='player')this.weapons.recycle(p);
    world.projectiles=world.projectiles.filter(p=>p.alive);
    world.enemies=world.enemies.filter(e=>e.alive&&!e.exited);
  }
};
