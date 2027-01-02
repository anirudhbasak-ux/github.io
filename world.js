// The rules of a living kingdom. No screen code here, so the same file can run on the site, in the Android app and in tests.
// Promise to the child: nothing in this file can take anything away. Time only ever adds.
export const VERSION=1
export const WORLDS=['ganita','vigyan','prakriti','ghar','parampara','itihas']
// Earliest day, counted from planting, on which each garden visit can open.
export const SCHEDULE=[0,1,2,4,6,9,12]
export const VISITS=['water','sun','pot','nest','hush','feed','fly']
export const VISITORS=[
 ['dragonfly','A dragonfly stopped on the grass.','Dragonflies begin life underwater, so they like a garden near a stream.'],
 ['frog','A frog is sitting where the soil is wet.','Frogs drink through their skin.'],
 ['egret','An egret is standing very, very still.','It is fishing. Fish notice things that move.'],
 ['kingfisher','A flash of blue! A kingfisher.','It dives head first and comes up with a fish.'],
 ['deer','A spotted deer came to drink.','Chital keep their spots all their lives.'],
 ['sunbird','A sunbird is trying the flowers.','Its curved beak reaches the nectar deep inside.'],
 ['hornbill','A great hornbill flew in for fruit.','It drops seeds as it travels, and new trees grow.'],
 ['peacock','A peacock walked past as if it owned the place.','Only the male has the long train. The female is the peahen.'],
]
const DAY=864e5
export const dayOf=ts=>{const d=new Date(ts);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const num=d=>Math.round(Date.UTC(+d.slice(0,4),d.slice(5,7)-1,+d.slice(8))/DAY)
export const between=(a,b)=>num(b)-num(a)
export function fresh(name,age){return {v:VERSION,name,age,start:null,last:null,plantedAt:0,opened:null,beat:0,choices:{},guesses:{},log:[],seen:{},evidence:{}}}
// A visit opens when its day has come AND the last visit was on an earlier day.
export function waitDays(s,today){
 if(s.beat===0)return 0
 if(s.beat>=VISITS.length)return Infinity
 return Math.max(0,SCHEDULE[s.beat]-between(s.start,today),1-between(s.last,today))
}
export const ready=(s,today)=>s.beat<VISITS.length&&waitDays(s,today)===0
export function finish(s,today,evidence,ts){
 if(!ready(s,today))return s
 const n=structuredClone(s),id=VISITS[s.beat]
 if(s.beat===0){n.start=today;n.plantedAt=ts||0}
 n.last=today;n.log.push([id,today]);n.evidence[id]=evidence||{};n.beat++
 return n
}
export function choose(s,key,value,ts){const n=structuredClone(s);n.choices[key]=[value,ts];return n}
export const chosen=(s,key,otherwise)=>s.choices[key]?s.choices[key][0]:otherwise
export const light=(s,w)=>w==='prakriti'?s.beat/VISITS.length:0
function hash(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
// One small, predictable visitor for every day. It is never random on reload and never a prize for turning up.
export const visitor=(s,today)=>s.beat===0?null:VISITORS[(hash(s.start+s.name)+num(today))%VISITORS.length]
// What Bindu drew while the child was away. Big moments are never in here, because big moments wait.
export function sketches(s,today){
 if(!s.opened||s.beat===0)return []
 const gap=between(s.opened,today),out=[]
 for(let i=Math.max(1,gap-3);i<gap;i++)out.push(visitor(s,dayOf((num(s.opened)+i)*DAY+DAY/2)))
 return out
}
// Two devices, one kingdom. Progress only ever goes forward; for choices the newest wins.
export function merge(a,b){
 const first=(x,y)=>!x?y:!y?x:x<y?x:y,far=a.beat!==b.beat?(a.beat>b.beat?a:b):(JSON.stringify(a)<=JSON.stringify(b)?a:b)
 const n=structuredClone(far);n.start=first(a.start,b.start);n.plantedAt=first(a.plantedAt,b.plantedAt)
 n.opened=!a.opened?b.opened:!b.opened?a.opened:a.opened>b.opened?a.opened:b.opened
 const log=new Map();for(const [k,d] of [...a.log,...b.log])log.set(k,first(log.get(k),d))
 n.log=VISITS.filter(k=>log.has(k)).map(k=>[k,log.get(k)]);n.last=n.log.length?n.log[n.log.length-1][1]:null
 for(const k of new Set([...Object.keys(a.choices),...Object.keys(b.choices)])){const x=a.choices[k],y=b.choices[k];n.choices[k]=!x?y:!y?x:x[1]!==y[1]?(x[1]>y[1]?x:y):(String(x[0])<=String(y[0])?x:y)}
 for(const f of ['guesses','evidence','seen']){n[f]={...b[f],...a[f]};for(const k of Object.keys(n[f]))if(k in a[f]&&k in b[f]&&JSON.stringify(b[f][k])<JSON.stringify(a[f][k]))n[f][k]=b[f][k]}
 return n
}
// ---- the water puzzle: water only ever runs to lower ground
export const GROUND={
 gentle:[[9,6,5,4],[8,9,7,6],[7,6,8,5],[9,5,4,7],[8,7,3,1]],
 tricky:[[12,10,9,7,6],[11,12,8,9,5],[10,9,10,11,4],[12,8,11,9,8],[10,7,6,5,9],[11,9,8,3,1]],
}
// Returns how many cells of the dug channel the water reaches.
export function flow(g,path){let i=1;while(i<path.length&&g[path[i][0]][path[i][1]]<g[path[i-1][0]][path[i-1][1]])i++;return i}
// ---- the sun puzzle: which of six places has sun at each of six hours
export const SPOTS=[8,23,38,62,77,92]
export const HOURS=[20,50,75,105,130,160]
export const SHADERS=[{x:88,w:12,long:45},{x:4,w:7,long:20}]
export const shades=deg=>SHADERS.map(c=>{const t=-Math.cos(deg*Math.PI/180)*c.long;return [Math.min(c.x,c.x+t)-c.w,Math.max(c.x,c.x+t)+c.w]})
export const sunny=(x,deg)=>!shades(deg).some(([a,b])=>x>=a&&x<=b)
export const sunHours=x=>HOURS.filter(d=>sunny(x,d)).length

// A wet bank, an open clearing and the shade beneath the tree.
export function habitat([bank,clearing,shade]){
 const visitors=[]
 if(bank==='grass')visitors.push('dragonfly')
 if(bank==='rock'&&shade==='grass')visitors.push('frog')
 if(clearing==='flower')visitors.push('butterfly')
 if(shade==='rock'&&clearing==='flower')visitors.push('sunbird')
 if(bank==='rock'&&clearing==='grass')visitors.push('kingfisher')
 return visitors
}
