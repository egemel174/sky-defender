SD.SaveSystem=class{
 constructor(){this.key='sky-defender-v05';this.data={team:null,language:'ru',music:60,effects:80,nickname:'Защитник',kills:0,rounds:0,best:0,money:0,xp:0,ownedWeapons:['stone'],ownedEquipment:[],equippedEquipment:{uniform:null,armor:null},binocularEnabled:false,soldiers:[]};this.defaults=JSON.parse(JSON.stringify(this.data));
 let raw=null;try{raw=JSON.parse(localStorage.getItem(this.key)||'null');if(!raw){const previous=JSON.parse(localStorage.getItem('sky-defender-v04')||localStorage.getItem('sky-defender-v03')||'null');if(previous)raw=previous}if(raw&&typeof raw==='object')for(const k of Object.keys(this.data))if(Object.hasOwn(raw,k))this.data[k]=raw[k]}catch(e){console.warn('Save unavailable',e)}
 if(!['red','blue'].includes(this.data.team))this.data.team=null;if(!Array.isArray(this.data.ownedWeapons))this.data.ownedWeapons=['stone'];if(!this.data.ownedWeapons.includes('stone'))this.data.ownedWeapons.push('stone');if(!Array.isArray(this.data.ownedEquipment))this.data.ownedEquipment=[];if(!this.data.ownedEquipment.includes('binocular'))this.data.binocularEnabled=false;if(!Array.isArray(this.data.soldiers))this.data.soldiers=[];
 for(const soldier of this.data.soldiers)this.normalizeSoldier(soldier);
 // Migrating older saves: previously purchased clothing/armor were always active.
 if(!this.data.equippedEquipment||typeof this.data.equippedEquipment!=='object')this.data.equippedEquipment={uniform:null,armor:null};
 for(const [slot,item] of [['uniform','uniform'],['armor','vest']]){
  if(raw&&!Object.hasOwn(raw,'equippedEquipment')&&this.data.ownedEquipment.includes(item))this.data.equippedEquipment[slot]=item;
  if(this.data.equippedEquipment[slot]!==item||!this.data.ownedEquipment.includes(item))this.data.equippedEquipment[slot]=null;
 }
 this.save()}
 normalizeSoldier(s){
  if(!s||typeof s!=='object')return;
  if(!Array.isArray(s.ownedWeapons))s.ownedWeapons=['stone',...(s.rifle?['rifle']:[])];
  if(!s.ownedWeapons.includes('stone'))s.ownedWeapons.unshift('stone');
  if(!Array.isArray(s.ownedEquipment))s.ownedEquipment=[...(s.uniform?['uniform']:[]),...(s.vest?['vest']:[])];
  if(!s.equipped||typeof s.equipped!=='object')s.equipped={weapon:s.rifle?'rifle':'stone',uniform:s.uniform?'uniform':null,armor:s.vest?'vest':null};
  if(!s.ownedWeapons.includes(s.equipped.weapon))s.equipped.weapon='stone';
  if(s.equipped.uniform&&!s.ownedEquipment.includes(s.equipped.uniform))s.equipped.uniform=null;
  if(s.equipped.armor&&!s.ownedEquipment.includes(s.equipped.armor))s.equipped.armor=null;
 }
 soldierBuy(index,item,price){
  const s=this.data.soldiers[index];if(!s||this.data.money<price)return false;this.normalizeSoldier(s);
  const list=item==='rifle'?s.ownedWeapons:s.ownedEquipment;
  if(!['rifle','uniform','vest'].includes(item)||list.includes(item))return false;
  this.data.money-=price;list.push(item);this.save();return true;
 }
 soldierSelect(index,slot,item){
  const s=this.data.soldiers[index];if(!s)return false;this.normalizeSoldier(s);
  if(slot==='weapon'&&!s.ownedWeapons.includes(item))return false;
  if(slot==='uniform'&&item!==null&&!s.ownedEquipment.includes(item))return false;
  if(slot==='armor'&&item!==null&&!s.ownedEquipment.includes(item))return false;
  if(!['weapon','uniform','armor'].includes(slot))return false;
  s.equipped[slot]=item;this.save();return true;
 }
 resetProgress(){this.data=JSON.parse(JSON.stringify(this.defaults));try{for(const key of [this.key,'sky-defender-v04','sky-defender-v03'])localStorage.removeItem(key)}catch(e){console.warn('Reset storage unavailable',e)}this.save()}
 save(){try{localStorage.setItem(this.key,JSON.stringify(this.data))}catch(e){console.warn('Local save unavailable',e)}}
 set(key,value){if(Object.hasOwn(this.data,key)){this.data[key]=value;this.save()}}
 reward(money,xp){this.data.money+=money;this.data.xp+=xp;this.save()}
 get level(){return 1+Math.floor(this.data.xp/100)}
 get rank(){const level=this.level;return [...SD.ranks].reverse().find(rank=>level>=rank.level).name}
 owns(id){return this.data.ownedWeapons.includes(id)}
 buy(id,price){if(this.owns(id)||this.data.money<price)return false;this.data.money-=price;this.data.ownedWeapons.push(id);this.save();return true}
 ownsEquipment(id){return this.data.ownedEquipment.includes(id)}
 isEquipped(item){const slot=item==='uniform'?'uniform':item==='vest'?'armor':null;return slot!==null&&this.data.equippedEquipment[slot]===item}
 selectEquipment(item){const slot=item==='uniform'?'uniform':item==='vest'?'armor':null;
  if(!slot||!this.ownsEquipment(item))return false;
  this.data.equippedEquipment[slot]=this.data.equippedEquipment[slot]===item?null:item;
  this.save();return true;
 }
 buyEquipment(id,price){if(this.ownsEquipment(id)||this.data.money<price)return false;this.data.money-=price;this.data.ownedEquipment.push(id);this.save();return true}
 hireSoldier(price=250){if(this.data.money<price||this.data.soldiers.length>=6)return false;this.data.money-=price;this.data.soldiers.push({ownedWeapons:['stone'],ownedEquipment:[],equipped:{weapon:'stone',uniform:null,armor:null}});this.save();return true}
 equipSoldier(index,item,price){return this.soldierBuy(index,item,price)}
 record(kills){this.data.kills+=kills;this.data.rounds++;this.data.best=Math.max(this.data.best,kills);this.save()}
};