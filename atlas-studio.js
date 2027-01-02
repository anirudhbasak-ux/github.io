import {tasks} from './atlas-tasks.js?v=discovery21'
const solid={'url(#sun)':'#ffdf74','url(#jade)':'#57b68b','url(#sea)':'#32bcd6'}
const line=(x,y,a,b,c='#ffd883',d=5)=>d>=8?G(x,y,'<g transform="rotate('+Math.atan2(b-y,a-x)*180/Math.PI+')">'+rect(-d/2,-d/2,Math.hypot(b-y,a-x)+d,d,c,d/2)+'</g>'):'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+(solid[c]||c)+'" stroke-width="'+d+'" stroke-linecap="round"/>'
const orb=(x,y,r,c='url(#sun)')=>r>=5&&r<=36&&[gold,sea,rose,ink,'#123363','#455376'].includes(c)?F(c===gold?68:c===sea?69:c===rose?70:71,x,y,r*2.19):'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+enamel9(c)+'"/>'
const label=(x,y,v)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'">'+v+'</text>'
const path=(d,c='url(#bronze)')=>'<path d="'+d+'" fill="'+enamel9(c)+'" stroke="#ffdc90" stroke-width="2"/>'
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shell=inside=>'<div class="sky"><svg viewBox="0 0 600 300" aria-hidden="true"><defs>'+(inside.includes('#current11')?'<pattern id="current11" width="1" height="1" viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice"><image href="art/water.webp" width="640" height="200"/></pattern>':'')+''+(inside.includes('#earth11')?'<pattern id="earth11" width="1" height="1" viewBox="0 0 570 216" preserveAspectRatio="xMidYMid slice"><image href="art/sand.webp" width="570" height="216"/></pattern>':'')+'<clipPath id="cameo9"><circle cx="0" cy="0" r="29"/></clipPath>'+materials9(inside)+'<linearGradient id="sea" x2="0" y2="1"><stop stop-color="#52edf2"/><stop offset="1" stop-color="#0e4192"/></linearGradient><radialGradient id="jade"><stop stop-color="#9bedba"/><stop offset="1" stop-color="#096459"/></radialGradient><filter id="cutout" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 4 4 3 0 -0.76"/></filter><radialGradient id="sun" cx=".4" cy=".3" r=".72"><stop stop-color="white"/><stop offset=".4" stop-color="#ffdf74"/><stop offset="1" stop-color="#c25b0e"/></radialGradient><linearGradient id="bronze"><stop stop-color="#6e2916"/><stop offset=".27" stop-color="#ffbd65"/><stop offset=".65" stop-color="#9e3e18"/><stop offset="1" stop-color="#441331"/></linearGradient></defs>'+inside+'</svg><div class="calf"></div></div>'
const pot=(x,y)=>J(80,x,y,124)
const lab={
5:['Raman’s notebook is blank. Test both samples, then repeat the first reading.',['Water','Oil'],[0,1,0],'A tiny part of the light scattered by molecules changes colour. The repeated line is our clue.'],
6:['Light the middle diya. The incoming beam meets the normal at 45°.',['25°','45°','65°'],[1],'The angles on either side of the normal match.'],
7:['Move the Moon to full, then to new. Look at the face we see from Earth.',['New','Quarter','Full'],[2,0],'The Sun always lights half the Moon. We see different amounts of that half.'],
8:['Slide the Sun. Mark the morning shadow, the shortest shadow and the afternoon shadow.',['Mark shadow'],[0,2,4],'The shortest shadow here marks local solar noon.'],
38:['Pour virtual chai through wide mesh, then trap the leaves with finer mesh.',['Wide mesh','Fine mesh'],[0,1],'Leaves stay above the fine mesh. Water and dissolved sugar pass through.'],
39:['Help the batter rise. Grow the bubbles twice, then slice the steamed idli.',['Grow bubbles','Slice'],[0,0,1],'Gas bubbles in the batter leave little spaces in the idli.'],
40:['Set out the three pots. Try damp air, then dry air. Watch the bare clay pot.',['Set pots','Damp air','Dry air'],[0,1,2],'Water seeps through bare clay and evaporates faster in dry air, carrying heat away.'],
41:['Try to reverse each change. Freeze the water, unfold the paper, then test the rusty nail.',['Freeze','Unfold','Wipe'],[0,1,2],'Ice forms again and paper opens. Wiping cannot turn rust back into iron.'],
42:['Place tamarind water, pure water, then baking soda solution on the model scale.',['Below 7','At 7','Above 7'],[0,1,2],'Acidic, neutral, basic. These are virtual samples. Never taste or mix unknown substances.']}
function J(n,x,y,size){
 const i=n%16
 return '<svg x="'+(x-size/2)+'" y="'+(y-size/2)+'" width="'+size+'" height="'+size+'" viewBox="'+(i%4*313.5+3)+' '+(Math.floor(i/4)*313.5+3)+' 307.5 307.5" overflow="hidden"><image filter="url(#cutout)" href="art/paint'+Math.floor(n/16)+'-'+i+'.webp" x="'+Math.floor(i%4*313.5)+'" y="'+Math.floor(Math.floor(i/4)*313.5)+'" width="314" height="314"/></svg>'
}
function relic(n,x,y,size){
 const i=n%16
 return '<svg x="'+(x-size/2)+'" y="'+(y-size/2)+'" width="'+size+'" height="'+size+'" viewBox="'+(i%4*313.5+3)+' '+(Math.floor(i/4)*313.5+3)+' 307.5 307.5" overflow="hidden"><image filter="url(#cutout)" href="art/gems'+Math.floor(n/16)+'-'+i+'.webp" x="'+Math.floor(i%4*313.5)+'" y="'+Math.floor(Math.floor(i/4)*313.5)+'" width="314" height="314"/></svg>'
}
const group=(x,y,b)=>'<g transform="translate('+x+' '+y+')">'+b+'</g>'
function picture(n,k,v,m){
 if(n===1)return series(7,i=>orb(60+i*74,140,32,Math.min(i,6-i)<k?'url(#sun)':'#123363')+label(60+i*74,148,i+47))+label(280,225,k===3?'100 + 100 + 100 + 50':k+' pairs')
 if(n===2)return label(280,56,'3,748')+series([5,4,2][v]||2,i=>pot(65+i*99,151))+label(268,260,v<0?'Choose trays':'Remainder '+3748%[5,4,2][v])
 if(n===3)return line(275,40,275,255)+series(2,i=>orb(275-(2-i)*76,103+79*i,16)+(i<k?orb(275+(2-i)*76,103+79*i,16):''))
 if(n===4)return series(10,i=>i===9&&k===2?'':relic(10,86+91*(i%5),100+98*Math.floor(i/5),k?90:49))+label(260,264,['','80','72'][k])
 if(n===9)return line(274,228,274,106,'#68d7ff',16)+line(274,103,100,103,k?'#68d7ff':'#515b74',12)+line(274,103,432,103,k>1?'#68d7ff':'#515b74',12)+relic(30,99,135,131)+relic(18,431,125,144)
 if(n===10)return series(3,i=>'<g opacity="'+(i<k?.15:1)+'">'+relic(10,120+i*145,108,125)+'</g>')+line(35,240,460,240,'#75eaff',8)
 if(n===11)return relic(19,170,142,k?190:126)+relic(5,362,145,k>1?166:94)
 if(n===12)return series(3,i=>i<k?(i===2?label(440,150,"Tiger"):relic([38,28][i],106+167*i,145,155)):orb(106+167*i,145,18,'#7083a1'))
 if(n===13||n===14||n===15||n===16)return relic([0,33,2,1][n-13],202,144,221)+relic(k===m?4:23,356+k*25,164,145)
 if(n===17)return series(16,i=>{let a=i*Math.PI/8;return orb(267+110*Math.sin(a),150-110*Math.cos(a),i===0&&k===5?21:11,i<k*4?'url(#sun)':'#7c89c2')})+relic(8,267,150,132)
 if(n===18)return group(265,148,'<g style="transform:rotate('+(45*k+(v===0?30:v===2?60:0))+'deg);transition:transform .4s">'+series(8,i=>'<ellipse transform="rotate('+45*i+')" cy="-65" rx="23" ry="59" fill="'+(i?'url(#bronze)':'#ed6881')+'" stroke="#ffdf77" stroke-width="2"/>')+orb(0,0,27)+'</g>')
 if(n===19)return series(12,i=>{let a=i*Math.PI/6;return label(270+124*Math.sin(a),155-111*Math.cos(a),i+1)})+relic(11,270,146,130)+orb(270+(k===2?-62:0),k===2?71:55,7)
 if(n===20)return series(3,i=>relic(i===2?11:8+i,110+153*i,174-i*36,k>i?145:88)+label(110+153*i,257,['Sa','Re','Ga'][i]))
 if(n===23)return relic(24,241,135,194)+series(k*3,i=>orb(158+33*i,255,8,'#cf9456'))
 if(n===43){const on=(i,b)=>k>=i?b:"";return rect(72,168,387,85,'#624236')+O(234,174,18)+on(1,L(234,184,225,232,cream))+on(2,L(234,170,234,84,jade,10))+on(3,leaf(201,90,85)+leaf(270,89,85))}
 if(n===51)return line(75,90,470,90)+line(75,197,290,197)+orb(75,90,14)+orb(75,197,14)+orb(470,90,14)+orb(290,197,14)
 if(n===55)return orb(150,86,18)+orb(403,170,18)+(k===m?line(150,86,403,170):'')
 if(n===49)return line(280,160,280,243)+line(79,155,481,k===1?100:155)+series(k,i=>orb(90+i*380,125,22))
 if(n===73||n===74||n===82||n===84)return orb(117,82,44)+series(4,i=>orb(230+i*38,94-(i%2)*12,43,'#d5e8ff'))+series(7,i=>orb(220+i*26,183+(i%3)*23-18*(n===73?k:m-k),5,'#53cdfb'))
 return ''
}

function original10(n,k,v,m){
 const a=[110,270,430]
 const special=gallery9(n,k,v,m)||paint9(n,k,v,m)||custom(n,k,v,m)||picture(n,k,v,m)
 if(special)return special
 if(n===5)return F(103,260,155,157)+line(55,160,240,160,'#64fff3')+line(275,160,515,160,'#64fff3')+(v>=0?line(275,160,515,v?110:92,'#ff94cb',3)+label(390,60,v?'Oil':'Water'):'')+series(k,i=>orb(130+i*58,245,8))
 if(n===6){let b=[25,45,65];return line(125,245,465,245)+line(265,245,265,24,'#babfff',2)+line(75,55,265,245)+b.map((d,i)=>{let x=265+199*Math.sin(d*Math.PI/180),y=245-199*Math.cos(d*Math.PI/180);return (v===i?line(265,245,x,y)+orb(x,y-12,14):'')+path('M'+(x-21)+' '+y+' q21 36 42 0Z')}).join('')}
 if(n===7)return arc(284,140,104,95)+O(180,140,11,ink)+O(284,45,11,ink)+O(388,140,11,ink)+orb(90,140,42)+orb(284,140,38,'#208bb1')+orb([180,284,388][v<0?1:v],v===1||v<0?45:140,20,'#f8e6bc')+label(284,208,'Earth')+orb(502,85,44,v===2?'#fff1c6':'#15172e')+(v===1||v<0?path('M502 41 A44 44 0 0 0 502 129Z','#fff1c6'):'')+label(502,158,'Our view')
 if(n===8)return rays(80+110*v,47+17*(v-2)**2)+line(80,235,480,235)+line(280,230,280,128)+line(280,230,280+(2-v)*86,218,'#8baddb',12)+series(k,i=>orb([452,280,108][i],242,7))
 if(n===38)return (v>=0?'<g class="pour">'+series(6,i=>orb(240+8*(i%2),26+i*12,6,'#f2b567'))+'</g>':'')+path('M140 112 Q265 290 390 112Z','#475072')+series(v===1?21:7,i=>line(155+i*(v===1?11:33),120,265+(i-(v===1?10:3))*4,188,'#cedcf6',2))+series(7,i=>orb(184+i*26,v===0?245:102+i%2*15,8,'#96c77c'))+(v>=0?series(5,i=>orb(254+i%2*20,207+16*i,5)):'')
 if(n===39)return '<ellipse cx="270" cy="160" rx="164" ry="'+(50+k*14)+'" fill="#fff0c9"/>'+series(k*9,i=>orb(145+(i*47)%250,132+i*27%66,5+i%6,'#c69565'))+(k===3?line(107,154,432,154,'#724126',7):'')
 if(n===40)return (k?a.map((x,i)=>J(80+i,x,161,141)+label(x,252,['Bare','Glazed','Metal'][i])+series(i?0:v===2?9:v===1?2:0,j=>'<g class="mist" style="animation-delay:-'+j/5+'s">'+orb(x-29+9*j,54+j*14%46,4,'#8cf9ff')+'</g>')).join(''):a.map((x,i)=>'<g opacity=".65">'+J(80+i,x,161,141)+'</g>').join(''))
 if(n===41)return (k?path('M60 118h88v85H60Z','#9ae8ff'):orb(104,164,38,'#319fcc'))+path('M210 115h'+(k>1?112:48)+'v88H210Z','#ffeecc')+line(412,112,412,205,'#bd6130',15)+line(389,112,435,112,'#bd6130',12)
 if(n===42)return a.map((x,i)=>orb(x,152,55,['#c54663','#14786b','#635dbc'][i])+label(x,160,['&lt; 7','7','> 7'][i])+(k>i?label(x,245,['Tamarind','Water','Soda'][i]):'')).join('')
 return bespoke(n,k,v,m)
}
export function play(root,x,finish,replay,age,owner){
 const n=x.n
 const [question,options,seq,why]=task15(n,age)
 let misses=0,helped=false,start=Date.now()
 const sheet={ganita:'sky',vigyan:n>=38&&n<=42?'memory':'rainbow',itihas:'forest',ghar:'memory',parampara:'river',prakriti:'worlds'}[x.world]
 const slot=x.world==='prakriti'?1:x.world==='itihas'?2+n%2:x.world==='parampara'?1+n%3:n>=38&&n<=42?2:n%4
 root.style.setProperty('--scene','url(art/'+sheet+'-'+slot+'.webp)')
 root.style.setProperty('--pos',(slot%2?'100%':'0%')+' '+(slot>1?'100%':'0%'))
 let k=0,v=n===8?1:-1,busy=false
 const order=options.map((_,i)=>i)
 if(replay&&n!==42)for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 root.innerHTML='<div id="picture" role="img" aria-label="'+x.title+'"></div><div id="path"></div><p>'+question+'</p>'+(n===8?'<input aria-label="Sun position" type="range" min="0" max="4" value="1">':'')+'<small>Tap a piece or drag it into the picture</small><div class="controls">'+order.map(i=>'<button data-m="'+i+'">'+(age<=7?sign14(n,i,options[i])||badge14(n,i,options[i])||icon9(n,i,options[i]):'')+(n===13&&age<7&&i<2?'<span class="sr9">'+(i?'Elephant and fish':'Two elephants')+'</span>':options[i])+'</button>').join('')+'</div><p id="hint" role="status"></p><div id="reward"><button id="clue">Show clue</button> <button id="read">Read to me</button></div>'
 const targets=n===51&&!(age<7)?null:hit8[n]
 const message=root.querySelector('.controls').previousElementSibling
 message.textContent=n===8?'Slide the Sun, then mark the shadow.':n===51&&!targets?'Tap a choice or drag it to the strings.':targets?'Tap the picture or use the buttons below.':'Drag a piece to the glowing star, or tap a button.'
 const key='atlas.step.9.'+owner+'.'+n+'.'+age
 let wrong=false
 try{
 const a=JSON.parse(sessionStorage.getItem(key))
 if(a&&Number.isInteger(a.k)&&a.k>=0&&a.k<seq.length&&Number.isInteger(a.v)&&a.v>=0&&a.v<(n===8?5:options.length)){
 k=a.k;v=a.v;wrong=!!a.w;helped=!!a.h;misses=Math.max(0,Math.min(999,Number(a.m)||0))
 }
 }catch{}
 function remember(){try{sessionStorage.setItem(key,JSON.stringify({k,v,w:wrong,h:helped,m:misses}))}catch{}}
 root.dataset.world=x.world;const guide=mentor12(root,x)
 const explain=()=>guide.name+' · '+(ganita14(n,k,v,options)||response(n,k,v,options,seq))

 const draw=()=>{
 root.querySelector('#picture').innerHTML=shell((wrong&&(experiment9(n,k,v,options)||consequence14(n,k,v,options,seq))||model(n,k,wrong&&![1,2,6,7,8,50].includes(n)?-1:v,seq.length))+(wrong?focus12(x.world,n,k,v,seq):marker8(n,k,seq)))
 const scene=root.querySelector('#picture')
 scene.setAttribute('aria-label',x.title+' · '+k+' of '+seq.length)
 scene.classList.toggle('misstep',wrong)
 root.dataset.mood=wrong?'retry':k===seq.length?'won':k?'progress':'ready'
 for(const button of root.querySelectorAll('[data-m]'))button.classList.toggle('retry12',wrong&&+button.dataset.m===(n===8?0:v))
 if(wrong&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const b=root.querySelector('.retry12')
 b?.animate([{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],{duration:430})
 }
 if(!wrong&&k<seq.length){
 const svg=scene.querySelector('svg'),mark=svg.lastElementChild
 if(mark?.hasAttribute('data-aim')){
 const p=point8(n,k)
 for(const t of svg.querySelectorAll('text')){
 const b=t.getBoundingClientRect(),r=svg.getBoundingClientRect(),cx=r.left+p[0]*r.width/600,cy=r.top+(p[1]-33)*r.height/300
 if(cx>b.left-12&&cx<b.right+12&&cy>b.top-10&&cy<b.bottom+10)mark.lastElementChild.setAttribute('transform','translate(0 '+(p[1]>230?-48:43)+')')
 }
 }
 }
 
 root.querySelector('#path').innerHTML=seq.slice(0,k).map(i=>'<span class="rune">'+(n===8?({0:'Morning',2:'Noon',4:'Afternoon'})[i]:options[i])+'</span>').join(' › ')
 }
 const soundMove=tone14(root,n,age<7);const say=root.querySelector('#read')
 if(window.speechSynthesis)say.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(hint.textContent&&!/^✦/.test(hint.textContent)?hint.textContent:question+' '+order.map(i=>options[i]).join('. '));u.lang='en-IN';u.rate=.9;speechSynthesis.speak(u)}
 else say.remove()
 const hint=root.querySelector('#hint'),slider=root.querySelector('input')
 if(slider)slider.value=v;if(wrong)hint.textContent=explain();if(slider)slider.oninput=()=>{wrong=false;v=+slider.value;slider.setAttribute('aria-valuetext',['Morning · long','Late morning','Noon · shortest','Early afternoon','Afternoon · long'][v]);draw()}
 draw()
 let asked=-1,level=0
 root.querySelector('#clue').onclick=()=>{if(busy)return;helped=true;remember();if(asked!==k){asked=k;level=0}
 if(++level===1){hint.textContent=guide.name+' · '+clues9[n];guide.update('Another clue');return}
 if(level===2){
 const other=order.find(i=>i!==seq[k]&&!seq.slice(k+1).includes(i))??order.find(i=>i!==seq[k])
 hint.textContent=guide.name+' · '+(n===8?'Compare the direction and length of the shadow.':other==null?'Repeat the same move.':'Set “'+options[other]+'” aside for this step. '+(k?'Keep the earlier steps.':'Look at the picture again.'))
 guide.update('Show one move');return}
 root.querySelector('[data-m="'+seq[k]+'"]')?.classList.add('guide9')
hint.textContent=n===8?'Slide to '+['the left edge','','the middle','','the right edge'][seq[k]]+'.':'Look for “'+options[seq[k]]+'”.'}
 const picture=root.querySelector('#picture')
 const coord=e=>{let a=picture.getBoundingClientRect();return [(e.clientX-a.left)*600/a.width,(e.clientY-a.top)*300/a.height]}
 function nearest(e){
 const [x,y]=coord(e)
 const near=targets?.map(([a,b,i])=>[Math.hypot(x-a,y-b),i]).sort((a,b)=>a[0]-b[0])[0]
 return near&&near[0]<73?near[1]:-1
 }
 if(n===50){
 let sx
 picture.style.touchAction='pan-y'
 picture.onpointerdown=e=>{sx=coord(e)[0]}
 picture.onpointerup=e=>{if(!busy&&Math.abs(coord(e)[0]-sx)>29)root.querySelector('[data-m="'+(sx<260?0:k?1:2)+'"]')?.click()}
 message.textContent='Flick a top sideways, or tap a choice below.'
 }
 if(targets){
 picture.style.cursor='pointer'
 picture.onclick=e=>{if(!busy){const i=nearest(e);if(i>=0)root.querySelector('[data-m="'+i+'"]')?.click()}}
 }
 if(slider){
 picture.style.touchAction='pan-y'
 let held=false
 const moveSun=e=>{if(!held||busy)return;slider.value=Math.round((coord(e)[0]-80)/110);slider.oninput()}
 picture.onpointerdown=e=>{held=true;picture.setPointerCapture(e.pointerId);moveSun(e)}
 picture.onpointermove=moveSun
 picture.onpointerup=picture.onpointercancel=()=>{held=false}
 }
 const buttons=[...root.querySelectorAll('[data-m]')]
 for(const b of buttons){
 const target=root.querySelector('#picture')
 let ghost,initial,suppress=false
 function clear(){ghost?.remove();initial=ghost=null;target.classList.remove('over')}
 const inside=e=>{let a=target.getBoundingClientRect();return e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom}
 b.onpointerdown=e=>{if(!e.isPrimary||busy)return;clear();suppress=false;initial=[e.clientX,e.clientY];b.setPointerCapture(e.pointerId)}
 b.onpointermove=e=>{
 if(!initial||Math.hypot(e.clientX-initial[0],e.clientY-initial[1])<10)return
 if(!ghost){ghost=document.createElement('span');ghost.className='rune dragging';ghost.textContent=b.textContent;document.body.append(ghost)}
 ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';target.classList.toggle('over',inside(e))
 }
 b.onpointercancel=clear
 b.onpointerup=e=>{
 suppress=!!ghost;clear()
 if(!suppress||busy||!inside(e))return
 const [x,y]=coord(e),p=point8(n,k)
 if(targets&&nearest(e)!==+b.dataset.m){hint.textContent='Match the piece to its place in the picture.';return}
 if(!targets&&n!==8&&n!==51&&p&&Math.hypot(x-p[0],y-p[1])>94){hint.textContent='Aim for the golden star. You can also tap the piece.';return}
 move()
 }
 b.onclick=e=>{if(!suppress||!e.detail)move();suppress=false}
 async function move(){
 if(busy)return
 v=slider?+slider.value:+b.dataset.m
 soundMove(v);const hit=v===seq[k];root.querySelectorAll('.guide9').forEach(el=>el.classList.remove('guide9'))
 wrong=!hit;if(hit){k++;guide.update('Show clue');root.querySelector('.guide9')?.classList.remove('guide9')}else misses++;if(k<seq.length)remember()
 draw()
 hint.textContent=hit?'✦ '+k+' of '+seq.length:(n===6?'Another diya lit up. Compare the two angles.':n===8?'Notice the shadow length. Move the Sun again.':'Try a different move. Your earlier discoveries are safe.')
 if(wrong)hint.textContent=explain();if(k===seq.length){
 busy=true
 const result=await finish(why,{misses,helped,seconds:Math.round((Date.now()-start)/1000)})
 if(!result){busy=false;k--;draw();return}
 try{sessionStorage.removeItem(key)}catch{};root.classList.add('won');picture.style.cursor='';picture.style.touchAction='';root.querySelector('.controls').previousElementSibling.remove();root.querySelector('.controls').remove();slider?.remove()
 root.querySelector('#reward').innerHTML=result
 const message12=document.createElement('div')
 message12.className='thanks12'
 message12.innerHTML=guide.face
 const insight=root.querySelector('#reward p')
 message12.append(document.createTextNode(guide.name+' · '+(x.gift||insight?.textContent||why)))
 if(!x.gift)insight?.remove()
 root.querySelector('#reward h2').after(message12)
 const painting=subject10(n)
 if(small12()&&painting!=null)root.querySelector('#reward h2').insertAdjacentHTML('afterend','<svg aria-hidden="true" width="148" height="148" viewBox="0 0 200 200">'+(painting<0?J:F)(painting<0?-painting-1:painting,100,100,198)+'</svg>')
 if(window.speechSynthesis){say.textContent='Read the discovery';say.onclick=()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(why+(x.gift?' '+x.gift:''));u.lang='en-IN';speechSynthesis.speak(u)};root.querySelector('#reward').append(say)}
 const won=root.querySelector('#reward h2');won.tabIndex=-1;won.focus({preventScroll:true})
 root.querySelector('#reward').scrollIntoView({block:'nearest'})
 }
 }
}
}
export {lab,model,stories,shell,marker8,point8,hit8}

