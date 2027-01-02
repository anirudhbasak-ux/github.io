import {items} from './atlas-data.js?v=discovery21'
import {places,phase,tally} from './places.js?v=3'
// Younger explorers can follow related picture quests from neighbouring worlds.
const nearby=[
 [3,8,68,186],[8,20,94,95],[6,3,94,187],[95,9,96,3],
 [6,42,187,186],[7,8,186,73],[38,39,40,41],[43,44,45,47],
 [9,73,74,75],[12,46,63,64],[11,68,69,70],[74,63,64,77],
 [13,14,15,96],[14,94,95,96],[21,22,24,97],[13,14,15,97],
 [20,94,23,21],[3,6,186,187],[20,94,186,97],[6,186,187,22],
 [23,39,98,99],[21,38,95,105],[22,24,97,106],[24,43,47,104]]
const byNumber=new Map(items.map(x=>[x.n,x]))
export const ageOf=(store,r)=>Number(store.getItem('kautara.atlas.age.'+r.owner)||({ankur:7,jigyasu:9,khojkar:12}[r.band]||0))
export function route(p,age){
 const ids=p.ids.filter(n=>byNumber.get(n).age<=age)
 for(const n of nearby[p.id])if(ids.length<4&&byNumber.get(n).age<=age&&!ids.includes(n))ids.push(n)
 return ids
}
export function progress(p,age,won){
 const ids=route(p,age),count=tally({ids},won)
 let stage=Math.max(phase(p,tally(p,won)),ids.length?phase({ids},count):0)
 // Keep earned views when a more advanced trail opens.
 for(let a=5;a<age&&stage<4;a++){
 const prior=route(p,a)
 stage=Math.max(stage,phase({ids:prior},tally({ids:prior},won)))
 }
 return {ids,count,stage}
}
export function brightness(world,age,won,river,story,garden,tower){
 const restored=places.filter(p=>p.world===world).reduce((sum,p)=>sum+progress(p,age,won).stage,0)/16
 const care=world==='ganita'?tower/3:garden/7
 return Math.min(1,Math.round(((river ? .1 : 0)+.2*story+.5*restored+.2*care)*10000)/10000)
}
