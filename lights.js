'use strict';
const Lights=(()=>{
const ids=['ganita','vigyan','prakriti','itihas','parampara','ghar'],labels=['Feather','Prism','Leaf','Seal','Beat','Flame'];
const key=(w,t)=>'kautara.'+(w==='ganita'?'observatory':w)+'.v1.'+t;
function read(w,t){try{let a=JSON.parse(localStorage.getItem(key(w,t)));if(!a||!Number.isSafeInteger(a.round)||a.round<0||!Number.isInteger(a.stage)||a.stage<0||a.stage>4||typeof a.solved!=='boolean'||!Number.isInteger(a.hints)||!Number.isInteger(a.tries))return 0;return a.stage===4||a.round>0?2:1}catch{return 0}}
function journey(t,current){
const earned=ids.map(w=>w===current||read(w,t)===2),n=earned.filter(Boolean).length;
const i=ids.indexOf(current),next=ids.slice(i+1).concat(ids.slice(0,i+1)).find(w=>!earned[ids.indexOf(w)]);
return {earned,n,next,link:next?next+'.html?trail='+t:'index.html?trail='+t+'#worlds',text:next?'Follow the light to '+next[0].toUpperCase()+next.slice(1):'See the six lights'}
}
return {ids,labels,read,key,journey}
})();

const Mira=(()=>{
const leads={
ganita:'A golden feather turns towards the observatory. Who cracked its star?',
vigyan:'A rainbow spills from Bindu’s trunk. One colour is missing.',
prakriti:'A wet hoofprint glitters on the map. Where has the fawn gone?',
itihas:'A grain of sand falls upwards. Someone is stealing time.',
parampara:'The river ripples to a beat. Can you bring the courtyard back to life?',
ghar:'A key shines under the marigolds. Whose story is it guarding?'}
function end(path,art,play){
 const all=path.n===6
 art.classList.toggle('homecoming',all);art.classList.toggle('partial',!all)
 art.setAttribute('aria-label',all?'Bindu reunited with all six lights':'Bindu’s outline with '+path.n+' of six lights')
 const points=[[130,177],[201,112],[291,98],[342,170],[430,132],[462,53]]
 art.innerHTML=all?'':'<svg class="constellation" viewBox="0 0 600 400" aria-hidden="true"><g fill="none" stroke="#fbd68d" stroke-width="3" stroke-linecap="round"><path d="M130 177Q153 114 201 112L291 98Q328 60 374 82Q420 80 430 132Q451 187 472 149T462 53Q511 62 507 148Q499 243 413 199L396 238L402 300Q382 319 345 305L331 253Q275 277 222 247L211 305Q177 318 146 301L152 246Q118 219 130 177ZM130 177Q91 233 117 261"/><path d="M342 170Q341 230 291 196Q229 137 291 98Q332 80 355 114M382 145q8 8 16 0M108 260l12 17 3-20Z"/></g><polyline fill="none" stroke="#ffdd8977" stroke-width="2" stroke-dasharray="4 7" points="'+points.join(' ')+'"/>'+points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="9" class="'+(path.earned[i]?'on':'off')+'"/>').join('')+'</svg>'
 const note=document.createElement('p');note.className='letters'
 note.textContent=all?'“Wait,” whispers Mira. “Six lights, but seven shadows. That last one is swimming towards River Fort!”':'Mira unfolds the map. '+leads[path.next]
 play.querySelector('p').after(note)
 if(all){const link=play.querySelector('a.go')||play.querySelector('.go');link.href='adventure.html';link.textContent='Follow the seventh shadow →'}
}
const warmed=new Set()
function warm(file){
 if(typeof Image==='undefined'||warmed.has(file))return
 warmed.add(file);const im=new Image();im.decoding='async';im.onerror=()=>warmed.delete(file);im.src=file
}
return {end,warm}
})()
