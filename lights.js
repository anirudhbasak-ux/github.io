'use strict';
const Lights=(()=>{
const ids=['ganita','vigyan','prakriti','itihas','parampara','ghar'],labels=['Feather','Prism','Leaf','Seal','Beat','Flame'];
const key=(w,t)=>'kautara.'+(w==='ganita'?'observatory':w)+'.v1.'+t;
function read(w,t){if(typeof document!=='undefined'&&document.body?.dataset?.demo)return 0;try{let a=JSON.parse(localStorage.getItem(key(w,t)));if(!a||!Number.isSafeInteger(a.round)||a.round<0||!Number.isInteger(a.stage)||a.stage<0||a.stage>4||typeof a.solved!=='boolean'||!Number.isInteger(a.hints)||!Number.isInteger(a.tries))return 0;return a.stage===4||a.round>0?2:1}catch{return 0}}
function journey(t,current){
const earned=ids.map(w=>w===current||read(w,t)===2),n=earned.filter(Boolean).length;
const i=ids.indexOf(current),next=ids.slice(i+1).concat(ids.slice(0,i+1)).find(w=>!earned[ids.indexOf(w)]);
return {earned,n,next,link:next?next+'.html?trail='+t:'index.html?trail='+t+'#worlds',text:next?'Follow the light to '+next[0].toUpperCase()+next.slice(1):'See the six lights'}
}
return {ids,labels,read,key,journey}
})();

const Mira=(()=>{
const leads={
ganita:'A golden feather turns towards the observatory. Who cracked its star?',
vigyan:'A rainbow spills from Bindu’s trunk. One colour is missing.',
prakriti:'A wet hoofprint glitters on the map. Where has the fawn gone?',
itihas:'A grain of sand falls upwards. Someone is stealing time.',
parampara:'The river ripples to a beat. Can you bring the courtyard back to life?',
ghar:'A key shines under the marigolds. Whose story is it guarding?'}
function end(path,art,play){
 const all=path.n===6
 art.classList.toggle('homecoming',all);art.classList.toggle('partial',!all)
 art.setAttribute('aria-label',all?'Bindu reunited with all six lights':'Bindu’s outline with '+path.n+' of six lights')
 const points=[[130,177],[201,112],[291,98],[342,170],[430,132],[462,53]]
 art.innerHTML=all?'':'<svg class="constellation" viewBox="0 0 600 400" aria-hidden="true"><g fill="none" stroke="#fbd68d" stroke-width="3" stroke-linecap="round"><path d="M130 177Q153 114 201 112L291 98Q328 60 374 82Q420 80 430 132Q451 187 472 149T462 53Q511 62 507 148Q499 243 413 199L396 238L402 300Q382 319 345 305L331 253Q275 277 222 247L211 305Q177 318 146 301L152 246Q118 219 130 177ZM130 177Q91 233 117 261"/><path d="M342 170Q341 230 291 196Q229 137 291 98Q332 80 355 114M382 145q8 8 16 0M108 260l12 17 3-20Z"/></g><polyline fill="none" stroke="#ffdd8977" stroke-width="2" stroke-dasharray="4 7" points="'+points.join(' ')+'"/>'+points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="9" class="'+(path.earned[i]?'on':'off')+'"/>').join('')+'</svg>'
 const note=document.createElement('p');note.className='letters'
 note.textContent=all?'“Wait,” whispers Mira. “Six lights, but seven shadows. That last one is swimming towards River Fort!”':'Mira unfolds the map. '+leads[path.next]
 play.querySelector('p').after(note)
 if(all){const link=play.querySelector('a.go')||play.querySelector('.go');link.href='adventure.html';link.textContent='Follow the seventh shadow →'}
}
const warmed=new Set()
function warm(file){
 if(typeof Image==='undefined'||warmed.has(file))return
 warmed.add(file);const im=new Image();im.decoding='async';im.onerror=()=>warmed.delete(file);im.src=file
}
return {end,warm}
})()

