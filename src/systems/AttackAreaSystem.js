// Resolves an explosion against individual defenders. Target count is a hard cap.
// A direct-hit kamikaze drone can injure only its intended defender, even if units overlap.
SD.AttackAreaSystem=class{
 constructor(world,damage){this.world=world;this.damage=damage}
 getDefenders(){return [this.world.player,...this.world.soldiers].filter(d=>d.hp>0)}
 pickTarget(enemy){
  const candidates=this.getDefenders().filter(d=>Math.hypot(d.x-enemy.x,d.y-enemy.y)<=SD.enemyData[enemy.kind].diveTriggerRange);
  return candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:null;
 }
 // Future multi-target explosions are ordered by distance to impact point; primary is included first.
 apply(enemy,impactX,impactY,primary){
  const data=SD.enemyData[enemy.kind];const limit=Math.max(0,data.impactTargets||0);
  if(!limit)return [];
  const defenders=this.getDefenders();
  const affected=[];
  if(primary&&defenders.includes(primary))affected.push(primary);
  if(limit>affected.length){
   const extra=defenders.filter(d=>d!==primary&&Math.hypot(d.x-impactX,d.y-impactY)<=data.impactRadius)
      .sort((a,b)=>Math.hypot(a.x-impactX,a.y-impactY)-Math.hypot(b.x-impactX,b.y-impactY));
   affected.push(...extra.slice(0,limit-affected.length));
  }
  for(const defender of affected)this.damage.hitDefender(defender,enemy.damage);
  return affected;
 }
};
