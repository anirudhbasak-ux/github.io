// The seven garden visits. Each game is the idea itself: remove the knowledge and there is no game left.
import {$,stage,el,place,sprite,swap,again,say,choice,wait,signal,note,chime,thud,chirp,water,movable} from './ui.js?v=care3'
import {GROUND,flow,SPOTS,HOURS,shades,sunny,sunHours} from './world.js'

// 1. Water runs downhill. The child digs; the water, not a tick or a cross, answers.
export async function waterGame(s){
 const level=s.age>=8?'tricky':'gentle',g=GROUND[level],R=g.length,C=g[0].length,max=Math.max(...g.flat())
 const board=el('div','board');board.style.gridTemplate=`repeat(${R},1fr)/repeat(${C},1fr)`
 const cells=g.map((row,r)=>row.map((h,c)=>{const b=el('button','cell',board,'<b>'+h+'</b>');b.type='button';b.style.setProperty('--h',h/max);b.dataset.r=r;b.dataset.c=c
  b.setAttribute('aria-label',`Ground, height ${h}, row ${r+1}, column ${c+1}`);return b}))
 const pic=(b,src)=>{const i=el('img','',b);i.src='art/gdn-'+src+'.webp';i.alt=''};pic(cells[0][0],'rock');pic(cells[R-1][C-1],'seed')
 let path=[[0,0]],busy=false,tries=0;const [done,finish]=signal()
 const draw=()=>cells.flat().forEach(b=>b.className='cell'+(path.some(p=>p[0]==b.dataset.r&&p[1]==b.dataset.c)?' dug':''))
 const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]
 function touch(r,c){if(busy)return;const k=path.findIndex(p=>same(p,[r,c]));if(k>=0){path=path.slice(0,k+1)}else{const l=path.at(-1);if(Math.abs(l[0]-r)+Math.abs(l[1]-c)!==1)return;path.push([r,c]);note(260+20*path.length,.09,'triangle')}
  draw();offer()}
 const cellAt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.cell')
 let down=false,last;board.onpointerdown=e=>{const b=cellAt(e);if(!b)return;down=true;last=b;touch(+b.dataset.r,+b.dataset.c);board.setPointerCapture(e.pointerId)}
 board.onpointermove=e=>{if(!down)return;const b=cellAt(e);if(b&&b!==last){last=b;touch(+b.dataset.r,+b.dataset.c)}}
 board.onpointerup=board.onpointercancel=()=>down=false
 board.onkeydown=e=>{const b=e.target.closest('.cell');if(!b)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();touch(+b.dataset.r,+b.dataset.c)}
  const m={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(m){e.preventDefault();cells[+b.dataset.r+m[0]]?.[+b.dataset.c+m[1]]?.focus()}}
 function offer(){$('acts').replaceChildren();if(path.length>1){const b=el('button','',$('acts'));b.textContent='Let the water go';b.onclick=pour}}
 async function pour(){if(busy)return;busy=true;tries++;$('acts').replaceChildren();water(1.8);const n=flow(g,path);draw()
  for(let i=0;i<n;i++){cells[path[i][0]][path[i][1]].classList.add('wet');await wait(190)}
  const end=path[n-1],home=end[0]===R-1&&end[1]===C-1
  if(home){chime();cells[R-1][C-1].classList.add('wet');await wait(700);finish({tries,level});return}
  const a=g[end[0]][end[1]]
  if(n<path.length){const b=path[n],h=g[b[0]][b[1]];again(cells[b[0]][b[1]],'stuck');thud();say(h===a?`It stopped. ${a} and ${h} are level, so the water just sits.`:`The water stopped. It was at ${a}, and the next ground is ${h}. That is higher.`);path=path.slice(0,n)}
  else say(`The water has reached ${a}. Where is the ground lower than ${a}?`)
  await wait(500);busy=false;if(tries>=3)el('p','',$('extra')).textContent='Try looking from the seed backwards. Which square could send water to it?'
  offer()}
 draw();say('The stream forgot our garden. Dig a path from the spring to the seed. Numbers show how high the ground is.')
 const ev=await done;board.style.transition='opacity .6s';board.style.opacity=0;await wait(600);board.remove();return ev
}