const Wonders15=(()=>{
const chapters={
itihas:[
['Below the sand','The deepest find came first because these layers stayed in order. A flood could mix them.','Stack three drawings. Which went down first?'],
['The coin witness','A stamped design is visible evidence. The price of lunch would need a different source.','Look at a coin with someone. What can it tell you?'],
['Steps into water','A stepwell is a well you can walk into. Our imaginary well needs nine steps in May and two in August.','Draw stairs. Cover the lower steps with blue paper. Where would you stand now?'],
['The impossible sign','Anant’s fort is fictional. You caught a sign dated a century later than the plan.','Change one detail in a drawing. Can someone spot it using the original?']],
ganita:[
['The leaping star','Equal jumps add the same number each time.','Start at 2 and hop by 3 on paper. Where do four hops end?'],
['The counting wheel','Equal groups let you count several stars in one go.','Draw three rows of four. Turn the page. Has the total changed?'],
['The mirror bank','A reflected stone sits just as far from the mirror line as its twin.','Fold a page. Match a dot on the other side of the fold.'],
['A bridge for Bindu','Each arch carries one equal group. Multiply the number of arches by the group size.','Can twelve lamps make two different rectangular arrays?']],
vigyan:[
['A stolen sunrise','A prism spreads white light into colours that were already there.','Draw the colours you remember in order.'],
['Follow the spark','Turning the mirror changed the direction of the beam.','Draw a light path that turns a corner.'],
['The moon door','The second mirror can only help if the first beam reaches it.','Trace a path around a book with two bends.'],
['The rainbow peacock','Moving closer to the point light made the shadow on the screen larger.','Predict what happens when a puppet moves nearer the screen instead.']],
prakriti:[
['A sleeping stream','Water reached the roots when you joined the channel.','Draw a winding route from a cloud to a root.'],
['The moon nursery','A caterpillar and a butterfly can be the very same animal at different stages.','Sketch what happens between egg and wings.'],
['The pollen courier','Moving pollen between compatible flowers can help seeds form.','Watch a flower from a distance. Who visits?'],
['A living pool','Food connects plants to the animals that eat them and the animals that hunt them.','Draw a chain starting with grass.']],
parampara:[
['Answer the drums','The order of beats gives a rhythm its shape.','Tap a pattern on your knee for someone to copy.'],
['A missing petal','Turning the design helped you find a repeating shape.','Draw a flower that looks the same after half a turn.'],
['Untangle the dance','To undo a sequence, start with the last move.','Draw three arrows. Trace the route backwards.'],
['A river of your own','You can make a pattern your own by changing where a beat lands.','Make two patterns with the same number of taps.']],
ghar:[
['The hidden key','A family object can give us a clue about a life we never saw.','Ask about an object someone has kept.'],
['The torn page','Joining pieces can reveal a whole scene. A picture still leaves questions.','Draw a picnic. What happened just before it?'],
['A smudged recipe','A missing step in a recipe might still be in someone’s memory.','Ask what a family cook learned by watching.'],
['A story to keep','A question beginning with “how” can invite a whole story.','Ask someone how they played as a child.']]}
const places16={
itihas:['forest-3:524:Sanchi:What clues could the ground around a monument hold?','forest-2:233:Qutb Minar and its monuments:Compare marks on stone with marks on a coin.','river-0:922:Rani-ki-Vav, Patan:Follow the steps down. Where might the water have been?','worlds-2:231:Red Fort Complex:Which parts of a fort might change over time?'],
ganita:['sky-0:1338:Jantar Mantar, Jaipur:Look for evenly spaced marks.','sky-1:249:Mahabalipuram:Find a group of repeating carvings.','sky-2:922:Rani-ki-Vav, Patan:Where would you draw a mirror line?','sky-3:247:Hill Forts of Rajasthan:Can you count openings in equal groups?'],
vigyan:['worlds-0:1338:Jantar Mantar, Jaipur:What clues can sunlight leave?','rainbow-0:922:Rani-ki-Vav, Patan:What might you see reflected in still water?','rainbow-0:243:Ellora Caves:How would you steer light into a dark arch?','rainbow-1:1338:Jantar Mantar, Jaipur:Where might a shadow fall at noon?'],
prakriti:['worlds-1:340:Keoladeo National Park:Where could water flow?','rainbow-3:335:Valley of Flowers:Where could a butterfly leave an egg?','forest-0:335:Valley of Flowers:What might visit two flowers in turn?','forest-1:340:Keoladeo National Park:What might a water bird eat?'],
parampara:['worlds-3:250:Great Living Chola Temples:Can you clap a rhythm for repeating pillars?','river-1:249:Mahabalipuram:Look for a repeating motif.','river-2:250:Great Living Chola Temples:Can you mirror a pose?','river-3:242:Ajanta Caves:Borrow a colour for your design.'],
ghar:['memory-0:524:Sanchi:What clues might a carved object hold?','memory-1:242:Ajanta Caves:What might be beyond a painted scene?','memory-2:231:Red Fort Complex:Who could tell you about food in the past?','memory-3:524:Sanchi:What question would you ask a storyteller?']}
function place16(w,j){
 const [img,id,place,q]=places16[w][j].split(':')
 return '<figure class="place16"><img loading="lazy" alt="" src="art/'+img+'.webp"><figcaption>Story painting · Imagine a visit to '+place+'. '+q+'</figcaption></figure><details><summary>With a grown-up</summary><a href="https://whc.unesco.org/en/list/'+id+'/" target="_blank" rel="noopener noreferrer">Real place and photographs · UNESCO ↗</a></details>'
}
function card(w,j){
 const [name,idea,tryIt]=chapters[w][j]
 return '<details class="wonder15"><summary>✦ Turn over the Wonder Card</summary><h3>'+name+'</h3><p>'+idea+'</p><strong>Try it together</strong><p>'+tryIt+'</p>'+place16(w,j)+'</details>'
}
const riddles={
itihas:['Which layer came first here?|Deepest|Top|The soil stayed in order.','What can you see on the horse coin?|An animal|A mango price|A price needs another source.','Which could mix up layers?|A flood|Looking at them|Water can carry soil away.'],
ganita:['Start at 1. Jump 2 twice.|5|4|Count 1, 3, 5.','Which keeps the jump size equal?|2, 4, 6|2, 4, 7|Each jump adds two.','Three pairs of stars make…|6|5|Two, four, six.'],
vigyan:['What spread the sunlight into colours?|Prism|Screen|The prism separated colours.','What changed the beam’s direction in the hall?|Turning the mirror|Moving Bindu|The beam bounced from the mirror.','Where were the colours before the prism?|In the sunlight|Painted on the wall|White light contains many colours.'],
prakriti:['What needed water?|Roots|Stones|Roots take in water.','What hatched from the butterfly egg?|Caterpillar|Adult butterfly|The caterpillar grows before changing form.','Which came first?|Egg|Wings|The wings appear later.'],
parampara:['How do you echo a pattern?|Keep its order|Reverse every beat|An echo follows the original.','What helped reveal the missing petal?|A repeated shape|Its smell|A repeated shape leaves a recognisable gap.','Which repeats A B?|A B A B|A B B A|Each pair begins again with A.'],
ghar:['What was hidden near the flowers?|A key|A recipe|The key opened the chest.','How can two scraps fit?|Match their edges|Count the letters|Torn edges can fit together.','What could add to a family picture?|A memory|A larger frame|Someone may remember what the picture leaves out.']}
const extra16={itihas:['Middle','A rider’s age','Counting layers'],ganita:['3','1, 3, 6','8'],vigyan:['Curtain','Closing the door','Inside the screen'],prakriti:['Pebbles','Chrysalis','Antennae'],parampara:['Skip a beat','The stem length','A A B B'],ghar:['A coin','Compare colours only','A new frame colour']}
function review16(w,t,i){
 try{
 if(document.body.dataset.demo)return
 const grant=JSON.parse(localStorage.getItem('sutra.stars.v1.'+t)||'null')
 const key='kautara.lamps16.'+w+'.'+t+'.'+(grant?.id||'local'),today=new Date().toDateString()
 if(i!==undefined){if(i===null)localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify([today,i]));return}
 const prev=JSON.parse(localStorage.getItem(key))
 if(prev&&prev[0]!==today&&[0,1,2].includes(prev[1]))return prev[1]
 }catch{}
}
function pause15(w,t){
 return '<details class="wonder15"><summary>Three questions for Bindu · optional</summary><div data-trail16="'+t+'" data-round15="'+w+'"><button data-start15>Try together</button></div></details>'
}
if(typeof document!=="undefined")document.addEventListener('click',e=>{
 const box=e.target.closest?.('[data-round15]')
 if(!box||!e.target.closest('[data-start15]'))return
 const w=box.dataset.round15,t=box.dataset.trail16,due=review16(w,t)
 let queue=due===undefined?[0,1,2]:[due,...[0,1,2].filter(n=>n!==due)],stars=0,repeat=null
 const tried=new Set()
 function ask(){
 const i=queue.shift()
 if(i===undefined){review16(w,t,repeat);box.innerHTML='<p role="status">You helped Bindu remember. '+stars+' lamps lit. </p>';return}
 const [job,yes,no,why]=riddles[box.dataset.round15][i].split('|')
 const answers=[yes,no,extra16[w][i]]
 for(let k=2;k;k--){const n=Math.floor(Math.random()*(k+1));[answers[n],answers[k]]=[answers[k],answers[n]]}
 box.innerHTML='<p>'+job+'</p>'+answers.map(v=>'<button>'+v+'</button>').join(' ')+'<div hidden><p>How sure are you?</p><button>I’m sure</button> <button>My best guess</button></div>'
 const feel=box.lastElementChild
 let selected
 box.querySelectorAll(':scope > button').forEach(b=>b.onclick=()=>{
 selected=b.textContent;feel.hidden=false
 box.querySelectorAll(':scope > button').forEach(c=>c.setAttribute('aria-pressed',String(c===b)))
 })
 feel.querySelectorAll('button').forEach((b,index)=>b.onclick=()=>{
 const ok=selected===yes
 if(!tried.has(i)){
 stars+=index?(ok?3:2):(ok?5:0)
 if(!ok||index){repeat=i;review16(w,t,i)}
 if(!ok)queue.push(i)
 tried.add(i)
 }else if(ok)stars++
 box.innerHTML='<p role="status">'+(ok?'✦ '+(index?'Good guess! ':'You remembered! '):'Look again. ')+why+'</p><button>'+(queue.length?'Next clue':'Finish')+'</button>'
 const next=box.querySelector('button');next.onclick=ask;next.focus({preventScroll:true})
 })
 }
 ask()
})

function reward(w,j,t){
 return card(w,j)+(j===1||review16(w,t)!==undefined?pause15(w,t):"")+'<a class="shelf15" href="atlas.html?trail='+t+'&amp;book='+w+'">Book of Wonders ↗</a>'
}
return {chapters,card,reward}
})()
