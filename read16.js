// Filter only rapid repeat touches within the same answer area. Counting, rhythm and drag remain immediate.
(()=>{
 let last
 document.addEventListener('click',e=>{
  if(!e.detail||!(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents))return
  const area=e.target.closest('#game .controls,#picture,.math14,[data-round15],#recall15')
  if(!area)return
  const now=performance.now()
  if(last&&last.area===area&&now-last.time<260&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<22){
   e.preventDefault();e.stopImmediatePropagation();return
  }
  last={area,time:now,x:e.clientX,y:e.clientY}
 },true)
})();
(()=>{
const synth=window.speechSynthesis
if(!synth)return
let speaking=false,current
const button=document.createElement('button')
button.className='read16';button.type='button';button.textContent='Read to me'
function stop(){if(speaking)synth.cancel();speaking=false;button.textContent='Read to me'}
function mount(){
 const panel=document.querySelector('#play:not(:empty),.fair14')
 if(panel!==current){stop();current=panel}
 if(panel&&!panel.contains(button)){stop();panel.append(button)}
}
button.onclick=()=>{
 if(speaking)return stop()
 const voices=synth.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang))
 if(!voices.length){button.textContent='English voice unavailable · Retry';return}
 const u=new SpeechSynthesisUtterance(current.innerText.split(button.innerText)[0])
 u.voice=voices.find(v=>/^en-IN/i.test(v.lang))||voices[0];u.lang=u.voice.lang;u.rate=.9
 u.onend=u.onerror=()=>{speaking=false;button.textContent='Read to me'}
 speaking=true;button.textContent='Stop reading';synth.speak(u)
}
document.addEventListener('click',e=>{if(speaking&&e.target!==button)stop()},true)
window.addEventListener('pagehide',stop)
new MutationObserver(mount).observe(document.body,{subtree:true,childList:true});mount()
})()
