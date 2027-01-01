// The illuminated pieces use the same saved move indices as the lesson controls.
let chimeEnabled=false,voiceBox;
function strike(k){
 if(!chimeEnabled||!voiceBox)return;
 const c=voiceBox,start=c.currentTime;
 for(const [hz,end,level,len] of (k===0?[[183,74,.14,.32],[367,151,.034,.14]]:[[698,698,.065,.54],[1411,1411,.019,.37],[2012,2012,.009,.21]])){
  const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(hz,start);o.frequency.exponentialRampToValueAtTime(end,start+.095);
  g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(level,start+.009);g.gain.exponentialRampToValueAtTime(.0001,start+len);o.connect(g).connect(c.destination);o.start(start);o.stop(start+len+.01)
 }
}
function soundChoice(){
 if(chimeEnabled){chimeEnabled=false;voiceBox?.suspend?.();return}
 try{voiceBox=voiceBox||new (window.AudioContext||window.webkitAudioContext)();voiceBox.resume().catch(()=>{chimeEnabled=false});chimeEnabled=true}catch{chimeEnabled=false}
}
function mixed(ids){
 let out=ids.slice(),seed=23+(state.round%3)*41+state.stage*13+world.charCodeAt(0)*17+t*7
 for(let i=out.length-1;i>0;i--){seed=seed*16807%2147483647;const k=seed%(i+1);[out[i],out[k]]=[out[k],out[i]]}
 if(out.every((x,i)=>x===i))out.reverse()
 if(out.length>2&&out.every((x,i)=>x===(out[0]+i)%out.length)) [out[0],out[1]]=[out[1],out[0]]
 return out
}
function relic(i){
 const paths={
 vigyan:['<circle cx="40" cy="38" r="17" fill="#ffc44e"/>'+Array.from({length:12},(_,k)=>'<path transform="rotate('+k*30+' 40 38)" d="M40 9v7"/>').join(''),'<path d="M6 48H74M19 58L41 12 64 58Z" fill="#51c9e6" fill-opacity=".55"/><path d="M41 12l9 36-31 10"/>','<path d="M7 56a33 33 0 0 1 66 0" stroke="#fa906c" stroke-width="7"/><path d="M14 56a26 26 0 0 1 52 0" stroke-width="6"/><path d="M21 56a19 19 0 0 1 38 0" stroke="#77e4de" stroke-width="6"/>'],
 prakriti:['<path d="M40 65V37m0 14L25 37m15 7 13-13"/><path d="M15 43Q2 25 25 21Q40 -4 55 21Q79 23 65 43Z" fill="#259877" fill-opacity=".6"/>','<path d="M8 59 29 13H51L72 59Z" fill="#707281"/><path d="M40 18v9m0 8v13"/>','<path d="M40 7Q5 55 40 62Q75 55 40 7" fill="#268fc8"/><path d="M30 41q-3 9 8 12"/>','<ellipse cx="40" cy="40" rx="11" ry="18"/><path d="M31 28 19 18m30 10 12-10M29 40H14m37 0h15M31 50 20 60m29-10 11 10M12 8 68 64" stroke="#ffad87"/>'],
 itihas:['<path d="M12 57V17H68V57H50V39a10 10 0 0 0-20 0v18Z" fill="#c86d37"/>','<path d="M8 52H72M15 52V19H65V52M9 19 40 6 71 19M28 19V50m24-31V50"/>','<path d="M8 58V18H72V58ZM8 32H72M8 45H72M24 18V32m30-14V32M40 32V45M24 45V58m30-13V58" fill="#aa643f"/>'],
 parampara:['<path d="M12 24 21 58Q40 67 59 58L68 24" fill="#d56936"/><path d="M24 31 29 59M40 32V61M56 31 51 59"/><ellipse cx="40" cy="22" rx="28" ry="13" fill="#ffdca0"/><ellipse cx="40" cy="22" rx="12" ry="7" fill="#182040"/>','<path d="M15 52Q24 46 24 29A16 16 0 0 1 56 29Q56 46 65 52Z" fill="#d79930"/><circle cx="40" cy="57" r="5"/><path d="M24 41H56M40 6V11"/>'],
 ghar:[Array.from({length:8},(_,k)=>'<ellipse cx="40" cy="22" rx="7" ry="14" fill="#df6e70" transform="rotate('+45*k+' 40 36)"/>').join(''),'<circle cx="53" cy="22" r="13"/><path d="M44 31 15 60m8-8 7 7m1-16 6 6" stroke-width="6"/>','<rect x="12" y="29" width="56" height="32" rx="6" fill="#ae392d"/><path d="M12 30q0-32 56 0M12 40H68"/><rect x="35" y="36" width="10" height="14"/>','<path d="M40 20Q21 9 8 15V55Q23 50 40 61Q57 50 72 55V15Q54 9 40 20V61M15 26l17 4m16 0 17-4"/>']
 }
 return '<svg aria-hidden="true" viewBox="0 0 80 72" stroke="#ffe29b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none">'+paths[world][i]+'</svg>'
}
function artBoard(p){
 const order=p.type==='beat'?[0,1]:mixed(p.items.map((_,i)=>i))
 return '<div class="relics '+world+'" role="group" aria-label="Puzzle pieces">'+order.map(i=>{
 const index=state.moves.indexOf(i),on=index!==-1,full=state.moves.length===p.answer?.length
 return button('i'+i,relic(i)+'<span>'+p.items[i]+'</span>'+(p.type==='order'&&on?'<b>'+(index+1)+'</b>':''),p.type==='pick'?'aria-pressed="'+on+'"':(p.type==='beat'?full:on)?'disabled':'')
 }).join('')+'</div>'
}
function clue(p){
 const a=state.moves, bits=values(p)
 if(p.type==='mirror'){const i=[0,1,2].find(i=>bits[i]!==p.answer[i]);return i===undefined?'The beam reaches the star. Try it now.':'Turn mirror '+(i+1)+' once. Watch where the beam goes.'}
 if(p.type==='shade')return 'The shadow needs to be '+p.answer+' times the puppet’s height. Compare the two bars.'
 if(p.type==='pick'){const off=a.find(i=>!p.answer.includes(String(i)));if(off!==undefined)return 'Take away “'+p.items[off]+'”. Which choice protects the clue?';const i=[...p.answer].find(i=>!a.includes(+i));return i===undefined?'Your choices fit. Try it now.':'Look closely at “'+p.items[i]+'”. Add it to your choices.'}
 const answer=p.type==='order'?p.items.map((_,i)=>i):[...p.answer].map(Number)
 const bad=a.findIndex((v,i)=>v!==answer[i])
 if(bad>=0)return 'Undo back to step '+(bad+1)+'. That step needs “'+p.items[answer[bad]]+'”.'
 return a.length===answer.length?'You have the whole pattern. Try it now.':'For step '+(a.length+1)+', tap “'+p.items[answer[a.length]]+'”. Then try the next one yourself.'
}
function helpStep(p){
 if(p.type==='mirror'){const i=[0,1,2].find(i=>values(p)[i]!==p.answer[i]);if(i!==undefined)state.moves=state.moves.includes(i)?state.moves.filter(v=>v!==i):state.moves.concat(i).sort()}
 else if(p.type==='shade')state.moves=[p.answer-1]
 else{
 const wanted=p.type==='order'?p.items.map((_,i)=>i):[...p.answer].map(Number)
 if(p.type==='pick'){const off=state.moves.find(i=>!wanted.includes(i));if(off!==undefined)state.moves=state.moves.filter(i=>i!==off);else{const next=wanted.find(i=>!state.moves.includes(i));if(next!==undefined)state.moves.push(next);state.moves.sort()}}
 else{const bad=state.moves.findIndex((v,i)=>v!==wanted[i]);state.moves=wanted.slice(0,(bad<0?state.moves.length:bad)+1)}
 }
 state.miss=false
}