// 2. Watch the shade move, collect the evidence, then plant.
export async function sunGame(s,flower){
 const near=sprite('rock',4,80,20),far=sprite('banyan',88,79,40);near.style.zIndex=0
 const sh=[0,1].map(()=>el('div','shade')),sun=sprite('sun',90,20,14,'mid');sun.style.transition='left .25s,top .25s'
 const plots=SPOTS.map((x,i)=>{const b=place(el('button','plot'),x);b.type='button';b.innerHTML='<span class="hole"></span><span class="pips">'+HOURS.map(()=>'<i></i>').join('')+'</span>';b.setAttribute('aria-label','Place '+(i+1)+', not watched yet');return b})
 const slide=el('input','slide');slide.type='range';slide.min=0;slide.max=HOURS.length-1;slide.step=1;slide.value=0;slide.setAttribute('aria-label','Move the sun from morning to evening')
 const seen=new Set(),pots=new Map();let busy=false
 const show=i=>{const d=HOURS[i],r=d*Math.PI/180;place(sun,50+42*Math.cos(r),34-26*Math.sin(r));shades(d).forEach(([a,b],k)=>place(sh[k],a,null,b-a));seen.add(i)
  plots.forEach((p,k)=>{const lit=sunny(SPOTS[k],d);p.querySelectorAll('.pips i')[i].className=lit?'s':'d';const n=[...seen].filter(h=>sunny(SPOTS[k],HOURS[h])).length;p.setAttribute('aria-label',`Place ${k+1}, sun at ${n} of ${seen.size} times watched`)})}
 let tries=0;const [done,finish]=signal()
 const count=()=>{if(seen.size===HOURS.length&&pots.size<3&&!busy)say(pots.size?`${3-pots.size} more. Which places filled up with sun dots?`:'Now you know the whole day. Plant three marigolds where the sun stays longest. Tap a place.')
  if(pots.size===3&&!busy){say('Three planted. You can tap one to lift it out.');const b=el('button','',$('acts'));b.textContent='Watch a whole day';b.onclick=watch}}
 slide.oninput=()=>{if(busy)return;const before=seen.size;show(+slide.value);note(400+slide.value*40,.08);if(seen.size===HOURS.length&&before<HOURS.length)count()}
 plots.forEach((p,i)=>p.onclick=()=>{if(busy)return;if(pots.has(i)){pots.get(i).remove();pots.delete(i);count();return}if(pots.size===3)return;const f=sprite(flower,SPOTS[i],80,7,'pop');f.style.filter='brightness(.65) saturate(.6)';pots.set(i,f);note(480,.12);count()})
 async function watch(){busy=true;tries++;$('acts').replaceChildren();for(let i=0;i<HOURS.length;i++){slide.value=i;show(i);note(400+i*40,.1);await wait(430)}
  const sad=[...pots.keys()].filter(i=>sunHours(SPOTS[i])<4)
  for(const [i,f] of pots)if(!sad.includes(i)){f.style.filter='';f.classList.add('move');place(f,null,81,15)}else again(f,'shake')
  if(!sad.length){chime();await wait(1300);finish({tries});return}
  thud();await wait(700);say(sad.length===1?'One stayed shut. Look at its dots. How much sun did it get?':`${sad.length} stayed shut. Look at their dots. How much sun did they get?`);await wait(300)
  for(const i of sad){pots.get(i).remove();pots.delete(i)}busy=false;const b=el('button','',$('acts'));b.textContent='Find a sunnier place';b.onclick=count}
 show(0);say('Marigolds love sun. But shade walks about all day! Slide the sun from morning to evening and watch the six places.')
 const ev=await done;[near,far,...sh,sun,slide,...plots].forEach(n=>{n.style.transition='opacity .6s';n.style.opacity=0});await wait(600);[near,far,...sh,sun,slide,...plots].forEach(n=>n.remove());for(const f of pots.values())f.remove();return ev
}

