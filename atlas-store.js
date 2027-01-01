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
 let p=person(r.snapshot,r.link,x.subject)
 if(x.subject==='ganita')return p.completed.includes(+x.id.slice(7))||p.sessions.some(a=>a.mode==='focus'&&a.skill===+x.id.slice(7)&&a.keys?.includes('atlas.'+x.id))
 let entry=p.journal[x.id]
 return !!entry&&entry.correct!==false
}
export function record(s,t,owner,x,stats={}){
 const r=reader(s,t)
 if(owner!==r.owner)throw Error('Trail changed')
 const id=x.subject
 if(r.link){
 const p=person(r.snapshot,r.link,id),day=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
 if(!known(r,x)){
 if(id==='ganita'){
 if(p.sessions.length>=400)throw Error('History full')
 p.sessions.push({day,mode:'focus',skill:+x.id.slice(7),level:1+['start','core','advanced'].indexOf(p.track),keys:['atlas.'+x.id],total:1+(stats.misses||0),correct:1,helped:stats.helped?1:0,seconds:stats.seconds||0})
 }else{
 const [title,prompt]=chapters[id][x.id]
 p.journal[x.id]={title,prompt,day,note:p.journal[x.id]?.note||'',correct:true}
 p.visits++
 }
 if(!p.days.includes(day))p.days.push(day)
 project(id,p);fresh(s,r.snapshot)
 s.setItem(id==='ganita'?'sutra.family.v2':'sutra.'+id+'.v1',JSON.stringify(r.snapshot.books[id]))
 }
 }else s.setItem('kautara.atlas.1.'+owner+'.'+x.id,'1')
}
export function complete(s,r,x){return known(r,x)||s.getItem('kautara.atlas.1.'+r.owner+'.'+x.id)==='1'}
