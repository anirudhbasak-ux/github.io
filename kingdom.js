import {climb} from './tower.js?v=care3'
function tower(){
 climb(names()[3],s().tower||0,k=>put({...s(),tower:Math.max(s().tower||0,k)}),()=>map(true),trail,s().beat<7)
}
import {$,stage,begin,wait,el,place,sprite,swap,again,say,choice,note,chime,thud,chirp,water,signal} from './ui.js?v=care3'
import * as W from './world.js'
import * as G from './games.js?v=care3'

// ---------- saved kingdoms
import {items as discoveries} from './atlas-data.js?v=discovery21'
import {complete,reader} from './atlas-store.js'
const trail=Number(new URLSearchParams(location.search).get('trail')==='1')
const label=trail?'Moon':'Sun'
$('home').href='index.html?trail='+trail+'#worlds'
$('home').textContent=label+' · Star map'
let owner,KEY,state
function stop(msg){begin();say(msg);throw Error(msg)}
function identity(){try{return reader(localStorage,trail).owner}catch{return stop('Please check your trail in For parents before opening the garden.')}}
owner=identity()
$('places').href='restore.html?trail='+trail
const savedReader=reader(localStorage,trail)
import {brightness,ageOf} from './restoration.js'
import {person} from './sutra-parent-progress-0f10a9483978.js'
const nickname=savedReader.link?person(savedReader.snapshot,savedReader.link,'vigyan')?.name:null
const explorer=nickname||'friend'
const won=new Set(discoveries.filter(x=>complete(localStorage,savedReader,x)).map(x=>x.n))
const currentAge=ageOf(localStorage,savedReader)
let volatileGarden=false,riverMemory=0,damaged=false,later=false
function warn(text){$('warning').textContent=text}
function active(){return started&&!stage.classList.contains('tall')}
KEY='kautara.garden.v1.'+owner
function read(){
 try{
 const n=JSON.parse(localStorage.getItem(KEY))
 if(!n)return W.fresh(label,6)
 if(n.v===1&&n.guesses&&Array.isArray(n.log)&&n.log.length===n.beat&&n.beat>=0&&n.beat<=7&&n.choices&&n.evidence&&n.seen)return n
 }catch{}
 stop('I could not read this garden. Your saved copy has been left alone.')
}
state=read()
if(state.last>W.dayOf(Date.now())){
 const offset=W.between(W.dayOf(Date.now()),state.last)
 const earlier=d=>W.dayOf(new Date(d+'T12:00:00').setDate(new Date(d+'T12:00:00').getDate()-offset))
 state.log=state.log.map(([k,d])=>[k,earlier(d)])
 state.start=state.log[0][1];state.last=state.log.at(-1)[1];state.opened=null
 try{localStorage.setItem(KEY,JSON.stringify(state))}catch{volatileGarden=true;warn('Check your date and storage. Changes are temporary.')}
}
import {route,river,lessons} from './river.js?v=care3'
const checkpoint='kautara.riverWay.v1.'+owner
function reach(){
 const n=Number(localStorage.getItem(checkpoint)||0)
 if(!Number.isInteger(n)||n<0||n>6){damaged=true;warn('The river save needs help. Open For grown-ups to repair it. Your garden is safe.');return riverMemory}
 return Math.max(n,riverMemory)
}
function advance(n){
 if(identity()!==owner)stop('This trail changed. Please reopen the kingdom.')
 if(n>reach()){
 riverMemory=n
 if(damaged)return
 try{localStorage.setItem(checkpoint,String(n));riverMemory=0}
 catch{warn('You solved it! This device could not save the win. Ask a grown-up to make space. You can keep playing here.')}
 }
}
function journey(){
 const replay=reach()===6
 let v=0
 if(replay)try{v=(Number(localStorage.getItem(checkpoint+'.variation'))||0)%2+1;localStorage.setItem(checkpoint+'.variation',String(v))}catch{}
 river(reach()%6,n=>{advance(n);sync()},()=>map(true),names()[3],s().tower===3,false,v)
}
const now=()=>Date.now(),today=()=>W.dayOf(now()),isDay=()=>new Date().getHours()>=6&&new Date().getHours()<18
const s=()=>state,put=n=>{
 if(identity()!==owner)stop('The trail changed. Open the garden again from the star map.')
 const old=volatileGarden||later?state:read()
 if(JSON.stringify(old)!==JSON.stringify(state))stop('Your garden grew in another tab. Return via the star map to see it.')
 state=later?W.merge(n,read()):n;later=false
 try{localStorage.setItem(KEY,JSON.stringify(state));volatileGarden=false;sync()}catch{volatileGarden=true;warn('This device could not save your visit. Ask a grown-up to make space. Keep this page open.')}
},pick=(k,v)=>put(W.choose(s(),k,v,now()))
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
addEventListener('storage',e=>{if(!e.key||e.key==='sutra.stars.v1.'+trail)location.reload();else if(e.key===KEY){if(active())later=true;else location.reload()}})
const tree=()=>W.chosen(s(),'tree','jamun'),pot=()=>W.chosen(s(),'pot','pot0'),flower=()=>W.chosen(s(),'flower','flower0')
const names=()=>W.chosen(s(),'names',['Chiku','Mithu','Rani','Gudiya'])
const DOORS={indigo:['Indigo','#2b3c86'],green:['Peacock green','#0c8a72'],red:['Madder red','#c02f3a'],saffron:['Saffron','#e8890c']}

