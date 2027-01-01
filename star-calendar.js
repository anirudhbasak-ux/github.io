import {readLocal,linked,activate,subjects} from './sutra-parent-progress-0f10a9483978.js'
import {reviewAdventure,applyAdventure,explorerOwner} from './sutra-parent-adventure-b55ce6f7786e.js'
import {enableAdventure,settings,prefix} from './sutra-parent-automatic-5d1c97abf15e.js'
export const names=['Sun','Moon'], trailKey=t=>'sutra.stars.v1.'+t
const key=(w,t)=>'kautara.'+(w==='ganita'?'observatory':w)+'.v1.'+t
const same=(a,b)=>JSON.stringify(a,sort)===JSON.stringify(b,sort)
function sort(_,v){return v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v}
function ok(v){if(!v)throw Error('changed')}
export function collect(s,t){
 const data={}
 for(const w of subjects){
 const raw=s.getItem(key(w,t));if(raw===null)continue
 const x=JSON.parse(raw),math=w==='ganita'
 const fields=['round','stage','tries','hints','miss','solved','help',...(math?['mask','n']:['moves'])]
 ok(Object.keys(x).length===fields.length&&fields.every(k=>Object.hasOwn(x,k)))
 ok(['round','stage','tries','hints'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0)&&x.stage<=4&&['miss','solved','help'].every(k=>typeof x[k]==='boolean'))
 ok(math?Number.isInteger(x.mask)&&Number.isInteger(x.n):Array.isArray(x.moves)&&x.moves.length<=6&&x.moves.every(m=>Number.isInteger(m)&&m>=0&&m<4))
 x.hints=Math.min(4,x.hints)
 data[w]=x
 }
 return data
}
export function grant(s,t){return JSON.parse(s.getItem(trailKey(t))||'null')}
export function slotFor(s,f,l){return [0,1].find(t=>{let a=grant(s,t);return a?.family===f.id&&a.learner===l.id})}
export function stop(s,f,l,remove=false){
 const t=slotFor(s,f,l);if(t===undefined)return
 const a=grant(s,t)
 if(remove){s.removeItem('kautara.dates.'+a.id);s.removeItem(trailKey(t))}
 else s.setItem(trailKey(t),JSON.stringify({...a,active:false,river:false}))
}
export function approve(s,f,l,t,river){
 ok(names[t]&&[0,1].includes(t))
 const old=grant(s,t),found=slotFor(s,f,l)
 ok((!old&&found===undefined)||found===t)
 const link=linked(readLocal(s),f.id,l.id);ok(link)
 const a={family:f.id,learner:l.id,link,active:true,river,id:crypto.randomUUID(),base:old?.base||{}}
 const raw=JSON.stringify(a);s.setItem(trailKey(t),raw);ok(s.getItem(trailKey(t))===raw)
}
function valid(s,f,l,t){
 const a=grant(s,t)
 return !!(a?.active&&a.family===f.id&&a.learner===l.id&&slotFor(s,f,l)===t&&same(a.link,linked(readLocal(s),f.id,l.id)))
}
export function select(s,f,l,t){
 ok(valid(s,f,l,t));const snap=readLocal(s),link=linked(snap,f.id,l.id)
 if(!subjects.every(w=>snap.books[w].active===link[w]))activate(s,snap,link)
}
const rank=x=>10*x.round+x.stage*2+Number(x.solved)
export function combine(local,remote,base={}){
 const out={...remote}
 for(const [w,x] of Object.entries(local)){
 const y=out[w]
 if(!y||rank(x)>rank(y)){out[w]=x;continue}
 if(rank(x)<rank(y))continue
 const move=z=>[z.moves,z.mask,z.n],used=z=>z.moves?.length||z.mask||z.n
 let best=x
 if(same(x,base[w]))best=y
 else if(!same(y,base[w])&&!same(move(x),move(y))&&!x.solved){
 if(used(x)&&used(y))throw Error('different')
 if(used(y))best=y
 }
 out[w]={...best,tries:Math.max(x.tries,y.tries),hints:Math.max(x.hints,y.hints),help:x.help||y.help,miss:!best.solved&&(x.miss||y.miss)}
 }
 return out
}
export function dates(s,a){
 try{
 const d=JSON.parse(s.getItem('kautara.dates.'+a.id)||'[]')
 return Array.isArray(d)?d.filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x):[]
 }catch{return []}
}
export async function exchange(client,s,f,l,t,alive=()=>true,notify=()=>{}){
 const initial=grant(s,t)
 const guard=()=>ok(alive()&&valid(s,f,l,t)&&grant(s,t).id===initial.id)
 const path='/sync/'+encodeURIComponent(l.id)+'/kautara'
 for(let i=0;i<4;i++){
 guard()
 const remote=await client.request(path)
 guard()
 const local=collect(s,t),out=combine(local,remote.data||{},initial.base)
 const stamp=dates(s,initial)
 const merged=[...new Set([...(remote.data?.starDays||[]),...stamp])].sort().slice(-12000)
 if(remote.calendar===true&&merged.length)out.starDays=merged
 if(!same(out,remote.data||{})){
 try{await client.request(path,{revision:remote.revision,consent:true,data:out},'PUT')}
 catch(e){if(['conflict','revision_conflict'].includes(e.message))continue;throw e}
 }
 guard()
 if(!same(collect(s,t),local)||!same(stamp,dates(s,initial)))continue
 const changes=subjects.filter(w=>out[w]&&!same(local[w],out[w]))
 for(const w of changes){
 if(local[w])s.setItem('kautara.previous.'+t+'.'+w,JSON.stringify(local[w]))
 s.setItem(key(w,t),JSON.stringify(out[w]))
 }
 if(!same(initial.base,out))s.setItem(trailKey(t),JSON.stringify({...initial,base:out}))
 if(changes.length)notify(t)
 return out
 }
 throw Error('retry')
}
export async function beginRiver(client,s,f,l,t,alive){
 const a=grant(s,t)
 if(!a?.river||!valid(s,f,l,t))return
 const safe=()=>ok(alive()&&valid(s,f,l,t)&&grant(s,t).id===a.id&&grant(s,t).river)
 const r=await reviewAdventure(client,s,f,l),opt=r.options[t];safe()
 if(!opt.next)return
 await applyAdventure(client,s,r,t,true,safe);safe()
 enableAdventure(s,f,l,r,t)
 s.setItem(trailKey(t),JSON.stringify({...grant(s,t),river:false}))
}