const gold='url(#sun)',jade='url(#jade)',sea='url(#sea)',ink='#091939',rose='#ed6881',cream='#ffedc5'
const L=line,O=orb,P=path,G=group,T=label,R=relic,A=series
const rect=(x,y,w,h,c=ink,r=8)=>w>=23&&w<=62&&h>=23&&Math.abs(w-h)<6&&[ink,sea,jade,rose,gold].includes(c)?F(c===jade?65:c===rose?66:c===gold?67:64,x+w/2,y+h/2,w*1.05)+(c===ink?'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="#020e2c" opacity=".68"/>':''):'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+enamel9(c)+'" stroke="#ffdb88" stroke-width="2"/>'
const arc=(x,y,w,h,c='none',s='#ffe4a1')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+enamel9(c)+'" stroke="'+s+'" stroke-width="2"/>'
const fx=(type,b)=>'<g class="fx '+type+'">'+b+'</g>',spin=b=>fx('rotate',b),pulse=b=>fx('spark',b),wave=b=>fx('sway',b)
const rays=(x,y)=>pulse(J(43,x,y,105))
const water=(y=196,c='url(#current11)')=>P('M38 '+y+' q55 -14 110 0t110 0t110 0t110 0v45H38Z',c)+wave(A(6,i=>L(64+66*i,y+17+6*(i%2),92+i*66,y+17+6*(i%2),'#c1fffa',2)))
const leaf=(x,y,s=77)=>R(16,x,y,s),flower=(x,y,s=83)=>R(19,x,y,s)
const tree=(x,y,s=1)=>J(24,x,y-94*s,204*s)
const cloud=(x,y)=>wave(study11(4,x,y,137))
const rain=(x,y,num=12)=>G(x,y,A(num,i=>fx('drip',L(i*23%112-56,i*17%47,i*23%112-59,i*17%47+11,'#87f7ff',4))))
const peak=(x,y,h=126)=>J(60,x,y-h*.62,h*1.69)
const bird=(x,y,c=gold)=>wave(J(c===sea?57:56,x,y,99))
const paper=(x,y,text,w=136)=>G(x,y,rect(-w/2,-51,w,102,'#573320')+rect(-w/2+6,-45,w-12,90,'#182749')+L(-w/3,-26,w/3,-26)+L(-w/3,28,w/3,28)+T(0,8,text))
const note=(x,y,t)=>G(x,y,rect(-Math.max(35,t.length*6.5+9),-21,Math.max(70,t.length*13+18),42)+T(0,7,t))
const seeds=(x,y,n,cols,c=gold,d=24)=>G(x,y,A(n,i=>O(d*(i%cols),Math.floor(i/cols)*d,d*.36,c)))
const bars=(arr,k)=>A(arr.length,i=>rect(68+i*132,218-(i<k?arr[i]:9),84,i<k?arr[i]:9,i<k?[gold,jade,sea][i]:ink))
const wheel=(x,y,r,count,k)=>G(x,y,study11(52,0,0,r*2.32)+arc(0,0,r*.8,r*.8,'#071b39cc')+A(count,i=>'<g transform="rotate('+i*360/count+')">'+L(0,0,0,-r,'#dfb06b',2)+O(0,-r,10,i<k?gold:ink)+'</g>')+O(0,0,14))
const scale=(k,l,r)=>G(263,153,'<g transform="rotate('+(k===1?-9:0)+')">'+study11(27,0,0,278)+'</g>'+note(-101,k===1?88:71,k?l:'?')+note(101,k===1?54:71,k>1?r:'?'))
const stars=(x,y,n)=>G(x,y,A(n,i=>pulse(O((i*83)%310,13+(i*41)%96,6))))
const track=(x,y,n)=>G(x,y,A(n,i=>G(48*i,i%2*25,arc(0,0,10,8,gold)+A(3,j=>O(j*9-9,-11,4)))))
const brick=(x,y,c=gold)=>rect(x,y,67,31,c,3)
const candle=(x,y)=>R(10,x,y,94)
const globe=(x,y,r=65)=>J(41,x,y,2.48*r)
function custom(n,k,v,m){return [19,41,44,47,51,55,73,74,82,84,11,12,13,14,15,16].includes(n)?bespoke(n,k,v,m):null}
const turtle=(x,y)=>J(7,x,y,102)
const grass=(x,y,count)=>G(x,y,A(Math.ceil(count/2),i=>J(27,i*48,-28,79)))
const boat=(x,y)=>wave(J(44,x,y-28,137))
const hill=(x,y,h=126)=>F(24,x,y-h*.62,h*1.5)
const book=(x,y,left,right)=>J(36,x,y,310)+T(x-79,y-32,left)+T(x+79,y-32,right)
const hut=(x,y)=>J(45,x,y-41,136)
const beast=(x,y,c)=>J(c==='#dc7c13'?52:54,x,y,123)
const fort=(x,y,count)=>G(x,y,A(count,i=>G(71*i,0,rect(0,-77,71,77,'#a34429')+A(3,j=>rect(j*24,-90,17,19,gold,2))+P('M20 0V-29Q36 -64 51 -29V0Z',ink))))
const mapArt=(k,places)=>P('M113 58L181 32L251 76L319 55L415 101L367 146L420 197L278 230L162 207L78 163Z','#12636d')+A(places.length,i=>{let [a,b]=places[i];return (i&&i<k?L(...places[i-1],a,b):'')+O(a,b,12,i<k?gold:ink)})
const pin=(x,y)=>G(x,y,L(0,0,0,58)+P('M0 0L52 15L0 27Z',rose))
const coin=(x,y,v)=>G(x,y,O(0,0,46)+arc(0,0,36,36,'#a35018')+T(0,7,v))
const paperPair=(k,a,b)=>book(262,155,k?a:'?',k>1?b:'?')
const wall=(x,y,rows)=>G(x,y,A(rows,i=>A(4,j=>brick(67*j+13*(i%2),i*31,'#af5432'))))
const loom=(k)=>A(6,i=>L(117+57*i,52,117+57*i,250,'#ffbe70',11))+A(k,i=>L(88,83+46*i,429,83+46*i,i%2?rose:jade,15)+A(3,j=>L(117+114*j+i%2*57,70+i*46,117+114*j+i%2*57,96+i*46,'#ffbe70',11)))
const windowArt=(k)=>rect(75,49,375,196,'#162b53')+A(2,i=>rect(95+i*189,67,146,161,k>i?sea:'#925030')+L(168+i*189,67,168+i*189,228)+L(95+i*189,140,240+i*189,140))
const month=(x,y,k)=>G(x,y,rect(0,0,169,178)+A(25,i=>rect(10+i%5*30,17+Math.floor(i/5)*30,25,24,k.includes(i)?gold:ink)))
const sound=(x,y,num,w=310)=>G(x,y,A(num,i=>G(w/num*i,0,'<path class="thread12" d="M0 0 q'+w/(4*num)+' -74 '+w/(2*num)+' 0 t'+w/(2*num)+' 0" fill="none" stroke="url(#bronze)" stroke-width="5"/>'+O(0,0,5,gold))))
const dial=(n,k)=>wheel(258,142,97,n,k)
const sweet=(x,y)=>G(x,y,A(6,i=>O(i%3*43,Math.floor(i/3)*39,22)))
const jar=(x,y,c)=>J(87,x,y,133)
const bowl=(x,y)=>G(x,y,P('M-85 0Q-59 119 59 44L86 0Z')+arc(0,0,84,16,'#965128'))
const twig=(k)=>L(156,245,336,62,'#8db84d',10)+A(k*3,i=>leaf(177+i*27+(i%2?44:-22),210-i*27,77))
const drop=(x,y)=>J(78,x,y,86)
const groupStill=s=>s