// ---------- the kingdom itself
const AREA={
 ganita:{at:[150,1040],r:520,poly:[[0,735],[115,705],[235,830],[262,1010],[255,1180],[420,1215],[450,1440],[0,1440]]},
 vigyan:{at:[470,975],r:620,poly:[[500,250],[640,255],[560,350],[450,400],[590,455],[440,520],[500,640],[700,740],[880,790],[700,870],[640,1000],[580,1170],[500,1330],[400,1220],[260,1180],[255,1010],[240,850],[330,720],[400,650],[380,560],[430,470],[440,340]]},
 prakriti:{at:[255,660],r:470,poly:[[0,395],[90,440],[330,445],[440,420],[410,540],[385,640],[425,720],[330,745],[270,850],[225,810],[150,715],[100,715],[0,760]]},
 ghar:{at:[835,310],r:360,poly:[[640,190],[740,150],[960,160],[960,425],[860,430],[790,410],[640,400],[590,330]]},
 parampara:{at:[190,285],r:400,poly:[[0,170],[90,130],[260,180],[400,230],[470,290],[440,400],[330,445],[90,440],[0,390]]},
 itihas:{at:[760,620],r:470,poly:[[640,405],[790,412],[860,432],[960,428],[960,790],[880,792],[700,742],[530,740],[515,600],[560,490]]},
 door:{at:[850,1130],r:460,poly:[[960,800],[880,810],[690,900],[580,1020],[585,1160],[490,1210],[540,1330],[440,1440],[960,1440]]},
}
const LOST={ganita:'The clock tower. It stopped one evening and nobody knows why.',vigyan:'The river still moves, but its light has gone.',ghar:'Nani’s house. No lamp, no cooking smells. Nobody has come home yet.',parampara:'The lotus courtyard. There used to be drums here every full moon.',itihas:'The red fort. It has forgotten its own name.'}
const TITLE={ganita:'Ganita',vigyan:'Vigyan',prakriti:'Prakriti',ghar:'Ghar',parampara:'Parampara',itihas:'Itihas'}
const pics={};const load=n=>pics[n]??=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='art/gdn-'+n+'.webp'})
function storyShare(w){
 const light=Lights.read(w,trail)
 if(light!==1)return light/2
 const a=JSON.parse(localStorage.getItem(Lights.key(w,trail)))
 return Math.min(1,(a.stage+Number(a.solved))/4)
}
const level=w=>w==='door'?1:brightness(w,currentAge,won,route.indexOf(w)>=0&&route.indexOf(w)<reach(),storyShare(w),s().beat,s().tower||0)

