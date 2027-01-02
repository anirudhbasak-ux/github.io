import {ageOf,progress} from './restoration.js'
import {connect,gardenKey,read,designs} from './season-sync.js'
let push=()=>{},refresh=()=>{}
import {items} from './atlas-data.js?v=discovery21'
import {reader,complete,syncAtlas} from './atlas-store.js?v=atlas17'
import {createClient} from './sutra-parent-client-96650930e03a.js'
import {places,phase,tally,scene,stages} from './places.js?v=3'
const $=id=>document.getElementById(id),root=$('places'),q=new URLSearchParams(location.search),t=+(q.get('trail')==='1'),s=localStorage
const home='restore.html?trail='+t,atlas='atlas.html?trail='+t,worlds=[...new Set(places.map(p=>p.world))]
$('back').href='kingdom.html?trail='+t
$('book').href=atlas
const cap=v=>v[0].toUpperCase()+v.slice(1)
const p=q.has('place')?places.find(x=>String(x.id)===q.get('place')):null
const world=p?.world||worlds.find(w=>w===q.get('world'))||worlds[0]
const nav='<nav aria-label="Kingdom destinations"><a href="'+home+'">My places</a><a href="'+home+'&season=now">Seasons</a><a href="'+home+'&pair=1">Play together</a></nav>'
let who
try{who=reader(s,t)}catch{root.textContent='Check your trail in For parents before returning.'}
function draw(){
 const won=new Set(items.filter(x=>complete(s,who,x)).map(x=>x.n))
 const age=ageOf(s,who)
 if(!age){
 root.innerHTML='<h1>Choose your trail difficulty</h1><p>Choose an age to see the quests you can play now. You can change it later.</p><nav id="ages" aria-label="Challenge age"></nav>'
 for(let i=5;i<=14;i++){
 const b=document.createElement('button');b.textContent=String(i);b.onclick=()=>{s.setItem('kautara.atlas.age.'+who.owner,String(i));draw()};$('ages').append(b)
 }
 return
 }
 const head='<small>'+(t?'MOON':'SUN')+' · '+won.size+' / 211 DISCOVERIES</small>'
 if(!p){
 root.innerHTML=head+'<h1>My 24 places</h1><p>Follow the quests for your age. Some discoveries help neighbouring places, too.</p><nav aria-label="Worlds">'+worlds.map(w=>'<a class="'+(world===w?'chosen':'')+'" href="'+home+'&world='+w+'">'+cap(w)+'</a>').join('')+'</nav><div class="grid">'+places.filter(a=>a.world===world).map(a=>{
 const {count:n,ids,stage}=progress(a,age,won)
 return '<a href="'+home+'&place='+a.id+'">'+scene(a,n,stage)+'<strong>'+a.name+'</strong><span>'+stages[stage]+' · '+n+'/'+ids.length+'</span></a>'
 }).join('')+'</div>'+nav
 return
 }
 const {count:n,stage:k,ids}=progress(p,age,won),next=ids.findIndex((_,i)=>phase({ids},i+1)>k)+1
 const list=ids.map(id=>items.find(x=>x.n===id)).sort((a,b)=>Number(won.has(a.n))-Number(won.has(b.n)))
 root.innerHTML='<a href="'+home+'&world='+world+'">‹ '+cap(world)+'</a><h1>'+p.name+'</h1><p>'+p.clue+'</p><div class="hero">'+scene(p,n,k)+'</div><strong>'+stages[k]+' · '+n+' / '+ids.length+'</strong><p>'+(next?(next-n)+' more to reach “'+stages[k+1]+'”':(n<ids.length?'Restored! The remaining quests are extra discoveries.':'You brought this place back to life!'))+'</p><nav id="stages" aria-label="Earned paintings">'+stages.slice(0,k+1).map((label,i)=>'<button data-step="'+i+'" aria-pressed="'+(i===k)+'">'+label+'</button>').join('')+'</nav><nav aria-label="Quests">'+list.map(x=>x.age<=age?'<a href="'+atlas+'&world='+x.world+'&fromPlace='+p.id+'&play='+x.n+'">'+(won.has(x.n)?'✓ ':'')+x.title+'</a>':'<span>'+x.title+' · '+x.age+'+</span>').join('')+'</nav><a href="'+atlas+'">'+(age?'Change':'Choose')+' challenge age</a><p>Related quests can help more than one place. New challenges appear as you grow.</p>'+nav
}
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-step]')
 if(!b||!p)return
 const i=+b.dataset.step
 root.querySelector('.hero').innerHTML=scene(p,Array.from({length:p.ids.length+1},(_,n)=>n).find(n=>phase(p,n)===i))
 root.querySelectorAll('[data-step]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
})
const seasons=[
 ['Harvest morning',20,['leaf','mango','laddoo'],['Lay out a green plate from a tree.','Add the fruit with a stone inside.','Finish with a round sweet.'],'A banana leaf can be both a plate and a wrapper.'],
 ['Spring visitors',7,['flower1','butterfly','sunbird'],['Open a flower.','Invite a visitor with six legs.','Now invite a visitor with a beak.'],'Pollen can travel on both feathers and tiny legs.'],
 ['Monsoon pool',8,['grass','dragonfly','frog','egret'],['Plant a tuft at the water’s edge.','Find the insect with four wings.','Look for the leaping amphibian.','Find the long-legged wader.'],'Dragonflies grow up underwater before they fly.'],
 ['Festival twilight',19,['sun','moon','flower2'],['Find the star that lights our day.','Find Earth’s companion.','Bring a blossom to the steps.'],'Moonlight is sunlight reflected back to us.']
]
const names={flower1:'Bloom',flower2:'Flower',sunbird:'Sunbird',grass:'Grass',leaf:'Leaf',mango:'Mango',laddoo:'Laddoo',butterfly:'Butterfly',dragonfly:'Dragonfly',frog:'Frog',egret:'Egret',sun:'Sun',moon:'Moon',sparrow:'Sparrow'}
function tokens(options,choose){
 $('tokens').innerHTML=options.map(a=>'<button class="token" data-part="'+a+'"><img alt="" src="art/gdn-'+a+'.webp">'+names[a]+'</button>').join('')
 $('tokens').onclick=e=>{const b=e.target.closest('button');if(b&&options.includes(b.dataset.part))choose(b.dataset.part)}
}
function year(){
 const now=new Date(),current=[0,0,1,1,1,2,2,2,2,3,3,3][now.getMonth()]
 const i=seasons.findIndex((_,i)=>String(i)===q.get('season')),j=i<0?current:i
 const [title,id,parts,hints,fact]=seasons[j],key='kautara.season.'+who.owner+'.'+now.getFullYear()+'.'+j
 let n=Math.min(parts.length,Math.max(0,parseInt(s.getItem(key))||0))
 function show(){
 const a={...places[id],name:title,ids:parts,parts}
 root.innerHTML='<small>'+(j===current?'THIS SEASON':'SEASON STORIES')+'</small><h1>'+title+'</h1><div class="hero">'+scene(a,n)+'</div><p role="status" id="hint">'+(hints[n]||fact)+'</p><nav id="tokens" aria-label="Picture choices"></nav><p>Season stories are always open.</p><nav aria-label="Seasons">'+seasons.map(([v],idx)=>'<a class="'+(j===idx?'chosen':'')+'" href="'+home+'&season='+idx+'">'+v+'</a>').join('')+'</nav>'+nav
 const remaining=n===parts.length?[]:[...parts.slice(n),...[['grass','frog'],['moon','mango'],['moon','leaf'],['grass','frog']][j]]
 for(let a=remaining.length-1;a>0;a--){const b=Math.floor(Math.random()*(a+1));[remaining[a],remaining[b]]=[remaining[b],remaining[a]]}
 if(remaining.length>1&&remaining.at(-1)===parts[n]&&n===0)remaining.reverse()
 tokens(remaining,x=>{
 if(x!==parts[n]){$('hint').textContent=names[x]+(parts.includes(x)?' comes later. ':' belongs in another story. ')+hints[n];return}
 n=Math.max(n+1,Number(s.getItem(key))||0);s.setItem(key,String(n));show();push()
 })
 }
 refresh=()=>{const latest=Number(s.getItem(key));if(latest>n){n=latest;show()}}
 show()
}
function pair(){
 const key=gardenKey(who.owner),options=designs
 const prior=s.getItem('kautara.shared.garden.1')||''
 let last=(s.getItem(key)||(!who.link&&prior)||'').split(',').filter(x=>options.includes(x)).slice(0,4),first=[],second=[]
 let viewing=true,miss=0
 const picture=g=>[options[g>>2],options[g%4],options[g%4],options[g>>2]]
 function show(mode){
 viewing=mode===0||mode===4
 const book=read(s,who.owner).gardens
 if(!mode&&book.length&&!s.getItem(key))last=picture(book.at(-1))
 const parts=mode===0||mode===4?last:mode===1?first:second
 root.innerHTML='<h1>Mirror garden</h1><div class="hero">'+scene({...places[23],ids:options,parts},parts.length)+'</div><p role="status" id="hint">'+['Take turns on one screen. Finished designs can travel with linked trails. Neither trail earns points.','Sun, pick two different visitors or plants. Remember the order together.','Pass to Moon. Can you remember what came last?','Moon, choose the same two in reverse order.', 'You grew a mirror garden together! Swap roles for another turn.'][mode]+'</p><nav id="tokens" aria-label="Picture choices"></nav>'+nav
 const legacy=Array.from({length:16},(_,g)=>g).find(g=>(g>>2)!==g%4&&picture(g).join(',')===prior)
 if(viewing&&legacy!==undefined&&!book.includes(legacy)){
 const add=document.createElement('button')
 add.textContent='Add this device’s earlier garden · '+picture(legacy).slice(0,2).map(a=>names[a]).join(' + ')
 add.onclick=()=>{s.setItem(key+'.'+legacy,'1');last=picture(legacy);s.setItem(key,prior);show(0);push()}
 root.append(add)
 }
 if(viewing&&book.length){
 const shelf=document.createElement('nav');shelf.setAttribute('aria-label','Saved gardens')
 for(const g of book){
 const btn=document.createElement('button')
 btn.textContent=picture(g).slice(0,2).map(a=>names[a]).join(' · ')
 btn.onclick=()=>{last=picture(g);s.setItem(key,last.join(','));show(0)}
 shelf.append(btn)
 }
 root.append(shelf)
 }
 if(mode===0||mode===2||mode===4){
 $('tokens').innerHTML='<button class="primary">'+(mode===2?'Moon is ready':mode===4?'Grow another':'Start together')+'</button>'
 $('tokens').onclick=()=>{if(mode!==2){first=[];second=[]}show(mode===2?3:1)}
 }else tokens(options.filter(x=>!parts.includes(x)),x=>{
 if(mode===1){first.push(x);show(first.length===2?2:1);return}
 if(x!==first[1-second.length]){
 if(!miss++){ $('hint').textContent=({grass:'Look for thin green blades.',butterfly:'Think of colourful wings.',flower1:'Think of petals.',sparrow:'Look for a little beak.'})[first[1-second.length]];return }
 $('hint').textContent='Think back. Sun chose '+first.map(v=>names[v]).join(' then ')+'. Pick the '+(second.length?'first':'last')+' one.';return}
 miss=0;second.push(x)
 if(second.length===2){last=first.concat(second);s.setItem(key,last.join(','));s.setItem(key+'.'+(options.indexOf(first[0])*4+options.indexOf(first[1])),'1');show(4);push()}else show(3)
 })
 }
 refresh=()=>{if(viewing)show(0)}
 show(0)
}
async function start(){
 if(!who)return
 const story=q.has('pair')||q.has('season')
 if(story)q.has('pair')?pair():year()
 push=connect(s,t,who.owner,msg=>{$('syncStatus').textContent=msg},()=>refresh())
 push()
 if(story)return
 draw()
 if(!who.link)return
 const api='https://sutra-accounts.anirudh-abf.workers.dev',slot='sutra.parent.session.v1.'+api,token=sessionStorage.getItem(slot)
 if(!token){$('syncStatus').textContent='Saved here · sign in to sync';return}
 const client=createClient({origin:api,web:location.origin,send:fetch.bind(window),session:sessionStorage})
 const {family}=await client.request('/me'),a=JSON.parse(s.getItem('sutra.stars.v1.'+t)),l=family.learners.find(x=>x.id===a.learner)
 const alive=()=>reader(s,t).owner===who.owner&&sessionStorage.getItem(slot)===token
 if(!l||!alive())return
 await syncAtlas(client,s,family,l,t,alive,items)
 if(alive()){who=reader(s,t);draw()}
}
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('sutra.stars.v1.'))location.reload();else if(e.key.startsWith('kautara.mirror.')||e.key.startsWith('kautara.season.'))refresh();else if(e.key.startsWith('kautara.atlas.')&&!q.has('season')&&!q.has('pair'))draw()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
start().catch(()=>{$('syncStatus').textContent='Check storage and your connection in For parents.'})
