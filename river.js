import {begin,stage,el,place,sprite,say,choice,wait,again} from './ui.js?v=care3'
export const route=['ganita','vigyan','prakriti','ghar','itihas','parampara']
export const lessons=['Measured a span using three lengths','Balanced wheel speed with downstream flow','Matched animals to habitats','Shared nine cups equally','Reconstructed a stepwell from architectural clues','Reflected a flower pattern across the river']
const titles=['The missing span','A wheel without a turn','The silent marsh','Nine cups for Nani','The upside-down palace','A thousand little suns']
const ends=['Water crosses the gap! A straw races ahead, then stops at a motionless wheel.','The mill turns and the overflow slips past it. Follow the trickle into the reeds.','A kingfisher darts towards a courtyard. Three empty pots are waiting there.','Nani lifts her pot. Under it is a drawing of a palace that goes down instead of up.','Anant finds the old waterline. Steps let people reach the water as its level changed. A trail of petals leads to the river.','The river remembers its way. Every courtyard sends a light downstream. Look how far one little straw has travelled.']
const title=i=>route[i][0].toUpperCase()+route[i].slice(1)
export async function river(i,save,back,bird,restored,festival=false,variant=0){
 const alt=variant%3
 begin();stage.classList.add('stream','stream'+i)
 const pic=el('img','full scenery');pic.alt=titles[i];pic.style.background="url(art/flow"+i+"-preview.webp) center/cover";pic.src='art/flow'+i+'-light.webp'
 if(i<5&&!navigator.connection?.saveData)pic.onload=()=>{const next=new Image();next.fetchPriority='low';next.src='art/flow'+(i+1)+'-light.webp'}
 const label=title(i)+' · '+(i+1)+' of 6'
 const caption=el('div','rTitle');caption.textContent=titles[i]
 const actions=document.getElementById('acts')
 let done=false
 function button(parent,text,fn,cls='soft'){
 const b=el('button',cls,parent);b.textContent=text;b.onclick=()=>{if(!done)fn(b)};return b
 }
 function message(t){say(t,label);button(actions,'Kingdom',back)}
 function tell(t){document.getElementById('say').textContent=t}
 function tool(t,f){return button(actions,t,f,'')}
 function floaters(){
 const flames=[[46,382,13],[64,314,9],[42,302,6],[126,296,5],[156,292,5],[354,311,8],[378,306,6],[311,295,5],[290,292,4],[336,278,4],[369,269,4],[245,246,3],[216,279,4]]
 flames.forEach(([x,y,size],j)=>{
 const light=place(el('i','gleam'),x/3.9,y/5.2,size)
 light.style.animationDelay=-j*.47+'s'
 })
 }
 async function win(){
 if(done)return
 done=true;save(i+1)
 stage.classList.add('flowing');caption.textContent=['The span holds','The wheel turns','The marsh awakens','Water for everyone','The steps reappear','The river remembers'][i]
 stage.querySelectorAll('button').forEach(b=>b.disabled=true)
 if(i===5){floaters();sprite('sparrow',30,55,13,'breathe')}
 say(ends[i],label)
 await wait(550)
 const next=await choice([...(i<5?[{label:'Follow to '+title(i+1),key:1}]:[{label:'Replay the river',key:2,soft:true}]),{label:'See the kingdom',key:0}])
 if(next)river(next===2?0:i+1,save,back,bird,true,false,next===2?variant+1:variant);else back()
 }
 if(festival)return win()
 if(i===0){
 const span=7+alt
 const sp=sprite('sparrow',32,33,15,'breathe')
 message((restored?bird+' flies down from the ticking tower. ':'A sparrow circles the clock tower. ')+'The channel broke! Fill '+span+' metres with three different stones. Tap a stone to lay it or lift it.')
 const pieces=new Map()
 const meter=el('output','rMeter')
 function draw(){
 let total=0
 for(const [n,b] of pieces){place(b,42+total*30/span,32.5,n*30/span);total+=n}
 meter.textContent=total+' / '+span+' m'
 if(total===span&&pieces.size===3){place(sp,76,31);win()}
 else if(total>span)tell('The last stone sticks out by '+(total-span)+' m. Lift one and try a shorter stone.')
 else if(pieces.size>=3||total===span)tell('We need exactly three stones and '+span+' metres. Tap a length again to lift it.')
 else tellHint(total)
 }
 function tellHint(n){if(n)tell((span-n)+(n===span-1?' metre':' metres')+' left. Which lengths will fit?')}
 for(const n of [[3,1,4,2],[2,4,3,1],[1,3,5,2]][alt]){const b=tool(n+' m',()=>{
 if(pieces.has(n)){pieces.get(n).remove();pieces.delete(n)}
 else if(pieces.size<3)pieces.set(n,el('div','spanStone'))
 else return tell('Lift one of the three glowing lengths before adding another.')
 b.setAttribute('aria-pressed',String(pieces.has(n)));draw()
 })}
 draw()
 }
 if(i===1){
 message('Six streams reach the mill. Leave '+[2,3,1][alt]+' for the marsh. The wheel needs all the rest. Try the sluice, then test the flow.')
 let flow=0
 const out=el('output','rMeter')
 const rim=place(el('div','rim'),62,38,48)
 for(let k=0;k<12;k++)place(el('i','bead',rim),50+49*Math.sin(k*Math.PI/6),50+49*Math.cos(k*Math.PI/6))
 const spray=place(el('div','spray'),31,16,9)
 function draw(){out.textContent='Wheel '+flow+' · Marsh '+(6-flow);spray.style.opacity=flow/6;rim.style.opacity=flow/6;rim.style.animationDuration=(18/Math.max(1,flow))+'s';pic.style.filter='brightness('+(.55+.09*flow)+')'}
 tool('Open',()=>{flow=Math.min(6,flow+1);draw()})
 tool('Close',()=>{flow=Math.max(0,flow-1);draw()})
 tool('Test flow',()=>flow===[4,3,5][alt]?win():tell(flow<[4,3,5][alt]?'The wheel needs more push. Open the sluice a little further.':'The marsh is drying out. Close the sluice to send more water around the wheel.'))
 draw()
 }
 if(i===2){
 message('Water is back, but the animals need homes. Choose an animal, then tap a place in the painting.')
 const targets=['Reeds','Shallows','Branch'],pets=['dragonfly','frog','kingfisher'],reasons=['Look for a tall stem where tiny wings can rest.','A frog can rest on a lily pad in shallow water.','A perch above the stream is perfect for diving.']
 let selected=-1,count=0
 const tools=[];for(const j of [[0,1,2],[1,2,0],[2,0,1]][alt]){const p=pets[j];tools[j]=tool(p[0].toUpperCase()+p.slice(1),()=>{selected=j;tools.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)));tell(['I have six legs and four wings.','I leap and swim.','I dive from above.'][j])})}
 targets.forEach((v,j)=>{
 const x=[23,55,77][j],y=[47,78,28][j]
 place(button(stage,v,b=>{
 if(selected<0)return tell('Choose an animal below first.')
 if(j!==selected){again(b,'shake');return tell(reasons[selected])}
 b.remove();sprite(pets[j],x,y,[14,22,18][j],'breathe');tools[j].disabled=true;selected=-1
 if(++count===3)win();else tell('A new neighbour! Who else can live beside the stream?')
 },'rTag'),x,y)
 })
 }
 if(i===3){
 message('Three homes share nine cups. Tap a jar to pick it up, then another to pour one cup. Make all three equal.')
 let held=-1
 const values=[[7,2,0],[1,6,2],[0,4,5]][alt].slice()
 const jars=values.map((v,j)=>{
 const b=sprite('pot'+j,18+j*32,94,25,'','button','Jar '+(j+1))
 const out=el('span','rCount',b)
 b.onclick=()=>{
 if(done)return
 if(held<0){if(!values[j])return tell('That jar is empty. Choose one with water.');held=j;tell('Which jar should receive one cup?')}
 else{values[held]--;values[j]++;held=-1;tell('Nine cups in all. Can each home have the same amount?')}
 draw()
 if(values.every(v=>v===3))win()
 }
 return {b,out}
 })
 function draw(){jars.forEach(({b,out},k)=>{out.textContent=values[k];b.setAttribute('aria-pressed',String(k===held));b.setAttribute('aria-label','Jar '+(k+1)+', '+values[k]+(values[k]===1?' cup':' cups'))})}
 draw()
 }
 if(i===4){
 message('Anant’s picture has fallen into strips. Tap two strips to swap them. Line up the arches and steps from sky to pool.')
 const order=[[2,0,3,1],[3,2,1,0],[1,3,0,2]][alt].slice(),tiles=[]
 let held=-1
 function draw(){tiles.forEach((b,j)=>{b.style.backgroundPosition='center '+order[j]*100/3+'%';b.setAttribute('aria-pressed',String(held===j));b.setAttribute('aria-label','Strip '+(j+1)+' · '+['sky','upper arches','lower arches','pool'][order[j]])})}
 order.forEach((v,j)=>tiles.push(place(button(stage,'',()=>{
 if(held<0){held=j;tell('Choose another strip to trade places.')}
 else{[order[j],order[held]]=[order[held],order[j]];held=-1;tell('Follow the two stairways. Do the walls meet?')}
 draw()
 if(order.every((v,k)=>v===k)){tiles.forEach(b=>b.remove());win()}
 },'rStrip'),0,j*25,100)))
 draw()
 }
 if(i===5){
 message('Mirror the flowers across the river. Tap each flower on the right to change its colour. Then send out the lamps.')
 const pattern=[[0,2,1],[1,0,2],[2,1,0]][alt],right=pattern.map(n=>(n+1)%3)
 for(let j=0;j<3;j++){
 const y=41+j*20
 sprite('flower'+pattern[j],23,y,16,'mid')
 const b=sprite('flower'+right[j],77,y,16,'mid','button','Change flower '+(j+1))
 const describe=()=>b.setAttribute('aria-label','Flower '+(j+1)+' · '+['orange','yellow','red'][right[j]]+' · match '+['orange','yellow','red'][pattern[j]])
 b.onclick=()=>{if(!done){right[j]=(right[j]+1)%3;b.firstChild.src='art/gdn-flower'+right[j]+'.webp';describe();again(b,'hop')}}
 describe()
 }
 tool('Float the lamps',()=>{
 const k=pattern.findIndex((v,j)=>v!==right[j])
 if(k>=0)return tell('Look across the '+['top','middle','bottom'][k]+' pair. Can you match their colours?')
 stage.querySelectorAll('.sp').forEach(b=>b.remove());win()
 })
 }
}
