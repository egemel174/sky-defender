SD.Environment=class{
 constructor(){this.t=0;this.clouds=Array.from({length:110},(_,i)=>({x:(i*811)%SD.Config.worldWidth,y:70+(i*383)%(SD.Config.groundY-260),s:.65+(i%4)*.26,v:3+(i%7)}))}
 update(dt){this.t+=dt;for(const c of this.clouds){c.x+=c.v*dt;if(c.x>SD.Config.worldWidth+80)c.x=-80}}
 render(ctx){const W=SD.Config.worldWidth,H=SD.Config.worldHeight,G=SD.Config.groundY;
 const g=ctx.createLinearGradient(0,0,0,G);g.addColorStop(0,'#234765');g.addColorStop(.7,'#75a3b2');g.addColorStop(1,'#bccab5');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#d9e7dc';ctx.globalAlpha=.13;ctx.beginPath();ctx.arc(W*.76,180,92,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
 // Avoid drawing off-screen cloud sprites on a much larger map.
 for(const c of this.clouds){ctx.save();ctx.translate(c.x,c.y);ctx.scale(c.s,c.s);ctx.globalAlpha=.23;ctx.fillStyle='#e7e9e2';ctx.fillRect(-34,-5,74,16);ctx.fillRect(-14,-16,45,19);ctx.fillRect(11,-22,27,19);ctx.restore()}
 ctx.fillStyle='#66858b';for(let i=0;i<Math.ceil(W/82)+1;i++){let x=i*82;ctx.beginPath();ctx.moveTo(x,G);ctx.lineTo(x+43,G-58-(i*19)%89);ctx.lineTo(x+115,G);ctx.fill()}
 ctx.fillStyle='#506d61';ctx.fillRect(0,G,W,H-G);ctx.fillStyle='#829579';ctx.fillRect(0,G,W,15);ctx.fillStyle='#344f46';ctx.fillRect(0,G+62,W,H-G-62);
 ctx.fillStyle='#92a582';for(let i=0;i<800;i++){let x=(i*127+11)%W,y=G+19+(i*73)%(H-G-21);ctx.fillRect(x,y,9+(i%4)*3,2)}this.drawBase(ctx)}
 drawBase(ctx){const x=SD.Config.worldWidth/2,y=SD.Config.groundY;ctx.fillStyle='#334a48';ctx.fillRect(x-93,y-3,183,16);ctx.fillStyle='#576e61';ctx.fillRect(x-62,y-9,140,9);ctx.fillStyle='#a6aa8a';for(let i=0;i<8;i++){ctx.fillRect(x-89+i*23,y-8,21,11);ctx.fillStyle='#667764';ctx.fillRect(x-87+i*23,y-3,18,3);ctx.fillStyle='#a6aa8a'}ctx.fillStyle='#273e3d';ctx.fillRect(x-113,y+14,225,10)}
};