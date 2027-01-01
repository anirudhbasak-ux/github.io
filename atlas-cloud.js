import {syncAtlas,legacy,union} from './atlas-store.js?v=atlas17'
import {items as atlasItems} from './atlas-data.js?v=9'
import {createClient} from './sutra-parent-client-96650930e03a.js'
import {runAutomatic} from './sutra-parent-automatic-5d1c97abf15e.js'
import {readLocal,linked,subjects} from './sutra-parent-progress-0f10a9483978.js'
import {dates,names,grant,slotFor,exchange,select,beginRiver} from './star-calendar.js?v=85de247118'
const api='https://sutra-accounts.anirudh-abf.workers.dev'
const slot='sutra.parent.session.v1.'+api
const el=id=>document.getElementById(id)
const map=!!el('worlds'),game=!!el('returnMap')
let current=null,job,again=false,timer,visible=true,session,store,client,token
const status=(msg,t)=>{const node=el('syncStatus');if(node&&(!game||current===t))node.textContent=msg}
function choose(t){
 if(t!==0&&t!==1)return
 current=t
 try{sessionStorage.setItem('sutra.lastTrail',String(t));localStorage.setItem('sutra.chime.v1.selected',names[t].toLowerCase())}catch{}
}
function alive(){return visible&&session.getItem(slot)===token}
function notify(t){window.dispatchEvent(new CustomEvent('kautara-restored',{detail:t}))}
const locked=fn=>navigator.locks?.request?navigator.locks.request('sutra.stars.write',fn):fn()
async function work(){
 if(!alive())return
 if(!navigator.onLine){status('Offline · saves stay here until you reconnect.',current);return}
 const {family}=await client.request('/me')
 if(!alive())return
 for(const l of family.learners){
  const t=slotFor(store,family,l)
  if(t===undefined||!grant(store,t).active)continue
  if(map){
   const b=document.querySelectorAll('.switch button')[t]
   if(b)b.textContent=names[t]+' · '+l.nickname
  }
  let atlasMessage=''
  try{
   const count=await syncAtlas(client,store,family,l,t,alive,atlasItems)
   atlasMessage=' · Atlas synced ('+count+')'
   if(alive())window.dispatchEvent(new CustomEvent('atlas-restored'))
  }catch{atlasMessage=' · Atlas sync pending'}
  if(!alive())return
  try{
   const cloud=await locked(()=>exchange(client,store,family,l,t,alive,notify))
   if(!alive())return
   if(!game)await beginRiver(client,store,family,l,t,alive)
   if(current===t)status(names[t]+(dates(store,grant(store,t)).some(d=>!cloud.starDays?.includes(d))?' · Puzzles synced · dates saved here':' · Star map synced')+atlasMessage,t)
  }catch(err){if(current===t)status(err.message==='different'?'Two attempts kept. Finish this puzzle to sync.':'Sync paused · check Parent account.',t)}
 }
 if((map||el('atlas'))&&alive()){
 const report=await runAutomatic(client,store,family,{alive})
 if(el('atlas'))window.dispatchEvent(new CustomEvent('atlas-sync',{detail:report}))
 }
}
function queue(t){
 if(t===0||t===1)choose(t)
 if(!client||!alive())return
 if(job){again=true;return}
 clearTimeout(timer)
 timer=setTimeout(()=>{job=work().catch(()=>status('Sync paused · check Parent account.',current)).finally(()=>{job=null;if(again){again=false;queue()}})},t===undefined?0:650)
}
async function enterLibrary(e){
 const link=e.target.closest('a[href*="library.html"]')
 if(!link||!client||current===null||!alive()||!grant(store,current)?.active)return
 e.preventDefault()
 const t=current
 try{
 const {family}=await client.request('/me')
 const child=family.learners.find(l=>slotFor(store,family,l)===t)
 if(!child||current!==t||!alive())throw Error()
 const apply=()=>{if(!alive()||current!==t)throw Error();select(store,family,child,t)}
 if(navigator.locks?.request)await navigator.locks.request('sutra.play.lessons',{ifAvailable:true},lock=>{if(!lock)throw Error();apply()})
 else apply()
 location.assign(link.href)
 }catch{status('Close other lessons and check your parent sign-in before switching learners.',t)}
}
try{
 store=localStorage;session=sessionStorage;token=session.getItem(slot)
 const param=new URLSearchParams(location.search).get('trail')
 if(['0','1'].includes(param))choose(+param)
 else if(map&&['0','1'].includes(session.getItem('sutra.lastTrail'))){
 const t=+session.getItem('sutra.lastTrail')
 {choose(t);document.querySelectorAll('.switch button')[t]?.click()}
 }
 if(!game&&!map&&!el('atlas')){
 const v=readLocal(store)
 for(const t of [0,1]){
 const a=grant(store,t)
 if(a?.active&&subjects.every(w=>a.link[w]===v.books[w].active))choose(t)
 }
 }
 if(map)document.querySelectorAll('.switch button').forEach((b,t)=>b.addEventListener('click',()=>{choose(t);status('',t);queue()}))
 if(game)document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const n=b.dataset.slot??b.dataset.op?.match(/^slot([01])$/)?.[1]
 if(n!=null){choose(+n);queue()}
 })
 window.KCloud={sync(t,solved){
 const a=grant(store,t)
 if(solved&&a?.active&&[0,1].includes(t)&&/^(ganita|vigyan|itihas|ghar|parampara|prakriti)\.html$/.test(location.pathname.split('/').pop())){
 try{
 const now=new Date(),key='kautara.dates.'+a.id,date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
 const history=JSON.parse(store.getItem(key)||'[]')
 store.setItem(key,JSON.stringify([...new Set([...history,date])].sort().slice(-12000)))
 }catch{}
 }
 queue(t)
 }}
 if(token&&[0,1].some(t=>grant(store,t)?.active)){
 client=createClient({origin:api,web:location.origin,send:fetch.bind(window),session})
 window.addEventListener('online',()=>status('Checking saved progress…',current))
 window.addEventListener('offline',()=>status('Offline · saved on this browser.',current))
 if(game)window.setInterval(()=>{if(!document.hidden&&alive()&&!job&&navigator.onLine)queue()},60000)
 document.addEventListener('click',e=>{
 const link=e.target.closest('a[href*="adventure.html"],a[href*="index.html"],a[href*="account.html"]')
 if(!link||!alive())return
 if(!game&&!map&&!el('atlas')){
 const books=readLocal(store).books
 const match=[0,1].find(t=>{const a=grant(store,t);return a?.active&&subjects.every(w=>a.link[w]===books[w].active)})
 session.removeItem('sutra.lastTrail')
 current=null
 if(match!==undefined)choose(match)
 }
 if(current!==null&&link.href.includes('adventure.html')){
 const a=grant(store,current)
 if(a?.active)store.setItem('sutra.chime.v1.selected',names[current].toLowerCase())
 }
 },true)
 document.addEventListener('click',enterLibrary)
 window.addEventListener('online',()=>queue())
 window.addEventListener('pageshow',()=>{visible=true;queue()})
 window.addEventListener('pagehide',()=>{visible=false;clearTimeout(timer)})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue()})
 window.addEventListener('storage',e=>{if(e.key?.startsWith('sutra.stars.v1.')||!e.key){if(map)document.querySelectorAll('.switch button').forEach((b,t)=>b.textContent=names[t]);status('',current)}})
 queue()
 }else if(current!==null&&grant(store,current)?.active)status('Saved here · sign in to sync.',current)
}catch{}