function bespoke(n,k,v,m){const done=k===m,step=(...a)=>a[k]??a.at(-1),on=(i,s)=>k>=i?s:"",pick=(...a)=>a[v]??"";switch(n){
case 25:return rect(91,56,340,178,k?jade:ink)+A(9,i=>L(125+i*34,57,125+i*34,231,cream,1))+on(2,rect(91,56,340,6,rose,0))+note(264,147,step('99 × 97','100 × 97','9,700 − 97'))
case 26:return G(95,65,A(5,i=>A(10,j=>rect(j*34,i*33,30,29,done&&i===4&&j===9?rose:k?sea:ink)))+note(165,190,step('49 × 12','50 groups','49 groups')))
case 27:return rect(148,39,220,220,k?jade:ink)+on(2,rect(148,39,220,32,rose)+rect(336,39,32,220,rose))+on(3,pulse(rect(336,39,32,32,gold)))+note(238,155,step('98²','100²','−400','9,604'))
case 28:return rect(80,85,282,148,k?sea:ink)+rect(380,85,72,72,done?gold:ink)+note(221,155,k?'600':'20 × 30')+T(415,187,done?'25':'5 × 5')
case 29:return A(15,i=>G(78+86*(i%5),45+76*Math.floor(i/5),seeds(0,0,9,3,i<k*10?gold:sea,18)))
case 30:return rect(65,65,261,119,k?sea:ink)+rect(326,65,98,119,k?jade:ink)+rect(65,184,261,49,done?gold:ink)+rect(326,184,98,49,done?rose:ink)+T(196,132,'20 × 10')+T(377,132,'3 × 10')+T(195,218,'20 × 4')+T(375,218,'3 × 4')
case 31:return paper(147,143,'312')+paper(360,143,k?'322':'230 + 92',173)+on(2,L(89,199,202,91,rose,8))
case 32:return scale(k,'7','3 + 4')+note(265,50,'Sum 10 · Gap 4')
case 33:return A(6,i=>rect(175,224-i*33,186,31,i<k?sea:ink,2))+L(162,156,397,156)+T(432,162,'½')
case 34:return '<g opacity=".87">'+study11(17,169,141,279)+study11(18,356,141,279)+'</g>'+T(132,146,'12')+T(403,146,'18')+A(k,i=>note(268,91+i*54,['2','3','6'][i]))
case 35:return A(15,i=>rect(105+i%5*65,64+Math.floor(i/5)*62,57,55,i<6?k?rose:ink:done?sea:ink))
case 36:return rect(118,53,150,132,sea)+T(191,123,'x²')+A(3,i=>rect(118,185+i*22,150,20,k?jade:ink))+A(4,i=>rect(268+i*28,53,26,132,done?jade:ink))+on(2,seeds(282,196,12,4,gold,23))
case 37:return rect(116,42,158,158,sea)+T(194,127,'x²')+A(3,i=>rect(116,200+i*22,158,20,k?jade:ink)+rect(274+i*22,42,20,158,k?jade:ink))+on(2,seeds(285,212,9,3,gold,22))

case 21:return bowl(257,172)+P(done?'M177 172Q260 -21 336 172':'M177 172Q193 53 245 88M336 172Q320 57 269 69','none')+on(1,leaf(257,79,60))
case 22:return arc(267,168,200,69,sea)+on(1,flower(171,166))+on(2,leaf(331,151,107))+on(3,arc(256,159,151,57))
case 24:return book(263,145,k?'Morning':'?',k>1?'Evening':'?')+drop(162,191)+on(2,drop(357,194))+on(3,L(192,184,317,184))
case 94:return loom(k)
case 95:return L(74,147,449,147)+A(4,i=>L(74+i*125,124,74+i*125,169))+on(1,A(3,i=>T(132+i*125,94,i+1)))+on(2,note(257,217,'30 cm'))
case 96:return G(252,154,(k>1?spin:groupStill)(study11(53,0,0,249))+on(1,k===3?pot(0,0):O(0,0,46,'#b65b32')))
case 97:return windowArt(k)+wave(G(138+k*87,153,P('M-54 5Q-10 -52 53 -15L50 24Q-12 -6 -51 40Z',rose)))
case 98:return R(26,k?194:260,135,156)+on(2,cloud(374,104))
case 99:return leaf(150,146,k?183:90)+bowl(363,164)+on(2,seeds(314,127,15,5,gold,23))
case 100:return twig(k)+on(2,leaf(342,55))
case 101:return twig(k)+on(2,A(4,i=>flower(327+i*15,86-i*14,49)))
case 102:return A(11,i=>L(93+i*32,145,113+i*32,166,cream,7))+seeds(141,k?201:74,28,14,cream,19)+A(4,i=>O(152+i*61,124,16,done?gold:'#9a825e'))
case 103:return arc(252,158,173,84,cream)+A(k*10,i=>O(124+i*41%252,119+i*33%77,k===2?9:5,k===2?'#976530':'#f0bc7d'))
case 104:return rays(131,76)+arc(268,162,step(78,60,40),step(75,64,52),done?'#70412f':'#648426')+on(1,drop(384,104))
case 105:return jar(214,152,k?jade:sea)+(!k?drop(214,147):seeds(198,140,6,3,gold,15))+on(2,rect(162,80,104,18,gold))
case 106:return paperPair(k,'Word','Meaning')+R(25,260,198,84)
case 107:return tree(242,213)+on(1,arc(260,232,180,21,'#152446'))+on(2,bird(324,104))
case 108:return rays(408,79)+tree(160,230)+on(1,arc(162,231,108,22,ink))+on(2,rect(94,186,136,22,gold)+L(110,210,110,233)+L(212,210,212,233))
case 109:return O(251,149,107,cream)+on(1,arc(232,155,42,43,'#a99572')+O(282,132,30,'#a99572'))+on(2,arc(280,92,10,35,'#a99572')+arc(255,95,10,32,'#a99572')+O(293,127,5,ink))
case 110:return A(3,i=>bird(102+i*(k?98:150),done?106:203))+G(75,done?68:163,A(7,i=>L(i*53,0,i*53,64,cream,2))+A(4,i=>L(0,i*21,318,i*21,cream,2)))
case 111:return rect(52,133,418,110,'#844430')+leaf(162,104,127)+A(3,i=>arc(130+i*38,175,33,23,k?gold:'#a06b3c'))+on(2,bowl(382,188)+arc(382,176,67,19,gold))
case 112:return A(6,i=>arc(107+i*53,139+i%2*37,43,30,k?'#d89745':'#966449'))+on(2,note(241,242,'Rhizome'))
case 113:return twig(1)+on(1,seeds(234,89,9,3,jade))+on(2,seeds(338,177,9,3,ink))
case 114:return G(240,162,L(0,63,0,-28,done?'#7d4022':jade,24)+O(0,-47,k?38:20,done?'#783e21':rose))+on(2,rays(385,81))
case 115:return rect(119,48,117,186,k?'#a04d23':jade)+on(2,A(5,i=>arc(348,132,66-i*12,66-i*12,'#904627')))
case 116:return tree(246,225)+A(3,i=>G(194+53*i,127-i%2*51,k===1?flower(0,0,53):k?O(0,0,20,done?gold:jade):''))
case 117:return month(48,57,k?[9]:[])+A(done?4:1,i=>bird(287+i%2*111,87+Math.floor(i/2)*91))
case 118:return cloud(258,88)+on(1,grass(75,238,15))+on(2,rain(246,129,21)+T(356,154,'?'))
case 119:return rect(141,48,126,202)+rect(143,248-step(0,54,144),122,step(0,54,144),sea)+A(9,i=>L(247,229-i*18,267,229-i*18))+note(370,138,step('0','3','8')+' mm')
case 120:return rect(66,61,387,172,'none')+tree(150,222,.8)+on(1,grass(236,218,7))+on(2,cloud(347,92))
case 121:return rect(61,216,411,19,jade)+O(239,91,25)+L(239,109,239,165,cream,26)+L(239,164,298,164,cream,20)+on(1,L(160,202,316,202))+on(2,rect(158,175,170,42,gold))
case 122:return rays(113+k*73,160-k*45)+hut(379,222)+on(1,track(67,202,4))+on(2,paper(386,152,'Read'))
case 123:return month(53,64,k?[6,13,20]:[])+on(2,rect(277,104,177,29,gold)+A(11,i=>L(283+i*16,132,283+i*16,195)))
case 124:return paper(113,145,k?'Come':'…')+on(2,L(225,111,225,170)+L(253,111,253,170))+paper(381,145,done?'Home':'…')

case 13:return R(0,160,142,159)+R(1,355,142,159)+on(1,arc(160,142,84,84)+arc(355,142,84,84))+on(2,pin(255,175))
case 14:return rect(92,61,194,176,'#764828')+on(1,A(4,i=>L(114,104+i*28,253-i*8,104+i*28)))+on(2,A(4,i=>pulse(arc(324+i*36,144,10,24+i*16))))
case 15:return water(204)+A(5,i=>rect(80+i*38,64+i*30,52,34,k?'#bc7044':ink))+on(2,paper(391,115,'Perhaps?'))
case 16:return fort(71,228,3)+hut(399,227)+on(1,L(64,247,285,247,'#ef7b53',9))+on(2,L(318,247,456,247)+note(271,66,'Earlier → later'))
case 125:return bird(123,92)+bird(413,91)+L(158,88,366,88)+turtle(251,k?114:211)+on(2,pulse(O(253,66,13)))
case 126:return water(218)+tree(419,193,.83)+boat(100+110*k,210)+on(1,leaf(396,85))
case 127:return R(28,119,152,166)+on(1,R(28,269,187,105))+on(2,R(28,391,163,152)+arc(261,150,211,111))
case 128:return rect(59,65,255,171)+A(28,i=>rect(73+i%7*33,80+35*Math.floor(i/7),26,26,i<k*14?gold:ink))+on(2,coin(407,150,'1'))
case 129:return globe(260,152,78)+on(1,arc(260,152,187,98))+on(2,pulse(O(447,152,15)))
case 130:return A(7,i=>G(k?260+73*Math.cos(i*.9):68+i*61,k?148+73*Math.sin(i*.9):200,rect(-22,-22,44,44,[jade,rose,sea][i%3])))+on(2,flower(260,147,96))
case 131:return water(204)+A(4,i=>R(30,88+108*i,157,86))+on(1,arc(304,157,52,52))+on(2,note(307,70,'Different fin'))
case 132:return L(83,154,452,154)+paper(142,147,'Subject')+on(1,paper(363,147,'Artist'))+on(2,note(251,238,'Later portrait'))
case 133:return A(7,i=>O(73+i*62,101,18,k?jade:gold))+on(1,A(7,i=>O(73+i*62,166,18,rose)))+on(2,note(267,229,'Balance 0'))
case 134:return paperPair(k,'Formula','Example')+R(6,437-k*59,158,110)
case 135:return A(2,i=>G(134+132*i,227,L(0,0,0,-88-i*34,jade,12)+leaf(0,-104-i*34,94)))+on(1,L(64,57,64,230))+on(2,R(23,342,132,155))
case 136:return book(259,152,'Page 1','Page 2')+on(1,R(23,174,143,104))+on(2,R(6,360,139,86))
case 137:return peak(129,230,84)+L(95,226,203,93)+on(1,paper(346,169,'Data'))+on(2,L(203,93,432,48,sea,6))
case 138:return tree(324,226)+paper(108+69*k,201,'Lesson')+on(2,leaf(387,175))
case 139:return R(8,110,156,156)+A(k*3,i=>arc(193+i*51,150,20,28+i%3*23))
case 140:return book(255,158,'Verse A','Verse B')+on(1,flower(158,76))+on(2,leaf(350,74))
case 141:return R(6,78+143*k,103,111)+A(3,i=>paper(108+i*151,197,i<=k?'Verse':'…',113))
case 142:return paperPair(k,'Poem','Speech')+flower(260,193,85)
case 143:return mapArt(k+1,[[115,123],[236,171],[380,113]])+R(6,108+125*k,86,81)
case 144:return A(3,i=>rect(70+i*137,155,115,55,i<2?jade:ink))+on(1,R(23,402,113,99))+on(2,note(260,65,'School access'))
case 145:return seeds(90,144,9,3,gold,32)+paper(345,146,k?'Vendor':'?',150)+on(2,R(6,375,200,94))
case 146:return peak(246,230,184)+hut(413,182)+on(1,L(67,196,261,243))+on(2,L(261,243,412,190))
case 147:return fort(195,150,2)+A(3,i=>hut(98+i*148,248)+on(i===1?2:1,L(98+i*148,161,264,151)))
case 148:return A(2,i=>G(97,104+i*82,A(8,j=>L(42*j,0,42*j,-(i&&j===5?58:13+j%3*8),i<k?gold:sea,11))))+on(2,arc(307,156,26,50))
case 149:return fort(96,221,4)+on(1,R(23,166,126,125))+on(2,seeds(300,195,14,7,gold,21))
case 150:return rect(51,66,408,168)+on(1,R(2,160,150,152))+on(2,rect(279,83,150,133,'none')+T(353,154,'?'))
case 151:return A(3,i=>tree(107+i*139,210,.85))+on(1,water(218))+on(2,grass(83,211,10))
case 152:return A(4,i=>rect(75+i%2*175,56+Math.floor(i/2)*98,175,98,jade))+on(1,paper(249,142,'One owner',168))+on(2,arc(248,140,207,114))
case 153:return mapArt(k+1,[[124,142],[212,79],[358,158]])+tree(305,180,.59)+hut(136,195)
case 154:return hut(126,214)+hut(369,155)+L(247,45,247,238,rose,5)+on(1,L(72,218,422,98))+on(2,O(247,158,17))
case 155:return paperPair(k,'Written','Spoken')+on(2,arc(258,154,54,52))
case 156:return water(209)+boat(239,196)+on(1,boat(101,218))+on(2,boat(395,215))
case 157:return fort(139,155,3)+on(1,hut(112,242))+on(2,pot(344,201)+seeds(193,194,8,4,gold,24))
case 158:return fort(204,242,2)+on(1,pin(101,94)+L(104,157,202,215))+on(2,pin(435,90)+L(432,157,351,217))
case 159:return paperPair(k,'Later poem','Timeline')+R(1,262,199,92)
case 160:return paperPair(k,'Date','Memory')+R(0,266,208,92)
case 161:return boat(133+93*k,191)+water(216)+on(1,R(24,105,94,93))+on(2,seeds(365,94,9,3,gold,24))
case 162:return loom(k)+on(2,coin(429,211,'₹'))
case 163:return hut(129,184)+on(1,paper(300,176,'Class'))+on(2,pin(415,65))
case 164:return A(3,i=>paper(107+i*144,k?142:144-i*20,k?'Page '+(i+1):'?'))+on(2,R(23,303,194,113))
case 165:return water(195)+on(1,seeds(117,136,12,4,cream,19))+on(2,track(234,151,5))
case 166:return rect(64,45,398,197,'none')+hut(163,193)+tree(371,207,.79)+rect(95,65,k?324:140,151,'none')+on(2,R(23,365,146,113))
case 167:return scale(k,'Aim','Cost')
case 168:return paper(173,148,k?'Right':'?')+on(2,fort(291,193,2))
case 169:return bars([160,100],k)+grass(68,226,4)+on(2,water(231))
case 170:return globe(268,147,92)+on(1,cloud(199,107))+on(2,paper(359,179,'Lesson'))
case 171:return rect(95,51,324,175)+A(k*4,i=>L(121,78+i*17,236+i%3*60,78+i*17,i<4?jade:gold,6))+L(157,241,356,241)
case 172:return paperPair(k,'Wells','Rivers')+on(2,water(212))
case 173:return mapArt(k+1,[[121,152],[233,110],[354,146]])+L(185,74,185,211,rose)+L(291,70,291,220,rose)
case 174:return R(k?4:7,144,150,164)+on(1,paper(352,153,done?'Private':'Ask'))+on(2,R(7,166,167,112))
case 175:return mapArt(k,[[146,94],[385,130]])+on(1,paper(264,173,'Poem'))
case 176:return L(93,147,451,147)+on(1,coin(149,147,'I'))+on(2,coin(387,147,'II'))
case 177:return hut(132,160)+on(1,arc(287,199,132,49))+on(2,L(141,235,393,120,rose,11))
case 178:return paperPair(k,'Assembly','President')+R(6,267,97,85)
case 179:return hill(147,214)+hill(326,196)+on(1,hut(225,230))+on(2,R(6,362,112,109))
case 180:return book(262,153,'Before','After')+A(k,i=>leaf(166+i*194,169,72))
case 181:return water(223)+on(1,A(4,i=>brick(80+59*i,85+35*i)))+on(2,hut(396,197))
case 182:return water(208)+boat(144,208)+on(1,paper(341,99,'Treaty'))+on(2,fort(261,223,3))
case 183:return R(0,126,143,k?179:93)+paper(355,154,done?'Poetry':'?')
case 184:return paper(257,149,k?'One name':'Register')+on(2,A(2,i=>paper(97+320*i,149,'Others')))

case 11:return tree(114,237)+flower(362,177,k?135:65)+bird(done?302:178,done?135:80,sea)
case 12:return grass(66,231,k?16:2)+on(2,R(28,174,143,159))+on(3,beast(369,177,'#dc7c13')+A(4,i=>L(337+16*i,159,345+15*i,186,ink,5)))
case 63:return tree(105,241)+tree(419,241)+on(1,tree(262,240,.84))+on(2,wave(L(112,131,421,131,jade,18)+R(14,293,98,74)))
case 64:return tree(97,248)+rect(240,40,68,215,'#414557')+on(1,rect(179,141,207,74,jade))+arc(420,173,60,85,sea)+G(120+125*k,146,P('M-52 -5Q-69 14 -64 31L-70 38Q-72 -2 -52 -12Z',ink)+A(4,i=>rect(i*23-46,6,18,43,i%2?'#778ba5':'#455677',6))+arc(-6,0,55,42,'#768fae')+P('M18 -31Q59 -63 71 -20Q74 37 88 12Q96 9 94 25Q75 57 58 4L29 8Z','#849dbc')+wave(P('M39 -30Q-9 -52 9 -5Q29 30 39 -30Z','#52678e'))+O(53,-14,4,ink)+P('M56 0Q66 15 80 7Q69 22 56 0Z',cream))
case 65:return on(1,grass(40,230,11))+on(2,arc(351,221,107,34,'#945528'))+G(210+42*k,170,A(4,i=>rect(i*24-49,5,16,37,'#616686',4))+arc(-8,-1,60,37,'#9293ab')+P('M-22 -36Q-3 -12 -20 32L20 30Q46 -8 24 -43Z','#757c9d')+P('M27 -39L21 -56L40 -42Q51 -23 80 -19L92 4Q75 22 34 9Z','#8c91aa')+P('M65 -18Q84 -25 88 -46L85 -12Z',cream)+O(51,-19,4,ink)+O(83,-1,3,ink))
case 66:return on(1,grass(46,244,17))+bird(154+91*k,done?100:176,cream)+(done?'':L(76,86,461,143,'#f46d6a',7))
case 67:return rays(k===2?436:265,k===2?154:60)+rect(61,159,400,99,'#ac5e28')+arc(175,209,90,37,ink)+G(step(325,160,315),step(135,213,135),arc(0,0,32,17,gold)+O(27,-15,14,gold)+O(32,-18,3,ink))
case 68:return rect(103,49,315,189,'#152f4a99')+L(259,50,259,238)+bird(165,176)+on(1,bird(344,117))+on(2,note(265,252,'8 am · 8 am'))
case 69:return A(3,i=>G(117+142*i,205-i*39,L(-8,0,-8,27+i*39)+L(8,0,8,27+i*39)+bird(0,-6,i<k?gold:'#7b8b9b')+on(i+1,T(0,-42,i+1))))
case 70:return water(k?207:122)+bird(244,98,rose)+L(217,110,217,220,rose)+L(273,92,311,k>1?220:142,rose,13)+on(2,seeds(311,218,7,7,gold,12))
case 71:return tree(129,246)+bird(155+113*k,119)+(!k?O(176,126,13,rose):'')+on(1,O(done?417:317,done?232:111,9))+on(2,leaf(413,209,58))
case 72:return peak(161,242)+bird(101+k*96,step(161,56,67,165))+on(2,arc(432,210,28,24))+on(3,track(391,215,2))
case 73:return water(225)+rays(111,83)+on(1,pulse(A(6,i=>O(181+i*37,k>1?125:187,7,sea))))+on(2,L(284,199,284,115,'#98ffff'))+on(3,cloud(284,82))
case 74:return hill(348,246,174)+water(218)+cloud(139+k*23,k?76:157)+on(2,cloud(247,90))+on(3,rain(214,111))
case 75:return water(202)+R(30,123,174,114)+R(32,423,159,99)+A(k*3,i=>pulse(arc(173+i*39,165,14,30+i*7,'none',i<3?'#fff6a3':'#5effed')))
case 76:return water(235)+on(1,arc(178,165,93,59,'#ce8849')+seeds(151,153,6,3,cream,25))+turtle(333,218)+on(2,arc(178,165,136,88))
case 77:return rect(48,45,423,193,'url(#current11)')+arc(150,140,k?46:89,61,jade)+arc(376,138,done?89:46,64,gold)+on(1,seeds(step(0,208,267,299),123,8,3,gold,15))
case 78:return arc(267,169,189,79,k===0?ink:k===1?sea:jade)+on(1,L(61,74,217,151,'#66d0ff',18))+on(2,L(468,76,301,151,'#99ffdc',18))
case 79:return tree(178,214)+tree(354,204,.8)+A(6,i=>L(122+i*50,151,116+i*56,240,'#cc9145',8))+water(step(211,146,227))
case 80:return tree(156,178,.8)+water(186)+A(k?8:1,i=>L(153,149,71+i*29,230,'#dd9956',7))+on(2,arc(358,193,57,19))+on(3,seeds(120,214,21,7,gold,14))
case 81:return arc(270,150,199,114,done?sea:ink)+arc(270,150,140,86,k>1?rose:ink)+arc(270,150,111,62,k?sea:ink)+boat(273,151)
case 82:return cloud(182,84)+on(1,P('M170 90L132 165H163L144 218L220 130H188L208 90Z',gold))+on(2,A(4,i=>arc(271+i*44,144,17,35+i*17)))
case 83:return water(196)+peak(399,229,94)+on(1,rays(409,78))+on(2,wave(P('M300 178V116H286L310 87L334 116H320V178Z',sea)))+on(3,cloud(222,126))
case 84:return hill(320,245,160)+on(1,hill(414,244))+cloud(108+63*k,191-62*k)+on(2,rain(213,107))
case 85:return rect(41,183,411,59,'#884b29')+on(1,cloud(161,65)+rain(165,94,7)+grass(76,203,6))+on(2,rays(384,70)+grass(277,208,7))
case 86:return cloud(129,82)+rain(118,105)+peak(371,229)+on(1,G(142,160,P('M-69 0Q0 -98 69 0Z',rose)+L(0,0,0,63)))+on(2,P('M310 149L335 118L363 145L393 119L423 152L401 218H330Z',jade))
case 87:return book(266,151,k?'Today':'?',done?'30 years':'?')+on(1,rays(166,79))+on(2,cloud(356,78))
case 88:return rect(50+k*37,194,142,55,sea)+rect(335-k*37,194,142,55,jade)+on(2,peak(263,199,152))
case 89:return L(62,238,460,238)+A(Math.ceil(k/2),i=>rect(84,175-i*63,350,57,k>2*i+1?'#635481':rose))
case 90:return peak(256,228,182)+on(1,rect(108,80,299,154,'#614363'))+on(2,rect(174,122,153,115)+A(3,i=>L(149+105*i,117,149+105*i,233,'#dfaa6b',10)))
case 91:return peak(275,241,151)+bird(step(89,146,377,452),step(162,61,60,184),cream)
case 92:return book(259,153,k?'Old record':'?',done?'No sighting':'?')+bird(161,79,cream)
case 93:return bird(110,99)+on(1,beast(258,169,'#a17245'))+on(2,rect(393,98,50,90,cream)+rect(398,81,40,17,rose)+L(377,193,461,75,rose,7))

case 185:return rect(269,57,172,165,sea)+candle(149,153)+(k?rect(265,54,180,176,'#623153'):candle(355,153))+on(2,note(150,243,'1'))
case 186:return month(46,57,[k?13:2])+G(347,done?90:175,wave(J(88,0,0,162)))
case 187:return O(157,151,69)+O(374,151,69)+on(1,L(227,150,301,150))+on(2,paper(262,128,'Ingredients',172))
case 188:return mapArt(k,[[216,211],[146,72],[391,105]])+on(1,pot(126,172))+on(2,candle(220,76))+on(3,grass(364,203,4))
case 189:return month(64,63,k?[2,3,4,5,6,7,8,9,10]:[])+month(283,63,done?[10,11,12,13,14,15,16,17,18]:[])
case 190:return G(248,163,L(0,-50,0,4,cream,18)+O(0,-75,23)+L(-54,-41,54,-41)+A(2,i=>L(0,4,(i?1:-1)*(k?69:16),72,cream,15))+L(-116,79,116,79)+on(2,L(-158,-19,-69,-19,sea,9)))
case 191:return sound(99,143,step(3,6,9))+on(2,note(266,238,'Higher pitch'))
case 192:return rect(68,170,389,48,'#654797')+O(128,145,22)+L(164,144,385,144,cream,24)+on(1,note(252,70,'Still'))+on(2,T(419,106,'Asleep?'))
case 193:return A(2,i=>G(152+214*i,147,rect(-84,-82,168,164,k?'#393767':ink)+R(i&&done?11:19,0,0,117)))
case 194:return P('M113 213L205 90V213Z')+rays(99,73)+(k===1?L(206,215,434,215,'#b5cffd',17):'')+on(2,cloud(134,88))
case 195:return tree(427-103*k,211)+water(222)+boat(138+k*99,212)
case 196:return G(241,152,'<g transform="rotate('+k*36+')">'+globe(0,0,80)+'</g>')+stars(145-k*38,20,5)+on(2,note(382,237,'West'))
case 197:return J(42,255,155,189)+arc(255,155,191,111)+on(1,pulse(R(18,431,117,71)))+on(2,rect(225,56,60,43,sea))
case 198:return dial(27,k?27:0)+note(259,143,done?'13⅓°':k?'360°':'?')
case 199:return month(57,65,k?[14]:[])+month(285,65,done?[14]:[])+on(2,L(203,154,428,154))
case 200:return windowArt(k)+wave(flower(98+141*k,129,91))
case 201:return R(11,110,145,128)+A(k?done?2:6:0,i=>pulse(arc(195+i*39,144,13,39+i*10)))+on(2,A(5,i=>rect(323+i*28,52,28,190,rose)))
case 202:return study11(55,256,132,264)+on(1,O(256,33,11)+O(130,227,11)+O(382,227,11))+on(2,T(142,126,'a')+T(369,126,'a'))
case 203:return A(2,i=>G(154+213*i,130,arc(0,0,89,89,i<k?sea:ink)+(i?O(0,0,36,cream)+O(16,-9,31,ink):rays(0,0))+T(0,121,i?'Evening':'Morning')))
case 204:return paperPair(k,'My feeling','Everyone?')+R(8,261,207,96)
case 205:return sound(92,90,3)+sound(92,206,3*2**k)+note(260,148,220*2**k+' Hz')
case 206:return A(3,i=>wheel(101+165*i,124,65,[6,2,6][i],k>i?6:0))+note(265,244,step('?',6,12,72)+' choices')
case 207:return sweet(92,104)+on(1,sweet(327,108))+on(2,note(251,233,'Winter · Summer'))
case 208:return dial(24,12*k)+G(260,146,k===1?rays(0,0):O(0,0,29,cream))+note(260,234,step('Midnight','Noon','24 hours'))
case 209:return R(26,122,144,130)+on(1,R(23,196,142,137))+on(2,paper(372,146,'Study?'))
case 210:return A(2,i=>pot(150+208*i,176)+on(i+1,note(150+208*i,76,i?'No coconut':'Coconut')))
case 211:return book(259,150,k?'Ayurveda':'?',done?'Tradition':'?')+leaf(265,173)
case 19:return dial(12,step(0,1,12,12))+R(11,258,141,121)+on(1,pulse(O(k===2?209:258,k===2?59:45,15)))+on(3,note(258,247,'Repeat'))

case 45:return J(25,155,144,208)+P('M296 160H469Q383 296 296 160')+on(1,seeds(334,135,18,6,k===1?gold:cream,17))+on(3,rain(382,55,6))
case 46:return rect(48,184,418,62,k?'#854725':ink)+on(1,tree(210,185,.83))+A(6,i=>L(255+31*i,221,255+31*i,done?130:189,'#93d073',9))+on(2,cloud(375,72))
case 48:return A(2,i=>G(165+i*205,0,rect(-77,218,154,24,i?jade:'#ac5530')+L(0,76,0,212,'#ecdeb2',2)+wave(O(0,k>i?80:195,18,i&&k===0?cream:rose))))
case 50:return G(249,140,rect(-187,73,374,30,k?sea:'#a9534d')+spin(P('M-70 -25Q0 -90 70 -25L0 65Z')+arc(0,-22,70,22,sea)+O(0,-23,14)))+on(2,pulse(arc(248,140,110,80)))
case 52:return tree(112,245)+wave(leaf(214+88*k,122+32*k,105))+on(2,A(3,i=>L(162,100+25*i,266,94+25*i,'#76edff',3)))
case 53:return A(2,i=>pot(148+225*i,206)+leaf(148+225*i,139,98)+on(1,rain(148+225*i,60,5)))+on(2,rays(438,83))
case 54:return paper(144,148,'18°')+on(1,paper(288,148,'31°'))+on(2,paper(432,148,'30°'))
case 56:return rays(110,135)+G(339,145,'<g transform="rotate('+(k?23:0)+')">'+globe(0,0,79)+L(0,-106,0,107)+T(0,-109,'N')+'</g>')+on(2,A(4,i=>L(158,72+i*14,295,72+i*14,'#ffd358',3)))
case 57:return globe(274,147,57)+A(3,i=>arc(274,147,96+44*i,67+24*i)+on(i+1,pulse(R(18,274+(i-1)*146,147+(i===1?-91:27),56))))
case 58:return globe(85,150,38)+L(129,150,466,150)+on(1,O(170,150,17,cream))+on(2,rays(284,150))+on(3,pulse(O(449,150,13)))
case 59:return A(3,i=>G(117+151*i,144,L(-45,67,0,0,cream,17)+L(0,0,k>i?50:0,k>i?i*32-50:-69,cream,17)+O(0,0,21,i<k?gold:sea)+on(i+1,arc(0,0,45,45))))
case 60:return G(111,155,wave(J(77,0,0,141)))+on(1,arc(110,150,73,85))+on(2,A(6,i=>pulse(arc(202+i*39,147,13,27+i*10))))+arc(445,147,24,78,done?gold:ink)
case 61:return A(7,i=>G(116,60+27*i,L(0,0,99,0,i%2?rose:sea,11)+L(216,0,315,0,k?(i%3?rose:sea):ink,11)))+on(2,rays(281,140))
case 62:return arc(151,149,84,78,k?jade:ink)+O(158,146,27,sea)+rect(274,64,182,172,k===2?gold:ink)+rect(286,76,158,148,k?jade:ink)+O(367,142,26,sea)+on(2,A(4,i=>leaf(308+i*37,197,34)))
case 41:return (k?rect(67,112,85,83,sea):O(108,154,43,sea))+rect(202,107,k>1?117:48,99,cream)+L(412,113,412,204,'#ae482a',18)+L(390,112,434,112,'#ae482a',12)+on(3,pulse(note(407,68,'Rust stays')))
case 44:return tree(169,241,1.12)+L(162,120,422,120,'#ac7743',14)+A(3,i=>L(282+58*i,120,282+58*i,step(138,190,239,239),'#c89041',done?19:6))+L(68,244,470,244,'#5ee6a3',6)
case 47:return pot(270,218)+leaf(266,129,123)+on(1,rays(118,87))+on(2,A(5,i=>pulse(L(162,70+i*12,235,98+i*15,gold,4))))+on(2,leaf(344,144,97))
case 51:return F(101,433,203,134)+A(2,i=>G(83,99+i*92,L(0,0,i?218:395,0)+O(0,0,15)+O(i?218:395,0,15)+on(i+1,wave(A(i?8:4,j=>arc(j*(i?26:96)+15,0,i?13:45,12))))))
case 55:return stars(110,75,12)+on(1,O(138,156,17))+on(m-1,O(399,102,17))+on(m,pulse(L(138,156,399,102)))

 default:throw Error("Missing scene "+n)}}
