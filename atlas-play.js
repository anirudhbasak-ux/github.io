import {tasks} from './atlas-tasks.js'
const line=(x,y,a,b,c='#ffd883',d=5)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+d+'" stroke-linecap="round"/>'
const orb=(x,y,r,c='url(#sun)')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const label=(x,y,v)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'">'+v+'</text>'
const path=(d,c='url(#bronze)')=>'<path d="'+d+'" fill="'+c+'" stroke="#ffdc90" stroke-width="2"/>'
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shell=inside=>'<div class="sky"><svg viewBox="0 0 600 300" aria-hidden="true"><defs><filter id="cutout" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 4 4 3 0 -0.76"/></filter><radialGradient id="sun" cx=".4" cy=".3" r=".72"><stop stop-color="white"/><stop offset=".4" stop-color="#ffdf74"/><stop offset="1" stop-color="#c25b0e"/></radialGradient><linearGradient id="bronze"><stop stop-color="#6e2916"/><stop offset=".27" stop-color="#ffbd65"/><stop offset=".65" stop-color="#9e3e18"/><stop offset="1" stop-color="#441331"/></linearGradient></defs>'+inside+'</svg><div class="calf"></div></div>'
const pot=(x,y)=>'<g transform="translate('+x+' '+y+')">'+path('M-32 -40 Q-15 -30 -44 -4 Q-65 30 -28 52 Q0 62 28 52 Q65 30 44 -4 Q15 -30 32 -40Z')+path('M-34 -40Q0 -52 34 -40 Q0 -30 -34 -40','#281128')+path('M-48 9Q0 26 48 9L47 20Q0 36 -47 20Z','#087f86')+series(7,i=>orb(i*13-39,21-0.005*(i*13-39)**2,3))+'</g>'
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
function relic(n,x,y,size){
 const i=n%16
 return '<svg x="'+(x-size/2)+'" y="'+(y-size/2)+'" width="'+size+'" height="'+size+'" viewBox="'+(i%4*313.5+3)+' '+(Math.floor(i/4)*313.5+3)+' 307.5 307.5" overflow="hidden"><image filter="url(#cutout)" href="gems'+Math.floor(n/16)+'.webp" width="1254" height="1254"/></svg>'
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
 if(n===18)return group(265,148,'<g style="transform:rotate('+(45*k+(v===0?30:v===2?60:0))+'deg);transition:transform .4s">'+series(8,i=>'<ellipse transform="rotate('+45*i+')" cy="-65" rx="23" ry="59" fill="url(#bronze)" stroke="#ffdf77" stroke-width="2"/>')+orb(0,0,27)+'</g>')
 if(n===19)return series(12,i=>{let a=i*Math.PI/6;return label(270+124*Math.sin(a),155-111*Math.cos(a),i+1)})+relic(11,270,146,130)+orb(270+(k===2?-62:0),k===2?71:55,7)
 if(n===20)return series(3,i=>relic(i===2?11:8+i,110+153*i,174-i*36,k>i?145:88)+label(110+153*i,257,['Sa','Re','Ga'][i]))
 if(n===23)return relic(24,241,135,194)+series(k*3,i=>orb(158+33*i,255,8,'#cf9456'))
 if(n===43||n===44||n===47)return pot(240,217)+line(240,180,240,180-k*39,'#82d694',9)+series(k,i=>relic(16,240+(i%2?35:-35),148-i*40,88))
 if(n===51)return line(75,90,470,90)+line(75,197,290,197)+orb(75,90,14)+orb(75,197,14)+orb(470,90,14)+orb(290,197,14)
 if(n===55)return orb(150,86,18)+orb(403,170,18)+(k===m?line(150,86,403,170):'')
 if(n===49)return line(280,160,280,243)+line(79,155,481,k===1?100:155)+series(k,i=>orb(90+i*380,125,22))
 if(n===73||n===74||n===82||n===84)return orb(117,82,44)+series(4,i=>orb(230+i*38,94-(i%2)*12,43,'#d5e8ff'))+series(7,i=>orb(220+i*26,183+(i%3)*23-18*(n===73?k:m-k),5,'#53cdfb'))
 return ''
}

