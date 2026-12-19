'use strict';
const ART={};
function loadArt(){return Promise.all(Object.entries(ASSETS).map(([key,src])=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>{ART[key]=im;resolve()};im.onerror=()=>reject(Error('Asset load failed: '+key));im.src=src})))}
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function ellipse(x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
function txt(s,x,y,c='#fff3ce',size=10){g.font='bold '+size+'px sans-serif';g.textAlign='center';g.fillStyle='#100d19';g.fillText(s,x+1,y+1);g.fillStyle=c;g.fillText(s,x,y)}
function ring(x,y,radius,color,ratio=.34,lw=2){g.save();g.translate(x,y);g.scale(1,ratio);g.strokeStyle=color;g.lineWidth=lw;g.beginPath();g.arc(0,0,Math.max(1,radius),0,Math.PI*2);g.stroke();g.restore()}
const stageArt=CHAPTERS.map((c,i)=>'realm'+(i===6?5:i===5?1:i)),themes=CHAPTERS.map(c=>c.color);
function backdrop(c,z){const im=ART[stageArt[z]]||ART.forest;if(im){const h=360,w=Math.max(640,im.width/im.height*h);
// Continuous world scrolling: alternating mirrored panels meet at identical edges.
const offset=Math.max(0,c), tile=Math.floor(offset/w), local=offset-tile*w;
g.save();g.imageSmoothingEnabled=true;
for(let j=0;j<=Math.ceil(640/w)+1;j++){const x=j*w-local;g.save();g.translate(x+((tile+j)%2?w:0),0);if((tile+j)%2)g.scale(-1,1);g.drawImage(im,0,0,w+.5,h);g.restore()}
g.restore()}else r(0,0,640,360,'#1d3933');
// Independent decorative depth layers, world art remains at 1x.
for(const [speed,base,col] of [[.10,42,'#d3e9df12'],[.25,105,'#102c2540'],[.50,190,'#10251d35']]){for(let i=0;i<9;i++){const x=((i*143-c*speed)%1287+1287)%1287-120;if(speed===.10)ellipse(x,base+i%3*12,65,12,col);else{g.fillStyle=col;g.beginPath();g.moveTo(x-42,base+65);g.lineTo(x,base-55-i%3*12);g.lineTo(x+42,base+65);g.fill()}}}
// Moving floor surface details and foreground vegetation follow world camera, not mirrored background.
for(let i=0;i<22;i++){const x=((i*91-c)%740+740)%740-50;const y=319+(i*11%29);g.globalAlpha=.50;r(x,y,12+i%4*4,1,z===0?'#c1c58e':'#b59882');g.globalAlpha=1;}
if(z===2){g.strokeStyle='#c0e6ff49';for(let i=0;i<30;i++){let x=((i*83+t*95)%700)-30,y=(i*53+t*125)%360;g.beginPath();g.moveTo(x,y);g.lineTo(x-8,y+20);g.stroke()}}
for(let i=0;i<24;i++){const xx=((i*117.137+t*(i%3+4)-c*.28)%680+680)%680-20,yy=75+(i*57%224)+Math.sin(t+i)*8;g.globalAlpha=.36+(Math.sin(t*2+i)+1)*.25;ellipse(xx,yy,3,3,themes[z]+'35');r(xx,yy,1.4,1.4,themes[z])}g.globalAlpha=1;let fog=g.createLinearGradient(0,155,0,225);fog.addColorStop(0,'#d7ffe000');fog.addColorStop(.6,'#c9f4d215');fog.addColorStop(1,'#d7ffe000');r(0,155,640,70,fog)}
function actor(x,y,enemy,menu=false){const a=enemy?e:p;if(!a)return;let key=menu?'vir':a.anim.frame;let im=ART[key]||ART[enemy?'enemy'+(a.id===6?5:a.id):'vir']||ART[enemy?'enemy5':'vir'];if(!im)return;
const framed=key.startsWith('new')||key.startsWith('d'+(enemy?a.id:'' )+'_')||key.startsWith('virExtra');
let h=menu?205:enemy?[108,130,135,128,151,166,166][a.id]||166:key.startsWith('attack')?106:96;if(framed)h*=1.10;if(enemy&&a.id===2&&a.phase>=2)h*=1.15;if(enemy&&!a.major)h*=.78;const w=h*im.width/im.height,dir=enemy?-a.face:a.face;
ellipse(x,y,Math.max(16,w*.27),5,'#090c1099');
if(!enemy&&a.dodge>0||enemy&&a.mode==='attack'&&['dash','teleport'].includes(a.intent)){g.globalAlpha=.18;for(let k=3;k>0;k--){g.save();g.translate(x-a.face*k*13,y);g.scale(dir,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}g.globalAlpha=1}
g.save();g.translate(x,y);g.scale(dir,1);if(enemy&&a.flash>0)g.globalAlpha=.70;if(!enemy&&p.inv>0&&p.h>0&&Math.floor(t*20)%2===0)g.globalAlpha=.65;g.drawImage(im,-w/2,-h,w,h);g.restore();
if(!enemy&&a.action&&MOVES[a.action]&&a.anim.progress>.38&&a.anim.progress<.75){const progress=a.anim.progress,start=-1.8+progress*1.7;g.save();g.translate(x+a.face*12,y-40);g.scale(a.face,1);g.strokeStyle=a.action==='heavy'?'#ffab4fbb':'#ffdc8b88';g.lineWidth=a.action==='heavy'?16:9;g.beginPath();g.arc(0,0,57,start,start+1.22);g.stroke();g.strokeStyle='#fff5ce';g.lineWidth=3;g.beginPath();g.arc(0,0,61,start,start+1.1);g.stroke();g.restore()}}
function storyLayer(i,elapsed,alpha=1){const im=ART['story'+i]||ART.forest;if(!im)return;g.save();g.globalAlpha=alpha;r(0,0,640,360,'#080a0f');const zoom=1.015+elapsed*.012,ww=640*zoom,hh=ww*im.height/im.width;g.drawImage(im,-(ww-640)*(.35+i%2*.3),(360-hh)/2,ww,hh);
if(i===0){for(let j=0;j<5;j++){const x=(j*91+elapsed*30)%640,y=50+j*8;g.strokeStyle='#d6e7c6';g.lineWidth=1;g.beginPath();g.moveTo(x-5,y);g.lineTo(x,y+3*Math.sin(t*6+j));g.lineTo(x+5,y);g.stroke()}}
if(i===1&&Math.floor(elapsed*4)%11===0)r(0,0,640,360,'#d4c5ff37');
if(i===2){for(let j=0;j<5;j++){const a=j*1.256-1.4,d=20+elapsed*25;g.save();g.translate(320+Math.cos(a)*d,175+Math.sin(a)*d*.7);g.rotate(t+j);r(-5,-5,10,10,themes[j]);g.restore()}}
if(i===3){const id=Math.min(4,Math.floor(elapsed));const im=ART['enemy'+id];if(im){const h=174,w=h*im.width/im.height;g.drawImage(im,320-w/2,285-h,w,h);txt(D[id][0],320,300,themes[id],12)}}
for(let j=0;j<25;j++){const x=(j*97+elapsed*(6+j%4))%640,y=40+(j*53%280);g.globalAlpha=alpha*(.2+(Math.sin(t+j)+1)*.3);r(x,y,2,2,i===1?'#d8b1ff':'#ffe6a0')}g.restore()}
function draw(){g.setTransform(canvas.width/640||1,0,0,canvas.height/360||1,0,0);if(state==='intro'||state==='introPause'){const i=Math.min(7,Math.floor(cut/5)),local=cut-i*5;storyLayer(i,local);if(i>0&&local<.55)storyLayer(i-1,5,1-local/.55);return}
if(['chapter','reward','map'].includes(state)){let im=ART[state==='map'?'worldmap':'chapter'+(zone===6?5:zone===5?1:zone)]||ART[stageArt[zone]];r(0,0,640,360,'#0b1020');if(im){let dw=640,dh=dw*im.height/im.width;if(state==='map'&&dh<360){dh=360;dw=dh*im.width/im.height}g.drawImage(im,(640-dw)/2,(360-dh)/2,dw,dh)}if(state==='map'){for(let i=0;i<TOTAL;i++){let xx=67+i*101,yy=213-Math.sin(i)*60;ellipse(xx,yy,12,12,i<=zone?'#edd19b':'#686b75');txt(String(i+1),xx,yy+4,'#241e23',12)}}return}

const cinematic=state==='menu',z=cinematic?0:zone,c=cinematic?t*13:cam;g.save();if(!cinematic&&settings.shake&&shake>0)g.translate(Math.sin(t*86)*shake*14,Math.cos(t*78)*shake*10);backdrop(c,z);if(!cinematic)g.translate(0,-cameraManager.y);
if(cinematic){actor(487,319,false,true)}else{
for(const a of hazards){const xx=a.x-cam;if(xx<-70||xx>710)continue;const active=a.clock>2.25&&a.clock<2.85,warning=a.clock>1.55;ring(xx,a.y,a.radius,active?'#ff5b4b':warning?'#ffd16b':'#7d496750',.55,active?4:2);if(active){for(let j=0;j<7;j++)ellipse(xx+(j-3)*5,a.y-8-Math.sin(t*8+j)*7,3,7, themes[z]+'aa')}if(warning)txt(active?'CORRUPTION':'!',xx,a.y-22,active?'#ff9880':'#ffe39a',10)}for(const a of pickups){if(a.used)continue;const xx=a.x-cam,yy=a.y-16+Math.sin(t*4)*3;if(xx<-35||xx>675)continue;const col=a.type==='Maran'?'#ff70bc':'#aaff9d';ellipse(xx,yy,14,12,col+'44');let im=ART['item'+a.type];if(im)g.drawImage(im,xx-14,yy-17,28,28);else r(xx-5,yy-5,10,10,col);txt(a.type==='Maran'?'AVOID':a.type,xx,yy-19,col,9)}
if(!ward.done&&ward.x-cam>-60&&ward.x-cam<700){let x=ward.x-cam;ring(x,ward.y,27,'#ffda8d',.5,3);g.save();g.translate(x,ward.y-26);g.rotate(t*.5);r(-8,-8,16,16,'#e4b767');r(-4,-4,8,8,'#fff6ca');g.restore();txt('G • WARD',x,ward.y-40,'#ffe7a3',11)}
if(e&&e.mode==='prepare'){const xx=['dash','teleport','meteor'].includes(e.intent)?e.targetX:e.x,yy=['dash','teleport','meteor'].includes(e.intent)?e.targetY:e.y,rad=['shock','stomp','poisonRing'].includes(e.intent)?85:50;ring(xx-cam,yy,rad,'#ff665caa',.34,3);ring(xx-cam,yy,rad*(1-clamp(e.timer/.85,0,1)),'#fff2a3',.34,3);txt(e.intent.toUpperCase(),e.x-cam,e.y-(e.id===4?173:122),'#ffdc9c',10)}
for(const a of rings){ring(a.x-cam,a.y,a.rad,a.friendly?(a.agni?'#ffd070':'#c5fff0'):'#ff8b59',.4,4);ring(a.x-cam,a.y,a.rad+8,a.friendly?'#46eac477':'#fe3e6277',.4,2)}
const actors=[{x:p.x,y:p.y,b:false}];if(e)actors.push({x:e.x,y:e.y,b:true});actors.sort((a,b)=>a.y-b.y);for(const a of actors)actor(a.x-cam,a.y,a.b);
if(p.boost>0)ring(p.x-cam,p.y,22,'#aaff95',.43,2);if(p.shield>0)ring(p.x-cam,p.y-35,33,'#c7e4ff',1.15,2);if(p.guard)ring(p.x-cam,p.y-40,30,'#b4ffda',1.25,3);if(e&&e.armor>0)ring(e.x-cam,e.y-55,48,'#ffd878',1.15,3);if(e&&e.mode==='block')ring(e.x-cam,e.y-48,38,'#f6c970aa',1.1,3);
for(const s of shots){const xx=s.x-cam,yy=s.y-22,col=s.poison?'#9dff60':'#ff853d';ellipse(xx,yy,13,9,col+'55');ellipse(xx,yy,7,6,col);ellipse(xx,yy,3,3,'#fff9bb');for(let j=1;j<5;j++)ellipse(xx-s.vx*.025*j,yy-s.vy*.025*j,Math.max(1,6-j),Math.max(1,5-j),col+'77')}
if(crystal){const x=crystal.x-cam,y=crystal.y-25+Math.sin(t*4)*4;ring(x,crystal.y,26,'#c5f5be99');g.save();g.translate(x,y);g.rotate(t*.65);g.shadowBlur=18;g.shadowColor=themes[z];r(-9,-9,18,18,themes[z]);r(-6,-6,4,12,'#ffffff');g.restore()}
for(const a of particles){g.globalAlpha=Math.min(1,a.l*3);r(a.x-cam,a.y,3+a.l*4,3+a.l*4,a.col)}g.globalAlpha=1;for(const a of labels)txt(a.text,a.x-cam,a.y,a.col,12);
if(!e&&!crystal){const xx=clearStage?endX-cam:wave===2&&!ward.done?ward.x-cam:gates[Math.min(2,wave)]-cam;ring(xx,285,18,'#f6ce8aaa');txt(clearStage?'NEXT SHRINE':'→',xx,261,'#ffdf99',9)}
}
g.restore();if(!cinematic){for(let i=0;i<18;i++){const x=((i*83-c*1.2)%1494+1494)%1494-40;g.strokeStyle='#183a2c99';g.lineWidth=3;g.beginPath();g.moveTo(x,360);g.quadraticCurveTo(x-12,344,x-18,336);g.moveTo(x,360);g.quadraticCurveTo(x+9,342,x+18,338);g.stroke()}}const vig=g.createRadialGradient(320,175,145,320,175,365);vig.addColorStop(0,'#0000');vig.addColorStop(1,'#06121190');r(0,0,640,360,vig);if(transition>0)r(0,0,640,360,'rgba(0,0,0,'+(1-Math.abs(transition-.5)*2)+')')}