"use strict";
const badge={vigyan:"1a7f6b5564",prakriti:"e649ea24c7",itihas:"9a571a5682",parampara:"4efb21f88d",ghar:"cf2e28851d"}[document.body.dataset.world];
const hostName={"ganita": "Aryabhata", "vigyan": "Priya", "prakriti": "Arjun", "itihas": "Anant", "parampara": "Kaveri", "ghar": "Nani"}[document.body.dataset.world];
'use strict';
const el=id=>document.getElementById(id),world=document.body.dataset.world,label=world[0].toUpperCase()+world.slice(1);
const play=el('play'),art=el('art'),pause=el('pause'),trail=['Sun','Moon'];
let t,state,locked=false,paused=false;
const fresh=(round=0)=>({stage:0,round,solved:false,hints:0,tries:0,help:false,miss:false,moves:[]});
function load(i){
 try{
 const raw=localStorage.getItem(Lights.key(world,i));if(raw===null)return fresh();
 const x=JSON.parse(raw);
 if(!['round','stage','tries','hints'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0)||x.stage>4||!['solved','help','miss'].every(k=>typeof x[k]==='boolean')||!Array.isArray(x.moves)||x.moves.length>6||!x.moves.every(n=>Number.isInteger(n)&&n>=0&&n<4))return null;
 return x
 }catch{return null}
}
function save(){
 if(!locked)try{let k=Lights.key(world,t),v=JSON.stringify(state);localStorage.setItem(k,v);if(localStorage.getItem(k)===v){el('save').textContent=trail[t]+' · Saved in this browser';if(typeof KCloud!=='undefined')KCloud.sync(t,state.solved);return}}catch{}
 el('save').textContent='Session only. Keep this page open. Previous saves have been left alone.'
}
const button=(act,text,attr='')=>'<button data-op="'+act+'" '+attr+'>'+text+'</button>';
const scenes=['A locked peacock chest beneath marigolds','A scrapbook with leaves, a key, a flower and a feather','A kitchen with cardamom, milk, mangoes and mint','A glowing lamp on the windowsill','A beam crosses three golden mirrors','A peacock shadow on the wall','A rainbow touches the mountains','A butterfly leaves its chrysalis','A bee carries pollen from a flower','A heron watches fish in the pool','A horse coin beside an elephant coin','Clay, beads and a ring in an excavation','Stone steps reach a pool of water','A circle of flowers','Golden ankle bells on red cloth','A river filled with lamps'];
const places=['A prism splits sunlight','A spotted fawn by the waterfall','A desert fort and an hourglass','Tabla drums in a courtyard'];
function paint(id,open=false){
 art.classList.toggle('chest',open);
 const sheet=id<0?'worlds':['memory','rainbow','forest','river'][Math.floor(id/4)];
 const pos=id<0?-1-id:id%4;
 art.style.setProperty('--scene','url('+(open?'chest':sheet)+'.webp)');
 art.style.setProperty('--scale',open?'100%':'201.5%');
 art.style.setProperty('--x',pos%2?'100%':'0%');art.style.setProperty('--y',pos>1?'100%':'0%');
 art.setAttribute('aria-label',open?'The chest is open and filled with golden light':id<0?places[pos]:scenes[id]);
 art.innerHTML='';
}
function enter(){
 const [title,intro,guide,images]=chapter(world,0);
 paint(images[0]);
 el('map').textContent=label+'  ✦  '+Lights.labels[Lights.ids.indexOf(world)];
 pause.hidden=true;
 play.innerHTML='<span class="face"><img class="guide" src="sutra-'+badge+'.png" alt="'+label+' guide"></span><small>With '+(world==='itihas'?'Anant, the Archivist':hostName)+'</small><h1>'+title+'</h1><p>'+intro+'</p><div class="row">'+trail.map((name,i)=>{let a=load(i);return button('slot'+i,'<strong>'+name+'</strong><span>'+(!a?'Session only':a.stage===4?'View light':Lights.read(world,i)?'Resume':'Start')+'</span>')}).join('')+'</div><a class="quiet" href="library.html#'+world+'">More from '+label+'</a>';
 el('save').textContent='Choose your trail · Saved separately in this browser'
}
function start(i){t=i;let x=load(t);locked=!x;state=x||fresh();pause.hidden=false;el('save').textContent=locked?'Session only. Previous save left untouched.':trail[t]+' · Guest trail';draw(true)}
function values(p){
 if(p.type==='shade')return state.moves[0]??0;
 if(p.type==='mirror')return [0,1,2].map(n=>state.moves.includes(n)?1:0).join('');
 return state.moves.join('')
}
function right(p){
 return values(p)===(p.type==='order'?p.items.map((_,i)=>i).join(''):p.type==='shade'?p.answer-1:p.answer)
}
function beam(p){
 let bits=values(p),up=p.answer[0]==='1',y=up?50:150,target=y+(p.answer[2]==='1'?-36:36),points=[[4,100],[60,100]],ok=bits[0]===p.answer[0];
 if(!ok)points.push([60,up?190:10]);
 else{points.push([60,y]);if(bits[1]!==p.answer[1])points.push([4,y]);else points.push([220,y],[220,y+(bits[2]==='1'?-36:36)])}
 return '<svg class="beam" viewBox="0 0 260 200" role="img" aria-label="Beam reaches '+(!ok?'mirror one':bits[1]!==p.answer[1]?'mirror two':right(p)?'the star':'mirror three')+'"><polyline points="'+points.join(' ')+'" stroke="#ffd454" stroke-width="4" fill="none"/><text x="210" y="'+(target+7)+'" fill="gold">✦</text>'+[[60,100],[60,y],[220,y]].map(([x,z],i)=>'<text x="'+(x-9)+'" y="'+(z+7)+'" fill="white">'+(bits[i]==='1'?'／':'＼')+'</text><text x="'+(x+13)+'" y="'+z+'" fill="#aee">'+(i+1)+'</text>').join('')+'</svg>'+[0,1,2].map(i=>button('m'+i,(i+1)+' '+(bits[i]==='1'?'／':'＼'),'aria-label="Turn mirror '+(i+1)+'"')).join('')
}
function controls(p){
 const a=state.moves;
 if(p.type==='mirror')return beam(p);
 if(p.type==='shade'){
 let scale=values(p)+1;
 return '<div class="shade"><div style="width:23%">Puppet</div><div style="width:'+23*scale+'%">Shadow ×'+scale+'</div></div>'+[0,1,2,3].map(i=>button('s'+i,['Far','Middle','Near','Nearest'][i],'aria-pressed="'+(i===scale-1)+'"')).join('')
 }
 let ids=p.items.map((_,i)=>i);
 if(p.type!=='beat')ids=mixed(ids);
 const echo=p.type==='beat'?(world==='parampara'&&state.stage===2?[...p.answer].reverse().join(''):state.stage===3?p.answer.slice(0,3):p.answer):'';
 const words=x=>x.map(i=>p.items[i]).join(' · ');
 return (echo?'<strong class="strip">'+words([...echo])+'</strong>':'')+
 (p.type==='pick'?'':'<div class="strip" aria-live="polite">'+(a.length?words(a):'Your turn')+'</div>')+
 (state.stage===0?'':ids.map(i=>button('i'+i,p.items[i],p.type==='pick'?'aria-pressed="'+a.includes(i)+'"':(p.type==='order'&&a.includes(i)||p.type==='beat'&&a.length>=p.answer.length)?'disabled':'')).join(''))+
 (p.type!=='pick'&&a.length?button('undo','Undo'):'')
}
function treasure(){
 const symbols={
 vigyan:'<path d="M50 17 18 75H82Z" fill="#8ef2ed"/><path d="M50 17 42 62 18 75M42 62 82 75" fill="none"/><path d="M50 17 42 62 82 75Z" fill="#7764bf"/>',
 prakriti:'<path d="M23 73Q7 17 79 19Q84 84 23 73Z" fill="#159d82"/><path d="M17 83 68 31 M39 61 37 40 M49 51 66 54" fill="none"/>',
 itihas:'<circle cx="50" cy="50" r="29" fill="#a44320"/><path d="M50 25Q71 54 50 70Q29 54 50 25 M50 70Q25 69 28 43Q46 49 50 70 M50 70Q75 69 72 43Q54 49 50 70" fill="#ffba3a"/>',
 parampara:'<path d="M20 43 29 72Q50 85 71 72L80 43" fill="#ca4944"/><ellipse cx="50" cy="43" rx="30" ry="12" fill="#ffd68e"/><ellipse cx="50" cy="43" rx="12" ry="6" fill="#101635"/><path d="M32 54 38 74 45 55 51 76 58 55 65 73 70 52" fill="none"/>',
 ghar:'<path d="M53 15Q40 42 35 33Q18 68 50 77Q88 65 53 15Z" fill="#f4932c"/><path d="M50 43Q31 69 50 73Q65 62 50 43" fill="#fffacd"/>'
 };
 const name=Lights.labels[Lights.ids.indexOf(world)];
 art.setAttribute('aria-label',art.getAttribute('aria-label')+' · '+name+' light collected');
 art.innerHTML='<div class="treasure" aria-hidden="true"><svg viewBox="0 0 100 100" stroke="#ffdd8f" stroke-width="2.4" stroke-linejoin="round"><circle cx="50" cy="50" r="48" fill="#0a1638"/><circle cx="50" cy="50" r="44" fill="none" stroke-dasharray="1 4"/>'+symbols[world]+'</svg></div>'
}
function draw(scroll=false){
 el('returnMap').href='index.html?trail='+t+'#worlds';
 const [title,intro,guide,images,steps]=chapter(world,state.round),j=state.stage,p=steps[j],count=Math.min(j+Number(state.solved),4);
 const result=state.solved&&!paused;
 const after={vigyan:[4,5,6,6],prakriti:[7,8,9,9],itihas:[10,11,12,12],parampara:[13,14,15,15],ghar:[0,2,3,3]};
 art.classList.remove('partial','homecoming')
 art.setAttribute('role','img')
 if(j<4&&!state.solved){
 const reward=after[world][j]
 Mira.warm(world==='ghar'&&j===0?'chest.webp':['memory','rainbow','forest','river'][Math.floor(reward/4)]+'.webp')
 if(j===3)Mira.warm('bindu.webp')
 }
 paint(result?after[world][j]:images[Math.min(j,3)],result&&world==='ghar'&&j===0);
 el('map').innerHTML='<small>'+label+' · '+trail[t]+' &nbsp; '+ '✦ '.repeat(count)+'◇ '.repeat(4-count)+'</small>';
 pause.textContent=paused?'Switch trails':'Pause here';
 if(!paused&&j===0&&!state.solved){
 art.setAttribute('role','group')
 art.innerHTML=artBoard(p)
 }
 let html='<div class="mentor"><span class="face '+(state.solved||j===4?'cheer':state.help||state.miss?'think':'')+'"><img class="guide" src="sutra-'+badge+'.png" alt=""></span><div><strong>'+hostName+'</strong><small>'+title+'</small></div></div>';
 if(paused)html+='<h1>Rest here</h1>'+button('resume','Keep playing','class="go"');
 else if(j===4){
 const journey=Lights.journey(t,world),all=journey.n===6;
 if(all){art.classList.add('homecoming');art.setAttribute('aria-label','Bindu reunited with all six lights')}
 html+='<h1>'+(all?'Bindu is home!':'The '+Lights.labels[Lights.ids.indexOf(world)]+' light')+'</h1><p>'+(all?'Feather, Prism, Leaf, Seal, Beat and Flame join into one guiding star. Bindu lifts it above the river. Six little lights now shine in her footprints.':journey.n+' of 6 lights. Bindu tucks your discovery into the night sky.')+'</p><a class="go" href="'+journey.link+'">'+journey.text+' →</a><div class="row">'+button('again','Play again')+'<a class="quiet" href="library.html#'+world+'">More activities</a></div>';
 }else{
 html+='<h1>'+p.name+'</h1>';
 if(state.solved){art.innerHTML='<em aria-hidden="true">✦</em>';html+='<p>'+p.why+'</p>'+button('next',j===3?'Collect the light':'Follow the spark →','class="go"')}
 else html+=(j===0?'<p class="sceneIntro">'+(world==='itihas'?'“I’m Anant, the Archivist. I guard the fort’s memories.” ':'')+intro+' Tap the objects in the picture.</p>':'')+'<p>'+p.q+'</p><div class="row">'+controls(p)+'</div><div class="row">'+button('check','Try it','class="go"')+button('hint',state.help?'Show one step':state.miss?'A stronger clue':'Show clue','class="quiet"')+button('clear','Reset puzzle','class="quiet"')+'</div><div role="status" id="message">'+(state.miss?'Try again. ':'')+(state.help?clue(p):state.miss?p.hint:'')+'</div>'
 }
 if(j!==4||paused)art.classList.remove('homecoming');
 if(!paused&&((j===3&&state.solved)||(j===4&&!art.classList.contains('homecoming'))))treasure();
 if(!paused&&p&&!state.solved&&state.moves.length&&p.type!=='shade'&&p.type!=='mirror'){
 const effect=document.createElement('div');effect.className='sparks';effect.setAttribute('aria-hidden','true');
 const shape={vigyan:'✧',prakriti:'❧',itihas:'◆',parampara:'✿',ghar:'✦'}[world];
 effect.innerHTML=state.moves.map((m,i)=>'<span style="--delay:'+i*50+'ms">'+shape+'</span>').join('');
 art.appendChild(effect)
 }
 if(!paused&&world==='parampara'&&j<4&&!state.solved)html+=button('sound',chimeEnabled?'Sound on · mute':'Sound off · enable drum and bell','class="quiet" aria-pressed="'+chimeEnabled+'"')
 play.innerHTML=html;
 if(!paused&&j===4){Mira.end(Lights.journey(t,world),art,play);if(!art.classList.contains('homecoming')){const stars=art.innerHTML;treasure();art.innerHTML=stars+art.innerHTML}}
 if(!paused&&j===0&&!state.solved&&state.moves.length&&p.type==='beat')art.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.moves.at(-1))))
 if(scroll){let h=play.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)}
}
pause.onclick=()=>{if(paused){paused=false;art.classList.remove('homecoming');enter()}else{paused=true;draw(true)}};
art.onclick=play.onclick=e=>{
 let b=e.target.closest('button');if(!b||b.disabled)return;
 let op=b.dataset.op,n=+op.slice(-1),a=state?.moves;
 if(op.startsWith('slot'))return start(n);
 const p=chapter(world,state.round)[4][state.stage];
 let jump=false;
 if(op==='sound'){soundChoice();draw(false);play.querySelector('[data-op="sound"]')?.focus({preventScroll:true});return}
 if(chimeEnabled&&world==='parampara'&&/^i[0-2]$/.test(op))strike(n)
 if(op==='again'){state=fresh(state.round+1);jump=true}
 else if(op==='resume'){paused=false;jump=true}
 else if(op==='next'){state={...fresh(state.round),stage:state.stage+1,hints:state.hints,tries:state.tries};jump=true}
 else if(op==='check'){state.solved=right(p);state.miss=!state.solved;if(state.miss)state.tries++;jump=state.solved}
 else if(op==='hint'){if(!state.help){state.hints++;state.help=true}else helpStep(p)}
 else{
 state.miss=false;
 if(op==='undo')a.pop();
 else if(op==='clear')state.moves=[];
 else if(op[0]==='s')state.moves=[n];
 else if(op[0]==='m'||p.type==='pick'){if(a.includes(n))a.splice(a.indexOf(n),1);else a.push(n);a.sort()}
 else a.push(n)
 }
 save();draw(jump);
 if(!jump){let old=document.querySelector('[data-op="'+op+'"]');(old&&!old.disabled?old:play.querySelector('button:not([disabled])'))?.focus({preventScroll:true})}
};
enter();
const selected=new URLSearchParams(location.search).get('trail');if(selected==='0'||selected==='1')start(+selected)

if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('kautara-restored',e=>{
 if(e.detail!==t||paused)return;
 let incoming=load(t);if(incoming){state=incoming;draw(false)}
});
