// All drones spawn outside the map perimeter and fly into the playfield.
SD.SpawnSystem=class{
 constructor(world,canAttack=()=>true){this.world=world;this.canAttack=canAttack;this.timer=4;this.count=0}
 update(dt){
  this.timer-=dt;
  if(this.timer>0||this.world.enemies.length>=SD.Config.maxEnemies)return;
  this.count++;
  const fromLeft=Math.random()<.5;
  const dir=fromLeft?1:-1;
  const x=fromLeft?-SD.Config.spawnMargin:SD.Config.worldWidth+SD.Config.spawnMargin;
  // Flight lanes pass near the defended base, but remain above ground.
  const y=SD.Config.groundY-145-Math.random()*190;
  const attackProbability=Math.min(.40,.20+this.world.time/450);
  // Early game: if the player owns only a stone, all aircraft fly by.
  const kind=this.canAttack()&&Math.random()<attackProbability?'attacker':'drone';
  this.world.enemies.push(SD.EnemyFactory.create(kind,x,y,dir));
  this.timer=SD.Config.spawnInterval*(.8+Math.random()*.55);
 }
};