// 3. Design, test, change. The storm is the examiner.
export async function potGame(s,pot,bird){
 const places=[{key:'low',x:27,y:76},{key:'mid',x:73,y:50},{key:'high',x:36,y:44}],dark=el('div','dark')
 const holes=places.map(p=>{const d=place(el('button','drop'),p.x,p.y,15);d.style.aspectRatio=1;d.type='button';d.setAttribute('aria-label',{low:'A low place near the ground',mid:'A branch on the right',high:'A high branch on the left'}[p.key]);return {el:d,key:p.key}})
 const item=sprite(pot,50,96,17,'mid','button','The clay pot');item.style.zIndex=6
 let spot=null,face='right',tries=0,low=0,wet=0,busy=false;const [done,finish]=signal()
 const turn=()=>{$('extra').replaceChildren();item.firstChild.style.transition='transform .4s';item.firstChild.style.transform=`rotate(${face==='left'?-72:72}deg)`}
 const offer=()=>{$('acts').replaceChildren();if(!spot||busy)return;const a=el('button','soft',$('acts')),b=el('button','',$('acts'));a.textContent='Turn the door '+(face==='left'?'right':'left');a.onclick=()=>{face=face==='left'?'right':'left';turn();note(360,.1);offer()};b.textContent='Send a storm';b.onclick=storm}
 movable(item,()=>holes,(n,key)=>{if(busy)return;spot=key;const p=places.find(q=>q.key===key);place(item,p.x,p.y);turn();note(300,.15,'triangle');offer()})
 turn()
 async function storm(){busy=true;tries++;$('acts').replaceChildren();holes.forEach(h=>h.el.hidden=true);item.disabled=true;dark.style.opacity=.5;const rain=el('div','rain');water(2.4);note(70,1.2,'sawtooth',.05)
  await wait(1700);const isWet=face==='right',isLow=spot==='low';if(isWet){again(item,'shake');wet++}
  rain.remove();dark.style.opacity=.15
  if(isLow){low++;const sn=sprite('snake',-10,80,19,'move');sn.style.transition='left 1.6s';await wait(60);place(sn,22);await wait(1700);again(item,'shake');thud();say('A snake can reach this one. She is not bad. She is hungry. But a sparrow would never sleep here.');await wait(900);place(sn,-14);await wait(1300);sn.remove()}
  else if(isWet){thud();say('The rain blew in from the right, straight through the door. Everything inside is wet!')}
  else{chime();dark.style.opacity=0;finish({tries,low,wet});return}
  if(isLow&&isWet)el('p','',$('extra')).textContent='And the rain came in from the right too.'
  await wait(400);dark.style.opacity=0;holes.forEach(h=>h.el.hidden=false);item.disabled=false;busy=false;offer()}
 say('Sparrows do not hang a nest from a twig. They look for a hole. Give her this pot! Put it in the tree, then send a storm to test it.')
 const ev=await done;holes.forEach(h=>h.el.remove());dark.remove();const at=[item.style.left,item.style.top];item.remove();return {...ev,spot,at}
}

// 4. The bird decides what makes a nest.
export async function nestGame(s,bird){
 const things=[['straw','grass',11,90,'Dry grass','Light and bendy. She tucks it in a circle.'],['ring','ring',27,97,'A gold ring',0,'Shiny! But it is hard and cold, and it will not bend.'],['feather','feather',42,90,'A feather','Soft! Feathers keep warm air in.'],['rock','rock',58,98,'A stone',0,'She pulls and pulls. It is heavier than she is.'],['leaf','leaf',75,90,'Green leaves','Light and bendy. It folds right into the bed.'],['shell','shell',90,97,'A shell',0,'Too hard for eggs. They would roll and crack.']]
 let good=0,bad=0,busy=false;const [done,finish]=signal()
 for(const [key,img,x,y,label,yes,no] of things){const it=sprite(img,x,y,15,'mid','button',label)
  movable(it,()=>[{el:bird,key:'bird'}],async(n,_,home)=>{if(busy)return;busy=true;const b=[parseFloat(bird.style.left),parseFloat(bird.style.top)];place(n,b[0]+5,b[1]-3,9);again(bird,'hop');chirp(1);await wait(450)
   if(yes){good++;n.disabled=true;n.classList.add('move');n.style.zIndex=1;say(yes);place(n,parseFloat(bird.dataset.px),parseFloat(bird.dataset.py),3);await wait(700);n.remove();chirp(2);if(good===3){await wait(900);finish({bad});return}}
   else{bad++;n.classList.add('move');place(n,b[0]+5,92,15);thud();say(no);await wait(700);n.classList.remove('move');[n.style.left,n.style.top]=home;}
   busy=false})}
 say('She is building inside the pot. Bring her things from the ground. She will show you what works. She needs three.')
 const ev=await done;stage.querySelectorAll('.item').forEach(n=>n.remove());return ev
}

