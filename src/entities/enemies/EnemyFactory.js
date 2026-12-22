SD.EnemyFactory={create(kind,x,y,dir){return kind==='attacker'?new SD.AttackingDrone(x,y,dir):new SD.Drone(x,y,dir)}};
