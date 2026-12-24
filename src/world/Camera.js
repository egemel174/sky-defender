SD.Camera=class{
 constructor(){this.width=SD.Config.width;this.height=SD.Config.height;this.worldWidth=SD.Config.worldWidth;this.worldHeight=SD.Config.worldHeight;this.zoom=1;
 // A whole-map zoom is the smaller ratio: both world dimensions must fit on the screen.
 this.minZoom=Math.min(this.width/this.worldWidth,this.height/this.worldHeight);this.maxZoom=2.2;this.reset()}
 clamp(){
  const visibleW=this.width/this.zoom,visibleH=this.height/this.zoom;
  // When the map is smaller than the viewport, center it instead of sticking it to an edge.
  this.x=visibleW>=this.worldWidth?(this.worldWidth-visibleW)/2:SD.MathUtils.clamp(this.x,0,this.worldWidth-visibleW);
  this.y=visibleH>=this.worldHeight?(this.worldHeight-visibleH)/2:SD.MathUtils.clamp(this.y,0,this.worldHeight-visibleH);
 }
 screenToWorld(s){return {x:this.x+s.x/this.zoom,y:this.y+s.y/this.zoom}}
 worldToScreen(p){return{x:(p.x-this.x)*this.zoom,y:(p.y-this.y)*this.zoom}}
 apply(ctx){ctx.scale(this.zoom,this.zoom);ctx.translate(-this.x,-this.y)}
 panScreen(dx,dy){this.x-=dx/this.zoom;this.y-=dy/this.zoom;this.clamp()}
 setZoom(zoom,anchor={x:480,y:270}){const before=this.screenToWorld(anchor);this.zoom=SD.MathUtils.clamp(zoom,this.minZoom,this.maxZoom);this.x=before.x-anchor.x/this.zoom;this.y=before.y-anchor.y/this.zoom;this.clamp()}
 reset(){this.zoom=1;this.x=SD.Config.worldWidth/2-this.width/2;this.y=SD.Config.groundY-this.height*.67;this.clamp()}
};