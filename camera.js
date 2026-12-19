'use strict';
class CameraManager {
 constructor(){this.x=0;this.y=0;this.zoom=1;this.deadX=22;this.deadY=8;this.look=45;}
 reset(x=75,y=284){this.x=clamp(x-320,0,endX-640);this.y=clamp(y-284,-20,20);this.zoom=1;}
 update(p,dt){const a=1-Math.exp(-dt*9),target=clamp(p.x-320+(p.moving?p.face*this.look:0),0,endX-640);if(Math.abs(target-this.x)>this.deadX)this.x+=(target-this.x)*a;const y=clamp(p.y-284,-20,20);if(Math.abs(y-this.y)>this.deadY)this.y+=(y-this.y)*a;this.x=clamp(this.x,Math.min(endX-640,Math.max(0,p.x-570)),Math.min(endX-640,Math.max(0,p.x-70)));this.zoom+=(1-this.zoom)*a;return this.x;}
}
const cameraManager=new CameraManager();
