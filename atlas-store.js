import {readLocal,person,linked,subjects} from './sutra-parent-progress-0f10a9483978.js'
export function reader(s,t){
 if(![0,1].includes(t)) throw Error('Choose a trail')
 const a=JSON.parse(s.getItem('sutra.stars.v1.'+t)||'null')
 if(!a?.active)return {owner:'local-'+t}
 const snapshot=readLocal(s),link=linked(snapshot,a.family,a.learner)
 if(!link||!a.id||!subjects.every(k=>link[k]===a.link[k]))throw Error('Check family links')
 return {owner:'linked-'+a.id,snapshot,link,band:person(snapshot,link,'vigyan').band}
}
export function known(r,x){
 if(!r.link)return false
 return person(r.snapshot,r.link,'ganita').sessions.some(a=>a.mode==='focus'&&a.keys?.includes('atlas.'+x.id))
}
const key=(r,x)=>'kautara.atlas.1.'+r.owner+'.'+x.id
const date=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d
export function record(s,t,owner,x){
 const r=reader(s,t)
 if(r.owner!==owner)throw Error('Trail changed')
 const now=new Date()
 if(!complete(s,r,x))s.setItem(key(r,x),new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10))
}
export function complete(s,r,x){const v=s.getItem(key(r,x));return v==='1'||date(v)||known(r,x)}
export function union(...sources){
 const out=new Map()
 for(const rows of sources)for(const [n,d] of rows){
 if(!Number.isInteger(n)||n<1||n>211||!(d===null||date(d)))throw Error('Invalid discovery')
 if(!out.has(n)||d&&(!out.get(n)||d<out.get(n)))out.set(n,d)
 }
 return [...out.entries()].sort(([a],[b])=>a-b)
}
export function legacy(items,sessions){
 const ids=new Map(items.map(x=>['atlas.'+x.id,x.n]))
 return (sessions||[]).filter(a=>a.mode==='focus').flatMap(a=>(a.keys||[]).filter(k=>ids.has(k)).map(k=>[ids.get(k),date(a.day)?a.day:null]))
}
function collect(s,r,items){
 const old=legacy(items,person(r.snapshot,r.link,'ganita').sessions)
 const local=[]
 for(const x of items){const v=s.getItem(key(r,x));if(v==='1'||date(v))local.push([x.n,v==='1'?null:v])}
 return union(old,local)
}
export async function syncAtlas(client,s,f,l,t,alive,items){
 const path='/sync/'+encodeURIComponent(l.id)+'/atlas'
 const initial=reader(s,t)
 function guard(){
 const a=JSON.parse(s.getItem('sutra.stars.v1.'+t)||'null')
 if(!alive()||!a?.active||a.family!==f.id||a.learner!==l.id||initial.owner!=='linked-'+a.id)throw Error('Trail changed')
 const r=reader(s,t)
 if(!subjects.every(w=>initial.link[w]===r.link[w]))throw Error('Link changed')
 return r
 }
 for(let i=0;i<5;i++){
 guard()
 const remote=await client.request(path),r=guard()
 const rows=remote.data?.wins||[],wins=union(rows,collect(s,r,items))
 if(JSON.stringify(rows)!==JSON.stringify(wins)){
 try{await client.request(path,{revision:remote.revision,data:{wins},consent:true},'PUT')}
 catch(e){if(['revision_conflict','conflict'].includes(e.message))continue;throw e}
 }
 const latest=guard(),merged=union(wins,collect(s,latest,items))
 const byNumber=new Map(items.map(x=>[x.n,x]))
 for(const [n,d] of merged){
 const k=key(latest,byNumber.get(n)),v=d||'1'
 if(s.getItem(k)!==v)s.setItem(k,v)
 }
 if(JSON.stringify(merged)===JSON.stringify(wins))return wins.length
 }
 throw Error('Retry Atlas sync')
}
