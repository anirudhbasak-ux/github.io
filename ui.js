// Small helpers shared by the map and the games.
export const $=id=>document.getElementById(id)
export const stage=$('stage')
let run=0
// Every screen gets a fresh run number. Anything still waiting from an old screen simply never continues.
export const begin=()=>{run++;stage.replaceChildren();stage.className='';stage.style.cssText='';$('acts').replaceChildren();$('extra').replaceChildren();return run}
export const wait=ms=>{const r=run;return new Promise(ok=>setTimeout(()=>{if(r===run)ok()},window.__fast?Math.min(ms,30):ms))}
export const signal=()=>{const r=run;let ok;const p=new Promise(f=>ok=f);return [p,v=>{if(r===run)ok(v)}]}
export function el(tag,cls,parent=stage,html){const n=document.createElement(tag);if(cls)n.className=cls;if(html)n.innerHTML=html;parent?.append(n);return n}
export function place(n,x,y,w){if(x!=null)n.style.left=x+'%';if(y!=null)n.style.top=y+'%';if(w!=null)n.style.width=w+'%';return n}
export function sprite(img,x,y,w,cls='',tag='div',label=''){
 const n=el(tag,'sp '+cls);const i=el('img','',n);i.src='art/gdn-'+img+'.webp';i.alt=tag==='button'?'':label;i.draggable=false
 if(tag==='button'){n.type='button';n.setAttribute('aria-label',label)}
 return place(n,x,y,w)
}
export const swap=(n,img)=>{n.firstChild.src='art/gdn-'+img+'.webp'}
export function again(n,cls){n.classList.remove(cls);void n.offsetWidth;n.classList.add(cls)}
// ---- Bindu's voice
export function say(t,who='Bindu'){$('who').textContent=who;$('say').textContent=t;$('acts').replaceChildren();$('extra').replaceChildren()}
export function choice(list){
 const [p,ok]=signal(),box=$('acts');box.replaceChildren()
 for(const c of list){
  const b=el('button',(c.img||c.colour?'pic ':'')+(c.soft?'soft':''),box);b.type='button'
  if(c.img){const i=el('img','',b);i.src='art/gdn-'+c.img+'.webp';i.alt=''}
  if(c.colour)el('i','',b).style.background=c.colour
  el('span','',b).textContent=c.label
  b.onclick=()=>{box.replaceChildren();note(660,.12);ok(c.key??c.label)}
 }
 return p
}
export function note(){}
export const chime=note,chirp=note,water=note,thud=note
// ---- one way to move things: drag it, or tap it and then tap the place. Keys work too.
// drops: () => [{el, key}]. onDrop(item, key) may be async.
export function movable(item,drops,onDrop){
 let sx,sy,held=false,moved=false,home
 const lift=v=>{for(const o of stage.querySelectorAll('.item'))o.setAttribute('aria-pressed','false');item.setAttribute('aria-pressed',String(v))}
 item.classList.add('item');item.setAttribute('aria-pressed','false')
 const at=(x,y)=>{let best,bd=1e9;for(const d of drops()){const r=d.el.getBoundingClientRect(),dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom),q=Math.hypot(dx,dy);if(q<bd){bd=q;best=d}}return bd<34?best:null}
 item.onpointerdown=e=>{if(item.disabled)return;held=true;moved=false;sx=e.clientX;sy=e.clientY;home=[item.style.left,item.style.top];item.setPointerCapture(e.pointerId);item.classList.add('held')}
 item.onpointermove=e=>{if(!held)return;if(Math.hypot(e.clientX-sx,e.clientY-sy)>8)moved=true;if(moved){const r=stage.getBoundingClientRect();item.style.left=(parseFloat(home[0])+(e.clientX-sx)/r.width*100)+'%';item.style.top=(parseFloat(home[1])+(e.clientY-sy)/r.height*100)+'%'}}
 const end=e=>{if(!held)return;held=false;item.classList.remove('held');if(!moved)return
  const r=item.getBoundingClientRect(),d=e.type==='pointerup'&&(at(e.clientX,e.clientY)||at(r.left+r.width/2,r.top+r.height/2));if(d){lift(false);onDrop(item,d.key,home)}else[item.style.left,item.style.top]=home}
 item.onpointerup=end;item.onpointercancel=end
 item.onclick=()=>{if(moved){moved=false;return}const was=item.getAttribute('aria-pressed')==='true';lift(!was);note(520,.1)
  for(const d of drops())d.el.onclick=()=>{const h=stage.querySelector('.item[aria-pressed=true]');if(h){lift(false);h.__drop(d.key)}}}
 item.__drop=key=>onDrop(item,key,[item.style.left,item.style.top])
}
