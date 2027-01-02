import {reader} from './atlas-store.js'
import {createClient} from './sutra-parent-client-96650930e03a.js'
import {merge,fresh} from './world.js'
const api='https://sutra-accounts.anirudh-abf.workers.dev',slot='sutra.parent.session.v1.'+api
const stable=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:a>b?1:0)):v)
export const pack=({beat,log,choices,seen,guesses,evidence,tower=0})=>({v:1,beat,log,choices,seen,guesses,evidence,tower})
export function combine(local,remote){
 if(!remote)return local
 const result=merge(local,{...fresh(local.name,6),...remote,start:remote.log[0]?.[1]||null})
 result.tower=Math.max(local.tower||0,remote.tower||0)
 result.name=local.name
 return result
}
export async function exchange(client,path,guard,read,apply){
 for(let i=0;i<5;i++){
 guard()
 const cloud=await client.request(path)
 guard()
 const n=combine(read(),cloud.data),data=pack(n)
 if(!cloud.data&&!n.beat&&!Object.keys(n.choices).length)return
 if(stable(data)!==stable(cloud.data)){
 try{await client.request(path,{revision:cloud.revision,consent:true,data},'PUT')}
 catch(e){if(['revision_conflict','conflict'].includes(e.message))continue;throw e}
 }
 guard()
 const latest=read(),after=combine(latest,data)
 if(stable(pack(latest))!==stable(pack(after)))apply(after)
 if(stable(pack(after))===stable(data))return
 }
 throw Error('Busy')
}
export async function syncTrail(t,owner,read,apply,journey){
 if(!owner.startsWith('linked-'))return 'Saved on this device'
 const token=sessionStorage.getItem(slot)
 if(!token)return 'Saved here · sign in to sync'
 const client=createClient({origin:api,web:location.origin,send:fetch.bind(window),session:sessionStorage})
 const {family}=await client.request('/me')
 const guard=()=>{
 const a=JSON.parse(localStorage.getItem('sutra.stars.v1.'+t))
 if(!a?.active||a.family!==family.id||!family.learners.some(l=>l.id===a.learner)||reader(localStorage,t).owner!==owner||sessionStorage.getItem(slot)!==token)throw Error('Trail changed')
 return a.learner
 }
 const id=guard()
 await exchange(client,'/sync/'+encodeURIComponent(id)+'/kingdom',()=>{if(guard()!==id)throw Error('Changed')},read,apply)
 if(journey)await riverExchange(client,'/sync/'+encodeURIComponent(id)+'/river',()=>{if(guard()!==id)throw Error('Changed')},journey.read,journey.apply)
 return 'Kingdom synced'
}

export async function riverExchange(client,path,guard,read,apply){
 for(let attempt=0;attempt<5;attempt++){
 guard()
 const {data,revision}=await client.request(path)
 guard()
 const stage=read(),other=data?.stage??0
 if(![stage,other].every(n=>Number.isInteger(n)&&n>=0&&n<=6))throw Error('Invalid river')
 if(other>=stage){if(other>stage)apply(other);return}
 try{await client.request(path,{data:{stage},revision,consent:true},'PUT')}
 catch(e){if(['conflict','revision_conflict'].includes(e.message))continue;throw e}
 guard()
 if(read()===stage)return
 }
 throw Error('Busy')
}
