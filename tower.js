import {begin,stage,el,place,sprite,say,choice,wait,again} from './ui.js?v=care3'
export const steps=[345,360,390,435]
export const time=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0')
export const hands=m=>[m/2,m*6]
export async function climb(name,start,save,back,trail,practice){
 begin()
 stage.classList.add('tower')
 const sky=el('img','full');sky.style.background="url(art/tower-preview.webp) center/cover";sky.src='art/tower-light.webp';sky.alt='A brass clock above the river valley'
 const bird=sprite('sparrow',83,85,19,'breathe','button',name)
 const twig=sprite('straw',75,81,10,'move')
 const face=el('div','dial')
 const needles=['hour','minute'].map(k=>el('i',k,face))
 const sun=sprite('sun',50,35.25,11,'mid')
 const display=el('output','reading')
 display.setAttribute('aria-live','polite')
 let variation=0,clues=0
 if(start===3)try{
 const key='kautara.clock.replay.'+trail
 variation=1+(Number(localStorage.getItem(key))||0)%2
 localStorage.setItem(key,String(variation))
 }catch{}
 const times=[steps,[345,365,400,425],[345,375,395,445]][variation]
 const prompts=variation?['This morning the light arrives '+(times[1]-times[0])+' minutes from now. When will the sun appear?', 'The flower sellers need '+(times[2]-times[1])+' minutes after dawn. When does the market open?', 'The ferry leaves '+(times[3]-times[2])+' minutes after the market opens. Can you catch it?']:['Sunrise is at six. The clock is a quarter of an hour behind. Can you bring back the dawn?','The flower sellers open half an hour after sunrise. Move the long hand half a turn.','The ferry leaves 45 minutes after the market opens. Can you help '+name+' catch it?']
 let index=start===3?0:start,m=times[index],locked=false
 const nums=Array.from({length:12},(_,i)=>{
 const a=i*Math.PI/6,b=place(el('button','digit',face),50+42*Math.sin(a),50-42*Math.cos(a))
 b.textContent=i||12;b.setAttribute('aria-label',(i*5)+' minutes past')
 b.onclick=()=>{const dist=(i*5-m%60+60)%60;move(dist>30?dist-60:dist)}
 return b})
 const draw=()=>{
 hands(m).forEach((angle,i)=>needles[i].style.transform='rotate('+angle+'deg)')
 display.textContent=time(m)
 nums.forEach((b,i)=>b.classList.toggle('lit',m%60===i*5))
 sky.style.filter='brightness('+(.56+index*.12+Math.min(.16,(m-times[index])/300))+')'
 }
 const move=d=>{
 if(locked)return
 m=Math.max(times[index],Math.min(times[index]+60,m+d));draw()
 }
 let drag
 const mark=e=>{
 const r=face.getBoundingClientRect()
 return Math.round(Math.atan2(e.clientX-r.left-r.width/2,r.top+r.height/2-e.clientY)*6/Math.PI)
 }
 face.onpointerdown=e=>{
 if(locked||drag)return
 swallow=false
 drag={id:e.pointerId,last:mark(e),moved:false}
 e.target.setPointerCapture(e.pointerId)
 }
 face.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const next=mark(e),delta=(next-drag.last+18)%12-6
 if(!delta)return
 drag.last=next;drag.moved=true;move(delta*5)
 }
 let swallow=false
 face.onpointerup=face.onpointercancel=e=>{if(drag?.id===e.pointerId){swallow=drag.moved;drag=null}}
 face.addEventListener('click',e=>{if(swallow&&e.detail){e.stopPropagation()}swallow=false},true)
 const prompt=()=>say(prompts[index]+' Drag around the dial. Each mark is five minutes.',practice?'Clock practice':'Ganita · '+name)
 function controls(){
 const actions=document.getElementById('acts')
 for(const [title,fn] of [['−5 min',()=>move(-5)],['+5 min',()=>move(5)],['Try the gears',check],['Map',back]]){
 const b=el('button',title==='Try the gears'?'':'soft',actions);b.textContent=title;b.onclick=fn}
 }
 bird.onclick=()=>{if(locked)return;again(bird,'hop');say(++clues===1?'Find the long hand. Each small step moves it five minutes.':'We started at '+time(times[index])+'. Count '+((times[index+1]-times[index])/5)+' jumps of five minutes. You have moved '+(m-times[index])+' minutes.',name);controls()}
 async function check(){
 if(locked)return
 const gap=times[index+1]-m
 if(gap){
 again(bird,'hop')
 say('The gears '+(gap>0?'need more time.':'went too far.')+' You moved '+(m-times[index])+' minutes from '+time(times[index])+'. Try '+(gap>0?'turning forward.':'going back.')+' Tap '+name+' for a clue.')
 controls();return
 }
 locked=true;clues=0;index++;draw()
 if(!practice&&index>start)save(index)
 place(twig,50,70,10);again(sun,'hop')
 say(['','Sunlight spills down the tower steps. The first gear turns!','The market awnings unfold. One more wheel to wake.','Across the river, the ferry casts off.'][index])
 await wait(750)
 if(index<3){
 await choice([{label:index===1?'Wake the market':'Find the ferry'}])
 prompt();controls();locked=false
 }else{
 stage.classList.add('awake');place(bird,62,86,20)
 say(practice?'Now you know how to wake the clock. When the garden birds fly, bring one here.':name+' tucked the last straw into the wheel. The clock is keeping time again. Look for its light on the map!')
 const v=await choice([{label:'See the kingdom',key:1},{label:'Explore Ganita',key:2}])
 if(v===1)back();else location.href='ganita.html?trail='+trail
 }
 }
 draw()
 say(practice?'Try the sleeping clock with a visiting sparrow. Your own birds will fly here when they grow up.':name+' carried a straw from your garden into the silent clock. A wheel moved! Can you set the hands?')
 await choice([{label:'Turn the clock'}]);prompt();controls()
}
