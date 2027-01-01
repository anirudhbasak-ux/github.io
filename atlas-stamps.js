import {items} from './atlas-data.js'
import {reader,complete} from './atlas-store.js?v=atlas17'
const area=document.getElementById('play'),w=document.body.dataset.world
const badges=[17,18,6,10,23,10,13,18,30,31,19,28,0,33,2,1,8,19,11,9,7,16,24,10]
function refresh(){
 const b=area.querySelector('a[href^="atlas.html"]')
 if(!b)return
 const params=new URL(b.href).searchParams,t=Number(params.get('trail'))
 if(![0,1].includes(t))return
 try{
 const s=localStorage,r=reader(s,t),age=Number(s.getItem('kautara.atlas.age.'+r.owner)||({ankur:7,jigyasu:9,khojkar:12}[r.band]||0))
 let quests=items.filter(x=>x.side&&x.world===w)
 if(params.has('scene'))quests=[quests[+params.get('scene')]]
 const slots=quests.map(x=>!age||age>=x.age?x:items.find(y=>y.id===x.swap&&(y.age<=age||w==='parampara')))
 const earned=slots.map((x,i)=>x&&complete(s,r,x)?badges[quests[i].n-1]:null).filter(v=>v!==null)
 let key=r.owner+':'+earned.join(',')+':'+age
 if(b.dataset.stamp===key)return
 b.dataset.stamp=key
 b.textContent=slots.length===1&&slots[0]?(earned.length?'✓ ':'✦ ')+slots[0].title+' →':'✦ Explore the Atlas →'
 if(!slots[0]&&slots.length===1)b.href='atlas.html?trail='+t+'&world='+w
 if(earned.length){
 const row=document.createElement('span')
 row.style.cssText='display:flex;justify-content:center;gap:5px'
 row.setAttribute('aria-label',earned.length+' discoveries')
 for(let i of earned){
 const img=document.createElement('span')
 img.style.cssText='display:block;width:52px;height:52px;mix-blend-mode:screen;background:url(gems'+Math.floor(i/16)+'.webp) '+(i%4*100/3)+'% '+(Math.floor(i%16/4)*100/3)+'%/400% auto'
 row.append(img)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:650})
 }
 b.prepend(row)
 }
 }catch{}
}
new MutationObserver(refresh).observe(area,{childList:true,subtree:true})
addEventListener('pageshow',refresh);addEventListener('storage',refresh);refresh()

addEventListener('atlas-restored',refresh)
