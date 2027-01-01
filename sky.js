'use strict';
const $=id=>document.getElementById(id), key='kautara.observatory.v1.', names=['Observatory','Pond','Wheel','Starlight'],slots=['Sun','Moon'], art=['A golden peacock beneath a cracked star','Stepping stones leading to the lotus gate','A celestial wheel and a golden feather','Bindu the elephant glowing above the river'];
let slot=null,s,blocked=false,paused=false;
const fresh=(round=0)=>({round,stage:0,solved:false,n:0,mask:0,tries:0,hints:0,miss:false,help:false});
function load(i){
 try{let raw=localStorage.getItem(key+i);if(raw===null)return fresh();
 let a=JSON.parse(raw);
 if(!a||!['round','stage','n','mask','tries','hints'].every(k=>Number.isSafeInteger(a[k])&&a[k]>=0)||a.stage>4||a.n>[3,0,7,25,0][a.stage]||a.mask>511||!['solved','miss','help'].every(k=>typeof a[k]==='boolean'))return null;
 if(a.stage===0&&a.solved!==(a.n===3))return null;return a}catch{return null}
}
function save(){
 if(!blocked)try{let value=JSON.stringify(s);localStorage.setItem(key+slot,value);if(localStorage.getItem(key+slot)===value){$('save').textContent=slots[slot]+' · Saved in this browser';if(typeof KCloud!=='undefined')KCloud.sync(slot,s.solved);return}}catch{}
 $('save').textContent='Session only. Keep this page open. Existing unreadable saves are left alone.'
}
function menu(){
 $('art').className='intro';$('art').setAttribute('aria-label','Aryabhata points to a constellation');$('art').innerHTML='';
 $('pause').hidden=true;$('map').textContent='Ganita   ✦   The Peacock Observatory';
 $('play').innerHTML='<small>A letter from Aryabhata</small><h1 tabindex="-1">A star has cracked.</h1><p>“Bindu needs its light to find her way home. The golden peacock knows where the pieces fell. Will you follow it with me?”</p><p>Pick your trail. Each keeps a separate save on this browser.</p><div class="row">'+slots.map((name,i)=>{
 let a=load(i);return '<button data-slot="'+i+'">'+'<strong>'+name+'</strong><span>'+(!a?'Session only':a.stage===4?'View reward':a.stage||a.n||a.miss||a.help?'Resume':'Start')+'</span></button>'}).join('')+'</div><a class="quiet" href="library.html#ganita">More maths with Aryabhata</a>';
 $('save').textContent='Guest play · Sound off';
}
function puzzle(){
 const r=s.round%3,step=2+r,target=12+4*r,seed=1+r;
 const left=[[1,0,1,0,1,0,1,1,0],[0,1,1,1,0,0,0,1,0],[1,1,0,0,0,1,1,0,1]][r];
 const right=left.map((_,i)=>left[3*Math.floor(i/3)+2-i%3]);
 const need=right.reduce((v,x,i)=>v+(x<<i),0);
 const jumps=[seed,seed+step,seed+step*2,seed+step*3];
 const check='<button class="go" data-do="check">'+['Hop','Try the gate','Turn the wheel','Light the bridge'][s.stage]+'</button>';
 const dial=(label,delta,max)=>'<div class="row"><button aria-label="Decrease by '+delta+'" data-add="-'+delta+'" '+(s.n<delta?'disabled':'')+'>−'+delta+'</button><strong class="nums" aria-live="polite">'+s.n+' '+label+'</strong><button aria-label="Increase by '+delta+'" data-add="'+delta+'" '+(s.n>=max?'disabled':'')+'>+'+delta+'</button></div>';
 return [
 ['The peacock’s path','The peacock hops the same distance each time. Tap the next three perches in order.',
 '<div class="nums">'+[...jumps.slice(0,3),...Array.from({length:3},(_,i)=>s.n>i?jumps[3]+step*i:'?')].join(' · ')+'</div>',s.n===3,'Compare the first two numbers. Add '+step+' to the last lit perch.','Each hop added '+step+'. A golden spark lands on the pond.','Follow the spark'],
 ['The lotus mirror','The gate reflects the left bank. Light the tiles on the right to make a mirror image across the gold line.',
 '<div class="tiles">'+Array.from({length:18},(_,i)=>{let j=Math.floor(i/6)*3+i%3;return i%6<3?'<span aria-label="Left row '+(1+Math.floor(i/6))+' column '+(1+i%3)+(left[j]?' lit':' dark')+'" class="'+(left[j]?'lit':'')+'">'+(left[j]?'✦':'·')+'</span>':'<button data-tile="'+j+'" aria-label="Right row '+(1+Math.floor(i/6))+' column '+(1+i%3)+'" aria-pressed="'+!!(s.mask&(1<<j))+'">'+(s.mask&(1<<j)?'✦':'○')+'</button>'}).join('')+'</div><div class="row">'+check+'</div>',s.mask===need,'Start beside the gold line. A star one step to its left needs a twin one step to its right. Tap again to turn a tile off.','Every star is the same distance from the line as its twin. The gate swings open.','Enter the dome'],
 ['The sleeping wheel','Each turn lights 4 stars. Set the wheel to light exactly '+target+' stars.',
 dial('turns',1,7)+'<div class="nums groups">'+Array(s.n).fill('<span>✦✦✦✦</span>').join('')+'</div><div class="row">'+check+'</div>',s.n*4===target,'Count in fours, one group per turn. Stop when the groups add up to '+target+'.',s.n+' groups of 4 make '+target+'. The wheel spins and a feather rises into the sky.','Lift the feather'],
 ['A way home','Bindu needs a bridge to the observatory. Each arch holds '+step+' lights. How many lights will fill 5 arches?',
 dial('lights',1,25)+'<div class="row">'+check+'</div>',s.n===step*5,'Try five equal jumps from zero. Add '+step+' on every jump.','Five groups of '+step+' make '+(step*5)+'. A single feather catches the light. Mira sees a new mark on her map.','Claim your feather']
 ][s.stage]
}
function spot(q){const el=document.querySelector(q);if(el){el.focus();el.classList.add('lit-step')}}
function guidance(step=false){
 const r=s.round%3,hop=2+r;
 if(s.stage===0){
  let n=1+r+hop*(s.n+2);
  return 'From '+n+', hop '+hop+' more. Tap '+(n+hop)+' in the picture.'
 }
 if(s.stage===1){
  const mask=[397,307,365][r]
  const correct=[[1,0,1,0,1,0,1,1,0],[0,1,1,1,0,0,0,1,0],[1,1,0,0,0,1,1,0,1]][r]
  const i=correct.findIndex((_,k)=>Boolean(correct[3*Math.floor(k/3)+2-k%3])!==Boolean(s.mask&(1<<k)))
  if(i<0)return 'Every tile matches. Try the gate.'
  if(step)spot('[data-tile='+JSON.stringify(String(i))+']')
  return 'On the right, tap row '+(1+Math.floor(i/3)+0)+', column '+(1+i%3)+'. Count from the gold line.'
 }
 const target=s.stage===2?3+r:5*hop;
 if(step)spot('[data-add='+JSON.stringify(String(Math.sign(target-s.n)))+']')
 if(s.n===target)return 'The count fits. Try it!'
 return (s.stage===2?'You have '+s.n*4+' stars. ':'Each arch needs '+hop+' lights. ')+(s.n<target?'Add ':'Take away ')+Math.abs(target-s.n)+(s.stage===2?' turn(s).':' light(s).')
}
function draw(focus=true){
 document.getElementById('returnMap').href='index.html?trail='+slot+'#worlds';
 const j=s.stage,k=j>=3?0:j,a=$('art'),p=$('play');
 a.setAttribute('role','img');
 if(typeof Mira!=='undefined')Mira.warm(['gate.webp','gate-open.webp','sky.webp','bindu.webp','bindu.webp'][j]);
 $('pause').hidden=false;$('pause').textContent=paused?'Switch trails':'Pause here';
 $('map').innerHTML=names.map((v,i)=>'<span class="'+(i<j||i===j&&s.solved?'past':i===j?'now':'')+'"><b>'+(i<j||i===j&&s.solved?'✦':'◇')+'</b>'+v+'</span>').join('<i></i>');
 a.className=k===3?'homecoming':'';a.style.setProperty('--x',k%2?'100%':'0%');a.style.setProperty('--y',k>1?'100%':'0%');a.setAttribute('aria-label',art[k]);a.innerHTML=s.solved?'<em aria-hidden="true">✦</em>':'';
 if(j===0&&s.solved)a.innerHTML='<em aria-hidden="true">✦</em>';
 if(j===1||(j===0&&s.solved)){
 a.className=j===1&&s.solved?'opened':'closed';
 a.setAttribute('aria-label',a.className==='opened'?'Open lotus doors reveal the golden observatory':'A closed lotus gate across a pond')
 }
 if(j===2&&s.solved){a.innerHTML='<div class="turn spinning"></div><i class="feather rising"></i>';a.setAttribute('aria-label','A golden wheel turns and the peacock feather rises')}
 if(!s.solved&&j===2)a.innerHTML='<div class="turn" style="--angle:'+s.n*45+'deg"></div>';
 if(!s.solved&&(j===0||j===3)){
 const count=j===0?3:5,lit=j===0?s.n:Math.floor(s.n/(2+s.round%3));
 const points=Array.from({length:count},(_,i)=>[90+420*i/(count-1),310-42*Math.sin(Math.PI*i/(count-1))]);
 a.innerHTML='<svg class="arc" aria-hidden="true" viewBox="0 0 600 400"><path d="M'+points.map(x=>x.join(' ')).join(' L')+'"/>'+points.map(([x,y],i)=>'<circle class="'+(i<lit?'':'off')+'" cx="'+x+'" cy="'+y+'" r="9"/>').join('')+'</svg>'
 }
 if(j===0&&!paused&&!s.solved){
 a.setAttribute('role','group');
 let step=2+s.round%3;
 a.innerHTML+='<div class="relics perches" role="group" aria-label="Numbered perches">'+[2,0,3,1].map(i=>{const n=step*(3+i)+1+s.round%3;return '<button data-perch="'+n+'" '+(i<s.n?'disabled':'')+'>'+n+'</button>'}).join('')+'</div>'
 }
 let title='<div class="mentor"><span class="face arya" role="img" aria-label="Aryabhata"></span><div><strong>Aryabhata</strong><small>'+slots[slot]+' · Ganita · '+Math.min(j+1,4)+' of 4</small></div></div>';
 if(paused)p.innerHTML=title+'<h1 tabindex="-1">Rest by the river</h1><p>Come back to this trail to carry on.</p><button class="go" data-do="resume">Keep playing</button>';
 else if(j===4)p.innerHTML=title+'<small>Feather earned · '+slots[slot]+'</small><h1 tabindex="-1">Keeper of starlight</h1><p>Bindu curls her trunk around your feather. A tiny light stays behind to guide the next traveller.</p><p>You followed equal jumps, mirrored the lotus lights and built equal groups. Hints used: '+s.hints+'.</p><p>Try together. Can you show the same number of lights in two different groups?</p><div class="row"><a class="go" href="index.html#worlds">Back to the worlds</a><button data-do="again">Play again</button></div><a href="library.html#ganita">Practise more maths</a>';
 else{
 let [name,q,body,ok,hint,why,next]=puzzle();
 p.innerHTML=title+(!j&&!s.solved&&!s.n?'<p class="letters">A letter from Aryabhata<br>“A star has cracked. The golden peacock knows where its pieces fell. Follow its trail with me.”</p>':'')+'<h1 tabindex="-1">'+name+'</h1>'+(s.solved?'<p>'+why+'</p><button class="go" data-do="next">'+next+' →</button>':'<p>'+q+'</p>'+body+'<div id="message" role="status">'+(s.miss?'Try again. ':'')+(s.help?guidance():s.miss?hint:'')+'</div><button id="hint" data-do="hint">'+(s.help?'Show one step':s.miss?'A stronger clue':'Ask Aryabhata')+'</button>')
 }
 
if(!paused&&j===4&&typeof Lights!=='undefined'){
 const path=Lights.journey(slot,'ganita');
 p.querySelector('.go').href=path.link;p.querySelector('.go').textContent=path.text+' →';
 p.querySelector('h1').textContent=path.n===6?'Bindu is home!':'Keeper of starlight';
 p.querySelector('p').textContent=path.n===6?'Feather, Prism, Leaf, Seal, Beat and Flame join into one guiding star. Bindu is home by the river.':path.n+' of 6 lights. Bindu carries your Feather into the night sky.';
}
if(!paused&&j===4&&typeof Mira!=='undefined')Mira.end(Lights.journey(slot,'ganita'),a,p);
 if(focus){p.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0)}
}
$('pause').onclick=()=>{if(paused){paused=false;menu()}else{paused=true;draw()}};
$('art').onclick=$('play').onclick=e=>{
 let b=e.target.closest('button');if(!b||b.disabled)return;
 let d=b.dataset,act=d.do,focus=false;
 if(d.slot!=null){slot=+d.slot;let a=load(slot);blocked=!a;s=a||fresh();focus=true}
 else if(act==='resume'){paused=false;focus=true}
 else if(act==='again'){s=fresh(s.round+1);focus=true}
 else if(act==='next'){s={...fresh(s.round),stage:s.stage+1,hints:s.hints,tries:s.tries};focus=true}
 else if(act==='hint'){if(!s.help){s.hints++;s.help=true}else if(!s.stage){let n=1+s.round%3+(2+s.round%3)*(3+s.n);spot('[data-perch="'+n+'"]');return}else{guidance(true);return}}
 else if(d.add){s.n+=+d.add;if(s.miss)s.miss=false}
 else if(d.tile!=null){s.mask^=1<<+d.tile;s.miss=false}
 else{
 let r=s.round%3;
 if(d.perch!=null){s.miss=+d.perch!==1+r+(2+r)*(3+s.n);if(!s.miss)s.n++}
 else s.miss=!puzzle()[3];
 if(s.miss)s.tries++;
 if(puzzle()[3])s.solved=focus=true
 }
 save();draw(focus);
 if(!focus){let attr=Object.keys(d)[0];let same=document.querySelector('[data-'+attr+'="'+d[attr]+'"]');if(same&&!same.disabled)same.focus({preventScroll:true})}
};
menu();

if(typeof location!=='undefined'){
const selected=new URLSearchParams(location.search).get('trail');
if(selected==='0'||selected==='1')$('play').querySelector('[data-slot="'+selected+'"]').click()
}

if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('kautara-restored',e=>{
 if(e.detail!==slot||paused)return;
 let incoming=load(slot);if(incoming){s=incoming;draw(false)}
});
