(()=>{

const hero=document.querySelector('.hero'),copy=hero.querySelector('.copy'),seen='kautara.mira.opened';
let returning=false;
const sky=hero.querySelector('.night');
try{returning=!!localStorage.getItem(seen)||Lights.ids.some(w=>Lights.read(w,0)||Lights.read(w,1))}catch{}
function start(){
 hero.classList.remove('mysterious');sky.setAttribute('aria-label','Six stars above a river');hero.classList.add("discover");
 copy.innerHTML='<small>Mira’s first clue</small><h1>Look up.</h1><p>“I know this sky,” Mira whispers. “Last night those stars weren’t there. Can you join them in order?”</p><a href="#worlds">Skip to the map →</a>';
 const panel=document.createElement('div');panel.className='tracing';hero.append(panel);
 const stars=[[22,58],[40,35],[55,31],[61,53],[75,36],[77,12]];
 panel.innerHTML='<svg viewBox="0 0 100 66.6667" aria-hidden="true"><polyline stroke="#ffe99b" fill="none" stroke-width=".5"/></svg>'+stars.map(([x,y],i)=>'<button aria-label="Star '+(i+1)+'" style="left:'+x+'%;top:'+y+'%">'+(i+1)+'</button>').join('')+'<span role="status">Find star 1</span>';
 const nodes=[...panel.querySelectorAll('button')],hint=panel.querySelector('span');let step=0;
 nodes.forEach((b,i)=>b.onclick=()=>{
 if(i!==step){hint.textContent='Look for star '+(step+1);return}
 b.disabled=true;step++;panel.querySelector('polyline').setAttribute('points',stars.slice(0,step).map(([x,y])=>x+','+y*2/3).join(' '));
 if(step===6){
 panel.remove();sky.setAttribute('aria-label','Bindu the elephant, outlined in starlight');hero.classList.remove('discover');copy.innerHTML='<small>Six stars · One little elephant</small><h1 tabindex="-1">It’s Bindu!</h1><p>“Her trunk is pointing to a star,” says Mira. “It’s a doorway to Kautara! Let’s find her six missing lights.”</p><a class="gold" href="#worlds">Enter Kautara →</a>';copy.querySelector('h1').focus();try{localStorage.setItem(seen,'yes')}catch{}
 }else{hint.textContent='Find star '+(step+1);nodes[step].focus({preventScroll:true})}
 });nodes[0].focus({preventScroll:true})
}
if(returning){
 copy.querySelector('a').textContent='Return to the map →';let replay=document.createElement('button');replay.className='replay';replay.textContent='Mira’s clue';replay.onclick=start;copy.append(replay)
}else{
 copy.querySelector('h1').innerHTML='A new pattern<br>in the stars.';
 copy.querySelector('p').textContent='Mira knows the night sky by heart. Tonight, six new stars have appeared above the river.';
 copy.querySelector('a').textContent='Look closer with Mira →';copy.querySelector('a').onclick=e=>{e.preventDefault();start()};
 hero.classList.add('mysterious');sky.setAttribute('aria-label','Six new stars appear over the palace')
}
})();