const stories={}
function exhibit(id,q,parts,why){
 const a=parts.split('|')
 const options=id%2?[a[1],a[2],a[0]]:[a[2],a[0],a[1]]
 stories[id]=[q,options,id%2?[2,0]:[1,2],why]
}
exhibit(128,'Fill Mary Kom’s training calendar. Prepare before you enter the ring.','Practice days|Competition|Skip training','The medal tells us about one result. The calendar shows what came before it.')
exhibit(129,'Trace Kalpana Chawla’s journey. Mark her birthplace, then send the shuttle around Earth.','Karnal|Orbit|Moon landing','She was born in Karnal and flew on two space shuttle missions.')
exhibit(130,'Build a creature for Nek Chand’s garden. Gather fragments before placing the flower.','Broken tiles|Arrange petals|Throw away','Discarded objects became sculptures in Chandigarh’s Rock Garden.')
exhibit(131,'Help Ali Manikfan study a shoal. Look before you label the unusual fish.','Compare fins|Record differences|Guess a species','Differences give a naturalist questions to investigate.')
exhibit(132,'The sitter lived centuries before Sobha Singh. Place the subject and the portrait on a timeline, earlier first.','Subject’s life|Painting|Same day','A later portrait tells us how an artist imagined the past.')
exhibit(138,'Take Tagore’s class outside. Move the desk under the tree and collect a living clue.','Find shade|Study leaves|Close shutters','A tree can be a classroom and a subject of study.')
exhibit(139,'Stage Teejan Bai’s storytelling. Introduce a character, then mark a different speaker without changing the words.','Narrate|Change voice|Erase the scene','A performer can bring many characters to life in Pandavani.')
exhibit(140,'Compare two versions of a song associated with Mirabai. Find the repeated line first and the variation second.','Same refrain|Different ending|Discard one','Songs passed from singer to singer can change.')
exhibit(141,'Carry a verse associated with Lal Ded across three generations. Pass it on, then compare the final version.','Recite|Compare words|Assume every word stayed','An oral tradition needs both speakers and listeners.')
exhibit(142,'Arrange Sarojini Naidu’s display. Place her literary work first, then a public address.','Poem|Speech|Painting','A poet’s voice can also be heard in public life.')
exhibit(143,'Send a newspaper from Bharati’s printing desk to another town. Make copies before distributing them.','Print|Carry copies|Keep the only page','Printing helped Tamil writing travel beyond one gathering.')
exhibit(144,'A desk stands empty. Investigate exclusion from education in Ayyankali’s time. Check who could enter before looking at efforts for change.','School rules|Campaign for access|Blame the pupil','Ayyankali challenged caste barriers to education.')
exhibit(145,'An earnings list omits a street vendor. Follow her working day, then fix the missing entry.','Count sales|Include vendor|Ignore unpaid hours','Ela Bhatt helped organise self-employed women workers.')
exhibit(146,'Map a journey to school in Ladakh. Choose a passable mountain route and then estimate the journey.','Follow the pass|Measure the bends|Straight through rock','The route on foot may be much longer than a straight line.')
exhibit(147,'Who could reach the college in Tripura? Mark homes, then compare journeys.','Place homes|Trace paths|Measure the roof','A building plan alone cannot tell us who can attend.')
exhibit(151,'Find what Gaura Devi’s forest provides beyond timber. Start with a stream, then food for livestock.','Water|Fodder|Wood price','Forest protection can sustain many parts of village life.')
exhibit(152,'A deed lists one name for a shared field. Overlay the deed and mark the people left out.','Place deed|Trace shared use|Erase villagers','Land rights were central to Birsa Munda’s movement.')
exhibit(153,'The reserve map hides village paths. Locate the village, then draw the route used by residents.','Mark village|Add footpaths|Remove paths','Forest restrictions affected people who relied on those routes.')
exhibit(154,'Trace the proposed road through the Khasi hills. Draw its path, then flag where it crosses a boundary.','Draw road|Mark crossing|Ignore borders','Control of a road can become a struggle over authority.')
exhibit(155,'Compare accounts of Matmur Jamoh. File a document first and a spoken memory second.','Written record|Oral history|Discard memory','Whose view is missing from each account?')
exhibit(156,'Widen the picture of Lachit Borphukan’s river fleet. Who made the boats and who moved them?','Boat builders|Crews|Cavalry alone','A commander depended on skilled teams.')
exhibit(157,'Reopen Raigad’s market after the ceremony. Set up stalls and stock them.','Place stalls|Bring grain|Lock gates','A capital depended on ordinary work as well as ceremonies.')
exhibit(158,'Help Velu Nachiyar plan a return. Find allies first and link their routes.','Seek support|Join routes|Travel alone','Alliances helped the queen return from exile.')
exhibit(159,'Separate evidence about Rani Lakshmibai. File the work of praise and then check dates independently.','Later poem|Timeline|Treat rhyme as proof','A poem can show how someone was remembered.')
exhibit(161,'Follow pepper and cardamom out of Mysore. Find the growing region, then a port.','Spice gardens|Trading port|Ice field','Control of trade could bring both wealth and political power.')
exhibit(173,'Map Odia speakers. Mark one community, then follow the language across a boundary.','Place speakers|Cross border|Stop at the line','Madhusudan Das worked to bring Odia-speaking regions together.')
exhibit(175,'Explore Partition through Amrita Pritam’s writing. Find the border first, then the expression of grief.','Border|Poem|Count words only','A map shows a line. A poem can convey loss.')
exhibit(176,'Order the two seals of government in Sikkim. Place the kingdom before the later state.','Monarchy|Indian state|Both at once','Sikkim became an Indian state in 1975.')
exhibit(177,'Reconstruct a meeting in Goa. Choose a public square and mark the restriction on gathering.','Place meeting|Mark ban|Assume permission','Ram Manohar Lohia challenged restrictions on civil liberties in Goa.')
exhibit(178,'Sort Rajendra Prasad’s papers. File work on the Constitution before the later presidential duties.','Constituent Assembly|President of India|Royal court','The two offices carried different responsibilities.')
exhibit(179,'Bring messages to a new office in Nagaland. Collect village accounts and make them understandable across languages.','Gather messages|Translate|Keep one voice','P. Shilu Ao was Nagaland’s first chief minister.')
exhibit(180,'Compare everyday life around the Mizoram peace agreement. Record a week before it, then repeat after.','Earlier diary|Later diary|Assume no change','The 1986 accord provides a date around which to compare accounts.')
exhibit(181,'Trace a traveller’s route through works supported by Ahilyabai Holkar. Reach the river and then shelter.','River steps|Rest house|Palace only','Public works can be studied through the lives of their users.')
exhibit(182,'Investigate Diu. Place the agreement on the harbour map, then mark what was built.','Agreement|Fort|Railway','An agreement under Bahadur Shah changed who could build at Diu.')
exhibit(183,'Match two clues about Bahadur Shah Zafar. Show royal authority first and literary work second.','Seal|Poem|Modern passport','A royal title alone cannot tell us how much power a ruler held.')
exhibit(184,'Open the Cellular Jail register. Locate Savarkar’s entry, then widen the view to include fellow prisoners.','Find one name|Read other entries|Close the register','One individual’s record is part of a much wider history.')
const places8={
1:'522147 448147 374147',2:'267154 226144',3:'427103 351182',4:'272114 450194',5:'260165 256135 264154',6:'406104',7:'388140 180140',8:'080115 300047 520115',9:'110130 430125',10:'120108 265108 410108',11:'360161 300135',12:'239224 175150 373147',13:'150145 265180',14:'175131 376145',15:'165128 389117',16:'161191 400188',17:'377150 267260 157150 267040 267040',18:'350115 381166',19:'258045 209059 258045',20:'110174 263138 416102',21:'247082 263159',22:'172163 340151 255182',23:'236136 248248',24:'156137 358131 266191',
25:'261147 225072',26:'210134 405206',27:'250146 243055 350054',28:'195148 414118',29:'259085 262220',30:'201125 215204',31:'323135 143146',32:'135180 403180',33:'246234 246197 246171',34:'267091 267144 267199',35:'257095 279207',36:'188209 317144',37:'200213 303228',38:'248112 256158',39:'198150 330140 271159',40:'260158 117143 107095',41:'105164 253148 409162',42:'110151 270152 430150',
43:'242205 231133 253098',44:'331121 343236 344165',45:'138090 339141 386172',46:'206178 375106',47:'206145 151097',48:'161107 377087',49:'090130 471128',50:'245211 245138',51:'232092 178191',52:'197151 331189',53:'151132 391093',54:'267148 423142',55:'140155 400102 267130',56:'340122 234099',57:'177113 269059 422165',58:'176149 280145 441149',59:'114146 258144 412135',60:'111146 283141 443154',61:'199127 388136',62:'158147 397150',
63:'257215 275135',64:'261177 422160',65:'137207 349221',66:'249207 303119',67:'174204 313132',68:'291119 262234',69:'112197 256157 391116',70:'231202 312213',71:'166120 401227',72:'199073 416212 388169',73:'109088 280153 276081',74:'157094 238094 205170',75:'126156 393156',76:'164166 344200',77:'167127 262147 351140',78:'157135 376130',79:'189157 290213',80:'165178 338181 194222',81:'259147 379149 449149',82:'160152 343146',83:'411081 366136 218139',84:'301157 213083',85:'152177 347176',86:'146131 355166',87:'164142 356142',88:'190197 258148',89:'259203 265212 265142 266147',90:'251150 259181',91:'161067 376079 441172',92:'161156 365145',93:'257158 410143',
94:'247083 247129 247175 247221',95:'250148 255217',96:'252148 353143 248122',97:'155141 350145',98:'188146 359127',99:'162137 361138',100:'192179 298102',101:'227145 336088',102:'220202 241126',103:'175146 305159',104:'375105 268153',105:'207146 217083',106:'166138 363139',107:'241212 322103',108:'144192 174179',109:'216155 278112',110:'205199 218091',111:'164167 379176',112:'256158 245230',113:'239125 358178',114:'239128 372089',115:'173124 355137',116:'239097 170122 287116',117:'138127 338136',118:'267098 276190',119:'211205 207129',120:'235161 343091',121:'221206 237175',122:'156213 381158',123:'142143 340119',124:'115138 237136 364145',
125:'256085 248141',126:'370125 417118',127:'277156 373154',128:'145131 405153',129:'237140 404117',130:'207082 258143',131:'293146 311071',132:'145141 353140',133:'244161 264221',134:'154136 338153',135:'126111 344126',136:'163134 350118',137:'343163 409070',138:'250173 362134',139:'116126 333157',140:'148138 378139',141:'125166 367164',142:'165151 336157',143:'133133 375127',144:'367164 262071',145:'143164 340141',146:'192214 357204',147:'254223 267108',148:'185107 310150',149:'177147 323193',150:'165147 340139',151:'227220 199170',152:'255149 341129',153:'137156 345157',154:'141195 249162',155:'176133 360138',156:'112164 387153',157:'142198 316173',158:'129121 419125',159:'164148 363143',160:'167145 360152',161:'120090 345142',162:'182139 394193',163:'295155 419086',164:'157145 341127',165:'136156 314160',166:'167134 357133',167:'138186 397175',168:'169140 365164',169:'114174 260220',170:'215116 366181',171:'156093 247181',172:'134154 333205',173:'158135 330137',174:'353150 145158',175:'172110 251164',176:'133150 385146',177:'248198 305176',178:'156145 342126',179:'198189 353130',180:'169138 353144',181:'202125 379166',182:'327098 327171',183:'146150 340146',184:'247150 383150',
185:'356144 156150',186:'125134 344098',187:'137149 257135',188:'193203 140089 370104',189:'137148 369148',190:'236210 139137',191:'130135 372146',192:'244142 401112',193:'159147 357144',194:'099073 141101',195:'136187 362149',196:'269144 155070',197:'423110 257089',198:'355144 262144',199:'153139 369143',200:'143132 362135',201:'115137 325130',202:'253051 157128',203:'144123 368130',204:'167144 365143',205:'209093 287206',206:'106127 267123 433127',207:'123118 344124',208:'248241 258049',209:'149125 367137',210:'136165 359177',211:'157137 351139'
}
function rawPoint10(n,k){if(n===106&&k===2)return [423,158];const val=places8[n].split(' ')[k];return val?[+val.slice(0,3),+val.slice(3)]:null}
function marker8(n,k,seq){
 const p=point8(n,k)
 if(!p||k>=seq.length||[1,6,7,8,20,42,51,57,59,69,72,97,106,188,200,203].includes(n))return ''
 return '<g data-aim="1" transform="translate('+p.join(' ')+')">'+(pulse(arc(0,0,31,31,'none','#ffe5aa')+arc(0,0,35,35,'none','#a9ffe5'))+G(0,-33,P('M0 -13Q2 -2 12 0Q2 2 0 13Q-2 2 -12 0Q-2 -2 0 -13Z',gold)))+'</g>'
}
const hit8={
72:[[113,89,1],[263,136,2],[413,183,0]],
188:[[105,154,2],[268,154,0],[431,154,1]],
106:[[112,149,1],[264,149,0],[416,149,2]],
57:[[104,144,1],[259,144,2],[414,144,0]],
59:[[108,152,2],[260,152,0],[412,152,1]],

1:[[300,143,3],[374,143,0],[448,143,2],[522,143,1]],
6:[[349,65,0],[406,104,1],[445,161,2]],
7:[[180,140,0],[284,45,1],[388,140,2]],
20:[[110,174,2],[263,138,0],[416,102,1]],
42:[[110,150,0],[270,150,1],[430,150,2]],
51:[[258,90,1],[183,190,0]],
69:[[113,201,1],[257,160,2],[394,126,0]],
97:[[164,142,1],[354,144,0]],
200:[[164,142,2],[354,144,0]],
203:[[154,130,1],[367,130,0]]
}

