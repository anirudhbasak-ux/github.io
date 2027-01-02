import {reader} from './atlas-store.js?v=atlas17'
import {createClient} from './sutra-parent-client-96650930e03a.js'
const api='https://sutra-accounts.anirudh-abf.workers.dev',slot='sutra.parent.session.v1.'+api
export const designs=['flower1','butterfly','sparrow','grass']
export function join(...records){
 const rows=new Map(),gardens=new Set()
 for(const data of records){
 for(const [y,i,n] of data?.seasons||[]){
 const k=y*4+i
 rows.set(k,[y,i,Math.max(n,rows.get(k)?.[2]||0)])
 }
 for(const g of data?.gardens||[])gardens.add(g)
 }
 return {seasons:[...rows.values()].sort(([a,b],[c,d])=>a-c||b-d),gardens:[...gardens].sort((a,b)=>a-b)}
}
export const gardenKey=owner=>'kautara.mirror.2.'+owner
export const seasonKey=owner=>'kautara.season.'+owner+'.'
export function read(s,owner){
 const seasons=[],gardens=[],prefix=seasonKey(owner)
 for(let a=0;a<s.length;a++){
 const k=s.key(a)
 if(!k?.startsWith(prefix))continue
 const m=/^(20[2-9]\d|2100)\.([0-3])$/.exec(k.slice(prefix.length)),n=Number(s.getItem(k))
 if(m&&Number.isInteger(n)&&n>0&&n<=(m[2]==='2'?4:3))seasons.push([+m[1],+m[2],n])
 }
 for(let n=0;n<16;n++)if((n>>2)!==n%4&&s.getItem(gardenKey(owner)+'.'+n)==='1')gardens.push(n)
 return join({seasons,gardens})
}
function apply(s,owner,data){
 for(const [y,i,n] of data.seasons){
 const k=seasonKey(owner)+y+'.'+i
 if(!(Number(s.getItem(k))>=n))s.setItem(k,String(n))
 }
 for(const g of data.gardens)s.setItem(gardenKey(owner)+'.'+g,'1')
}
export async function exchange(client,s,links,guard){
 const combined=new Set()
 for(let round=0;round<5;round++){
 guard()
 const rows=[]
 for(const {owner,id} of links){
 const path='/sync/'+encodeURIComponent(id)+'/stories'
 const remote=await client.request(path)
 guard()
 const data=join(remote.data,read(s,owner))
 for(const g of data.gardens)combined.add(g)
 rows.push({path,owner,remote,data})
 }
 let retry=false
 for(const {path,owner,remote,data} of rows){
 guard()
 const out=join(data,read(s,owner),{gardens:combined})
 apply(s,owner,out)
 if(JSON.stringify(out)===JSON.stringify(join(remote.data)))continue
 try{await client.request(path,{revision:remote.revision,data:out,consent:true},'PUT')}
 catch(e){if(!['revision_conflict','conflict'].includes(e.message))throw e;retry=true;break}
 guard()
 if(JSON.stringify(out)!==JSON.stringify(read(s,owner)))retry=true
 }
 if(!retry)return
 }
 throw Error('Retry later')
}
export function connect(s,t,owner,notice,refresh){
 const grant=i=>JSON.parse(s.getItem('sutra.stars.v1.'+i)||'null')
 const self=grant(t),other=grant(1-t)
 if(!self?.active)return ()=>notice('Guest play · saved on this device')
 const ids=[t]
 if(other?.active&&other.family===self.family&&other.learner!==self.learner)ids.push(1-t)
 const links=ids.map(i=>({id:grant(i).learner,owner:reader(s,i).owner}))
 let running=false,pending=false
 async function run(){
 if(running){pending=true;return}
 const token=sessionStorage.getItem(slot)
 if(!token)return notice('Saved here · sign in to sync')
 running=true
 try{
 notice('Checking season and garden saves…')
 const client=createClient({origin:api,web:location.origin,send:fetch.bind(window),session:sessionStorage})
 const {family}=await client.request('/me')
 function guard(){
 if(token!==sessionStorage.getItem(slot)||owner!==links[0].owner||family.id!==self.family||links.some(({owner,id},j)=>reader(s,ids[j]).owner!==owner||grant(ids[j]).learner!==id||!family.learners.some(l=>l.id===id)))throw Error('Link changed')
 }
 const before=JSON.stringify(read(s,owner))
 await exchange(client,s,links,guard)
 guard()
 if(JSON.stringify(read(s,owner))!==before)refresh()
 notice(links.length===2?'Seasons synced · garden shared across both trails':'Synced · connect both trails to share gardens')
 }catch{notice('Saved here · reopen to retry sync')}
 finally{running=false;if(pending){pending=false;run()}}
 }
 window.addEventListener('online',run)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()})
 return run
}
