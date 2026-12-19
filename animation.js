'use strict';
// Frame-accurate reusable timeline: event callbacks are delivered once per playback,
// independent of variable render frequency. Clips may loop or finish naturally.
class Animator{
 constructor(clips,initial='idle'){this.clips=clips;this.play(initial,true)}
 play(name,force=false){if(!force&&this.name===name)return false;if(!this.clips[name])throw Error('Unknown clip '+name);this.name=name;this.time=0;this.finished=false;this.fired=new Set();return true}
 get clip(){return this.clips[this.name]}
 get duration(){return this.clip.duration||this.clip.frames.length/(this.clip.fps||10)}
 get progress(){return Math.min(1,this.time/this.duration)}
 get frame(){return this.clip.frames[Math.min(this.clip.frames.length-1,Math.floor(this.progress*this.clip.frames.length))]}
 tick(dt,emit=()=>{}){if(this.finished)return;const prev=this.time;this.time+=dt;for(const [name,at] of Object.entries(this.clip.events||{}))if(!this.fired.has(name)&&prev<=at&&this.time>=at){this.fired.add(name);emit(name)}if(this.time>=this.duration){if(this.clip.loop){this.time%=this.duration;this.fired.clear()}else{this.time=this.duration;this.finished=true;emit('end')}}}
}
const seq=(frames,duration,loop=false,events={})=>({frames,duration,loop,events});
const VIR_CLIPS={
 idle:seq(['vir','vir'],1.4,true),walk:seq(['run0','run1','run2','run3'],.65,true),run:seq(['run0','run1','run2','run3'],.34,true),
 turn:seq(['run1','vir'],.16),light1:seq(['attack0','attack1','attack2','attack3'],.48,false,{hit:.23}),
 light2:seq(['attack3','attack0','attack2','attack3'],.5,false,{hit:.25}),light3:seq(['attack1','attack0','attack2','attack3'],.65,false,{hit:.31}),
 heavy:seq(['virExtra0','virExtra0','virExtra1','attack3'],.92,false,{hit:.49}),dash:seq(['run1','virExtra1','attack2','attack3'],.52,false,{hit:.22}),
 dodge:seq(['virExtra4','virExtra4','run1','vir'],.38),guard:seq(['virExtra2'],.4,true),parry:seq(['virExtra3','virExtra2'],.32),
 counter:seq(['virExtra3','attack1','virExtra1','attack3'],.55,false,{hit:.22}),hurt:seq(['virExtra5','vir'],.35),stagger:seq(['virExtra5','virExtra5','vir'],.62),
 divine:seq(['virExtra3','virExtra7','virExtra1','vir'],.85,false,{hit:.39}),collect:seq(['virExtra6','virExtra7','vir'],1.1),
 death:seq(['virExtra5','virExtra4','virExtra6'],1.2),victory:seq(['virExtra7','virExtra7'],1.6,true)
};
function demonClips(id){if(id===6)id=5;else if(id===5)id=1;if([1,2,3,5].includes(id)){const q='new'+id+'_';return {
 idle:seq([q+'0'],1,true),walk:seq([q+'0',q+'1',q+'0',q+'2'],.70,true),run:seq([q+'1',q+'2'],.42,true),retreat:seq([q+'2',q+'0',q+'1',q+'0'],.70,true),
 prepare:seq([q+'4'],.55),attack:seq([q+'4',q+'3',q+'3',q+'0'],.55,false,{hit:.23}),special:seq([q+'4',q+'4',q+'3',q+'0'],.8,false,{hit:.35}),block:seq([q+'5'],.65,true),hurt:seq([q+'6',q+'0'],.28),stagger:seq([q+'6',q+'6',q+'0'],.65),death:seq([q+'6',q+'7',q+'7'],1.3)
 }}let q='d'+id+'_';return {
 idle:seq([q+'1',q+'3'],1,true),walk:seq([q+'0',q+'1',q+'2',q+'3'],.68,true),run:seq([q+'0',q+'1',q+'2',q+'3'],.38,true),
 retreat:seq([q+'3',q+'2',q+'1',q+'0'],.68,true),prepare:seq([q+'4'],.5),attack:seq([q+'4',q+'5',q+'5',q+'1'],.5,false,{hit:.17}),
 special:seq([q+'4',q+'4',q+'5',q+'3'],.76,false,{hit:.34}),block:seq([q+'4',q+'1'],.48,true),hurt:seq([q+'6',q+'3'],.28),stagger:seq([q+'6',q+'6',q+'1'],.75),
 death:seq([q+'6',q+'6',q+'7',q+'7'],1.25)
}}