const clues9={}
function cluesFrom(n,t){for(const s of t.split('|'))clues9[n++]=s}
cluesFrom(1,'Pair the outermost stones first.|Look at the last digit before the last two digits.|Count the gaps from the mirror line.|Build ten groups, then take one away.|The first and last samples must match.|Compare the two angles from the upright line.|Which side of the Moon faces the Sun?|The higher the Sun, the shorter the shadow.|Living things downstream still need water.|A lower lamp casts less light across the beach.|Follow the nectar.|Start with the food that grows in sunlight.|A picture can be matched even if its writing is a mystery.|A whisper fades, a carving lasts.|Separate what you see from what you imagine.|Material is evidence. Height alone cannot date a building.|Count four complete groups before coming home.|Eight equal turns fill 360 degrees.|Start where the cycle begins and return there.|Climb the notes one step at a time.|Tell the owner what happened before offering a solution.|Listen to both neighbours before deciding.|The tiny seeds are hidden inside the pod.|Two observations are needed for a comparison.')
cluesFrom(25,'99 is one less than 100.|49 is one less than 50. Start with 50 groups, then take one away.|Expand the square from the base before adding the small square.|Multiply the tens digit by its successor before attaching the ending.|Split the dividend before looking for a remainder.|Use all the equal parts, not just one.|Add the two partial products first, then compare the total with the bill.|The same pair must satisfy both clues.|How many sixths reach the half line?|A shared factor divides both piles without leftovers.|Keep the same recipe in every batch.|Each side must stay equal.|The middle term tells you how the two pieces fit.|A wide gap lets small leaves through.|A cut cannot create air pockets.|Evaporation slows when the surrounding air is damp.|Which changes can you undo without making a new material?|Use pure water as the middle reference.|A seed needs anchoring before its leaves can open.|The branch needs a connection to the ground.|The husk must come off the harvested grain.|Look where the tide covers the roots.|Compare a little light with much more light.|Change only the surface, keeping the ball and drop height fixed.|Look at the distance from the pivot.|A soft rug slows a spinning top.|Compare the lengths of vibrating string.|What did your eyes actually see?|If two things change, either could explain the result.|An unexpected observation is still worth keeping.|A constellation joins stars in our imagination.|Notice which half of Earth tilts towards sunlight.|Start with the earliest launch, before the Moon missions.|Look outward from Earth one distance at a time.|Think about what pushes against the ground or air.|Trace the vibration from its source to the ear.|Siblings inherit different mixes and live through different experiences.|Both cells have a boundary. The plant has extra support.')
function response(n,k,v,o,seq){
 if(n===1)return (47+k+[51,53,52,50][v])+' is the sum with '+(47+k)+'. Look for 100.'
 if(n===6)return 'That ray reaches a different lamp. Measure from the upright line.'
 if(n===8)return ['Find the long shadow pointing right.','','Find the shortest shadow.','','Find the long shadow pointing left.'][seq[k]]
 if(n===13&&seq[0]===0)return k?'What mark means we still wonder?':'Look for two identical animals.'
 if(n===50&&v===0)return 'The top tips over on the rug. Try a smoother surface.'
 return (seq.slice(0,k).includes(v)&&!seq.slice(k).includes(v)?'That step is already in place. ':seq.slice(k+1).includes(v)?'That belongs later. ':'')+clues9[n]
}
const scale9=(x,y,s,b)=>G(x,y,'<g transform="scale('+s+')">'+b+'</g>')
const frond=(x,y,a,c=jade)=>G(x,y,'<g transform="rotate('+a+')">'+P('M0 0Q-29 -22 -12 -44L-15 -51L-6 -50L0 -65L9 -48L15 -49L13 -40Q26 -16 0 0Z',c)+L(0,0,0,-55,cream,2)+A(3,i=>L(0,-11*i-9,i%2?11:-11,-11*i-19,cream,1))+'</g>')
const tulsi9=(x,y,k)=>J(16,x,y-65,132+k*20)
cluesFrom(9,'A dry channel cuts off the fish.|Start with the lamp height, then stop stray light before changing brightness.|Nectar draws a bird to a blossom.|The spotted deer eats plants. What eats the deer?')
cluesFrom(63,'A macaque needs branches it can reach.|A fence cuts the herd off from water.|Look for a continuous dry route out of the flood.|Overhead wires interrupt flight across open ground.|The sand is hottest when the Sun is high.|A fair count keeps both place and time the same.|Look at the wing patch first, then compare the two necks.|The curved bill can sweep the bottom in shallow water.|The seed travels inside what the hornbill eats.|Check the notch in the tail, then look at flight height.|Warm moist air rises before it cools.|The hill lifts damp air until tiny drops form.|An echo must have a source. Light struggles in muddy water.|Look for sand above the water and leave space around the nest.|A river must loosen material before carrying it away.|A delta meets salt water at the coast.|Watch the water cover the roots before it retreats.|Roots slow moving water, allowing mud to settle.|Start inside the ring and move out towards open water.|Thunder means lightning is close enough to be dangerous. A tree offers no safe shelter.|Land heats faster than water. Follow the rising air.|A slope forces air upwards.|Match the rainy growing season before the cooler one.|Check for rain first and cold at altitude next.|One photograph cannot describe decades of weather.|Squeezing layers makes them buckle.|A flow needs to harden before the next layer builds up.|A rock-cut temple starts with solid rock.|Gain height before the ridge and descend beyond it.|An old record cannot prove a sighting today.|Trace what the bird ate before looking for the medicine.')
const monkey9=(x,y,c=ink)=>wave(J(c===ink?4:3,x,y,122))
const croc9=(x,y,long=false)=>J(long?1:2,x,y,237)
const flight9=(x,y,i)=>wave(J(48+i,x,y,146))
const wader=(x,y,i)=>J(8+i,x,y-13,153)
cluesFrom(125,'Opening the mouth releases the stick.|The tree is on the bank, away from the river.|Consider the rest of the herd as well as one deer.|A contest shows the result of earlier training.|The shuttle circled Earth and did not land on the Moon.|Look for something useful in discarded material.|Notice what sticks up above the fish before naming it.|A portrait can be made long after a person lived.|On a number line, moving left reduces the number.|An example tests a rule. A portrait cannot test it.|Look outside the cane before looking inside its cells.|Compare the two scripts before deciding whose work to credit.|The failed launch holds evidence for the next design.|Bright light can hide tiny details.|The storyteller changes voice when a character speaks.|The same opening can lead to different endings.|Retell the story before checking which words changed.|A written verse and a spoken address leave different clues.|A single page can only reach one reader at a time.|A rule can shut a child out even when they want to learn.|A sale has an amount and a person behind it.|The mountain blocks a straight route.|Routes make sense once you know where people live.|Listen with your eyes. Where do the two rows stop matching?|A carving and a sketch tell different kinds of stories.|Who is missing from the surviving frames?|An animal needs a drink as well as food.|One deed can hide many people who use the same land.|A path must connect a real starting point.|Watch where a road meets the line.|A written record may leave out a living memory.|A fleet needs boats before it needs crews.|A market needs a place for goods before traders arrive.|An isolated route makes it harder to find allies.|Check when the events happened before looking at the rhyme.|Look for a date before comparing recollections.|Start where the spices grow and follow them to the coast.|A seller may still have stock bought earlier.|Find somewhere to learn while a new school takes shape.|Read pages in sequence before comparing them.|What rule prompted the protest?|A tighter frame can hide someone at the edge.|Consider both the goal and the cost to people.|Find the right in writing before asking a court to protect it.|A harvest must be measured before you explore possible causes.|One satellite view shows clouds. Another use sends information to a class.|A guide is more useful after a test has shown what works.|What does the message say before it is translated?|A line on paper does not stop a language.|A family can decline to share a page.|A border cannot describe the feeling of losing home.|Place the earlier system of rule before the later one.|Locate the gathering before considering the restriction.|The Constitution was drafted before the first president took office.|Collect more than one voice before translating.|Check the dates on both diary pages.|Start at the water before looking for a place to rest.|Look for the decision that allowed the work to begin.|A seal and a poem belong to different kinds of evidence.|A single name cannot tell us who else took part.')
const person9=(x,y,c=jade)=>G(x,y,arc(0,0,33,33,gold)+'<g clip-path="url(#cameo9)"><svg x="-28" y="-28" width="56" height="56" viewBox="0 0 100 100" overflow="hidden"><image href="sutra-river-'+(c===rose?'vigyan-d6bbd8ec316d':'itihas-6045cb52b9aa')+'.webp" width="200" height="200"/></svg></g>')
cluesFrom(17,'The return comes after all sixteen beats.|Divide a full turn by eight equal petals.|A cycle ends back where it began.|Look for the lowest note before climbing.')
cluesFrom(185,'Cover the reflecting surface before counting again.|Compare the calendar with what actually lifts a kite.|You cannot identify an ingredient from colour alone.|Pongal belongs in the south. Follow the next invitation north, then east.|The length of the festival stays fixed even when the dates shift.|Try a stable stance before the gentle push.|Count cycles in the same interval before comparing pitch.|You can see stillness. Can you see a dream?|Keep the room the same to isolate the activity.|Look for the light source before its obstruction.|Choose what moves before choosing a reference point.|Apparent motion goes against the direction of rotation.|Look for a path around the Moon before touching down.|All equal sections together must make one circle.|The date is shared but the year number can differ.|Air needs a way in as well as a way out.|Compare a hard reflecting surface with soft cloth.|Set both ends before measuring.|Bhairav is associated with morning, Yaman with evening.|Your own feeling cannot establish how everyone felt.|Doubling the frequency moves up one octave.|Find the groups and members before the total.|Winter foods vary with place and time of year.|Count twelve hours to midday and twelve more to the next midnight.|Finding a spice in a dish cannot prove a medical effect.|Compare what grows near the coast with an inland alternative.|Separate the name of the tradition from how it explains an idea.')
cluesFrom(21,'An honest explanation helps the owner decide what repair is fair.|Listen to each neighbour before collecting both names.|The pod protects what is hidden inside.|Compare only after looking at both times.')
cluesFrom(94,'Look at the previous crossing and switch sides.|A bigger span covers more distance in a single step.|Off-centre clay wobbles when the wheel turns.|A cross breeze needs an opening on both sides.|Use a visible clue before the smell.|The round fruit and the delicate green leaves belong to the same plant.|Look for what holds the smaller leaflets together.|Look below the flower spike for leaves growing opposite each other.|The loose powder comes before any clumps.|Gas expands in the batter before cooking leaves holes.|Dry air draws water out, so the fruit shrinks.|Water trapped inside the jar keeps it damp.|Compare each with pure water on the pH scale.|Look at the shadow below before checking who lives above.|A step stops a wheel, even when the bench is shaded.|Find the animal before telling what its gift means.|One bird cannot lift the whole net.|Find the underground stem before looking at its colour inside.|A ginger piece grows underground, away from the flower.|The fruit changes colour and wrinkles as it dries.|Look for an unopened bud before drying.|The curled layer comes from under the outer bark.|Keep both tree and method the same for a fair comparison.|Without a date it is hard to compare counts.|Clouds are evidence, not a promise of rain.|The rain depth stays fixed. Count the squares underneath.|Following one crop with the same crop does not rotate it.|Check whether feet reach the floor and knees can bend comfortably.|Shadows change through the day. Compare both places together.|A family story tells what someone remembers, not what cures an illness.|The quiet space belongs between the two words.')
function experiment9(n,k,v,o){
 const choose=o[v],pottery=()=>A(3,i=>G(104+153*i,146,J(80+i,0,0,134)+T(0,92,['Bare','Glazed','Metal'][i])+rect(-38,-92,77,13,i===0&&v===2?sea:rose)))
 if(n===40&&v>0)return pottery()
 if(n===75&&v===2)return rect(42,57,443,199,'#414e4c')+rays(110,114)+A(7,i=>'<g opacity="'+(1-i/7)+'">'+L(153+i*37,122,181+i*37,122,gold,6)+'</g>')+T(253,222,'Light fades in muddy water')
 if(n===94)return loom(k)+L(107+57*k,85,107+57*k,220,rose,12)
 if(n===119&&v===2)return A(2,i=>G(151+i*223,112,rect(-55,-44,110,146,ink)+rect(-48,91-(i?29:58),96,i?29:58,sea)+T(0,137,i?'½ cup?':'1 cup')))
 if(n===156&&v===0)return water(174)+beast(130,126,'#a96a39')+L(199,81,199,165,rose,9)+T(290,252,'No way across')
 if(n===33)return rect(172,46,178,204,ink)+rect(180,244-32*k,162,32*k,sea)+rect(180,204-32*k,162,40,rose)+T(419,201-32*k,'⅕')
 if(n===35)return A(15,i=>rect(105+i%5*65,64+Math.floor(i/5)*62,57,55,i<+choose?rose:sea))
 if(n===3)return L(275,40,275,255)+O(275-(2-k)*76,103+79*k,16)+O(275+(v+1)*76,103+79*k,16,rose)
 if(n===18)return picture(n,k,v,2)
 if(n===48&&v===1)return A(3,i=>O(122+i*125,141,14+i*12,[sea,jade,rose][i]))+T(254,236,'Different balls • unfair test')
 if(n===82&&v===2)return cloud(232,68)+tree(191,245)+P('M259 87L222 147H251L213 218L287 125H263L291 87Z',gold)
 if(n===108&&v===1)return A(4,i=>rect(169+i*65,204-i*35,65,39,ink))+arc(128,197,39,39,'none',rose)
 if(n===65&&v===2)return water(186)+rect(247,52,34,172,ink)+beast(153,154,cream)
 if(n===126&&v===2)return water(123)+monkey9(221,198)+A(4,i=>O(255+i*8,143-i*28,6,sea))
 if(n===190&&v===2)return F(114,257,144,245)
 return ''
}
function icon9(n,i,t){
 const badge=(a)=>'<svg class="sigil" viewBox="0 0 72 54" aria-hidden="true" focusable="false">'+a+'</svg>'
 const line=(x,y,u,v)=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="#ffe8a1" stroke-width="4" stroke-linecap="round"/>'
 const sun=O(36,26,12,'#ffc358')+A(8,j=>G(36,26,'<g transform="rotate('+45*j+')">'+line(0,18,0,22)+'</g>'))
 if(/^oil$/i.test(t))return badge(study11(50,36,27,49))
 if(n===45)return badge(study11([47,44,45][i],36,27,50))
 if(n===105&&i===0)return badge(study11(43,36,27,50))
 if(n===121&&i<2)return badge(J(89,36,i?27:34,i?50:34))
 if(n===13&&t.includes('🐘'))return badge(A(2,j=>R(j&&i?30:0,19+34*j,27,34)))
 if(n===7)return badge(O(36,27,21,i===2?cream:'#131939')+(i===1?P('M36 6A21 21 0 0 0 36 48Z',cream):'')+arc(36,27,21,21))
 if([6,18].includes(n))return badge(line(12,43,62,43)+G(12,43,'<g transform="rotate(-'+parseInt(t)+')">'+line(0,0,46,0)+'</g>'))
 if(n===3)return badge(A(i+1,j=>O(36-i*11+22*j,26,8,cream)))
 if(n===94)return badge((i?line(36,4,36,48):'')+rect(6,21,60,12,'#29bdbc',5)+(i?'':line(36,4,36,48)))
 if(n===69)return badge(scale9(35,27,.32,wader(0,0,[2,0,1][i])))
 if(n===72)return badge(scale9(36,26,.45,flight9(0,0,[2,0,1][i])))
 if(n===20)return badge(R([9,11,8][i],36,26,50))
 if(n===8||/light|morning|warm|bright|noon/i.test(t))return badge(sun)
 if(/bird|kingfisher|flight|kite/i.test(t))return badge(scale9(36,27,.65,bird(0,0,cream)))
 if(/\b(tree|plant|plantation|branches|canopy)\b/i.test(t))return badge(scale9(36,51,.29,tree(0,0)))
 if(/leaf|leaves|shoot|sprig|stalk/i.test(t))return badge(scale9(21,47,.74,frond(0,0,36,'#43ad77')))
 if(/\b(water|river|stream|rain|sea)\b/i.test(t))return badge(scale9(36,29,.58,drop(0,0)))
 if(/flower|petal/i.test(t))return badge(R(19,36,27,51))
 if(/sand|mountain|high ground/i.test(t))return badge(scale9(36,46,.31,peak(0,0)))
 if(/glass|window|room|home/i.test(t))return badge(rect(13,6,46,42,'#185586')+line(36,7,36,46)+line(14,26,57,26))
 if(/compare|scan|inspect|look|evidence/i.test(t))return badge(R(23,36,27,48))
 if(/beat|wave|echo|click|voice|whisper/i.test(t))return badge(A(5,j=>line(12+12*j,22-j*3,12+12*j,32+j*3)))
 if(/seed|grain|bubble|hole/i.test(t))return badge(A(5,j=>O(12+j*12,22+j%2*12,6,cream)))
 if(/pot|pour|jar|clay/i.test(t))return badge(R(2,36,27,47))
 if(/grass/i.test(t))return badge(scale9(8,47,.78,grass(0,0,3)))
 if(/animal|chital|tiger/i.test(t))return badge(scale9(10,20,.48,track(0,0,3)))
 return ''
}

