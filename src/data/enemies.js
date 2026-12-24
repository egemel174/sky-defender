// Prototype parameters. Area impact is measured in defenders (player or NPC), not drone health.
// Future aircraft archetypes are registered here but are NOT spawned in MVP v0.9.
SD.enemyData=Object.freeze({
  drone:{hp:65,speed:205,damage:0,attackChance:0,radius:20,color:'#cbd2c8',score:1,impactTargets:0,impactRadius:0},
  attacker:{hp:65,speed:205,diveSpeedMultiplier:1,diveAcceleration:115,diveMaxMultiplier:2.2,diveTriggerRange:1100,damage:12,attackChance:1,radius:20,color:'#cbd2c8',score:1,impactTargets:1,impactRadius:70}
});
// Extensible attack patterns; future airplane-type loitering munition: 3 defenders.
SD.attackAreaPresets=Object.freeze({small:{maxTargets:1,radius:70},aircraft:{maxTargets:3,radius:220}});