function model(n,k,v,m){
 const a=[110,270,430]
 const special=picture(n,k,v,m)
 if(special)return special
 if(n===5)return pot(260,155)+line(55,160,240,160,'#64fff3')+line(275,160,515,160,'#64fff3')+(v>=0?line(275,160,515,v?110:92,'#ff94cb',3)+label(390,60,v?'Oil':'Water'):'')+series(k,i=>orb(130+i*58,245,8))
 if(n===6){let b=[25,45,65];return line(125,245,465,245)+line(265,245,265,24,'#babfff',2)+line(75,55,265,245)+b.map((d,i)=>{let x=265+199*Math.sin(d*Math.PI/180),y=245-199*Math.cos(d*Math.PI/180);return (v===i?line(265,245,x,y)+orb(x,y-12,14):'')+path('M'+(x-21)+' '+y+' q21 36 42 0Z')}).join('')}
 if(n===7)return orb(90,140,42)+orb(284,140,38,'#208bb1')+orb([180,284,388][v<0?1:v],v===1||v<0?45:140,20,'#f8e6bc')+label(284,208,'Earth')+orb(502,85,44,v===2?'#fff1c6':'#15172e')+(v===1||v<0?path('M502 41 A44 44 0 0 0 502 129Z','#fff1c6'):'')+label(502,158,'Our view')
 if(n===8)return orb(80+110*v,47+17*(v-2)**2,29)+line(80,235,480,235)+line(280,230,280,128)+line(280,230,280+(2-v)*86,218,'#8baddb',12)+series(k,i=>orb([452,280,108][i],242,7))
 if(n===38)return (v>=0?'<g class="pour">'+series(6,i=>orb(240+8*(i%2),26+i*12,6,'#f2b567'))+'</g>':'')+path('M140 112 Q265 290 390 112Z','#475072')+series(v===1?21:7,i=>line(155+i*(v===1?11:33),120,265+(i-(v===1?10:3))*4,188,'#cedcf6',2))+series(7,i=>orb(184+i*26,v===0?245:102+i%2*15,8,'#96c77c'))+(v>=0?series(5,i=>orb(254+i%2*20,207+16*i,5)):'')
 if(n===39)return '<ellipse cx="270" cy="160" rx="164" ry="'+(50+k*14)+'" fill="#fff0c9"/>'+series(k*9,i=>orb(145+(i*47)%250,132+i*27%66,5+i%6,'#c69565'))+(k===3?line(107,154,432,154,'#724126',7):'')
 if(n===40)return (k?a.map((x,i)=>pot(x,161)+label(x,252,['Bare','Glazed','Metal'][i])+series(i?0:v===2?9:v===1?2:0,j=>'<g class="mist" style="animation-delay:-'+j/5+'s">'+orb(x-29+9*j,54+j*14%46,4,'#8cf9ff')+'</g>')).join(''):a.map(x=>'<g opacity=".65">'+pot(x,161)+'</g>').join(''))
 if(n===41)return (k?path('M60 118h88v85H60Z','#9ae8ff'):orb(104,164,38,'#319fcc'))+path('M210 115h'+(k>1?112:48)+'v88H210Z','#ffeecc')+line(412,112,412,205,'#bd6130',15)+line(389,112,435,112,'#bd6130',12)
 if(n===42)return a.map((x,i)=>orb(x,152,55,['#c54663','#14786b','#635dbc'][i])+label(x,160,['< 7','7','> 7'][i])+(k>i?label(x,245,['Tamarind','Water','Soda'][i]):'')).join('')
 const art={ganita:[18,17,6],vigyan:[23,6,13],prakriti:[16,28,12,19],parampara:[8,9,11,10],itihas:[0,1,23,33],ghar:[7,24,4,10]}[document.body.dataset.world]
 return relic(art[n%art.length],268,130,184)+series(m,i=>{let x=268+(i-(m-1)/2)*80;return (i?line(x-80,250,x,250,'#d2b179',2):'')+orb(x,250,i<k?15:11,i<k?'url(#sun)':'#536e91')})
}
export function play(root,x,finish,replay,age){
 const n=x.n
 const easy={51:['Point to the long string, then the short string.',['Short','Long'],[1,0],'A shorter vibrating length can make a higher sound.'],55:['Find two stars, then join them.',['Join','Star'],[1,1,0],'We imagine lines between stars.'],121:['Help the doll sit. Choose flat ground, then a wide seat.',['Wide seat','Flat ground'],[1,0],'A wide seat helps the doll stay steady.']}
 const [question,options,seq,why]=(age<7&&easy[n])||lab[n]||tasks[n]
 let misses=0,helped=false,start=Date.now()
 const sheet={ganita:'sky',vigyan:n>=38&&n<=42?'memory':'rainbow',itihas:'forest',ghar:'memory',parampara:'river',prakriti:'worlds'}[x.world]
 const slot=x.world==='prakriti'?1:x.world==='itihas'?2+n%2:x.world==='parampara'?1+n%3:n>=38&&n<=42?2:n%4
 root.style.setProperty('--scene','url('+sheet+'.webp)')
 root.style.setProperty('--pos',(slot%2?'100%':'0%')+' '+(slot>1?'100%':'0%'))
 let k=0,v=n===8?1:-1,busy=false
 const order=options.map((_,i)=>i)
 if(replay&&n!==42)order.reverse()
 root.innerHTML='<div id="picture" role="img" aria-label="'+x.title+'"></div><div id="path"></div><p>'+question+'</p>'+(n===8?'<input aria-label="Sun position" type="range" min="0" max="4" value="1">':'')+'<small>Tap a piece or drag it into the picture</small><div class="controls">'+order.map(i=>'<button data-m="'+i+'">'+options[i]+'</button>').join('')+'</div><p id="hint" role="status"></p><div id="reward"><button id="clue">Show clue</button></div>'
 const draw=()=>{
 root.querySelector('#picture').innerHTML=shell(model(n,k,v,seq.length))
 root.querySelector('#path').innerHTML=seq.slice(0,k).map(i=>'<span class="rune">'+(n===8?({0:'Morning',2:'Noon',4:'Afternoon'})[i]:options[i])+'</span>').join(' › ')
 }
 const hint=root.querySelector('#hint'),slider=root.querySelector('input')
 if(slider)slider.oninput=()=>{v=+slider.value;slider.setAttribute('aria-valuetext',['Morning · long','Late morning','Noon · shortest','Early afternoon','Afternoon · long'][v]);draw()}
 draw()
 root.querySelector('#clue').onclick=()=>{helped=true;hint.textContent=n===8?'Slide to '+['the left edge','','the middle','','the right edge'][seq[k]]+'.':'Look for “'+options[seq[k]]+'”.'}
 for(const b of root.querySelectorAll('[data-m]')){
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
 b.onpointerup=e=>{suppress=!!ghost;clear();if(suppress&&inside(e))move()}
 b.onclick=e=>{if(!suppress||!e.detail)move();suppress=false}
 async function move(){
 if(busy)return
 v=slider?+slider.value:+b.dataset.m
 const hit=v===seq[k]
 if(hit)k++;else misses++
 draw()
 hint.textContent=hit?'✦ '+k+' of '+seq.length:(n===6?'Another diya lit up. Compare the two angles.':n===8?'Notice the shadow length. Move the Sun again.':'Try a different move. Your earlier discoveries are safe.')
 if(k===seq.length){
 busy=true
 const result=await finish(why,{misses,helped,seconds:Math.round((Date.now()-start)/1000)})
 if(!result){busy=false;k--;return}
 root.classList.add('won');root.querySelector('.controls').previousElementSibling.remove();root.querySelector('.controls').remove();slider?.remove()
 root.querySelector('#reward').innerHTML=result
 root.querySelector('#reward').scrollIntoView({block:'nearest'})
 }
 }
}
}
export {lab}