function paint9(n,k,v,m){let done=k===m;const on=(j,b)=>k>=j?b:"";switch(n){
case 1:return A(7,i=>G(56+74*i,(Math.min(i,6-i)<k?99:149),O(0,0,32,Math.min(i,6-i)<k?gold:ink)+T(0,8,i+47)))+A(k,i=>P('M'+(56+74*i)+' 65 Q278 '+(-26+27*i)+' '+(500-74*i)+' 65','none'))+note(275,226,done?'100 + 100 + 100 + 50':k+' × 100')
case 2:{let d=[5,4,2][v]||2;return note(274,46,'3,748 ✦')+A(d,i=>G(274+(i-(d-1)/2)*95,157,P('M-44 0L-36 35H36L44 0Z')+T(0,-13,v<0?'?':Math.floor(3748/d))+T(0,26,'✦')))+A(3748%d,i=>pulse(T(219+49*i,230,'✦')))+T(274,269,v<0?'Choose trays':'Remainder '+3748%d)}
case 34:return '<g opacity=".87">'+study11(17,169,141,279)+study11(18,356,141,279)+'</g>'+T(132,146,'12')+T(403,146,'18')+A(k,i=>note(268,91+i*54,['2','3','6'][i]))+on(3,T(269,272,'0 = 6 × 0'))

case 94:return L(81,154,451,154,cream,14)+A(4,i=>G(133+i*86,154,L(0,-88,0,88,'#ffba6b',16)+on(i+1,L(-41,0,41,0,jade,18)+(i%2?L(0,-20,0,20,'#ffba6b',16):''))))
case 95:return A(2,i=>G(91,78+122*i,study11(59,172,0,363)+L(0,0,345,0)+A((i?2:3)+1,j=>L(j*(i?172:115),-24,j*(i?172:115),24,cream,6))+on(i+1,T(171,68,i?'2 × 15 cm':'3 × 10 cm'))))
case 99:return G(172,231,L(0,0,0,-138,jade,6)+A(7,i=>G(0,-17*i,'<g transform="rotate('+(i%2?-53:53)+')">'+L(0,0,0,-60,jade)+A(5,j=>arc((j%2?1:-1)*7,-12*j,9,14,jade))+'</g>')))+on(1,O(361,141,58))+on(2,L(361,81,361,202,ink,9)+A(4,i=>arc(361,141,14+i*10,55,'none','#956323'))+T(361,241,'Dry fruit'))
case 100:return L(132,245,375,55,jade,9)+on(1,arc(251,152,146,112))+on(2,A(6,i=>frond(155+38*i,226-i*30,-32)+frond(155+38*i,226-i*30,116)))
case 101:return pot(259,214)+tulsi9(259,183,k)+on(2,arc(259,45,29,43))
case 106:return A(3,i=>G(112+152*i,149,rect(-55,-68,110,139,ink)+on(i+1,rect(-49,-19,98,84,[rose,sea,jade][i])+T(0,26,['< 7','7','> 7'][i].replace('<','&lt;')))+T(0,105,['Lime','Water','Soda'][i])))
case 108:return tree(413,192,.74)+J(90,399,181,146)+on(1,L(61,242,262,242,cream,11))+on(2,L(262,242,460,242,cream,11))+G(108+95*k,203,arc(0,0,32,32,ink)+O(0,0,9)+L(-18,-7,-18,-59,sea,17)+O(-18,-84,16)+L(-19,-19,33,-19)+L(33,-19,46,12))
case 109:return J(42,240,142,224)+on(1,arc(225,157,51,43,'#887164')+O(267,128,30,'#887164')+arc(270,81,11,35,'#887164')+arc(244,85,11,35,'#887164')+O(281,123,4,ink))+on(2,flower(354,172,91))
case 111:return rect(52,142,418,112,'#73391f')+P('M191 151Q105 85 206 23Q255 106 191 151Z',jade)+L(191,151,206,44)+A(4,i=>arc(133+i*38,183+i%2*14,33,22,k?'#ed8618':'#ae5e1c'))+on(2,bowl(380,177)+arc(380,172,63,18,gold))
case 113:return L(214,239,214,65,jade,8)+frond(214,90,-59)+frond(214,103,51)+A(10,i=>O(214+9*(i%2),104+i*13,k?12:6,jade))+on(2,A(9,i=>arc(346+22*(i%3),136+23*Math.floor(i/3),10,11,ink)))
case 116:return tree(154,215)+on(1,tree(370,215))+on(2,A(2,i=>arc(154+216*i,120,91,83)))+on(3,T(154,259,'Season 1')+T(370,259,'Season 2'))
case 119:return A(2,i=>G(i?305:64,85,A(4+4*i,j=>rect(j%(2+i*2)*41,Math.floor(j/(2+i*2))*41,39,39,i<k?sea:ink))+rain(38+41*i,-47,6+6*i)+on(i+1,A(i+1,j=>study11(57,41+82*j,205-90,78))+T(41+i*41,176,i?'2 cups':'1 cup'))))
case 120:return rect(59,158,412,80,'#783c1e')+(done?A(6,i=>frond(104+i*57,190,-17)+frond(104+i*57,190,39)):on(1,grass(75,194,16)))+T(264,265,k?done?'Pulses':'Rice':'Same plot')
case 121:return L(55,246,459,246)+A(2,i=>G(139+201*i,243,scale9(0,0,1+i*.52,O(-18,-104,18)+L(-18,-83,-18,-48,sea,19)+L(-18,-48,27,-48,cream,13)+L(27,-48,27,0,cream,12)+on(i+1,rect(-58,-40,71,40,gold)))))
case 122:return rays(261,61)+tree(144,207,.78)+hut(383,201)+on(1,T(266,142,'Noon'))+on(2,arc(145,226,89,17,ink)+arc(383,226,59,17,ink))
case 123:return book(259,152,k?'Memory':'?',done?'Evidence?':'?')+rect(112,174,110,13,gold)+A(10,i=>L(117+i*11,178,117+i*11,208))

case 13:return R(0,156,138,158)+R(0,358,138,158)+on(1,L(208,139,308,139))+on(2,note(254,244,'?'))
case 125:return scale9(123,105,.76,wader(0,0,4))+scale9(413,105,.76,wader(0,0,4))+L(159,54,453,54)+turtle(263,k?85:216)+on(2,arc(263,85,56,47))
case 126:return water(221)+tree(425,192,.82)+croc9(156+84*k,208)+monkey9(156+84*k,154,'#9b4e1d')+on(1,O(390,94,18,rose))
case 129:return globe(267,151,85)+on(1,O(251,103,8)+L(249,101,176,59)+note(119,53,'Karnal'))+on(2,arc(267,151,209,119)+G(447,94,P('M-37 14L-13 -8L-7 -41L3 -8L34 11L6 7L0 22L-12 22L-15 8Z',cream)))
case 131:return water(205)+A(4,i=>R(30,88+108*i,157,86))+P('M286 148L293 106L318 145Z',rose)+on(1,arc(304,149,52,56))+on(2,note(307,63,'Different fin'))
case 134:return book(250,158,k?'a + b':'?',done?'3 + 4 = 7':'?')+R(6,448,206,87)
case 135:return A(2,i=>G(132+85*i,231,A(4+i,j=>rect(-12,-30*j,24,28,jade))+frond(0,-91-30*i,-49)+frond(0,-91-30*i,39)))+on(1,L(74,85,74,251))+on(2,arc(372,154,72,72,ink)+A(3,i=>L(338+i*32,129,355+i*32,171,rose)+L(355+i*32,129,338+i*32,171,sea)))
case 136:return book(258,140,'Page A','Page B')+on(1,A(4,i=>arc(108+i*30,181,13,12,'none',cream)+L(306+i*31,196,325+i*31,171,cream)))+on(2,T(161,254,'A')+T(353,254,'B'))
case 143:return paper(115,155,'Tamil')+on(1,A(3,i=>rect(209+i*11,81+i*9,89,118,cream)))+on(2,hut(419,198)+L(328,145,375,145))
case 153:return tree(127,199)+tree(389,164,.8)+on(1,hut(231,205))+on(2,track(238,206,5))
case 162:return loom(k)+on(1,A(3,i=>rect(367,106+i*27,81,26,i%2?sea:rose)))+on(2,person9(358,227)+person9(421,227,rose))
case 166:return rect(65,46,k?381:191,201,ink)+hut(160,192)+on(1,person9(363,161))+on(2,note(355,77,'Tell me more'))
case 171:return rect(67,51,302,176)+A(7,i=>L(93,78+i*18,189+i%3*56,78+i*18,i<4?jade:gold,6))+on(1,note(421,109,'Pass ✓'))+on(2,paper(422,208,'Guide'))
case 173:return L(260,54,260,245,rose)+on(1,person9(147,142)+note(148,228,'Odia'))+on(2,person9(371,142)+note(371,228,'Odia')+L(183,139,331,139))
case 174:return book(248,151,'Album',done?'Private':'?')+on(1,note(165,185,'Ask'))+on(2,rect(264,82,157,140,'#732945')+R(7,344,150,90))
case 175:return person9(123,156)+person9(411,156)+on(1,L(259,45,259,242,rose,9))+on(2,paper(256,146,'Poem'))
case 156:return water(191)+boat(245,185)+on(1,person9(110,135)+L(72,155,162,113))+on(2,A(3,i=>person9(197+i*50,124,i%2?rose:jade)))

case 10:return rect(48,162,420,80,'url(#earth11)')+water(220)+A(3,i=>G(113+i*140,0,L(0,165,0,k?96:58)+O(0,k?96:58,14,done?ink:gold)+on(2,arc(0,84,24,12,ink))+turtle(-10,171+12*k)))
case 63:return tree(105,241)+tree(419,241)+on(1,tree(262,240,.84))+on(2,A(17,i=>rect(104+19*i,119+18*Math.sin(Math.PI*i/16),18,23,'#aa6435',4))+L(112,115,421,115,gold,3))+monkey9(124+k*130,78)
case 65:return peak(399,213,155)+water(206)+on(1,L(142,186,403,111,jade,18))+G(done?373:161,done?89:157,arc(-6,-1,63,39,'#9293ab')+A(4,i=>rect(i*24-49,13,16,32,'#616686',5))+P('M-21 -35Q-4 -12 -19 32L17 30Q46 -8 24 -43Z','#757c9d')+P('M27 -39L21 -56L40 -42Q51 -23 80 -19L92 4Q75 22 34 9Z','#8c91aa')+P('M65 -18Q84 -25 88 -46L85 -12Z',cream)+O(51,-19,4,ink))
case 66:return grass(55,252,17)+wader(168+73*k,done?116:177,5)+(done?pulse(arc(296,119,172,93)):L(75,56,456,144,rose,6))
case 67:return rays(done?442:256,done?147:49)+rect(63,157,382,92,'#bf7f3d')+arc(199,203,120,35,ink)+G(k===1?199:314,k===1?200:131,arc(-2,0,53,18,jade)+P('M-44 7L-112 -10L-80 -15L-82 -23L-42 -8Z',jade)+A(2,i=>L(-23+i*50,-4,-37+i*62,21,jade,9))+O(44,-4,15,jade)+O(47,-7,3,ink))+rect(80,48,20,94,ink)+rect(80,done?113:58,20,done?29:84,done?sea:rose)
case 69:return A(3,i=>G(113+142*i,201-38*i,wader(0,0,i)+on(i+1,arc(0,-12,68,91))))
case 70:return water(k?208:163)+G(245,141,wader(0,0,3))+on(2,wave(A(6,i=>O(289+i*17,198,5))))
case 71:return tree(123,242)+G(185+k*86,107,bird(0,0,ink)+P('M29 -19Q65 -42 91 -7L31 -9Z',gold)+arc(52,-23,21,9,'#f1ab32'))+O(k?363:259,done?226:113,12,rose)+on(2,tree(370,239,.53))
case 72:return grass(50,256,18)+A(3,i=>flight9(113+150*i,89+i*47,i)+on(i+1,arc(113+150*i,89+i*47,73,56)))
case 75:return rect(44,60,438,195,'#405c60',25)+G(169,157,wave(P('M-99 1L-129 -23L-120 9L-135 25L-93 13Q-36 -35 -12 -30L-2 -48L10 -31Q53 -36 69 -9L123 -1L67 1Q40 15 15 14L-12 38L-9 11Q-39 2 -99 1Z','#7ba4ba')+O(52,-12,3,ink)))+R(32,435,146,87)+A(k*3,i=>pulse(arc(306+i*17,154,8,24+i*7,'none',i<3?cream:'#65ffdf')))
case 76:return water(229)+arc(146,154,100,65,'#d39841')+on(1,seeds(111,141,6,3,cream,25))+croc9(337,205,true)+on(2,arc(149,154,122,84))
case 82:return cloud(144,73)+P('M150 87L127 126H142L121 161L170 110H152L168 87Z',gold)+hut(358,229)+(k?'':P('M205 69L239 94L202 138L175 95Z',rose))+A(3,i=>G((done?332:k?204:81)+i*(done?25:44),211,O(0,-31,9)+L(0,-20,0,5)+L(-9,16,0,5)+L(9,16,0,5)))
case 83:return water(196)+hill(396,236,102)+rays(237,68)+on(1,A(3,i=>wave(L(343+30*i,168,343+i*30,97,rose,6))))+on(2,cloud(367,75))+on(3,P('M75 142H253V121L298 149L253 177V158H75Z',sea)+rain(366,125,7))
case 91:return peak(272,254,142)+G([132,176,350,401][k],[159,78,74,157][k],A(5,i=>G(-Math.abs(i-2)*48,(i-2)*27,bird(0,0,cream)+L(13,-17,19,-9,ink,3)+L(19,-19,24,-12,ink,3))))
case 92:return book(259,154,'Then','Today')+scale9(159,184,.66,wader(0,0,0))+on(1,arc(159,170,66,59))+on(2,T(355,260,'No sighting'))
case 93:return G(133,98,bird(0,0,'#64412f')+arc(20,-6,15,16,cream)+O(30,-24,13,'#cf8765')+P('M39 -28L53 -22L48 -13Z',ink))+on(1,beast(258,171,'#b58145'))+on(2,rect(391,103,50,85,cream)+rect(388,90,56,16,rose)+rect(391,124,50,30,jade))

case 188:return A(3,i=>G(105+163*i,154,arc(0,-19,74,88,i<k?'#14565a':ink)+scale9(0,-20,.72,[pot(0,0),candle(0,0),grass(-49,30,5)][i])+T(0,101,i<k?['Tamil Nadu','Punjab','Assam'][i]:['South','North','East'][i])))
case 190:return G(248,163,(done?wave:groupStill)(L(0,-50,0,4,cream,18)+O(0,-75,23)+L(-54,-41,54,-41))+A(2,i=>L(0,4,(i?1:-1)*(k?69:16),72,cream,15))+L(-116,79,116,79)+on(2,L(-158,-19,-69,-19,sea,9)))
case 196:return done?stars(92,69,6)+L(417,149,107,149)+P('M72 149L115 131V169Z',gold)+T(118,208,'West')+T(408,208,'East')+person9(266,221):G(256,155,'<g transform="rotate('+k*37+')">'+globe(0,0,94)+O(0,-81,13)+'</g>')+on(1,T(418,165,'East →'))
case 207:return arc(132,166,82,52,sea)+A(5,i=>O(91+i*21,155-i%2*29,25))+on(1,arc(361,158,98,62,jade)+A(3,i=>rect(294+i*45,124,42,63,'#c78037')))+on(2,T(257,258,'Winter and beyond'))
case 208:return wheel(268,143,94,24,k*12)+G(268,143,k===1?rays(0,0):study11(54,0,0,78))+note(268,264,['Midnight','Noon','24 hours'][k])
case 209:return A(4,i=>G(155+i%2*207,89+Math.floor(i/2)*121,rect(-95,-47,190,96,i<k?jade:'#75421f')+T(0,0,['Ingredient','Health claim','Tradition','Flavour'][i])+O(0,27,8)))

case 43:return rect(62,172,395,84,'#684028')+arc(235,176,27,18,gold)+on(1,P('M232 181Q216 205 238 236L225 211Z',cream))+on(2,L(235,171,235,92,jade,9))+on(3,frond(235,99,-53)+frond(235,99,53))+wheel(401,91,46,4,k+1)
case 47:return pot(261,215)+tulsi9(261,194,k)+rays(100,93)+A(2+k*3,i=>L(138,62+i*10,187,79+i*12,gold,3))
case 48:return A(3,i=>G(119+i*151,0,study11([62,60,61][i],0,208,83)+T(0,261,['Floor','Grass','Rug'][i])+'<g class="'+(done?'bounce9':'')+'" style="--lift:-'+[93,52,12][i]+'px">'+study11(63,0,k===2?168:56+(!k?i*39:0),43)+'</g>'))
case 49:return study11(55,265,192,81)+G(265,153,'<g transform="rotate('+(k===1?-12:0)+')">'+L(-185,0,207,0,cream,9)+A(5,i=>O(40+i*40,0,8))+on(1,rect(-61,-49,42,44,sea))+on(2,P('M192 -75H208V-43H223L200 -14L177 -43H192Z',gold))+'</g>')+T(364,258,'1    2    3    4    5')
case 57:return A(3,i=>G(104+155*i,144,arc(0,0,69,74,i<k?'#226471':ink)+(i===0?P('M-44 -8L-20 -45H20L45 -8L27 31H-24Z',sea)+L(-42,-8,43,-8):i===1?rect(-58,-13,116,29,sea)+rect(-19,-32,38,62,gold)+arc(0,-31,32,10):P('M-25 -23H25L35 17H-35Z',gold)+L(-29,12,-49,42)+L(29,12,49,42)+L(0,-23,0,-48))+T(0,108,[1975,2008,2023][i])))
case 58:return globe(71,148,34)+A(3,i=>rect(116+i*82,135,78,26,k>=2?gold:ink))+on(1,O(113,101,12,cream))+on(2,rays(373,148))+on(3,T(436,224,'Far beyond →'))
case 59:return A(3,i=>G(108+i*152,152,(i===0?beast(-10,0,cream)+P('M35 -28L30 -58L52 -32Z',gold):i===1?A(7,j=>frond(-10,8,-100+j*24,sea))+bird(0,8,jade):P('M-62 39Q58 51 21 -11Q-15 -59 24 -66Q62 -64 37 -18Q87 62 -62 39Z',jade)+O(24,-54,4,ink))+on(i+1,arc(0,0,73,83))+T(0,111,['Cow','Peacock','Cobra'][i])))
case 61:return A(2,j=>G(141+240*j,100,A(6,i=>L(-65,i*13,65,i*13,(i+(k&&j&&i%3?1:0))%2?rose:sea,9))+bird(0,done?113:101,k&&j?cream:gold)))+on(2,rays(264,70))
case 50:return A(2,i=>G(148+227*i,147,rect(-98,72,196,22,i?sea:'#a9534d')+T(0,126,i?'Polished floor':'Rug')+'<g class="'+(i===0&&(k||v===0)?'tumble9':i&&k?'spin9':'')+'">'+J(32,0,0,152)+'</g>'+on(2,i?pulse(arc(0,0,90,67)):'')))

}}