function painter(cv,sleep,lit){
 const c=cv.getContext('2d'),m=document.createElement('canvas'),t=document.createElement('canvas'),o=document.createElement('canvas');m.width=t.width=240;m.height=t.height=360;o.width=960;o.height=1440
 const mc=m.getContext('2d'),tc=t.getContext('2d'),oc=o.getContext('2d')
 // soft region shapes: drawn tiny, then stretched, so the browser does the feathering
 const shape={};for(const [k,a] of Object.entries(AREA)){const q=document.createElement('canvas');q.width=40;q.height=60;const x=q.getContext('2d');x.scale(1/24,1/24);x.beginPath();a.poly.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.fill();x.lineWidth=26;x.stroke();shape[k]=q}
 return L=>{
  mc.clearRect(0,0,240,360);mc.imageSmoothingQuality='high'
  const all=W.WORLDS.every(w=>L[w]>=1)
  if(all){mc.fillRect(0,0,240,360)}else for(const [k,a] of Object.entries(AREA)){const v=L[k];if(!v)continue;tc.globalCompositeOperation='source-over';tc.clearRect(0,0,240,360);tc.drawImage(shape[k],0,0,240,360)
   if(v<1){const r=(.3+.95*v**.62)*a.r/4*.85,x=a.at[0]/4,y=a.at[1]/4,g=tc.createRadialGradient(x,y,r*.55,x,y,r);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');tc.globalCompositeOperation='destination-in';tc.fillStyle=g;tc.fillRect(0,0,240,360)}
   mc.drawImage(t,0,0)}
  // Reveal the existing painted river through a feathered mask, one reach at a time.
  const bends=[[[146,414],[154,389],[169,367],[140,347],[159,305]],[[159,305],[186,292],[221,274],[161,269]],[[161,269],[150,245],[136,230],[155,211]],[[155,211],[144,189],[173,175]],[[173,175],[156,159],[184,145]],[[184,145],[175,126],[182,111],[191,90]]]
  mc.save();mc.scale(.75,.75);mc.lineCap='round';mc.lineJoin='round';mc.shadowColor='black';mc.shadowBlur=6;mc.globalAlpha=.82
  for(const [i,points] of bends.slice(0,reach()).entries()){
   mc.lineWidth=[14,15,8,9,6,8][i];mc.beginPath()
   for(const [j,[x,y]] of points.entries())if(j)mc.lineTo(x,y);else mc.moveTo(x,y)
   mc.stroke()
  }
  mc.restore()
  c.drawImage(sleep,0,0,960,1440);oc.globalCompositeOperation='source-over';oc.clearRect(0,0,960,1440);oc.drawImage(m,0,0,960,1440);oc.globalCompositeOperation='source-in';oc.drawImage(lit,0,0,960,1440);c.drawImage(o,0,0)}
}
const levels=()=>Object.fromEntries(Object.keys(AREA).map(k=>[k,level(k)]))
let shown=null,wasAway=null
async function map(arrive){
 if(later){later=false;state=W.merge(state,read());try{localStorage.setItem(KEY,JSON.stringify(state))}catch{volatileGarden=true}}
 if(dirty)queueMicrotask(sync)

 const id=begin();stage.classList.add('tall');const cv=el('canvas','full');cv.width=960;cv.height=1440;cv.setAttribute('role','img');cv.setAttribute('aria-label',(nickname?nickname+'’s ':'')+'Kautara, a painted valley with a river, a forest, a fort, a clock tower and a door')
 const [sleep,lit]=await Promise.all([load('map-sleep'),load(isDay()?'map-day':'map-eve')]);if(!cv.isConnected)return
 const paint=painter(cv,sleep,lit),L=levels(),from=shown&&!arrive?shown:{...L};paint(from);shown=L
 if(W.WORLDS.some(w=>from[w]!==L[w])){const t0=performance.now();(function f(t){if(!cv.isConnected)return;const q=Math.min(1,Math.max(0,t-t0)/2600),e=1-(1-q)**3;paint(Object.fromEntries(Object.keys(L).map(k=>[k,from[k]+(L[k]-from[k])*e])));if(q<1)requestAnimationFrame(f)})(t0)}
 // the child's own door
 const dc=W.chosen(s(),'door','indigo'),door=place(el('div','door'),80.3,71.8,16.9);door.style.height='16.4%';if(dc==='indigo')door.hidden=true;else door.style.background=DOORS[dc][1]
 if(!isDay()){const spots=[[88,70],[70,82],[95,62]];if(s().beat)spots.push([20,44],[30,47],[12,40],[35,41],[25,38]);W.WORLDS.forEach(w=>{if(w!=='prakriti'&&level(w)===1)for(const d of [-6,5])spots.push([AREA[w].at[0]/9.6+d,AREA[w].at[1]/14.4+d/2])})
  spots.forEach(([x,y],i)=>{const f=place(el('i','fly'),x,y);f.style.animationDelay=-i*1.7+'s'})}
 // what the child has grown
 const open=W.ready(s(),today()),b=s().beat,v=open?b:b-1
 if(b===1&&!open)sprite('sprout',31,49.4,4)
 else if(v===1)sprite('sapling',31,49.6,6.5,'sway')
 else if(v>=2){sprite(tree(),31,50,19,'sway');if(b>=3){const p=sprite(pot(),35.4,46,3.2);p.firstChild.style.transform='rotate(-72deg)'}if(b>=3)sprite('sparrow',38,44.5,3.6,'breathe')}
 if(b>=2)[24,38,42].forEach((x,i)=>sprite(flower(),x,50.6+i%2,3))
 // Bindu lives here too. What he is doing depends on the day and on what you made.
 const mood=open||!b?0:1+Math.abs(W.between(s().start,today()))%4,bin=sprite(['bindu-wonder','bindu-wonder','bindu-peek','bindu-dance','bindu-wonder'][mood],b?15:61,b?52.5:94,b?15:22,'breathe'+(b?' flip':''),'button','Bindu')
 if(b===7)swap(bin,'bindu-dance')
 if(mood===1&&b>=3){const p=sprite(pot(),15.5,44.2,5,'sway')}
 if(mood===4&&b>=2)[[11,44.6],[14.5,43.8],[18,44.8]].forEach(([x,y])=>sprite(flower(),x,y,2.4))
 bin.onclick=()=>{again(bin,'hop');note(330,.2,'triangle',.06,0,520);if(mood===1&&b>=3)say('I am balancing your pot! Do not make me laugh.');else if(mood===4&&b>=2)say('I rolled in the marigolds. Do I smell orange?');rest()}
 const residents=W.habitat(W.chosen(s(),'bank',[]))
 const resident=residents[0]
 const guest=b&&resident?[resident,'Your '+resident+' came back!','You made a place for it by the stream.']:b&&!open?W.visitor(s(),today()):null
 if(guest){const q=el('button','mapVisitor breathe');q.type='button';q.setAttribute('aria-label','A visitor');const icon=el('img','',q);icon.alt='';icon.src='art/gdn-'+guest[0]+'.webp';q.onclick=()=>{again(q,'hop');const n=structuredClone(s());n.seen[guest[0]]??=today();put(n);chirp(1);say(guest[1]+' '+guest[2]);rest()}}
 for(const w of W.WORLDS){const a=AREA[w],h=place(el('button','spot'+(level(w)>.16?' on':'')+(w==='prakriti'&&open?' call':'')),a.at[0]/9.6,a.at[1]/14.4);h.type='button';if(w==='vigyan')h.style.top='65%';if(w==='prakriti'){h.style.top='33.5%';h.style.left='24%'}if(w==='ganita')h.style.top='80%';h.style.setProperty('--pin',h.style.left);h.style.zIndex=4
  el('span','',h).textContent=TITLE[w];h.setAttribute('aria-label',TITLE[w]+(level(w)>.16?'':', still asleep'));h.onclick=()=>{if(w==='prakriti')return garden();note(200,.3,'sine',.05);again(h,'shake');const tick=w==='ganita'&&s().beat>=7;say(level(w)===1?'Your light is shining here. Shall we visit again?':tick?'The hand moved. Only once. There is a piece of dry grass between the wheels. Your sparrow was here!':LOST[w]);choice([...(w==='ganita'?[{label:tick?'The clock tower':'Try the clock',key:2}]:[]),{label:'Visit '+TITLE[w],key:1},{label:'Stay here',key:0}]).then(v=>{if(v===2)return tower();if(v)location.href=w+'.html?trail='+trail;else map(true)})}}
 const d=place(el('button','spot on'),88.5,90);d.style.setProperty('--pin','84%');d.type='button';el('span','',d).textContent='Your door';d.onclick=paintDoor
 const rest=()=>{
 const sleeps=W.waitDays(s(),today())
 if(b&&b<7&&sleeps>0)el('p','',$('extra')).textContent=sleeps===1?'One sleep until the garden changes.':sleeps+' sleeps until the garden changes.'
 if(b===7){const f=el('button','soft',$('extra'));f.textContent='Explore the garden freely';f.onclick=()=>garden(true)}
 const c=[{label:!b?'Go with Bindu':open?'Go to the garden':'Sit in the garden',key:1}];if(b)c.push({key:2,label:'Play by the stream',soft:true});if(b===7)c.unshift({key:3,label:s().tower===3?'Revisit the tower':'Follow '+names()[3]});c.push({key:4,soft:b<7||s().tower!==3,label:reach()===6?'Replay the river':reach()?'Continue the river · '+reach()+'/6':'The River That Forgot Its Way'});if(reach()===6)c.push({key:5,label:'Visit the festival'});const first=!b||open?1:b===7&&s().tower!==3?3:reach()<6?4:5
 c.sort((a,z)=>Number(z.key===first)-Number(a.key===first))
 for(const option of c)option.soft=option.key!==first
 choice(c).then(i=>i===5?river(5,()=>{},()=>map(true),names()[3],true,true):i===4?journey():i===3?tower():i===2?bank():garden())}
 if(s().opened!==today()){wasAway={days:s().opened?W.between(s().opened,today()):0,list:W.sketches(s(),today())};const n=structuredClone(s());n.opened=today();put(n)}
 const nm=explorer
 if(!arrive&&b===7&&wasAway!=='flown'){wasAway='flown';return clock(rest)}
 if(!arrive&&!open&&b<7){say(b===1?'Look! The first bit of light has come back. You did that.':b===2?'More light. And you can paint your door any colour. Tap it!':'The light reaches further today. That part is yours.');return rest()}
 if(open){const call=[`You found my door, ${nm}. Six lights keep Kautara alive. My garden is the thirstiest. Will you come?`,`${nm}! Come quickly. There is something green!`,'Shh. Someone is sitting in our tree. She has something in her beak.','She has been flying in and out all morning. I think she likes your pot.','The pot has gone very quiet. Walk softly.',`${nm}, listen! Tap, tap, tap. It is coming from inside the pot!`,'They keep standing at the edge and looking down. I think today is the day.'][b]
  if(wasAway?.days>2&&wasAway.list.length){say(`${nm}! Everything is safe. I drew what came by. And the big thing waited for you.`);const r=el('div','sketch',$('extra'));for(const g of wasAway.list){const f=el('figure','',r),i=el('img','',f);i.src='art/gdn-'+g[0]+'.webp';i.alt='';el('figcaption','',f).textContent=g[1]}wasAway=null;await choice([{label:'What waited?'}])}
  say(call);return rest()}
 const left=W.waitDays(s(),today())
 if(b===7&&s().tower!==3)say(names()[3]+' is waiting by the clock tower. Shall we follow?');else if(reach()===6)say('Six places, one river. The lamps are still afloat. Shall we visit the festival?');else if(s().tower===3)say(names()[3]+' is perched above the river. The clock is turning again!');else if(b===7)say(guest?`${guest[1]} The garden looks after itself now. I keep looking at that clock.`:'')
 else if(b===1)say('The seed is busy under the soil. While it grows, see who lives by the stream.')
 else say([0,0,'Your flowers are open. Someone came to look at them.','She is carrying grass into your pot.','She has hardly left the pot. That is all I know!','She is keeping the eggs warm. He takes turns. Quiet days are important days.','The chicks are eating all day long. They are almost too big for the pot.'][b]+(left>1?'':' I wonder about tomorrow.'))
 rest()
 async function clock(after){say('There they go! Wait. One of them has some dry grass. Where is it taking it?')
  const bs=[0,1,2,3].map(i=>{const n=sprite('sparrow',34,42,5);place(n,34+i*3,42-i*2);n.style.transition=`left ${2.6+i*.3}s ease-in-out,top ${2.6+i*.3}s ease-in-out`;return n});chirp(4);await wait(500)
  bs.forEach((n,i)=>place(n,12+i*4,73+i*1.3));await wait(3300);note(1200,.06,'square',.06);note(900,.06,'square',.06,.5);await wait(600)
  say(`Tick. Did you see that, ${nm}? The clock has not ticked for a hundred years.`);await choice([{label:'I saw it'}]);say('It ticked once, and stopped again. A bird did that, with a piece of grass. Now I want to know how the clock works. Do you?');after()}
}
async function paintDoor(){say('This door belongs to you. What colour shall we paint it?');const c=await choice(Object.entries(DOORS).map(([key,[label,colour]])=>({key,label,colour})));pick('door',c);chime();await map(false)}

// ---------- the first garden
const GUESS=[
 ['What do you think we will find here next time?',[['soil','rock','Just soil'],['green','sapling','A little plant'],['tree','jamun','A tree with fruit']]],
 ['Flowers bring visitors. Who do you think will want to live here?',[['bird','sparrow','A sparrow'],['frog','frog','A frog'],['peacock','peacock','A peacock']]],
 ['She has a home. What will she do first?',[['eggs','nest','Lay eggs'],['soft','straw','Carry in soft things'],['sleep','moon','Just sleep']]],
 ['The nest is ready. What will be in it next time?',[['none','grass','Only grass'],['eggs','nest','Eggs'],['chicks','sparrow','Baby birds']]],
 ['How long do sparrow eggs need before they hatch?',[['one','sun','One day'],['week','moon','Three days'],['two','grass','About two weeks']]],
 ['When they can fly, what will they do?',[['stay','nest','Stay in the pot'],['go','bindu-leap','Explore Kautara'],['hide','leaf','Hide in the tree']]],
]
const REVEAL=[
 g=>(g==='green'?'You said a little plant, and here it is!':'Surprise! A little plant.')+' The roots went down before the leaves came up.',
 g=>(g==='bird'?'You said a sparrow. You were right!':'Surprise! It is a sparrow.')+' Flowers bring insects, and sparrows need insects.',
 g=>(g==='soft'?'Just as you said. Soft things first!':'Look, she is not ready for that yet. First she needs a soft bed.'),
 g=>(g==='eggs'?'I think you may be right about the eggs. We have to look to be sure.':'I do not know if you are right. We have to look.'),
 g=>(g==='two'?'You were right: real sparrow eggs take 10 to 14 days.':'Real sparrow eggs take 10 to 14 days.')+' Time runs a little faster in Kautara.',
 g=>(g==='go'?'You thought they would explore. Let us see.':'I hoped they would stay too. But look at those wings.'),
]
async function predict(b){
 say(GUESS[b][0]);const g=await choice(GUESS[b][1].map(([key,img,label])=>({key,img,label})));const n=structuredClone(s());n.guesses[b]=g;put(n)
}
async function garden(free=false){
 begin();const open=W.ready(s(),today()),b=s().beat,v=open?b:b-1
 const back=el('img','cover');back.id='back';back.alt='';back.src='art/gdn-'+(isDay()?'garden-day':'garden')+'.webp'
 const mk=c=>{const i=el('img',c);i.id=c;i.alt='';i.src='art/gdn-'+(c==='soildry'?'soil-dry':'soil-wet')+'.webp';return i};mk('soildry');mk('soilwet')
 if(b===0)stage.classList.add('dry')
 let plant=null,bird=null,home=null;const flowers=[]
 const at=()=>s().evidence.pot?.at||['73%','50%']
 if(b===1&&!open)plant=sprite('sprout',50,91,17,'pop')
 if(v===1)plant=sprite('sapling',50,97,30,'sway'+(open?' grow':''))
 if(v>=2)plant=sprite(tree(),50,81,76,'sway'+(v===2&&open?' grow':''))
 const pots=()=>{home=sprite(pot(),0,0,17,'mid');[home.style.left,home.style.top]=at();home.firstChild.style.transform='rotate(-72deg)'}
 if(b>=3)pots()
 const beds=()=>[14,29,71].forEach((x,i)=>flowers.push(sprite(flower(),x,i%2?86:84,13,'pop')));if(b>=2)beds()
 if(v>=2&&b<7){bird=b>=3?sprite('sparrow',parseFloat(at()[0])-13,parseFloat(at()[1])+4,13,'breathe','button','The sparrow'):sprite('sparrowbranch',74,50,20,'breathe','button','A sparrow');bird.onclick=()=>{again(bird,'hop');chirp(2)}}
 const bindu=sprite('bindu-wonder',b?86:20,b?93:92,b?21:30,'breathe move'+(b?' flip':''),'button','Bindu');bindu.style.zIndex=3;bindu.onclick=()=>{again(bindu,'hop');note(330,.2,'triangle',.06,0,520)}
 const leave=async()=>{await choice([{label:'Back to the kingdom'}]);map(false)}
 if(free){say('Tap the tree for a visitor, the flowers for butterflies or the pot for a sparrow.');for(const [node,img] of [[plant,'hornbill'],[home,'sparrow'],...flowers.map(f=>[f,'butterfly'])]){
 if(!node)continue
 const button=place(el('button','drop'),parseFloat(node.style.left),Math.max(15,parseFloat(node.style.top)-(node===plant?31:4)),16)
 button.style.height='12%';button.setAttribute('aria-label','Invite a '+img)
 button.onclick=()=>{const v=sprite(img,parseFloat(button.style.left),parseFloat(button.style.top),13,'pop');setTimeout(()=>v.remove(),2400)}
 }return leave()}
 if(!open){idle();return}
 if(b>0){say(REVEAL[b-1](s().guesses[b-1]));await wait(window.__fast?30:900);await choice([{label:['','What does it need?','Let us help her','What does she need?','Let us look','Show me','Let us see'][b]}])}
 bindu.style.transition='left .8s';if([1,2,3].includes(b))bindu.hidden=true
 let ev
 if(b===0){say('This was my favourite place. The stream used to sing here. Now it goes round the hill, and the last seed is waiting for a drink.');await choice([{label:'Let us bring the water'}]);bindu.hidden=true;say('How many stepping stones shall we try?');ev=await G.waterGame({...s(),age:await choice([{key:6,label:'A little stream'},{key:9,label:'A winding river'}])});bindu.hidden=false;stage.classList.remove('dry');water(2.5);swap(bindu,'bindu-dance');say('You found the way! Water never climbs. It only goes where the ground is lower. Look at the garden!');await wait(2600)
  await choice([{label:'Now the seed'}]);say('This is for you to decide. Which tree shall grow here?');pick('tree',await choice([{key:'jamun',img:'jamun',label:'Jamun'},{key:'mangotree',img:'mangotree',label:'Mango'},{key:'banyan',img:'banyan',label:'Banyan'}]))
  put(W.finish(s(),today(),ev,now()));swap(bindu,'bindu-peek');plant=sprite('seed',50,90,9,'pop');thud();say('In it goes. Cover it up.');await wait(1400)}
 if(b===1){back.src='art/gdn-garden-day.webp';plant.hidden=true;say('First choose your marigolds.');pick('flower',await choice([['flower0','Orange'],['flower1','Yellow'],['flower2','Red']].map(([key,label])=>({key,img:key,label}))));flowers.splice(0).forEach(n=>n.remove());ev=await G.sunGame(s(),flower());put(W.finish(s(),today(),ev,now()));plant.hidden=false;beds();const f=sprite('butterfly',29,76,11,'mid flutter');f.style.transition='left 2s,top 2s';await wait(80);place(f,68,70);say('You watched the whole day before you planted. That is what gardeners do. And look who came!');await wait(1800)}
 if(b===2){plant.style.opacity=.999;bird.style.opacity=0;say('First choose her pot.');pick('pot',await choice([['pot0','Red'],['pot1','Lotus'],['pot2','Blue']].map(([key,label])=>({key,img:key,label}))))
  ev=await G.potGame(s(),pot(),bird);put(W.finish(s(),today(),ev,now()));pots();swap(bird,'sparrow');bird.style.opacity=1;place(bird,parseFloat(at()[0])-13,parseFloat(at()[1])+4,13);again(bird,'pop');chirp(3);back.src='art/gdn-garden-rainbow.webp';say('Dry inside! You tried it, and then you made it better. And the storm has left us something.');await wait(1800)}
 if(b===3){bird.dataset.px=parseFloat(at()[0]);bird.dataset.py=parseFloat(at()[1]);place(bird,44,77,17);ev=await G.nestGame(s(),bird);put(W.finish(s(),today(),ev,now()));place(bird,parseFloat(at()[0])-13,parseFloat(at()[1])+4,13);say('Light, soft and bendy. She knew, and now we know. Her bed is ready.');await wait(700)}
 if(b===4){place(bindu,10);bindu.classList.remove('flip');bindu.style.transition='left .12s linear';ev=await G.hushGame(s(),bindu,bird);put(W.finish(s(),today(),ev,now()));bird.hidden=true;const p=G.peep();say('Four eggs! Warm and speckled. Now we tiptoe back, so she can sit on them again.');await choice([{label:'Goodbye, eggs'}]);p.remove();bird.hidden=false;place(bindu,86);bindu.classList.add('flip')}
 if(b===5){bird.hidden=true;bindu.hidden=true;const sets=[['Chiku','Mithu','Rani','Gudiya'],['Ladoo','Imli','Pista','Jalebi'],['Tara','Chand','Megh','Bijli']]
  ev=await G.feedGame(s(),names());put(W.finish(s(),today(),ev,now()));bird.hidden=false;bindu.hidden=false;swap(bindu,'bindu-dance');say('Insects build strong wings. That is why our flowers mattered! Shall we give the chicks names you like?');const c=await choice(sets.map((l,i)=>({key:i,label:l.join(', '),soft:true})));pick('names',sets[c])}
 if(b===6){bird.hidden=true;ev=await G.flyGame(s(),names());put(W.finish(s(),today(),ev,now()));swap(bindu,'bindu-leap');say(`All four! You made this tree, this pot, this nest. And then you let them go.`);await wait(1200)}
 if(GUESS[b]){await choice([{label:'And next time?'}]);await predict(b)}
 const wd=W.waitDays(s(),today())
 if(b===6)say('They are flying over the kingdom. Come and see where they go!')
 else{swap(bindu,'bindu-wonder');say(['I like that idea. I will not peek! The seed needs the night.','Good guess. We will see if you are right.','Ooh. I was thinking that too. Or was I?','We will find out. She needs some quiet days now.','Interesting! They will wait for you.','Maybe! They need to eat and grow first.'][b]+(wd>1?' '+wd+' sleeps until the next change.':' Come back tomorrow to see what changes.'))}
 await leave()
 async function idle(){
  if(b===7){say('Your tree, your flowers, your pot. New birds will find it one day.')}
  else say(['','Under the soil, the root goes down first. Then the shoot comes up. You cannot hurry it.','Three flowers, all in the sun. You picked the places.','Listen. She is talking to him about the nest.','She is busy. Tap her to say hello.','He sits on the eggs while she eats. Then they swap.','Cheep, cheep, cheep! They never stop.'][b]);await leave()}
}

// ---------- for grown-ups
function adults(){
 const d=$('book'),k=s(),e=k?.evidence||{},t=n=>n===1?'first try':n+' tries';d.replaceChildren();const r=el('div','',d);const x=el('button','close',r);x.textContent='Close';x.onclick=()=>d.close()
 const h=(tag,txt,p=r)=>{const n=el(tag,'',p);n.textContent=txt;return n},list=a=>{const u=el('ul','',r);a.forEach(q=>h('li',q,u))}
 h('h2',nickname?nickname+'’s Kautara':'Kautara').id='bookh'
 if(reach()){h('h3','The River That Forgot Its Way · '+reach()+' of 6');list(lessons.slice(0,reach()))}
 if(k&&k.log.length){if(k.choices.bank)h('p','Riverbank visitors noticed here: '+(Object.keys(k.seen).join(', ')||'still exploring')+'.');const did=[],learnt=[],again_=[]
  if(k.tower){did.push('Clock tower · '+k.tower+' of 3 gears');learnt.push(['','Set the clock forward by a quarter hour.','Moved the hands by a quarter and half an hour.','Counted in fives across the hour to find the ferry time.'][k.tower])}
  if(e.water){did.push('A dry garden has water, and a '+({jamun:'jamun',mangotree:'mango',banyan:'banyan'}[tree()])+' seed is planted');learnt.push('Led water along ground that only goes down ('+t(e.water.tries)+').');if(e.water.tries>4)again_.push('Reading height numbers ahead of time: most squares were tried rather than planned.')}
  if(e.sun){did.push('Three marigolds are in bloom');learnt.push('Watched six places through a whole day and chose the sunniest three ('+t(e.sun.tries)+').');if(e.sun.tries>2)again_.push('Using evidence already collected before choosing.')}
  if(e.pot){did.push('A clay pot is a home for sparrows');learnt.push('Tested a shelter in a storm and changed the design ('+t(e.pot.tries)+').')}
  if(e.nest){did.push('A nest is built');learnt.push('Sorted materials by what they are like: light, soft, bendy'+(e.nest.bad?', after '+e.nest.bad+' that did not work.':'.'))}
  if(e.hush){did.push('Four eggs were seen without scaring the bird');if(e.hush.caught>3)again_.push('Stopping quickly. Games like “statues” practise the same thing.')}
  if(e.feed){did.push('Four chicks hatched and were fed');learnt.push('Found out that seed-eating sparrows feed insects to their young.');if(e.feed.repeat>2)again_.push('Keeping track of who has had a turn.')}
  if(e.fly)did.push('The sparrows have flown')
  h('h3','Brought back to life');list(did);h('h3','What '+(nickname||'your explorer')+' did to make it happen');list(learnt.length?learnt:['Just started.']);if(again_.length){h('h3','Worth another go together');list(again_)}
  h('h3','Try it at home');h('p',['','After a wash, tip a little water on a sloping path. Ask where it will go before you pour.','Put a stone on a sunny floor each hour where a chair’s shadow ends. What shape do the stones make?','Hang a small clay pot or box under the roof, out of the rain. Sparrows take their time, so watch for a few weeks.','Collect five light things and five heavy things. Which would you carry if you had no hands?','Sit by a window for three minutes without moving. Count who comes.','Ask at dinner: who in our family eats different food from us, and why?','Draw the kingdom from memory. What does the clock need?'][k.beat])
  h('p','This shows what was done in the game. It is not a test result.')}
 else h('p','A child brings a sleeping kingdom back to life. Each visit takes about ten minutes and ends by itself. Things grow on later days. If nobody comes, nothing is lost and nothing is missed.')
 h('p','Approved, signed-in trails sync garden visits and the tower. Guest gardens stay on this device. Return on another day for the next visit. Nothing wilts while you are away.')
 if(damaged){
 const repair=h('button','Start the river again')
 repair.onclick=()=>{if(identity()!==owner)return
 try{localStorage.setItem(checkpoint+'.backup.'+Date.now(),localStorage.getItem(checkpoint));localStorage.setItem(checkpoint,'0');location.reload()}
 catch{warn('Make space first. The original river save is still here.');d.close()}}
 h('p','This keeps a backup. A valid online river may return on sync.')}
 d.showModal()
}
$('adult').onclick=adults

// Free play is independent of story time. Only the last arrangement and first sightings persist.
function bank(){
 begin()
 const bg=el('img','cover');bg.id='back';bg.src='art/gdn-'+(isDay()?'garden-day':'garden')+'.webp';bg.alt=''
 const ground=el('img','soilwet');ground.alt='';ground.src='art/gdn-soil-wet.webp'
 const patch=[...W.chosen(s(),'bank',['grass','rock','flower'])]
 const tools=['grass','flower','rock'],pics={grass:'grass',rock:'rock',flower:flower()}
 const stories={
 dragonfly:'A dragonfly landed on the grass by the stream. It can rest here between flights.',
 frog:'Look under the grass! A frog has a cool hiding place and a rock by the water.',
 butterfly:'A butterfly found nectar in the sunny flowers. See how it follows the blossoms?',
 sunbird:'A sunbird came for nectar too. It hops onto the stone between sips.',
 kingfisher:'A kingfisher is watching the stream from the rock. Can you see where it might dive?'
 }
 const spots=['Water’s edge','Sunny clearing','Cool shade']
 const guide=sprite('bindu-peek',21,78,25,'breathe','button','Ask Bindu')
 const hints=['Try tall grass by the water. Who might perch on it?','A frog wants a rock by the water and grass in the shade.','Butterflies look for flowers in the sunshine.','Keep the sunny flowers. Can you give a sunbird a stone in the shade?','What if a bird could fish from a rock by the water, with grass in the clearing?']
 let guests=[],selected=-1
 const beds=spots.map((name,i)=>{
 const b=sprite(pics[patch[i]],18+32*i,[97,88,97][i],21,'','button',name)
 b.onclick=()=>{selected=i;show('What shall we put here?')}
 return b})
 function show(msg){
 const found=W.habitat(patch)
 guests.forEach(g=>g.remove())
 guests=found.map((id,j)=>{
 const g=sprite(id,[50,78,25][j],[32,47,22][j],20,id==='butterfly'?'flutter':'breathe','button',id)
 g.animate?.(matchMedia('(prefers-reduced-motion: reduce)').matches?[]:[{opacity:0,left:'105%'},{opacity:1,left:g.style.left}],{duration:750})
 g.onclick=()=>{again(g,'hop');const n=structuredClone(s());n.seen[id]??=today();put(n);menu(stories[id])}
 return g})
 beds.forEach((b,i)=>{swap(b,pics[patch[i]]);b.setAttribute('aria-label',spots[i]+', '+patch[i]);b.setAttribute('aria-pressed',String(i===selected))})
 menu(msg)
 }
 function menu(msg){
 say(msg)
 if(selected>=0){
 const i=selected
 choice(tools.map(k=>({key:k,img:pics[k],label:k==='flower'?'Flowers':k==='grass'?'Grass':'Rock'}))).then(k=>{
 patch[i]=k;selected=-1;pick('bank',[...patch])
 show(W.habitat(patch).length?'Look who came! Tap a visitor, or change another place.':'The bank is quiet. Tap me for a clue or change another place.')
 })
 }else choice([{label:'Back to the kingdom'}]).then(()=>map(true))
 }
 guide.onclick=()=>menu(hints[Math.max(0,Object.keys(stories).findIndex(k=>!s().seen[k]))])
 show('Tap the grass, flowers or rocks to change the riverbank. Who can you bring here?')
}

import {syncTrail} from './kingdom-sync.js?v=river1'
let busy=false,dirty=false
async function sync(){
 dirty=true
 if(busy||volatileGarden||active())return
 busy=true
 try{
 while(dirty){
 dirty=false
 $('cloud').textContent='Checking kingdom…'
 $('cloud').textContent=await syncTrail(trail,owner,read,n=>{
 if(active()){dirty=true;throw Error('Playing')};if(JSON.stringify(read())!==JSON.stringify(state))throw Error('Changed')
 localStorage.setItem(KEY,JSON.stringify(n))
 state=n
 if(started&&stage.classList.contains('tall'))map(true)
 },damaged?null:{read:reach,apply:n=>{if(active()){dirty=true;throw Error('Playing')};advance(n);if(started&&stage.classList.contains('tall'))map(true)}})
 }
 }catch{$('cloud').textContent='Saved here · sync pending'}
 finally{busy=false}
}
let started=false
addEventListener('online',sync)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()})
setInterval(()=>{if(!document.hidden&&owner.startsWith('linked-')&&navigator.onLine)sync()},60000)
reach();Promise.race([sync(),new Promise(r=>setTimeout(r,2200))]).then(async()=>{
 started=true
 const pending=s().beat-1
 if(GUESS[pending]&&!s().guesses[pending]){begin();await predict(pending)}
 map(true).catch(()=>say('The valley could not open. Return to the star map and try again.'))
})
