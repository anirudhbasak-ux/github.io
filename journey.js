"use strict";
const badge={vigyan:"1a7f6b5564",prakriti:"e649ea24c7",itihas:"9a571a5682",parampara:"4efb21f88d",ghar:"cf2e28851d"}[document.body.dataset.world];
const hostName={"ganita": "Aryabhata", "vigyan": "Priya", "prakriti": "Arjun", "itihas": "The Archivist", "parampara": "Kaveri", "ghar": "Nani"}[document.body.dataset.world];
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
 play.innerHTML='<span class="face"><img class="guide" src="sutra-'+badge+'.png" alt="'+label+' guide"></span><small>With '+hostName+'</small><h1>'+title+'</h1><p>'+intro+'</p><div class="row">'+trail.map((name,i)=>{let a=load(i);return button('slot'+i,'<strong>'+name+'</strong><span>'+(!a?'Session only':a.stage===4?'View light':Lights.read(world,i)?'Resume':'Start')+'</span>')}).join('')+'</div><a class="quiet" href="library.html#'+world+'">More from '+label+'</a>';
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
 let ids=p.items.map((_,i)=>i),offset=1+(state.round+state.stage)%(ids.length-1);
 if(p.type!=='beat')ids=ids.slice(offset).concat(ids.slice(0,offset));
 const echo=p.type==='beat'?(world==='parampara'&&state.stage===2?[...p.answer].reverse().join(''):state.stage===3?p.answer.slice(0,3):p.answer):'';
 const words=x=>x.map(i=>p.items[i]).join(' · ');
 return (echo?'<strong class="strip">'+words([...echo])+'</strong>':'')+
 (p.type==='pick'?'':'<div class="strip" aria-live="polite">'+(a.length?words(a):'Your turn')+'</div>')+
 ids.map(i=>button('i'+i,p.items[i],p.type==='pick'?'aria-pressed="'+a.includes(i)+'"':(p.type==='order'&&a.includes(i)||p.type==='beat'&&a.length>=p.answer.length)?'disabled':'')).join('')+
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
 paint(result?after[world][j]:images[Math.min(j,3)],result&&world==='ghar'&&j===0);
 el('map').innerHTML='<small>'+label+' · '+trail[t]+' &nbsp; '+ '✦ '.repeat(count)+'◇ '.repeat(4-count)+'</small>';
 pause.textContent=paused?'Switch trails':'Pause here';
 let html='<div class="mentor"><span class="face '+(state.solved||j===4?'cheer':state.help||state.miss?'think':'')+'"><img class="guide" src="sutra-'+badge+'.png" alt=""></span><div><strong>'+hostName+'</strong><small>'+title+'</small></div></div>';
 if(paused)html+='<h1>Rest here</h1>'+button('resume','Keep playing','class="go"');
 else if(j===4){
 const journey=Lights.journey(t,world),all=journey.n===6;
 if(all){art.classList.add('homecoming');art.setAttribute('aria-label','Bindu reunited with all six lights')}
 html+='<h1>'+(all?'Bindu is home!':'The '+Lights.labels[Lights.ids.indexOf(world)]+' light')+'</h1><p>'+(all?'Feather, Prism, Leaf, Seal, Beat and Flame join into one guiding star. Bindu lifts it above the river. Six little lights now shine in her footprints.':journey.n+' of 6 lights. Bindu tucks your discovery into the night sky.')+'</p><a class="go" href="'+journey.link+'">'+journey.text+' →</a><div class="row">'+button('again','Play again')+'<a class="quiet" href="library.html#'+world+'">More activities</a></div>';
 }else{
 html+='<h1>'+p.name+'</h1>';
 if(state.solved){art.innerHTML='<em aria-hidden="true">✦</em>';html+='<p>'+p.why+'</p>'+button('next',j===3?'Collect the light':'Follow the spark →','class="go"')}
 else html+=(j===0?'<p class="sceneIntro">'+intro+'</p>':'')+'<p>'+p.q+'</p><div class="row">'+controls(p)+'</div><div class="row">'+button('check','Try it','class="go"')+button('hint','Show clue','class="quiet"')+button('clear','Reset puzzle','class="quiet"')+'</div><div role="status" id="message">'+(state.miss?'Try again. ':'')+(state.help||state.miss?p.hint:'')+'</div>'
 }
 if(j!==4||paused)art.classList.remove('homecoming');
 if(!paused&&((j===3&&state.solved)||(j===4&&!art.classList.contains('homecoming'))))treasure();
 if(!paused&&p&&!state.solved&&state.moves.length&&p.type!=='shade'&&p.type!=='mirror'){
 const effect=document.createElement('div');effect.className='sparks';effect.setAttribute('aria-hidden','true');
 const shape={vigyan:'✧',prakriti:'❧',itihas:'◆',parampara:'✿',ghar:'✦'}[world];
 effect.innerHTML=state.moves.map((m,i)=>'<span style="--delay:'+i*50+'ms">'+shape+'</span>').join('');
 art.appendChild(effect)
 }
 play.innerHTML=html;
 if(scroll){let h=play.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)}
}
pause.onclick=()=>{if(paused){paused=false;art.classList.remove('homecoming');enter()}else{paused=true;draw(true)}};
play.onclick=e=>{
 let b=e.target.closest('button');if(!b||b.disabled)return;
 let op=b.dataset.op,n=+op.slice(-1),a=state?.moves;
 if(op.startsWith('slot'))return start(n);
 const p=chapter(world,state.round)[4][state.stage];
 let jump=false;
 if(op==='again'){state=fresh(state.round+1);jump=true}
 else if(op==='resume'){paused=false;jump=true}
 else if(op==='next'){state={...fresh(state.round),stage:state.stage+1,hints:state.hints,tries:state.tries};jump=true}
 else if(op==='check'){state.solved=right(p);state.miss=!state.solved;if(state.miss)state.tries++;jump=state.solved}
 else if(op==='hint'){if(!state.help)state.hints++;state.help=true}
 else{
 state.miss=false;
 if(op==='undo')a.pop();
 else if(op==='clear')state.moves=[];
 else if(op[0]==='s')state.moves=[n];
 else if(op[0]==='m'||p.type==='pick'){if(a.includes(n))a.splice(a.indexOf(n),1);else a.push(n);a.sort()}
 else a.push(n)
 }
 save();draw(jump);
 if(!jump){let old=play.querySelector('[data-op="'+op+'"]');(old&&!old.disabled?old:play.querySelector('button:not([disabled])'))?.focus({preventScroll:true})}
};
enter();
const selected=new URLSearchParams(location.search).get('trail');if(selected==='0'||selected==='1')start(+selected)

if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('kautara-restored',e=>{
 if(e.detail!==t||paused)return;
 let incoming=load(t);if(incoming){state=incoming;draw(false)}
});