const materials9=inside=>Array.from(new Set(Array.from(inside.matchAll(/url\(#inlay(\d)([a-fA-F0-9]{6})\)/g),m=>m[1]+m[2]))).map(key=>{let i=+key[0];if(i<4)return '<pattern id="inlay'+key+'" width="1" height="1" viewBox="'+(35+[3,1,0,2][i]*313.5)+' 36 243 243" preserveAspectRatio="xMidYMid slice"><image href="art/inlay-'+i+'.webp" x="'+Math.floor(35+[3,1,0,2][i]*313.5)+'" y="36" width="244" height="243"/><rect width="1254" height="1254" fill="#'+key.slice(1)+'" opacity=".48"/></pattern>';return '<pattern id="inlay'+key+'" width="1" height="1" viewBox="'+(71+i%4*313.5)+' '+(i<4?389:700)+' 169 164" preserveAspectRatio="xMidYMid slice"><image href="art/inlay-'+i+'.webp" x="'+Math.floor(71+i%4*313.5)+'" y="700" width="170" height="164"/><rect width="1254" height="1254" fill="#'+key.slice(1)+'" opacity=".56"/></pattern>'}).join('')
function enamel9(c){
 if(/^#[a-f0-9]{8}$/i.test(c))return c
 if(c==='url(#current11)'||c==='url(#earth11)')return c
 if(c==='none'||c==='transparent'||!c)return c
 let i=c===gold?0:c===jade?1:c===sea||c===ink?2:c===rose?3:c===cream?5:4
 if(/^#[a-f0-9]{6}$/i.test(c)&&c!==cream&&c!==rose){
 let [r,g,b]=c.slice(1).match(/../g).map(v=>parseInt(v,16))
 i=b>r&&b>=g?2:g>r?1:b>174?5:g>146?0:b>g?3:4
 }
 return 'url(#inlay'+i+(solid[c]||(/^#[a-f0-9]{6}$/i.test(c)?c:'#af6025')).slice(1)+')'
}
function gallery9(n,k,v,m){
 if(n===103)return J(k===m?84:85,244,149,195+23*k)+A(k*5,i=>pulse(arc(148+i*41%197,122+i*17%48,5,5,'none',ink)))
 if(n===121)return A(2,i=>G(147+i*209,153,J(89,0,0,108+i*64)+T(0,104,i?'Adult':'Child')+(k>i?arc(0,0,96,97):'')))
 if(n===185)return J(74,345,138,215)+J(76,133,153,138)+(k?A(9,i=>rect(273+16*i,63,18,157,rose,6)):J(76,345,151,93))+(k===2?note(133,245,'1'):'')

 if(n===38)return J(83,218,135,227)+G(393,146,rect(-54,-69,108,138,ink)+A(k===2?13:4,i=>L(-47+i*(k===2?8:31),-64,-47+i*(k===2?8:31),62,cream,2))+A(4,i=>leaf(-32+i*21,k===1?95:-71+i%2*13,28)))+A(k*3,i=>pulse(J(78,177+i*14,225+15*(i%2),28)))
 if(n===39)return J(k===3?84:85,259,149,192+k*25)+(k<3?A(k*6,i=>pulse(arc(198+i*41%126,117+i*17%37,7,7,'none',ink))):'')

const done=k===m,on=(i,b)=>k>=i?b:''
switch(n){
case 12:return grass(66,231,k?16:2)+on(2,R(28,174,143,159))+on(3,J(52,369,158,177))
case 43:return rect(62,190,395,66,'#684028')+J(28,245,166-k*9,98+k*49)+on(1,J(78,391,87,70))
case 57:case 59:return A(3,i=>G(108+i*152,145,on(i+1,pulse(arc(0,0,73,85)))+(n===57?study11(32+i,0,0,139):J([54,59,55][i],0,0,137))+T(0,111,(n===57?(k>i?[1975,2008,2023]:['?','?','?']):['Cow','Peacock','Cobra'])[i])))
case 64:return tree(97,248)+rect(240,40,68,215,'#414557')+on(1,rect(179,141,207,74,jade))+J(62,414,180,152)+J(53,120+125*k,146,158)
case 65:return peak(399,213,155)+water(206)+on(1,L(142,186,403,111,jade,18))+J(5,done?373:161,done?105:157,166)
case 67:return rays(done?442:256,done?147:49)+rect(63,157,382,92,'#bf7f3d')+arc(199,203,120,35,ink)+J(6,k===1?199:314,k===1?200:131,146)
case 71:return tree(123,242)+wave(J(12,185+k*86,107,157))+O(k?363:259,done?226:113,12,rose)+on(2,J(28,401,208,84))
case 75:return wave(J(0,161,151,248))+R(32,435,146,87)+A(k*3,i=>pulse(arc(296+i*17,154,8,24+i*7,'none',i<3?cream:'#65ffdf')))
case 91:return peak(272,254,142)+G([132,176,350,401][k],[159,78,74,157][k],A(5,i=>wave(J(15,-Math.abs(i-2)*46,(i-2)*29,82))))
case 92:return book(259,154,'Then','Today')+J(14,176,89,91)+on(1,arc(176,89,52,54))+on(2,T(355,260,'No sighting'))
case 93:return J(51,133,98,156)+on(1,J(54,271,176,138))+on(2,rect(393,98,50,90,cream)+rect(398,81,40,17,rose)+L(377,193,461,75,rose,7))
case 99:return J(17,173,151,198+30*k)+on(2,J(29,379,156,152))
case 100:return J(18,220,152,174+36*k)+on(2,J(18,408,146,116))
case 111:case 112:case 113:case 114:case 115:return J([20,21,19,23,22][n-111],202,148,195+k*31)+on(1,arc(203,150,128,131))+on(2,note(397,166,['Turmeric','Rhizome','Pepper','Clove','Bark'][n-111]))
case 129:return globe(267,151,85)+on(1,L(249,101,176,59)+note(119,53,'Karnal'))+on(2,arc(267,151,209,119)+J(94,437,84,121))
case 135:return J(26,182,144,238)+on(1,L(74,85,74,251))+on(2,J(95,379,145,166))
}}

const boxes10=[[1, 1, 311, 311], [314, 1, 312, 311], [628, 1, 311, 311], [941, 1, 312, 311], [1, 314, 311, 312], [314, 314, 312, 312], [628, 314, 311, 312], [941, 314, 312, 312], [1, 628, 311, 311], [314, 628, 312, 311], [628, 628, 311, 311], [941, 628, 312, 311], [1, 941, 311, 312], [314, 941, 312, 312], [628, 941, 311, 312], [941, 941, 312, 312], [1, 1, 310, 311], [313, 1, 313, 311], [628, 1, 311, 311], [941, 1, 312, 311], [1, 314, 311, 307], [314, 314, 312, 307], [628, 314, 311, 307], [941, 314, 312, 307], [1, 623, 311, 316], [314, 623, 312, 316], [628, 623, 311, 316], [941, 623, 312, 316], [1, 941, 311, 312], [314, 941, 312, 312], [628, 941, 311, 312], [941, 941, 312, 312], [1, 1, 311, 311], [314, 1, 312, 311], [628, 1, 311, 311], [941, 1, 312, 311], [1, 314, 311, 312], [314, 314, 312, 312], [628, 314, 311, 312], [941, 314, 312, 312], [1, 628, 311, 311], [314, 628, 312, 311], [628, 628, 311, 311], [941, 628, 312, 311], [1, 941, 311, 312], [314, 941, 312, 312], [628, 941, 311, 312], [941, 941, 312, 312], [1, 1, 311, 311], [314, 1, 312, 311], [628, 1, 311, 311], [941, 1, 312, 311], [1, 314, 311, 312], [314, 314, 312, 312], [628, 314, 311, 312], [941, 314, 312, 312], [1, 628, 311, 303], [314, 628, 312, 303], [628, 628, 311, 303], [941, 628, 312, 303], [1, 933, 311, 320], [314, 933, 312, 320], [628, 933, 311, 320], [941, 933, 312, 320], [1, 1, 311, 311], [314, 1, 312, 311], [628, 1, 311, 311], [941, 1, 312, 311], [1, 314, 311, 287], [314, 314, 312, 287], [628, 314, 311, 287], [941, 314, 312, 287], [1, 603, 311, 303], [314, 603, 312, 303], [628, 603, 311, 303], [941, 603, 312, 303], [1, 908, 311, 345], [314, 908, 312, 345], [628, 908, 311, 345], [941, 908, 312, 345], [1, 1, 282, 292], [532, 1, 207, 292], [740, 1, 223, 292], [966, 1, 286, 292], [1, 299, 311, 303], [314, 299, 312, 303], [628, 299, 311, 303], [941, 299, 312, 303], [1, 604, 320, 297], [323, 604, 304, 297], [629, 604, 311, 297], [942, 604, 311, 297], [1, 903, 311, 350], [314, 903, 272, 350], [588, 903, 327, 350], [917, 903, 336, 350], [1, 1, 311, 311], [314, 1, 312, 311], [628, 1, 311, 311], [941, 1, 312, 311], [1, 314, 311, 312], [314, 314, 312, 312], [628, 314, 311, 312], [941, 314, 312, 312], [1, 628, 311, 311], [314, 628, 312, 311], [628, 628, 311, 311], [941, 628, 312, 311], [1, 941, 311, 312], [314, 941, 312, 312], [628, 941, 311, 312], [941, 941, 312, 312], [1, 1, 625, 625], [628, 1, 625, 625], [1, 628, 625, 625], [628, 628, 625, 625]]
function F(n,x,y,size){
 const box=boxes10[n],unit=size/Math.max(box[2],box[3]),w=unit*box[2],h=unit*box[3]
 return '<svg x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" viewBox="'+boxes10[n].join(' ')+'" overflow="hidden"><image filter="url(#cutout)" href="art/folio'+Math.floor(n/16)+'-'+n%16+'.webp" x="'+Math.floor(box[0])+'" y="'+Math.floor(box[1])+'" width="'+(Math.ceil(box[0]+box[2])-Math.floor(box[0]))+'" height="'+(Math.ceil(box[1]+box[3])-Math.floor(box[1]))+'"/></svg>'
}
// The paired scene keeps the interactive geometry and its drag coordinates in register.
const subjects10={8:85,9:86,14:58,15:59,16:60,21:-47,22:-63,24:-37,33:76,35:77,41:103,44:107,46:-63,49:100,52:9,54:8,55:87,58:97,61:106,68:-57,76:-2,77:108,85:-26,86:18,87:38,89:111,94:-48,95:75,102:-84,110:-57,116:63,117:106,119:110,120:-26,122:93,124:91,187:81,189:82,191:84,193:83,194:85,195:86,196:86,197:42,198:87,199:93,201:89,202:78,204:90,205:91,206:90,207:92,208:93,209:94,210:95,211:95}
function subject10(n){if([46,87,110].includes(n))return null;return n>=128&&n<=184?n-128:subjects10[n]}
const small12=()=>typeof matchMedia==='function'&&matchMedia('(max-width:519px)').matches
function model(n,k,v,m){
 const fresh=revise14(n,k,m);if(fresh)return fresh;const id=subject10(n)
 const body=diagram10(n,k,v,m)
 if(id==null||small12())return body
 const hero=id<0?J:F

 const piece=hero(id<0?-id-1:id,470,114,192)
 return '<g class="plate10">'+scale9(4,42,.714,body)+'</g><g class="study10">'+piece+'</g>'
}
function point8(n,k){
 const p=rawPoint10(n,k)
 return p&&!small12()&&subject10(n)!=null?[4+p[0]*.714,42+p[1]*.714]:p
}
function diagram10(n,k,v,m){
 const on=(j,b)=>k>=j?b:''
 switch(n){
 case 43:return study11(36+k,253,141,266)
 case 45:return study11(44,121,148,192)+(k?study11(k===3?47:46,373,166,202):'')+on(2,wave(study11(45,257,64,81)))
 case 104:return rays(96,69)+study11(40+k,258,150,207-k*29)+(k===1?wave(drop(391,66)):'')
 case 105:return study11(k===2?43:49,251,145,252)+(!k?drop(382,121):'')
 case 64:return tree(115,225,.86)+J(62,412,162,155)+on(1,study11(8,270,175,202))+J(53,121+123*k,119,133)
 case 65:return study11(9,376,137,223)+water(214)+on(1,study11(8,202,164,190))+J(5,k===m?356:119,k===m?95:150,138)
 case 67:return rays(k===m?424:134,k===m?141:66)+(k===1?study11(7,265,146,275)+arc(263,167,105,47):study11(2,265,166,275)+J(6,k?351:239,151,141))
 case 78:return study11(11,255,141,277)+on(1,wave(J(78,92,99,95)))+on(2,wave(J(78,424,117,99)))
 case 79:return study11(6,244,143,263)+water([211,146,227][k]||193)
 case 80:return study11(6,221,137,249)+on(1,water(207))+on(2,arc(219,190,102,39))+on(3,J(28,414,152,133))
 case 81:return F(109,253,145,304)+boat(146+61*k,163)+on(1,arc(251,149,137,89))
 case 90:return k===0?'<defs><pattern id="rock12" width="1" height="1" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"><image href="art/rock.webp" width="400" height="240"/></pattern></defs>'+A(7,i=>'<path fill="url(#rock12)" d="M'+(96+i*46)+' '+(70+i*37%23)+'l23-12 23 12V240H'+(96+i*46)+'Z"/><path fill-opacity=".5" d="M'+(96+i*46)+' '+(70+i*37%23)+'l23-12 23 12V240H'+(96+i*46)+'Z" fill="'+['#565166','#48445a','#615b70'][i%3]+'" stroke="#8c8599" stroke-width="2"/>'):F(111,246,131,252)+on(2,note(247,262,'Carved rock'))
 case 108:return tree(399,174,.79)+study11(29,398,178,144)+on(1,L(61,242,262,242,cream,11))+on(2,L(262,242,460,242,cream,11))+study11(28,91+88*k,177,124)
 }

 switch(n){
 case 190:return L(92,267,429,267,gold,9)+(k===2?wave(F(114,259,148,247)):F(k?113:112,259,148,247))+(k===2?L(66,140,128,140,sea,8):'')
 case 192:return rect(67,179,400,44,'#654797')+F(115,263,126,319)+(k?note(247,44,'Still'):'')+(k>1?T(411,65,'Asleep?'):'')
 case 62:return F(105,144,144,203)+F(104,371,144,207)+(k?arc(144,144,105,109):'')+(k>1?arc(371,144,106,109):'')
 case 13:return R(0,154,134,176)+R(0,363,134,176)+(k?L(218,136,297,136):'')+(k>1?note(254,251,'?'):'')
 case 16:return R(22,145,139,205)+J(45,365,151,175)+(k?L(52,239,242,239):'')+(k>1?L(290,239,443,239)+note(237,43,'Earlier → later'):'')
 case 125:return J(14,108,117,140)+J(14,405,117,140)+(k?F(62,251,143,207):L(145,98,353,98)+J(7,253,218,112))+(k>1?pulse(arc(254,144,107,108)):'')
 case 126:return F(63,415,115,175)+water(221)+croc9(151+78*k,206)+monkey9(151+78*k,149,'#9b4e1d')+(k?O(390,94,18,rose):'')
 case 127:return F(61,170,150,221)+(k?R(28,371,156,147):'')+(k>1?arc(253,150,219,124):'')
 case 185:return J(76,154,150,158)+(k?F(83,369,135,201):J(74,369,135,202)+'<g opacity=".75">'+J(76,369,132,58)+'</g>')+(k===2?note(143,257,'1'):'')
 }
 return original10(n,k,v,m)
}

function study11(n,x,y,size){
 const space=n>=32&&n<36,i=space?n-32:n%16,cols=space?2:4,unit=1254/cols
 const box=n>=52?[[1,1,311,311],[314,1,312,311],[628,1,311,311],[941,1,312,311],[1,314,311,312],[314,314,312,312],[628,314,311,312],[941,314,312,312],[1,628,311,310],[314,628,312,310],[628,628,311,310],[941,628,312,310],[1,940,311,313],[314,940,312,313],[628,940,311,313],[941,940,312,313]][n-52]:n>=36?[[1,1,311,311],[314,1,312,311],[628,1,311,311],[941,1,312,311],[1,314,311,312],[314,314,312,312],[628,314,311,312],[941,314,312,312],[1,628,311,311],[314,628,312,311],[628,628,311,311],[941,628,312,311],[1,941,311,312],[314,941,312,312],[628,941,311,312],[941,941,312,312]][n-36]:space?[i%cols*unit+2,Math.floor(i/cols)*unit+2,unit-4,unit-4]:[[1,1,311,311],[314,1,312,311],[628,1,311,311],[941,1,312,311],[1,314,311,295],[314,314,311,295],[627,314,312,295],[941,314,312,295],[1,611,311,300],[314,611,312,300],[628,611,311,300],[941,611,312,300],[1,913,311,340],[314,913,312,340],[628,913,311,340],[941,913,312,340],[1,1,311,311],[314,1,312,311],[628,1,311,311],[941,1,312,311],[1,314,311,312],[314,314,312,312],[628,314,311,312],[941,314,312,312],[1,628,311,284],[314,628,312,284],[628,628,311,284],[941,628,312,284],[1,914,311,339],[314,914,312,339],[628,914,311,339],[941,914,312,339]][n],u=size/Math.max(box[2],box[3]),w=u*box[2],h=u*box[3]
 return '<svg class="jewel" x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" viewBox="'+box.join(' ')+'" overflow="hidden"><image filter="url(#cutout)" href="art/study-'+n+'.webp" x="'+Math.floor(box[0])+'" y="'+Math.floor(box[1])+'" width="'+(Math.ceil(box[0]+box[2])-Math.floor(box[0]))+'" height="'+(Math.ceil(box[1]+box[3])-Math.floor(box[1]))+'"/></svg>'
}

const guides12={
 ganita:['Aryabhata','',14],vigyan:['Priya','1a7f6b5564',13],prakriti:['Arjun','e649ea24c7',15],
 itihas:['Anant','9a571a5682',12],parampara:['Kaveri','4efb21f88d',0],ghar:['Nani','cf2e28851d',13]
}
function focus12(world,n,k,v,seq){
 const [x,y]=point8(n,k)||[265,140]
 const [a,b]=[Math.max(48,Math.min(540,x)),Math.max(48,Math.min(244,y))]
 const direction=seq.slice(k+1).includes(v)?'later':seq.slice(0,k).includes(v)?'earlier':'retry'
 const token=study11(52+guides12[world][2],0,0,64)
 const response={
 ganita:()=>G(0,0,token+A(2,j=>G(j?31:-31,0,'<g class="sum12">'+F(68,0,0,21)+'</g>'))),
 vigyan:()=>token+'<g class="beam12">'+L(-28,14,0,0,cream,3)+L(0,0,31,-20,sea,4)+'</g>',
 prakriti:()=>token+'<g class="drift12">'+study11(67,23,-17,30)+'</g>',
 itihas:()=>study11(26,0,0,89)+'<g class="write12">'+study11(64,10,-6,46)+'</g>',
 parampara:()=>token+A(3,j=>G(0,0,'<g class="beat12" style="animation-delay:'+j*90+'ms">'+arc(0,0,19+j*6,19+j*6,'none',cream)+'</g>')),
 ghar:()=>token+'<g class="look12">'+study11(66,-12,9,26)+'</g>'
 }
 return G(a,b,'<g class="trace12 '+direction+' '+world+'">'+response[world]()+'</g>')
}
function mentor12(root,x){
 const [name,id]=guides12[x.world]
 const clue=root.querySelector('#clue')
 const face='<span aria-hidden="true" class="face12" style="background-image:url('+(id?'art/face-'+id:'art/face-aryabhata')+'.webp'+')"></span>'
 function update(text){clue.innerHTML=face+'<span>'+name+' · '+text+'</span>'}
 update('Show clue')
 return {name,face,update}
}
function plate14(id,x,y,w){
 return '<image href="art/ka14-ico'+id+'.webp" filter="url(#cutout)" x="'+(x-w/2)+'" y="'+(y-w/2)+'" width="'+w+'" height="'+w+'"/>'
}
function revise14(n,k,m){
 const done=k===m,p=plate14
 switch(n){
 case 23:return p(k?11:7,266,133,222)+(done?T(268,279,'Seeds inside the pod'):'')
 case 46:return p(1,258,140,252)+(k?water(210):'')+(done?A(6,i=>L(154+i*43,212,154+i*43,173-i%2*13,jade,7)):'')
 case 64:return tree(79,222,.75)+water(226)+(k?study11(8,284,158,175):'')+p(3,143+117*k,153,145)
 case 87:return book(266,149,k?'Today':'?',done?'30 years':'?')+(k?rays(69,83):'')+(done?cloud(493,72):'')
 case 92:return book(264,126,'Then','Today')+J(14,184,170,68)+(k?arc(184,170,44,43):'')+(done?T(350,256,'No sighting'):'')
 case 100:return k?p(done?10:9,256,145,235):p(9,183,148,181)+p(25,368,148,115)
 case 103:return done?p(34,246,144,220):A(2,j=>G(144+j*222,173,study11(43,0,14,130)+A(j?10:3,i=>p(36,-42+i%4*29,-48-Math.floor(i/4)*26,30))+(k&&!j?arc(0,0,90,96):'')))
 case 110:return A(3,i=>p(4,107+i*(k?135:160),done?105:211,96))+G(60,done?54:160,A(10,i=>L(i*43,0,i*43,84,cream,2))+A(5,i=>L(0,i*21,387,i*21,cream,2)))
 case 115:return p(done?12:8,256,141,k?232:166)+(k===1?T(256,274,'Inner bark'):'')
 case 126:return water(220)+croc9(138+70*k,206)+(done?p(5,400,110,207):tree(422,198,.83)+monkey9(138+70*k,150,'#9b4e1d'))
 case 137:return p(2,166,done?98:171,190)+(k?paper(362,153,'Data'):'')
 case 185:return k?p(18,220,142,189)+F(83,401,139,149)+(done?T(220,267,'1'):''):p(6,254,148,270)
 }
}
const tiles14={9:[16,50,17],10:[69,18,18],11:[19,15,20],12:[21,23,22],14:[76,24,26],15:[14,25,76],17:[27,18,18],21:[28,76,29],23:[11,7,31],38:[32,33],39:[36,35],41:[37,38,38],43:[40,41,39],44:[43,39,40],46:[1,55,48,50],47:[6,43,42],63:[47,10,43],64:[49,3,50],65:[47,55,44],66:[43,45,19],67:[46,18,64],68:[66,47,6],70:[32,50,51],71:[40,54,44],76:[74,48,74],78:[50,50,51],96:[60,29,13],97:[6,6,42],98:[41,41,12],99:[59,41,8],100:[72,41,9],101:[71,41,7],102:[55,62],103:[34,36],104:[63,50,54],105:[60,61,61],107:[56,43,57],108:[47,25,55],110:[4,4,26],125:[76,9,26],126:[5,9,50],128:[66,66,13],129:[65,64,78],130:[28,75,72],131:[76,79,53],132:[66,76,77],185:[6,42,18],186:[68,66,68],189:[66,18,64],190:[74,60,61],192:[67,26],193:[78,78,77]}
function badge14(n,i,text){
 const id=tiles14[n]?.[i]
 if(id==null)return ''
 const count=n===17&&!i?4:1
 return '<svg class="sigil" viewBox="0 0 72 54" aria-hidden="true">'+A(count,j=>plate14(id,count===1?36:11+j*16,27,count===1?51:17))+'</svg>'
}
function tone14(root,n,young){
 const sets={20:[294,330,262],51:young?[392,262]:[196,330,392],191:[392,330,196],203:[370,277],205:[880,440,330]}
 let ctx
 if(!sets[n]||!window.AudioContext)return ()=>{}
 const btn=document.createElement('button')
 btn.type='button';btn.textContent='Notes off';btn.setAttribute('aria-pressed','false')
 root.querySelector('#read').before(btn)
 btn.onclick=()=>{if(ctx){ctx.close();ctx=null}else{ctx=new AudioContext();ctx.resume()}btn.textContent=ctx?'Notes on':'Notes off';btn.setAttribute('aria-pressed',String(!!ctx))}
 addEventListener('pagehide',()=>{ctx?.close();ctx=null},{once:true})
 return i=>{if(!ctx||document.hidden)return
 const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime
 o.frequency.value=sets[n][i];g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.055,now+.024);g.gain.exponentialRampToValueAtTime(.0001,now+.52)
 o.connect(g).connect(ctx.destination);o.start(now);o.stop(now+.55)}
}
function consequence14(n,k,v,o,seq){
 const p=plate14,stage=(body)=>'<g class="attempt14">'+body+'</g>',star=(x,y)=>p(13,x,y,60)
 const pick=(id,x=260,y=142)=>p(id,x,y,148)
 switch(n){
 case 1:return stage(T(255,70,(47+k)+' + '+o[v]+' = '+(47+k+Number(o[v])))+L(84,154,423,154+10*(47+k+Number(o[v])-100))+star(120,118)+star(388,118+10*(47+k+Number(o[v])-100)))
 case 2:return stage(T(260,90,'3748 ÷ '+o[v])+T(260,208,3748%+o[v]+' left over')+A(3748%+o[v],i=>star(182+78*i,142)))
 case 4:return stage(A(k?10:0,i=>p(13,87+85*(i%5),73+70*Math.floor(i/5),65))+T(257,235,(k?80:0)+' '+o[v]))
 case 5:return stage(A(k+1,i=>p((i===k?v:seq[i])?60:50,103+146*i,140,119))+T(257,251,'Check the sample order'))
 case 9:return stage(p(16,137,140,154)+(v===2?p(17,353,126,151):'')+p(53,370,227,64))
 case 10:return stage(p(48,278,177,234)+p(18,115,k?157:70,v===1?62:99)+L(130,k?169:96,350,225,cream,5))
 case 11:case 12:return stage(A(k+1,i=>p(tiles14[n][i===k?v:seq[i]],104+150*i,144,133))+T(249,254,n===12?'Who eats what?':'Which visitor feeds here?'))
 case 13:return stage(p(3,134,130,137)+p(v===1?53:3,338,130,137)+T(248,243,'What can we prove?'))
 case 14:return stage(p(55,201,143,172)+p(v===0?76:26,395,136,100)+T(228,262,k?'Who can hear it?':'No marks remain'))
 case 15:return stage(p(25,246,150,201)+T(405,98,'?'))
 case 16:return stage(A(3,i=>p(78,103+145*i,158,75+(v===2?i:2-i)*37))+T(231,260,'Compare the stone'))
 case 17:return stage(A(16,i=>p(18,102+i%8*48,88+Math.floor(i/8)*78,i<4*k?46:24))+T(267,245,k*4+' beats'))
 case 19:return stage(A(12,i=>p(13,270+104*Math.sin(i*Math.PI/6),143-104*Math.cos(i*Math.PI/6),i===+o[v]-1?65:26))+T(270,158,o[v]))
 case 20:return stage(A(k+1,i=>{let j=i===k?v:seq[i];return R([9,11,8][j],105+i*151,190-[1,2,0][j]*53,109)}))
 case 21:return stage(p(28,163,141,155)+(v===0?p(42,183,146,168):p(29,380,142,136)))
 case 22:return stage(p(51,261,143,201)+T(124,68,k?'1':'?')+T(405,68,'?'))
 case 23:return stage(p(7,171,145,174)+p(v===2?31:7,373,143,110))
 case 24:return stage(p(76,253,140,197)+(k?rays(144,91):'')+T(379,161,'?'))
 case 64:return stage(p(3,122,159,152)+p(49,275,145,140)+p(50,426,164,134))
 case 103:return stage(p(34,251,129,217)+A(v===2?15:3,i=>O(174+i%5*37,103+Math.floor(i/5)*28,8,ink)))
 }
 const later=seq.slice(k+1).includes(v)
 const current=model(n,k,v,seq.length)
 if(n>=25&&n<=37)return current+G(436,65,'<g class="rebound14">'+study11(52,0,0,96)+T(0,5,o[v])+'</g>')
 const token=tiles14[n]?.[v]
 const where=point8(n,k)||[251,140],x=where[0]<260?407:112
 return current+G(x,155,'<g class="rebound14">'+(token!=null?p(token,0,0,97):study11(52,0,0,85))+T(0,63,later?'Later':seq.slice(0,k).includes(v)?'Already used':'Try again')+'</g>')
}
function sign14(n,i,t){
 const art=(id,w=47)=>plate14(id,36,26,w)
 const glyph=(s)=>'<text x="36" y="35" fill="#ffedba" font-size="23" text-anchor="middle">'+s+'</text>'
 const mark=(s)=>'<svg class="sigil" viewBox="0 0 72 54" aria-hidden="true">'+s+'</svg>'
 if(n===13&&t.includes('🐘'))return mark(plate14(3,18,27,34)+plate14(i===0?3:53,54,27,34))
 if(n===13&&t==='?')return mark(glyph('?'))
 if(n===19)return mark(A(+t,j=>plate14(83,36+21*Math.sin(j*Math.PI/6),27-21*Math.cos(j*Math.PI/6),10)))
 if(n===22)return mark((i!==2?plate14(76,i?36:19,26,34):'')+(i!==1?plate14(76,i?36:53,26,34):'')+glyph(['','1','2'][i]))
 if(n===42||n===106)return mark(glyph((n===42?['‹ 7','= 7','› 7']:['= 7','‹ 7','› 7'])[i]))
 if(n===77)return mark(plate14(48,34,34,36)+glyph(['→','↓','↗'][i]))
 if(n===95)return mark(A([2,3,4][i],j=>plate14(13,12+16*j,26,16)))
 if(n===191)return mark(glyph(['↗','∿∿∿','↘'][i]))
 if(n===10)return mark(art([69,18,18][i],i===1?28:48)+(i===2?glyph('↓'):''))
 if(n===97)return mark(art(i===2?42:6)+(i===2?'':glyph(i?'←':'→')))
 if(n===17&&i)return mark(plate14(18,i===1?14:56,26,29)+glyph(i===1?'1':'16'))
 const mapping={13:[84,79,76],16:[85,86,87],24:[79,89,64],40:[60,88,89],73:[37,89,91],74:[88,91,37],109:[58,92,93],127:[99,76,26],187:[94,95,92],188:[96,97,98],23:[11,7,31],100:[72,41,9]}
 if(mapping[n])return mark(art(mapping[n][i]))
 return ''
}
function ganita14(n,k,v,options){
 const x=options[v],num=Number(x.replace('−','-').replace(',',''))
 switch(n){
 case 25:return k?'A group contains 97 stars. Removing '+Math.abs(num)+' changes 9,700 to '+(9700+num)+'. Subtract one whole group.':'First find 100 groups of 97. Move every digit two places left.'
 case 26:return k?'49 groups is one group fewer than 50. A whole group has 12.':'Five groups of 12 make 60. Ten times that is 50 groups.'
 case 27:return k===0?'Start with the whole 100 by 100 square.':k===1?'Two strips are each 2 × 100. Remove both before fixing the corner.':'The overlapping 2 × 2 corner came off twice. Put it back once.'
 case 28:return k?'A square five units wide has five rows of five, not just one row.':'The large rectangle has 20 rows of 30.'
 case 29:return k?'45 counts beads. Each remaining group needs nine of them.':'Take 90 beads first. How many groups of nine fit in 90?'
 case 30:return k?'Four rows need twice as many as two rows. Double 46.':'The 1 in 14 stands for one ten. Multiply 23 by ten.'
 case 31:return k?'The bill shows 312. Compare its tens digit with the sum.':'Add 30 and 90 first. Carry the extra hundred into the total.'
 case 32:return k?'Try subtracting '+x+' from 7. The gap must be four.':'Take away the extra four, share the remaining six equally, then give the extra four back.'
 case 33:return 'The same jug split into five has bigger pieces than a jug split into six. Count the six marks.'
 case 34:return 12%num||18%num?'Grouping by '+num+' leaves '+12%num+' from 12 and '+18%num+' from 18. Both groups must divide evenly.':'That divides both. Look for the next unused factor in rising order.'
 case 35:return k?'The six red tiles stay put. How many of the 15 are left?':'Five counts the parts. Each part needs three tiles. Red gets two parts.'
 case 36:return 'Pair '+x+' with '+12/num+'. Their sum is '+(num+12/num)+'. Check for seven and place the smaller first.'
 case 37:return k?'Three is a length. The corner has three rows of three.':'Six strips must go on two sides equally. How many on each?'
 }
}

export function task15(n,age){
 const easy={186:['Turn the calendar page. What helps the kite fly?',['Wind','Calendar','Still air'],[1,0],'Wind helps lift the kite. The date cannot lift it.'],187:['Look at the colours. What tells a grown-up what is inside?',['Read labels','Colour','Taste'],[1,0],'Read the labels together. Never taste Holi powder.'],14:['Which message stays on the rock? Then share it with friends.',['Read aloud','Carve stone','Whisper'],[1,0],'Carved words stay on stone. Read them to share them.'],15:['Find the steps. Then choose what people might have done here.',['A ceremony','Brick steps','We know for sure'],[1,0],'We can see the steps. A ceremony is one possible use.'],13:['Find the twin elephant seals. Tap the matching pair, then the question mark.',['🐘 🐘','🐘 🐟','?'],[0,2],'We can match the animals. The writing on these seals is still a mystery.'],51:['Point to the long string, then the short string.',['Short','Long'],[1,0],'A shorter vibrating length can make a higher sound.'],55:['Find two stars, then join them.',['Join','Star'],[1,1,0],'We imagine lines between stars.'],121:['Help the doll sit. Choose flat ground, then a wide seat.',['Wide seat','Flat ground'],[1,0],'A wide seat helps the doll stay steady.']}
 return (age<7&&n!==121&&easy[n])||lab[n]||stories[n]||tasks[n]
}
export function picture15(n,i,t){return sign14(n,i,t)||badge14(n,i,t)||icon9(n,i,t)||''}
