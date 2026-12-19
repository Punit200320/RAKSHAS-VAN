// Decaying action-history utility AI. No future-input access or ML.
const newProfile=()=>({light:0,heavy:0,guard:0,dodge:0,ranged:0,sprint:0,near:0,far:0});
function observePlayer(dt){for(const k of Object.keys(profile))profile[k]*=Math.exp(-dt/8);if(p.guard)profile.guard+=dt*1.6;if(p.running)profile.sprint+=dt;if(e){const d=Math.abs(e.x-p.x);profile[d>115?'far':'near']+=dt}}
function chooseIntent(distance){
 const id=e.id,options=[
 {claw:2.8,lunge:2.2,shock:.25,block:.3},
 {stomp:2.9,fire:2.2,claw:1.4,block:.6},
 {dash:3,lunge:2.6,claw:1.5,shock:1.0},
 {teleport:2.4,fire:3,claw:1.1,block:.5},
 {block:1.9,shock:2.6,claw:2.3,fire:1.7},
 {meteor:2.4,shock:2.5,dash:2.5,fire:2.3,claw:1.6}
 ][id===6?5:id],weights={...options},reason=[];
 if(settings.adaptive!==false){
 if(profile.heavy>profile.light*.7+1.3){weights.block=(weights.block||0)+2.1;weights.dash=(weights.dash||0)+.8;reason.push('Heavy spam: defend/counter')}
 if(profile.guard>1.2){weights.shock=(weights.shock||0)+2;weights.stomp=(weights.stomp||0)+1;reason.push('Guard use: area pressure')}
 if(profile.dodge>1.5){weights.fire=(weights.fire||0)+1.0;reason.push('Dodge use: delayed volley')}
 if(distance>105||profile.far>3){weights.fire=(weights.fire||0)+1.1;weights.lunge=(weights.lunge||0)+1.1;reason.push('Range: close gap')}
 if(e.phase>=2){weights.shock=(weights.shock||0)+.8;weights.dash=(weights.dash||0)+.5;reason.push('Phase '+e.phase)}
 }
 if(distance>120)weights.claw=(weights.claw||0)*.25;
 if(e.lastIntent)weights[e.lastIntent]=(weights[e.lastIntent]||0)*.36;
 if(e.blockCd>0)weights.block=0;
 let selected='claw',top=-Infinity,scored={};for(const [k,v] of Object.entries(weights)){const s=v+random()*.85;scored[k]=Math.round(s*100)/100;if(v>0&&s>top){top=s;selected=k}}
 e.lastIntent=selected;e.insight={selected,reason:reason.join(' • ')||'Distance, phase, cooldown and variation',scores:scored};return selected
}
