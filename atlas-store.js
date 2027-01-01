import {readLocal,person,linked,subjects,project,fresh} from './sutra-parent-progress-0f10a9483978.js'
import {chapters} from './sutra-parent-catalog-1020a8e8fe8e.js'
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
export function record(s,t,owner,x,stats={}){
 const r=reader(s,t)
 if(owner!==r.owner)throw Error('Trail changed')
 const local=()=>s.setItem('kautara.atlas.1.'+owner+'.'+x.id,'1')
 const id='ganita'
 if(r.link){
 const p=person(r.snapshot,r.link,id),day=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
 if(!known(r,x)){
 
 if(p.sessions.length>=400){local();return 'local-only'}
 p.sessions.push({day,mode:'focus',skill:x.subject==='ganita'?+x.id.slice(7):0,level:1+['start','core','advanced'].indexOf(p.track),keys:['atlas.'+x.id],total:1+(stats.misses||0),correct:1,helped:stats.helped?1:0,seconds:stats.seconds||0})
 if(!p.days.includes(day))p.days.push(day)
 project(id,p);fresh(s,r.snapshot)
 s.setItem(id==='ganita'?'sutra.family.v2':'sutra.'+id+'.v1',JSON.stringify(r.snapshot.books[id]))
 }
 }else local()
}
export function complete(s,r,x){return known(r,x)||s.getItem('kautara.atlas.1.'+r.owner+'.'+x.id)==='1'}