// 5. Watching wildlife: move when she looks away, freeze when she looks.
export async function hushGame(s,bindu,bird){
 let x=10,go=false,looking=false,caught=0,warn=false,over=false;const goal=40,[done,finish]=signal()
 const mark=place(el('div','look'),parseFloat(bird.style.left),parseFloat(bird.style.top)-11);mark.textContent=''
 place(bindu,x);swap(bindu,'bindu-peek')
 say('Hush! Something is in the pot. Hold the button to tiptoe. Let go when she looks at us.')
 const row=$('acts'),b=el('button','',row),one=el('button','soft',row);b.textContent='Hold to tiptoe';one.textContent='One small step'
 b.style.touchAction='none';const set=v=>e=>{e.preventDefault?.();go=v};b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);go=true};b.onpointerup=b.onpointercancel=b.onlostpointercapture=set(false)
 b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();go=true}};b.onkeyup=b.onblur=()=>go=false;b.oncontextmenu=e=>e.preventDefault()
 const step=async d=>{if(over)return;if(looking){go=false;caught++;again(bindu,'shake');chirp(3);$('say').textContent='She saw us! Stay still. She is only checking that her nest is safe.';x=Math.max(10,x-4);place(bindu,x);return}x+=d;place(bindu,x);if(x>=goal){over=true;finish({caught})}}
 one.onclick=()=>{note(240,.06);step(3.2)}
 ;(async()=>{while(!over){await wait(1500+((caught*7+x*13)%9)*170);if(over)return;mark.textContent='?';note(1800,.07);await wait(650);if(over)return;looking=true;mark.textContent='!';bird.classList.toggle('flip');await wait(1300);if(over)return;looking=false;mark.textContent='';bird.classList.toggle('flip')}})()
 ;(async()=>{while(!over){await wait(window.__fast?30:90);if(go&&!over)step(.75)}})()
 const ev=await done;$('acts').replaceChildren();mark.remove();if(looking)bird.classList.toggle('flip');chime();return ev
}

const chickArt=i=>`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="s${i}" cx=".4" cy=".3"><stop offset="0" stop-color="#f7c5a8"/><stop offset=".6" stop-color="#d98f74"/><stop offset="1" stop-color="#8d4a3c"/></radialGradient><radialGradient id="m${i}" cx=".5" cy=".6"><stop offset="0" stop-color="#b3182a"/><stop offset=".7" stop-color="#f0574a"/><stop offset="1" stop-color="#ffb02e"/></radialGradient></defs>
<ellipse cx="50" cy="86" rx="30" ry="20" fill="url(#s${i})"/><path d="M25 80q-10-2-13 7M75 80q10-2 13 7" stroke="#c98469" stroke-width="6" fill="none" stroke-linecap="round"/>
<g stroke="#e9dcc6" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M30 42q-5-9-11-10M36 36q-2-10-8-14M64 36q2-10 8-14M70 42q5-9 11-10M27 50q-7-4-12-2M73 50q7-4 12-2"/></g>
<ellipse cx="50" cy="58" rx="28" ry="25" fill="url(#s${i})"/>
<g class="gape"><path d="M31 50Q36 24 50 12Q64 24 69 50Q50 66 31 50Z" fill="#ffc83d" stroke="#c97a14" stroke-width="1.5"/><path d="M37 48Q41 30 50 21Q59 30 63 48Q50 58 37 48Z" fill="url(#m${i})"/><path d="M50 34v17" stroke="#ff9a8a" stroke-width="5" stroke-linecap="round" opacity=".75"/></g>
<ellipse cx="33" cy="63" rx="7" ry="6" fill="#7d4a56"/><ellipse cx="67" cy="63" rx="7" ry="6" fill="#7d4a56"/><path d="M27 64q6 5 12 0M61 64q6 5 12 0" stroke="#3b1d28" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="31" cy="60" rx="2.2" ry="1.4" fill="#fff6" /><ellipse cx="65" cy="60" rx="2.2" ry="1.4" fill="#fff6"/></svg>`
export function peep(){const p=el('div','peep pop');el('div','straw',p);el('div','warm',p);return p}
const SEATS=[[33,36],[67,35],[35,68],[68,67]]
// 6. Hatching and feeding. They will beg again even when full, so the child has to remember who has eaten.
export async function feedGame(s,names){
 const p=peep();p.firstChild.style.backgroundImage='none';p.firstChild.style.background='radial-gradient(#6b4523,#2c1809)'
 const nest=p.firstChild,eggs=SEATS.map(([x,y],i)=>{const b=el('button','chick',p);b.style.cssText=`left:${x}%;top:${y}%;width:24%`;b.type='button';b.setAttribute('aria-label','Egg '+(i+1));b.innerHTML='<svg viewBox="0 0 60 76"><defs><radialGradient id="e'+i+'" cx=".38" cy=".3"><stop offset="0" stop-color="#fffaf0"/><stop offset=".65" stop-color="#e6d8b9"/><stop offset="1" stop-color="#a68c66"/></radialGradient></defs><path d="M30 2C50 2 58 30 58 46A28 28 0 0 1 2 46C2 30 10 2 30 2Z" fill="url(#e'+i+')"/>'+Array.from({length:13},(_,k)=>`<circle cx="${12+(k*17+i*9)%37}" cy="${14+(k*23+i*5)%52}" r="${1+k%3*.7}" fill="#6e5136" opacity=".75"/>`).join('')+'<path class="crack" d="" stroke="#3a2415" stroke-width="2" fill="none"/></svg>';return b})
 say('They waited for you. Listen... tap, tap, tap. Something is knocking from the inside. Tap the eggs.')
 const [out,hatched]=signal();let left=4
 eggs.forEach((b,i)=>{let n=0;b.onclick=async()=>{n++;note(900+n*120,.05,'square',.03);again(b,'shake');b.querySelector('.crack').setAttribute('d',['','M14 34l8 6 5-7','M8 36l10 5 7-8 9 9 8-8 9 6'][Math.min(n,2)]);if(n===3){b.onclick=null;b.innerHTML=chickArt(i);b.style.width='29%';b.setAttribute('aria-label','Chick '+(i+1));again(b,'pop');chirp(2);if(!--left){await wait(900);hatched()}}}})
 await out
 const kids=eggs,fed=[0,0,0,0];kids.forEach((k,i)=>{el('em','',k).textContent=names[i];k.setAttribute('aria-label',names[i])})
 const foods=[['grasshopper',12,'A grasshopper',1],['rice',31,'Rice',0],['caterpillar',50,'A caterpillar',1],['laddoo',69,'A laddoo',0],['mango',88,'A mango',0]]
 let wrong=0,repeat=0,busy=false;const [done,finish]=signal()
 for(const [img,x,label,good] of foods){const it=sprite(img,x,91,16,'mid','button',label)
  movable(it,()=>kids.map((k,i)=>({el:k,key:i})),async(n,i,home)=>{[n.style.left,n.style.top]=home;if(busy)return;busy=true;const k=kids[i]
   if(!good){wrong++;again(k,'shake');thud();say(`${names[i]} turned away. Grown-up sparrows love seeds, but babies need something that helps them grow fast.`)}
   else if(fed[i]){repeat++;k.classList.add('full');say(`${names[i]} is full! They all beg, even the full ones. Who has not eaten?`);await wait(700);k.classList.remove('full')}
   else{fed[i]=1;chirp(2);k.style.width='35%';k.classList.add('full');const c=fed.reduce((a,b)=>a+b);say(c<4?`${names[i]} swallowed it whole! ${4-c} still hungry. Remember who has eaten.`:'All four. Look how they have grown already.');await wait(1000);k.classList.remove('full');if(c===4){kids.forEach(q=>q.classList.add('full'));chime();await wait(1300);finish({wrong,repeat});return}}
   busy=false})}
 say('Hungry! What do baby sparrows eat? Give it to one of them and see.')
 const ev=await done;stage.querySelectorAll('.item').forEach(n=>n.remove());p.remove();return ev
}

