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
 if(document.body.dataset.demo)return
 state.hints=Math.min(4,state.hints);if(!locked)try{let k=Lights.key(world,t),v=JSON.stringify(state);localStorage.setItem(k,v);if(localStorage.getItem(k)===v){el('save').textContent=trail[t]+' · Saved in this browser';if(typeof KCloud!=='undefined')KCloud.sync(t,state.solved);return}}catch{}
 el('save').textContent='Session only. Keep this page open. Previous saves have been left alone.'
}
const button=(act,text,attr='')=>'<button data-op="'+act+'" '+attr+'>'+text+'</button>';
const elephant='art/calf-0.webp'
const priya='<span class="face"><img class="guide" src="art/guide-1a7f6b5564.webp" alt="Priya"></span>'
const colors=['#ff626a','#ff9e41','#ffdf65','#65ffc2','#52dfff','#818cff','#ce8aff']
const titles=['A stolen sunrise','Follow the spark','The moon door','The rainbow peacock']
const proof=['The prism spread white sunlight into colours. A spark escaped into the hall!','You turned the mirror and the light changed direction. Bindu caught the spark!','The reflections brought the spark to the lock. Something stirs behind the door…','The closer the puppet moves to the point lamp, the taller its shadow grows. The prism colours the light around it. You woke the peacock!']
const star='<path d="M0-30Q3-4 24 0Q3 4 0 30Q-3 4-24 0Q-3-4 0-30" fill="#fff9cc"/>'
const prism='<path d="M0-39L-38 27H38Z" fill="url(#ice)" stroke="#fff6c2" stroke-width="3"/><path d="M0-39V9L-38 27M0 9L38 27" stroke="white" fill="none" stroke-width="2"/><path d="M0-39V9L38 27Z" fill="#ac4cff85"/>'
const mirror=bit=>'<circle r="41" fill="#071536" stroke="#f5ba56" stroke-width="3"/><circle r="34" stroke="#fed889" stroke-dasharray="2 5" fill="none"/><rect transform="rotate('+(bit?-45:45)+')" x="-39" y="-7" width="78" height="14" rx="6" fill="url(#ice)" stroke="#fff8c5" stroke-width="3"/>'
const at=(x,y,shape,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+shape+'</g>'
const spark=(x,y)=>at(x,y,'<circle r="46" fill="url(#aura)"/>'+star)
const array=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const fan=(x,y,end,r)=>colors.map((c,i)=>'<path d="M'+x+' '+y+'L'+end+' '+(y-r+i*2*r/7)+'v'+(2*r/7+1)+'Z" fill="'+c+'" opacity=".83"/>').join('')
const ray=points=>'<polyline class="sunRay" points="'+points.join(' ')+'"/><polyline class="thread" points="'+points.join(' ')+'"/>'
const peacock='<g stroke="#ffdf8a" stroke-width="1.3">'+array(13,i=>'<g transform="rotate('+(i*14-84)+')"><path d="M0 0Q-21-49 0-68Q21-49 0 0" fill="url(#plume)"/><ellipse cy="-50" rx="6" ry="10" fill="#0a315a"/><circle cy="-52" r="3" fill="#39ece0"/></g>')+'<path fill="#101031" d="M-29-22Q-48-17-36 6Q-20 27 20 3Q-12 5-18-12L-20-27Q-22-41-36-34L-45-28L-30-28Z"/><path stroke-width="2" d="M-14 11V22M-5 10V22M-26-37L-31-45M-26-37L-23-46"/><circle cx="-29" cy="-32" r="2" fill="white"/></g>'
const defs='<defs><radialGradient id="aura"><stop stop-color="#ffea83"/><stop offset="1" stop-color="#ffa000" stop-opacity="0"/></radialGradient><linearGradient id="ice" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#40eeff"/><stop offset=".6" stop-color="#7569ed"/><stop offset="1" stop-color="#fe95ef"/></linearGradient><linearGradient id="plume" y2="1" x2="0"><stop stop-color="#22dcc0"/><stop offset="1" stop-color="#14145a"/></linearGradient></defs>'
let family=null,drag=null,clue=''
function scene(){
 const j=family?2:state.stage,r=family?family.layout:state.round%3,m=family?family.moves:state.moves
 const finished=family?family.done||family.edit:state.solved
 let body='',spots='',instruction='',result='',hint='',step='',ok=false,bx=435,by=245
 const spot=(op,x,y,label,pressed,kind='')=>{
  spots+=button(op,'','class="touch '+kind+'" style="left:'+x/6+'%;top:'+y/4+'%" aria-label="'+label+'"'+(pressed==null?'':' aria-pressed="'+pressed+'"')+(finished?' disabled':''))
 }
 const place=(op,x,y,label,bit)=>{body+=at(x,y,mirror(bit)+(op[0]==='m'?at(-29,-29,'<circle r="19" stroke="#ffe6ae" stroke-width="2" fill="#071832"/><text y="10" font-size="29" text-anchor="middle" fill="#fff7d0">'+(+op[1]+1)+'</text>') :''));spot(op,x,y,label+(bit?' rising slash':' falling slash'),bit===1)}
 if(j===0){
  const ys=[89,197,305],target=[1,2,0][r],row=finished?target:m.length===1&&m[0]<3?m[0]:(target+1)%3,y=ys[target]
  ok=row===target
  instruction='Bindu lost the sunrise! Drag the crystal into the beam or tap a ring.'
  body+=spark(40,y)+ray([[40,y],[ok?282:585,y]])+(ok?fan(282,y,600,89):spark(571,y))
  ys.forEach((v,i)=>{body+=at(282,v,'<circle r="45" fill="#0c204766" stroke="#ffdd86" stroke-width="3" stroke-dasharray="5 5"/>'+(i===row?'<g class="puppet">'+prism+'</g>':''));spot('i'+i,282,v,['Top','Middle','Bottom'][i]+' crystal ring',i===row,i===row?'drag':'')})
  result=ok?'Seven colours spill over the palace.':'The beam passes '+(row<target?'below':'above')+' the crystal.'
  hint='Slide the crystal '+(row<target?'down':'up')+' to the beam.';step='i'+target
  by=ok?y-54:245
 }else if(j===1||j===2){
  const single=j===1,up=r!==1,sy=up?302:90,ty=[83,227,163][r],x=family?family.x:[382,345,416][r]
  const pos=single?[[261,197]]:[[114,sy],[114,ty],[x,ty]]
  const need=single?[+up]:[+up,+up,+(r===2)]

  const corner=ty+(need[2]?-107:112)
  if(family){pos.push([x,corner]);need.push(need[2])}
  const scramble=family?1+3*r+[276,350,421].indexOf(x):single?1:[3,7,7][r]
  const bits=finished?need:need.map((bit,i)=>bit^((scramble>>i)&1)^Number(m.includes(i)))
  const tx=single?261:family?x+114:x,dy=single?(up?56:340):corner
  const points=[[12,pos[0][1]]]
  let bad=-1
  for(let i=0;i<pos.length;i++){
   const [a,b]=pos[i];points.push(pos[i])
   if(bits[i]!==need[i]){bad=i;points.push(i%2?[22,b]:[a,bits[i]?17:383]);break}
  }
  ok=bad<0
  if(ok)points.push([tx,dy])
  const [lx,ly]=points.at(-1)
  body+=spark(25,pos[0][1])+ray(points)
  if(!single)body+=at(tx,dy,'<path d="M-36 46V-6Q-36-32 0-49Q36-32 36-6V46Z" fill="'+(ok?'url(#ice)':'#190f37')+'" stroke="#fcd488" stroke-width="4"/><path d="M0-44V45" stroke="gold"/>',.82)
  body+=spark(tx,dy)
  if(!ok)body+=at(lx,ly,'<circle r="16" fill="#562851" stroke="#ffd974"/><path d="M-9 3Q0 15 9 3M-7-5v3M7-5v3" stroke="#fff0ab" stroke-width="3" fill="none"/>')
  pos.forEach(([a,b],i)=>place('m'+i,a,b,'Turn mirror '+(i+1),bits[i]))
  bx=family?442:single?tx+48:Math.min(485,lx+59);by=Math.max(24,Math.min(270,ly-48))
  instruction=single?'Tap the mirror to send the spark to Bindu’s star.':'Turn the mirrors. Send the beam to the star on the door.'
  result=ok?(single?'The spark tickles Bindu’s trunk.':'Light pours through the doorway!'):'Mirror '+(bad+1)+' lights a smiling carving '+(bad%2?'on the left':bits[bad]?'above':'below')+'.'
  step='m'+bad;hint='Turn mirror '+(bad+1)+'. Follow the beam from the left.'
 }else{
  const target=[3,4,2][r], [p,b,d]=finished?[1,1,target-1]:m.length===3?m:[0,0,0],ratio=d+1
  const x=200+344/ratio
  ok=!!(p&&b&&ratio===target)
  instruction='Turn the mirror and split the light. Slide the puppet towards the point lamp to cast a '+target+'× shadow. The rail shows distance, the arch shows the shadow.'
  body+='<path fill="#081435c9" stroke="#f1c77b" stroke-width="4" d="M308 262V137Q308 103 337 98Q340 60 380 60Q410 53 450 15Q488 51 522 60Q560 60 563 98Q592 103 592 137V262Z"/><path stroke="#fac963" stroke-width="2" stroke-dasharray="4 6" d="M450 24V260M315 253H584"/>'
  body+=ray([[65,0],[65,186],[b?200:0,186]])+spark(65,23)
  if(b)body+=p?fan(200,186,600,164):ray([[200,186],[600,186]])
  place('reflect',65,186,'Turn mirror',1-b)
  body+=at(200,p?186:76,prism);spot('prism',200,p?186:76,'Move prism into or out of the beam',!!p)

  const silhouette=peacock.replace(/(fill|stroke)="[^"]*"/g,'$1="#080c25"')
  if(b)body+=at(450,183,silhouette,ratio*.41)
  body+=ray([[200,314],[544,314]])+spark(200,314)+at(544,314,'<path d="M0-47V45" stroke="#fff6d0" stroke-width="6"/>')
  body+=at(x,314,peacock,.41).replace('<g transform=', '<g class="puppet" transform=')
  spot('bird',x,314,'Slide peacock or tap to cycle size',null,'drag')
  for(let i=1;i<=4;i++)body+=at(200+344/i,354,'<circle r="6" fill="'+(i===ratio?'white':'#d39850')+'"/>')
  bx=69;by=260
  if(finished){
   body=fan(211,175,593,156)+at(211,175,prism)+at(439,208,peacock,1.86)+spark(475,45)
   bx=72;by=171;spots=''
  }
  result=!b?'The light escapes to the left.':!p?'The puppet blocks light. Split the beam to colour the wall around the shadow.':'Shadow '+ratio+'× · '+(ok?'The peacock spreads its tail!':ratio<target?'Still too small.':'Too big for the arch.')
  hint=!b?'Turn the mirror to send light right.':!p?'Tap the crystal to split the light.':ratio<target?'Move the bird left, closer to the light.':'Move it right, away from the light.'
  step=!b?'reflect':!p?'prism':'s'+(target-1)
 }
 return {j,body,spots,instruction,result,hint,step,ok,bx,by}
}
function clearBoard(){
 drag=null;art.className='';art.innerHTML='';art.setAttribute('role','img')
 art.style.setProperty('--scene','url(art/worlds-0.webp)');art.style.setProperty('--scale','100.75%');art.style.setProperty('--x','0%');art.style.setProperty('--y','0%')
 art.setAttribute('aria-label','The palace of sunlight')
}
function enter(){
 Mira.warm(elephant);t=null;paused=false;family=null;clearBoard();pause.hidden=true;el('map').textContent='Vigyan · The Prism'
 el('save').textContent='Each trail saves separately';el('returnMap').href='index.html#worlds'
 play.innerHTML=priya+'<small>With Priya</small><h1>The stolen sunrise</h1><p>Bindu sneezed. The morning vanished into a crystal!</p><div class="row">'+trail.map((n,i)=>button('slot'+i,n+' · '+(Lights.read(world,i)?'Resume':'Start'))).join('')+'</div>'
}
function remember(i){
 const u=new URL(location.href)
 if(i==null)u.searchParams.delete('trail');else u.searchParams.set('trail',String(i))
 history.replaceState(history.state,'',u)
}
function start(i){remember(i);
 t=i;const v=load(t);locked=!v;state=v||fresh();paused=false;family=null;clue=''
 el('save').textContent=locked?'Session only. Previous save left untouched.':trail[t]+' · Vigyan'
 draw(true)
}
function draw(scroll=false){
 clearBoard()
 const j=family?2:state.stage
 el('returnMap').href=document.body.dataset.demo?'teachers.html':'index.html?trail='+t+'#worlds'
 el('map').textContent=family?'Family challenge · practice only':trail[t]+' · Vigyan   '+ '✦ '.repeat(Math.min(4,j+Number(state.solved)))+'◇ '.repeat(Math.max(0,4-j-Number(state.solved)))
 pause.hidden=false;pause.textContent=family?'Leave challenge':paused?'Switch trails':'Pause here'
 let panel='<div class="mentor">'+priya.replace('class="face"','class="face '+((family?family.done:state.solved)||j===4?'cheer':clue?'think':'')+'"')+'<div><strong>Priya</strong><small>'+(family?'Pass and play':j===4?'Prism light':'The stolen sunrise · '+(j+1)+' of 4')+'</small></div></div>'
 if(paused)panel+='<h1>Rest by the river</h1>'+button('resume','Keep playing','class="go"')
 else if(j===4){
  const path=Lights.journey(t,world)
  panel+='<h1>'+(path.n===6?'Bindu is home!':'Keeper of the Prism')+'</h1><p>'+path.n+' of 6 lights. You bent light and changed a shadow’s size.</p><a class="go" href="'+path.link+'">'+path.text+' →</a><div class="row">'+button('make','Make a family maze')+button('again','Play again')+'<a href="library.html#vigyan">Science library</a></div>'
  play.innerHTML=panel+bookLink(4);Mira.end(path,art,play)
  if(path.n<6&&!path.earned[2]){
   const note=document.createElement('details')
   note.className='ink';note.innerHTML='<summary>Shine your Prism on Mira’s map</summary><p><span aria-hidden="true" style="display:block;margin:6px auto;width:92px;height:92px;background:url(art/gems1-0.webp) center/100% auto;mix-blend-mode:screen"></span>A golden leaf catches the light. Invisible ink glows blue. Tiny hoofprints lead to a thirsty fawn in <a href="prakriti.html?trail='+t+'">Prakriti →</a></p>'
   play.appendChild(note)
  }
  return
 }else{
  const a=scene(),done=family?family.done:state.solved
  art.className='hall phase'+j+(a.ok?' glowing':'')+(done?' completed':'')
  if(j===3)Mira.warm('gate-open.webp')
  art.setAttribute('role','group');art.setAttribute('aria-label',titles[j]+'. '+a.result)
  art.innerHTML='<svg class="lightstage" viewBox="0 0 600 400" aria-hidden="true">'+defs+a.body+'</svg><span class="calf pose'+(a.ok?[1,3,1,3][j]:[0,1,2,0][j])+'" role="img" aria-label="Bindu '+(a.ok?'celebrates':['watches the sky','chases the spark','inspects the carving','watches the puppet'][j])+'" style="left:'+Math.min(a.bx,457)/6+'%;top:'+Math.max(0,Math.min(a.by,261))/4+'%"></span>'+a.spots
  panel+='<h1>'+(family&&family.edit?'Set a moon door':titles[j])+'</h1>'
  if(family&&family.edit){
   panel+='<p>Place the last pair of mirrors and choose a door. Then hand the puzzle to someone else.</p><div class="row">'+['Near','Middle','Far'].map((n,i)=>button('x'+i,n,'aria-pressed="'+(family.x===[276,350,421][i])+'"')).join('')+'</div><div class="row">'+['East','South','North'].map((n,i)=>button('y'+i,n,'aria-pressed="'+(family.layout===i)+'"')).join('')+'</div>'+button('pass','Pass the maze →','class="go"')
  }else if(done){
   panel+='<p role="status">'+(family?'Four mirrors brought your spark home.':proof[j])+'</p>'+(family?button('make','Build another maze')+button('leave','Back to my light','class="go"'):button('next',j===3?'Place my Prism light ✦':'Follow Bindu →','class="go"'))+(family?'':Wonders15.reward(world,j,t)+bookLink(j))
  }else{
   panel+='<p>'+a.instruction+'</p>';if(!family&&Lights.read('ganita',t)===2)panel+=button('feather','Feather · uncover a clue','class="quiet"')
   if(j===3)panel+='<div class="row sizes">'+[0,1,2,3].map(i=>button('s'+i,(i+1)+'×','aria-label="Set shadow to '+(i+1)+' times" aria-pressed="'+((state.moves.length===3?state.moves[2]:0)===i)+'"')).join('')+'</div>'
   panel+='<p id="response" role="status">'+a.result+' '+(clue&&!a.ok?a.hint:'')+'</p><div class="row">'+(a.ok?button('check',j===3?'Wake the peacock':'Catch the spark','class="go"'):button('hint',clue?'Show one step':'Show clue'))+button('clear','Reset puzzle','class="quiet"')+'</div>'
  }
 }
 play.innerHTML=panel
 if(scroll){let h=play.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)}
}
function change(op){
 if(op.startsWith('slot'))return start(+op.slice(-1))
 if(t==null)return
 if(op==='feather'){
 const svg=art.querySelector('svg');if(!svg)return
 svg.querySelector('.wing')?.remove()
 svg.insertAdjacentHTML('beforeend','<g class="wing"><svg x="223" y="128" width="126" height="126" viewBox="627 314 313 313" overflow="hidden"><image href="art/gems0-6.webp" x="627" y="313" width="314" height="314"/></svg>'+fan(317,174,598,98)+'</g>')
 el('response').textContent=scene().hint;return
 }
 const n=Number(op.slice(-1))
 if(op==='leave'){family=null;clue='';const saved=load(t);if(saved&&!locked)state=saved;return draw(true)}
 if(op==='make'){family={moves:[],layout:0,x:350,edit:true,done:false};clue='';return draw(true)}
 if(family&&family.edit){
  if(op[0]==='x')family.x=[276,350,421][n]
  if(op[0]==='y')family.layout=n
  if(op==='pass'){family.edit=false;family.moves=[]}
  return draw()
 }
 if(op==='resume'){paused=false;return draw(true)}
 if(paused)return
 if(op==='again'){state=fresh(state.round+1);clue='';save();return draw(true)}
 if(op==='next'&&state.solved&&state.stage<4){state={...fresh(state.round),stage:state.stage+1,hints:state.hints,tries:state.tries};clue='';save();return draw(true)}
 if(!family&&(state.stage===4||state.solved)||family?.done)return
 const a=scene(),v=family||state
 if(op==='hint'){
  if(clue)return a.ok?undefined:change(a.step)
  clue='help'
  if(!family&&!state.help){state.help=true;state.hints=Math.min(4,state.hints+1)}
 }else if(op==='check'){
  if(!a.ok)return
  if(family)family.done=true
  else{state.solved=true;state.miss=false}
 }else{
  if(op==='clear'){v.moves=[];clue=''}
  else if(a.j===0)v.moves=[n]
  else if(a.j<3)v.moves=v.moves.includes(n)?v.moves.filter(i=>i!==n):[...v.moves,n].sort()
  else{
   const m=v.moves.length===3?[...v.moves]:[0,0,0]
   if(op==='prism')m[0]=+!m[0]
   if(op==='reflect')m[1]=+!m[1]
   if(op==='bird')m[2]=(m[2]+1)%4
   if(op[0]==='s')m[2]=n
   v.moves=m
  }
  if(!family)state.miss=false
 }
 if(!family)save()
 draw(op==='check')
 const dest=scene().ok?'check':op
 const target=document.querySelector('[data-op="'+dest+'"]')||play.querySelector('button')
 target?.focus({preventScroll:true})
}
pause.onclick=()=>{if(family)return change('leave');if(paused){remember(null);return enter()}paused=true;draw(true)}
play.onclick=art.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled&&b.dataset.op)change(b.dataset.op)}
art.onpointerdown=e=>{
 const b=e.target.closest('.drag')
 if(!b||b.disabled||!e.isPrimary)return
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,b};b.setPointerCapture(e.pointerId)
}
art.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 const {x,y,b}=drag
 const dx=e.clientX-x,dy=e.clientY-y
 if(Math.hypot(dx,dy)<6)return
 drag.moved=true
 const box=art.getBoundingClientRect(),bird=state.stage===3
 const pos=bird?(e.clientX-box.left)*600/box.width:(e.clientY-box.top)*400/box.height
 const stops=bird?[544,372,314.667,286]:[89,197,305]
 const i=stops.reduce((best,p,k)=>Math.abs(p-pos)<Math.abs(stops[best]-pos)?k:best,0)
 drag.op=(bird?'s':'i')+i
 b.style.translate=(bird?dx:0)+'px '+(bird?0:dy)+'px'
 b.classList.add('held')
 const piece=art.querySelector('.puppet')
 if(piece)piece.style.translate=(bird?dx*600/box.width:0)+'px '+(bird?0:dy*400/box.height)+'px'
}
art.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const d=drag;drag=null;if(d.moved){e.preventDefault();change(d.op)}}
art.onpointercancel=()=>{if(drag){drag=null;draw()}}
if(document.body.dataset.demo){
 t=0;locked=true;state={...fresh(),stage:+document.body.dataset.demo-1};draw();el('save').textContent='Classroom · Nothing saved'
}else{
enter()
const selected=new URLSearchParams(location.search).get('trail')
if(selected==='0'||selected==='1')start(+selected)}
window.addEventListener('kautara-restored',e=>{if(e.detail===t&&!family){let next=load(t);if(next){state=next;locked=false;clue='';draw()}}})

function bookLink(j){return '<a style="display:block;color:#ffe2a0;padding:12px 4px;font-size:16px" href="atlas.html?trail='+t+'&amp;world='+world+(j<4?'&amp;scene='+j:'')+'">✦ '+(j<4?'Optional discovery':'Explore the Atlas')+' →</a>'}