// 7. Letting go. The last one needs quiet company, not tapping.
export async function flyGame(s,names){
 const xs=[14,38,62,86],ys=[55,36,56,35];let gone=0;const [done,finish]=signal()
 const kids=names.map((n,i)=>{const b=sprite('sparrow',xs[i],ys[i],11,'pop breathe'+(i%2?' flip':''),'button',n);el('span','',b).textContent='';return b})
 const off=async(b,i)=>{b.disabled=true;chirp(3);b.classList.add('move');b.style.transition='left 1.5s ease-in,top 1.5s ease-in,width 1.5s,opacity 1.5s';place(b,i%2?112:-12,4,4);b.style.opacity=.2;gone++;await wait(900)}
 say('They have real feathers now. Tap one to cheer it on.')
 let still=0,nudges=0
 kids.forEach((b,i)=>{let n=0;b.onclick=async()=>{
  if(i===3){if(gone<3){again(b,'hop');say(`${names[3]} is watching the others first.`)}else{still=0;nudges++;again(b,'shake');say(`${names[3]} is not ready. Let us just sit here with them for a moment.`)}return}
  n++;again(b,'hop');chirp(1);if(n<2){say(`${names[i]} is flapping. Once more!`);return}b.onclick=null;await off(b,i);say(gone<3?`${names[i]} is flying! ${3-gone} more before the last one.`:`Only ${names[3]} is left. No hurry. Sit still with them.`);if(gone===3)patience()}})
 async function patience(){while(still<4){await wait(1000);still++;if(still===2)$('say').textContent=`${names[3]} shuffles along the branch...`}again(kids[3],'hop');await wait(500);await off(kids[3],3);chime();finish({nudges})}
 const ev=await done;kids.forEach(k=>k.remove());return ev
}
