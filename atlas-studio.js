import {tasks} from './atlas-tasks.js'
const line=(x,y,a,b,c='#ffd883',d=5)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+d+'" stroke-linecap="round"/>'
const orb=(x,y,r,c='url(#sun)')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const label=(x,y,v)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'">'+v+'</text>'
const path=(d,c='url(#bronze)')=>'<path d="'+d+'" fill="'+c+'" stroke="#ffdc90" stroke-width="2"/>'
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shell=inside=>'<div class="sky"><svg viewBox="0 0 600 300" aria-hidden="true"><defs><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#52edf2"/><stop offset="1" stop-color="#0e4192"/></linearGradient><radialGradient id="jade"><stop stop-color="#9bedba"/><stop offset="1" stop-color="#096459"/></radialGradient><filter id="cutout" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 4 4 3 0 -0.76"/></filter><radialGradient id="sun" cx=".4" cy=".3" r=".72"><stop stop-color="white"/><stop offset=".4" stop-color="#ffdf74"/><stop offset="1" stop-color="#c25b0e"/></radialGradient><linearGradient id="bronze"><stop stop-color="#6e2916"/><stop offset=".27" stop-color="#ffbd65"/><stop offset=".65" stop-color="#9e3e18"/><stop offset="1" stop-color="#441331"/></linearGradient></defs>'+inside+'</svg><div class="calf"></div></div>'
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
 if(n===43){const on=(i,b)=>k>=i?b:"";return rect(72,168,387,85,'#624236')+O(234,174,18)+on(1,L(234,184,225,232,cream))+on(2,L(234,170,234,84,jade,10))+on(3,leaf(201,90,85)+leaf(270,89,85))}
 if(n===51)return line(75,90,470,90)+line(75,197,290,197)+orb(75,90,14)+orb(75,197,14)+orb(470,90,14)+orb(290,197,14)
 if(n===55)return orb(150,86,18)+orb(403,170,18)+(k===m?line(150,86,403,170):'')
 if(n===49)return line(280,160,280,243)+line(79,155,481,k===1?100:155)+series(k,i=>orb(90+i*380,125,22))
 if(n===73||n===74||n===82||n===84)return orb(117,82,44)+series(4,i=>orb(230+i*38,94-(i%2)*12,43,'#d5e8ff'))+series(7,i=>orb(220+i*26,183+(i%3)*23-18*(n===73?k:m-k),5,'#53cdfb'))
 return ''
}

function model(n,k,v,m){
 const a=[110,270,430]
 const special=custom(n,k,v,m)||picture(n,k,v,m)
 if(special)return special
 if(n===5)return pot(260,155)+line(55,160,240,160,'#64fff3')+line(275,160,515,160,'#64fff3')+(v>=0?line(275,160,515,v?110:92,'#ff94cb',3)+label(390,60,v?'Oil':'Water'):'')+series(k,i=>orb(130+i*58,245,8))
 if(n===6){let b=[25,45,65];return line(125,245,465,245)+line(265,245,265,24,'#babfff',2)+line(75,55,265,245)+b.map((d,i)=>{let x=265+199*Math.sin(d*Math.PI/180),y=245-199*Math.cos(d*Math.PI/180);return (v===i?line(265,245,x,y)+orb(x,y-12,14):'')+path('M'+(x-21)+' '+y+' q21 36 42 0Z')}).join('')}
 if(n===7)return arc(284,140,104,95)+O(180,140,11,ink)+O(284,45,11,ink)+O(388,140,11,ink)+orb(90,140,42)+orb(284,140,38,'#208bb1')+orb([180,284,388][v<0?1:v],v===1||v<0?45:140,20,'#f8e6bc')+label(284,208,'Earth')+orb(502,85,44,v===2?'#fff1c6':'#15172e')+(v===1||v<0?path('M502 41 A44 44 0 0 0 502 129Z','#fff1c6'):'')+label(502,158,'Our view')
 if(n===8)return rays(80+110*v,47+17*(v-2)**2)+line(80,235,480,235)+line(280,230,280,128)+line(280,230,280+(2-v)*86,218,'#8baddb',12)+series(k,i=>orb([452,280,108][i],242,7))
 if(n===38)return (v>=0?'<g class="pour">'+series(6,i=>orb(240+8*(i%2),26+i*12,6,'#f2b567'))+'</g>':'')+path('M140 112 Q265 290 390 112Z','#475072')+series(v===1?21:7,i=>line(155+i*(v===1?11:33),120,265+(i-(v===1?10:3))*4,188,'#cedcf6',2))+series(7,i=>orb(184+i*26,v===0?245:102+i%2*15,8,'#96c77c'))+(v>=0?series(5,i=>orb(254+i%2*20,207+16*i,5)):'')
 if(n===39)return '<ellipse cx="270" cy="160" rx="164" ry="'+(50+k*14)+'" fill="#fff0c9"/>'+series(k*9,i=>orb(145+(i*47)%250,132+i*27%66,5+i%6,'#c69565'))+(k===3?line(107,154,432,154,'#724126',7):'')
 if(n===40)return (k?a.map((x,i)=>pot(x,161)+label(x,252,['Bare','Glazed','Metal'][i])+series(i?0:v===2?9:v===1?2:0,j=>'<g class="mist" style="animation-delay:-'+j/5+'s">'+orb(x-29+9*j,54+j*14%46,4,'#8cf9ff')+'</g>')).join(''):a.map(x=>'<g opacity=".65">'+pot(x,161)+'</g>').join(''))
 if(n===41)return (k?path('M60 118h88v85H60Z','#9ae8ff'):orb(104,164,38,'#319fcc'))+path('M210 115h'+(k>1?112:48)+'v88H210Z','#ffeecc')+line(412,112,412,205,'#bd6130',15)+line(389,112,435,112,'#bd6130',12)
 if(n===42)return a.map((x,i)=>orb(x,152,55,['#c54663','#14786b','#635dbc'][i])+label(x,160,['&lt; 7','7','> 7'][i])+(k>i?label(x,245,['Tamarind','Water','Soda'][i]):'')).join('')
 return bespoke(n,k,v,m)
}
export function play(root,x,finish,replay,age){
 const n=x.n
 const easy={51:['Point to the long string, then the short string.',['Short','Long'],[1,0],'A shorter vibrating length can make a higher sound.'],55:['Find two stars, then join them.',['Join','Star'],[1,1,0],'We imagine lines between stars.'],121:['Help the doll sit. Choose flat ground, then a wide seat.',['Wide seat','Flat ground'],[1,0],'A wide seat helps the doll stay steady.']}
 const [question,options,seq,why]=(age<7&&easy[n])||lab[n]||stories[n]||tasks[n]
 let misses=0,helped=false,start=Date.now()
 const sheet={ganita:'sky',vigyan:n>=38&&n<=42?'memory':'rainbow',itihas:'forest',ghar:'memory',parampara:'river',prakriti:'worlds'}[x.world]
 const slot=x.world==='prakriti'?1:x.world==='itihas'?2+n%2:x.world==='parampara'?1+n%3:n>=38&&n<=42?2:n%4
 root.style.setProperty('--scene','url('+sheet+'.webp)')
 root.style.setProperty('--pos',(slot%2?'100%':'0%')+' '+(slot>1?'100%':'0%'))
 let k=0,v=n===8?1:-1,busy=false
 const order=options.map((_,i)=>i)
 if(replay&&n!==42)order.reverse()
 root.innerHTML='<div id="picture" role="img" aria-label="'+x.title+'"></div><div id="path"></div><p>'+question+'</p>'+(n===8?'<input aria-label="Sun position" type="range" min="0" max="4" value="1">':'')+'<small>Tap a piece or drag it into the picture</small><div class="controls">'+order.map(i=>'<button data-m="'+i+'">'+options[i]+'</button>').join('')+'</div><p id="hint" role="status"></p><div id="reward"><button id="clue">Show clue</button></div>'
 const targets=n===51&&!(age<7)?null:hit8[n]
 const message=root.querySelector('.controls').previousElementSibling
 message.textContent=n===8?'Slide the Sun, then mark the shadow.':n===51&&!targets?'Tap a choice or drag it to the strings.':targets?'Tap the picture or use the buttons below.':'Drag a piece to the glowing star, or tap a button.'
 let wrong=false
 const draw=()=>{
 root.querySelector('#picture').innerHTML=shell(model(n,k,v,seq.length)+marker8(n,k,seq))
 const scene=root.querySelector('#picture')
 scene.setAttribute('aria-label',x.title+' · '+k+' of '+seq.length)
 scene.classList.toggle('misstep',wrong)
 
 root.querySelector('#path').innerHTML=seq.slice(0,k).map(i=>'<span class="rune">'+(n===8?({0:'Morning',2:'Noon',4:'Afternoon'})[i]:options[i])+'</span>').join(' › ')
 }
 const hint=root.querySelector('#hint'),slider=root.querySelector('input')
 if(slider)slider.oninput=()=>{v=+slider.value;slider.setAttribute('aria-valuetext',['Morning · long','Late morning','Noon · shortest','Early afternoon','Afternoon · long'][v]);draw()}
 draw()
 root.querySelector('#clue').onclick=()=>{helped=true;hint.textContent=n===8?'Slide to '+['the left edge','','the middle','','the right edge'][seq[k]]+'.':'Look for “'+options[seq[k]]+'”.'}
 const picture=root.querySelector('#picture')
 const coord=e=>{let a=picture.getBoundingClientRect();return [(e.clientX-a.left)*600/a.width,(e.clientY-a.top)*300/a.height]}
 function nearest(e){
 const [x,y]=coord(e)
 const near=targets?.map(([a,b,i])=>[Math.hypot(x-a,y-b),i]).sort((a,b)=>a[0]-b[0])[0]
 return near&&near[0]<73?near[1]:-1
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
 const hit=v===seq[k]
 wrong=!hit;if(hit)k++;else misses++
 draw()
 hint.textContent=hit?'✦ '+k+' of '+seq.length:(n===6?'Another diya lit up. Compare the two angles.':n===8?'Notice the shadow length. Move the Sun again.':'Try a different move. Your earlier discoveries are safe.')
 if(k===seq.length){
 busy=true
 const result=await finish(why,{misses,helped,seconds:Math.round((Date.now()-start)/1000)})
 if(!result){busy=false;k--;draw();return}
 root.classList.add('won');picture.style.cursor='';picture.style.touchAction='';root.querySelector('.controls').previousElementSibling.remove();root.querySelector('.controls').remove();slider?.remove()
 root.querySelector('#reward').innerHTML=result
 root.querySelector('#reward').scrollIntoView({block:'nearest'})
 }
 }
}
}
export {lab,model,stories,shell,marker8,point8,hit8}

const gold='url(#sun)',jade='url(#jade)',sea='url(#sea)',ink='#091939',rose='#ed6881',cream='#ffedc5'
const L=line,O=orb,P=path,G=group,T=label,R=relic,A=series
const rect=(x,y,w,h,c=ink,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="#ffdb88" stroke-width="2"/>'
const arc=(x,y,w,h,c='none',s='#ffe4a1')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="2"/>'
const fx=(type,b)=>'<g class="fx '+type+'">'+b+'</g>',spin=b=>fx('rotate',b),pulse=b=>fx('spark',b),wave=b=>fx('sway',b)
const rays=(x,y)=>G(x,y,spin(A(12,i=>'<g transform="rotate('+i*30+')">'+L(0,26,0,38,'#ffd788',3)+'</g>'))+O(0,0,23))
const water=(y=196,c=sea)=>P('M38 '+y+' q55 -14 110 0t110 0t110 0t110 0v45H38Z',c)+wave(A(6,i=>L(64+66*i,y+17+6*(i%2),92+i*66,y+17+6*(i%2),'#c1fffa',2)))
const leaf=(x,y,s=77)=>R(16,x,y,s),flower=(x,y,s=83)=>R(19,x,y,s)
const tree=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+P('M-18 0Q-4 -39 -13 -98H13Q4 -30 18 0Z')+arc(-31,-92,42,33,jade)+arc(29,-95,48,38,jade)+arc(0,-126,47,45,jade)+'</g>'
const cloud=(x,y)=>G(x,y,wave(arc(-34,0,35,20,'#b6d4fa')+arc(30,0,40,20,'#d4e6ff')+arc(0,-13,33,29,'#e6f5ff')))
const rain=(x,y,num=12)=>G(x,y,A(num,i=>fx('drip',L(i*23%112-56,i*17%47,i*23%112-59,i*17%47+11,'#87f7ff',4))))
const peak=(x,y,h=126)=>G(x,y,P('M-102 0L0 -'+h+'L101 0Z','#1d5975')+P('M-30 -'+h*.71+'L0 -'+h+'L30 -'+h*.71+'L2 -'+h*.81+'Z',cream))
const bird=(x,y,c=gold)=>G(x,y,wave(P('M-48 10Q-7 2 11 -9Q19 -29 32 -14L50 -7L32 -6Q20 23 -16 15L-45 21Z',c)+P('M10 6Q-12 -30 -42 -20Q-12 17 10 6',jade)+O(23,-13,3,ink)))
const paper=(x,y,text,w=136)=>G(x,y,rect(-w/2,-51,w,102,'#573320')+rect(-w/2+6,-45,w-12,90,'#182749')+L(-w/3,-26,w/3,-26)+L(-w/3,28,w/3,28)+T(0,8,text))
const note=(x,y,t)=>G(x,y,rect(-Math.max(35,t.length*6.5+9),-21,Math.max(70,t.length*13+18),42)+T(0,7,t))
const seeds=(x,y,n,cols,c=gold,d=24)=>G(x,y,A(n,i=>O(d*(i%cols),Math.floor(i/cols)*d,d*.36,c)))
const bars=(arr,k)=>A(arr.length,i=>rect(68+i*132,218-(i<k?arr[i]:9),84,i<k?arr[i]:9,i<k?[gold,jade,sea][i]:ink))
const wheel=(x,y,r,count,k)=>G(x,y,arc(0,0,r,r,'#071b39cc')+A(count,i=>'<g transform="rotate('+i*360/count+')">'+L(0,0,0,-r,'#dfb06b',2)+O(0,-r,10,i<k?gold:ink)+'</g>')+O(0,0,14))
const scale=(k,l,r)=>G(268,166,P('M-40 80L0 -33L40 80Z')+'<g transform="rotate('+(k===1?-10:0)+')">'+L(-155,-35,155,-35)+A(2,i=>G(i?135:-135,-35,L(0,0,-54,76)+L(0,0,54,76)+P('M-58 76Q0 116 58 76Z')+T(0,66,i?(k>1?r:'?'):(k?l:'?'))))+'</g>'+O(0,-35,13))
const stars=(x,y,n)=>G(x,y,A(n,i=>pulse(O((i*83)%310,13+(i*41)%96,6))))
const track=(x,y,n)=>G(x,y,A(n,i=>G(48*i,i%2*25,arc(0,0,10,8,gold)+A(3,j=>O(j*9-9,-11,4)))))
const brick=(x,y,c=gold)=>rect(x,y,67,31,c,3)
const candle=(x,y)=>R(10,x,y,94)
const globe=(x,y,r=65)=>G(x,y,O(0,0,r,sea)+arc(0,0,r*.48,r)+arc(0,0,r,r*.34)+L(-r,0,r,0,'#f3ffc1',2))
function custom(n,k,v,m){return [19,41,44,47,51,55,73,74,82,84,11,12,13,14,15,16].includes(n)?bespoke(n,k,v,m):null}
const turtle=(x,y)=>G(x,y,O(30,0,11,jade)+arc(-5,-17,22,8,jade)+arc(-5,17,22,8,jade)+arc(0,0,29,21,jade)+arc(0,0,15,14,'#6a8b31')+O(34,-2,2,ink))
const grass=(x,y,count)=>G(x,y,A(count,i=>P('M'+i*24+' 0q-12 -32 -7 -50l10 24l12 -28l-5 54Z',jade)))
const boat=(x,y)=>G(x,y,wave(P('M-59 0H59L33 24H-37Z')+L(0,0,0,-82)+P('M5 -78L49 -8H5Z',cream)))
const book=(x,y,left,right)=>G(x,y,rect(-195,-86,195,172,'#753c2a')+rect(0,-86,195,172,'#633035')+A(4,i=>L(-165,20+i*12,-30,20+i*12,'#d3a25a',2)+L(30,20+i*12,165,20+i*12,'#d3a25a',2))+T(-96,-18,left)+T(96,-18,right))
const hut=(x,y)=>G(x,y,rect(-45,-47,90,55,'#b86433')+P('M-57 -46L0 -91L57 -46Z',gold)+rect(-15,-28,30,36))
const beast=(x,y,c)=>G(x,y,A(4,i=>L(-38+i*24,0,-38+i*24,40,c,13))+arc(0,0,53,26,c)+O(47,-19,26,c)+O(54,-22,3,ink)+O(69,-13,7,ink))
const fort=(x,y,count)=>G(x,y,A(count,i=>G(71*i,0,rect(0,-77,71,77,'#a34429')+A(3,j=>rect(j*24,-90,17,19,gold,2))+P('M20 0V-29Q36 -64 51 -29V0Z',ink))))
const mapArt=(k,places)=>P('M113 58L181 32L251 76L319 55L415 101L367 146L420 197L278 230L162 207L78 163Z','#12636d')+A(places.length,i=>{let [a,b]=places[i];return (i&&i<k?L(...places[i-1],a,b):'')+O(a,b,12,i<k?gold:ink)})
const pin=(x,y)=>G(x,y,L(0,0,0,58)+P('M0 0L52 15L0 27Z',rose))
const coin=(x,y,v)=>G(x,y,O(0,0,46)+arc(0,0,36,36,'#a35018')+T(0,7,v))
const paperPair=(k,a,b)=>book(262,155,k?a:'?',k>1?b:'?')
const wall=(x,y,rows)=>G(x,y,A(rows,i=>A(4,j=>brick(67*j+13*(i%2),i*31,'#af5432'))))
const loom=(k)=>A(6,i=>L(117+57*i,52,117+57*i,250,'#ffbe70',11))+A(k,i=>L(88,83+46*i,429,83+46*i,i%2?rose:jade,15)+A(3,j=>L(117+114*j+i%2*57,70+i*46,117+114*j+i%2*57,96+i*46,'#ffbe70',11)))
const windowArt=(k)=>rect(75,49,375,196,'#162b53')+A(2,i=>rect(95+i*189,67,146,161,k>i?sea:'#925030')+L(168+i*189,67,168+i*189,228)+L(95+i*189,140,240+i*189,140))
const month=(x,y,k)=>G(x,y,rect(0,0,169,178)+A(25,i=>rect(10+i%5*30,17+Math.floor(i/5)*30,25,24,k.includes(i)?gold:ink)))
const sound=(x,y,num,w=310)=>G(x,y,A(num,i=>arc(w/num*i,0,w/(2*num),43,'none','#83f9ff')))
const dial=(n,k)=>wheel(258,142,97,n,k)
const sweet=(x,y)=>G(x,y,A(6,i=>O(i%3*43,Math.floor(i/3)*39,22)))
const jar=(x,y,c)=>G(x,y,rect(-43,-48,86,110,c,19)+rect(-39,-62,78,20,gold)+arc(0,7,28,26,ink))
const bowl=(x,y)=>G(x,y,P('M-85 0Q-59 119 59 44L86 0Z')+arc(0,0,84,16,'#965128'))
const twig=(k)=>L(156,245,336,62,'#8db84d',10)+A(k*3,i=>leaf(177+i*27+(i%2?44:-22),210-i*27,77))
const drop=(x,y)=>G(x,y,P('M0 -43Q47 24 0 34Q-47 24 0 -43Z',sea))
const groupStill=s=>s

function bespoke(n,k,v,m){const done=k===m,step=(...a)=>a[k]??a.at(-1),on=(i,s)=>k>=i?s:"",pick=(...a)=>a[v]??"";switch(n){
case 25:return rect(91,56,340,178,k?jade:ink)+A(9,i=>L(125+i*34,57,125+i*34,231,cream,1))+on(2,rect(91,56,340,6,rose,0))+note(264,147,step('99 × 97','100 × 97','9,700 − 97'))
case 26:return G(95,65,A(5,i=>A(10,j=>rect(j*34,i*33,30,29,done&&i===4&&j===9?rose:k?sea:ink)))+note(165,190,step('49 × 12','50 groups','49 groups')))
case 27:return rect(148,39,220,220,k?jade:ink)+on(2,rect(148,39,220,32,rose)+rect(336,39,32,220,rose))+on(3,pulse(rect(336,39,32,32,gold)))+note(238,155,step('98²','100²','−400','9,604'))
case 28:return rect(80,85,282,148,k?sea:ink)+rect(380,85,72,72,done?gold:ink)+note(221,155,k?'600':'20 × 30')+T(415,187,done?'25':'5 × 5')
case 29:return A(15,i=>G(78+86*(i%5),45+76*Math.floor(i/5),seeds(0,0,9,3,i<k*10?gold:'#455376',18)))
case 30:return rect(65,65,261,119,k?sea:ink)+rect(326,65,98,119,k?jade:ink)+rect(65,184,261,49,done?gold:ink)+rect(326,184,98,49,done?rose:ink)+T(196,132,'20 × 10')+T(377,132,'3 × 10')+T(195,218,'20 × 4')+T(375,218,'3 × 4')
case 31:return paper(147,143,'312')+paper(360,143,k?'322':'230 + 92',173)+on(2,L(89,199,202,91,rose,8))
case 32:return scale(k,'7','3 + 4')+note(265,50,'Sum 10 · Gap 4')
case 33:return A(6,i=>rect(175,224-i*33,186,31,i<k?sea:ink,2))+L(162,156,397,156)+T(432,162,'½')
case 34:return arc(200,142,132,98,'#0d7571ad')+arc(335,142,132,98,'#423697ad')+T(132,146,'12')+T(403,146,'18')+A(k,i=>note(268,91+i*54,['2','3','6'][i]))
case 35:return A(15,i=>rect(105+i%5*65,64+Math.floor(i/5)*62,57,55,i<6?k?rose:ink:done?sea:ink))
case 36:return rect(118,53,150,132,sea)+T(191,123,'x²')+A(3,i=>rect(118,185+i*22,150,20,k?jade:ink))+A(4,i=>rect(268+i*28,53,26,132,done?jade:ink))+on(2,seeds(282,196,12,4,gold,23))
case 37:return rect(116,42,158,158,sea)+T(194,127,'x²')+A(3,i=>rect(116,200+i*22,158,20,k?jade:ink)+rect(274+i*22,42,20,158,k?jade:ink))+on(2,seeds(285,212,9,3,gold,22))

case 21:return bowl(257,172)+P(done?'M177 172Q260 -21 336 172':'M177 172Q193 53 245 88M336 172Q320 57 269 69','none')+on(1,leaf(257,79,60))
case 22:return arc(267,168,200,69,sea)+on(1,flower(171,166))+on(2,leaf(331,151,107))+on(3,arc(256,159,151,57))
case 24:return book(263,145,k?'Morning':'?',k>1?'Evening':'?')+drop(162,191)+on(2,drop(357,194))+on(3,L(192,184,317,184))
case 94:return loom(k)
case 95:return L(74,147,449,147)+A(4,i=>L(74+i*125,124,74+i*125,169))+on(1,A(3,i=>T(132+i*125,94,i+1)))+on(2,note(257,217,'30 cm'))
case 96:return G(252,154,(k>1?spin:groupStill)(wheel(0,0,96,12,k*4))+on(1,k===3?pot(0,0):O(0,0,46,'#b65b32')))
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
case 179:return peak(147,214)+peak(326,196)+on(1,hut(225,230))+on(2,R(6,362,112,109))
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
case 74:return peak(348,246,174)+water(218)+cloud(139+k*23,k?76:157)+on(2,cloud(247,90))+on(3,rain(214,111))
case 75:return water(202)+R(30,123,174,114)+R(32,423,159,99)+A(k*3,i=>pulse(arc(173+i*39,165,14,30+i*7,'none',i<3?'#fff6a3':'#5effed')))
case 76:return water(235)+on(1,arc(178,165,93,59,'#ce8849')+seeds(151,153,6,3,cream,25))+turtle(333,218)+on(2,arc(178,165,136,88))
case 77:return rect(48,45,423,193,sea)+arc(150,140,k?46:89,61,jade)+arc(376,138,done?89:46,64,gold)+on(1,seeds(step(0,208,267,299),123,8,3,gold,15))
case 78:return arc(267,169,189,79,k===0?ink:k===1?sea:jade)+on(1,L(61,74,217,151,'#66d0ff',18))+on(2,L(468,76,301,151,'#99ffdc',18))
case 79:return tree(178,214)+tree(354,204,.8)+A(6,i=>L(122+i*50,151,116+i*56,240,'#cc9145',8))+water(step(211,146,227))
case 80:return tree(156,178,.8)+water(186)+A(k?8:1,i=>L(153,149,71+i*29,230,'#dd9956',7))+on(2,arc(358,193,57,19))+on(3,seeds(120,214,21,7,gold,14))
case 81:return arc(270,150,199,114,done?sea:ink)+arc(270,150,140,86,k>1?rose:ink)+arc(270,150,111,62,k?sea:ink)+boat(273,151)
case 82:return cloud(182,84)+on(1,P('M170 90L132 165H163L144 218L220 130H188L208 90Z',gold))+on(2,A(4,i=>arc(271+i*44,144,17,35+i*17)))
case 83:return water(196)+peak(399,229,94)+on(1,rays(409,78))+on(2,wave(P('M300 178V116H286L310 87L334 116H320V178Z',sea)))+on(3,cloud(222,126))
case 84:return peak(320,245,160)+on(1,peak(414,244))+cloud(108+63*k,191-62*k)+on(2,rain(213,107))
case 85:return rect(41,183,411,59,'#884b29')+on(1,cloud(161,65)+rain(165,94,7)+grass(76,203,6))+on(2,rays(384,70)+grass(277,208,7))
case 86:return cloud(129,82)+rain(118,105)+peak(371,229)+on(1,G(142,160,P('M-69 0Q0 -98 69 0Z',rose)+L(0,0,0,63)))+on(2,P('M310 149L335 118L363 145L393 119L423 152L401 218H330Z',jade))
case 87:return book(266,151,k?'Today':'?',done?'30 years':'?')+on(1,rays(166,79))+on(2,cloud(356,78))
case 88:return rect(50+k*37,194,142,55,sea)+rect(335-k*37,194,142,55,jade)+on(2,peak(263,199,152))
case 89:return L(62,238,460,238)+A(Math.ceil(k/2),i=>rect(84,175-i*63,350,57,k>2*i+1?'#635481':rose))+on(1,peak(263,174-63*(k>2),73))
case 90:return peak(256,228,182)+on(1,rect(108,80,299,154,'#614363'))+on(2,rect(174,122,153,115)+A(3,i=>L(149+105*i,117,149+105*i,233,'#dfaa6b',10)))
case 91:return peak(275,241,151)+bird(step(89,146,377,452),step(162,61,60,184),cream)
case 92:return book(259,153,k?'Old record':'?',done?'No sighting':'?')+bird(161,79,cream)
case 93:return bird(110,99)+on(1,beast(258,169,'#a17245'))+on(2,rect(393,98,50,90,cream)+rect(398,81,40,17,rose)+L(377,193,461,75,rose,7))

case 185:return rect(269,57,172,165,sea)+candle(149,153)+(k?rect(265,54,180,176,'#623153'):candle(355,153))+on(2,note(150,243,'1'))
case 186:return month(46,57,[k?13:2])+G(347,done?90:175,wave(P('M0 -49L41 0L0 56L-41 0Z',rose)+L(-41,0,41,0)+L(0,-49,0,56)+L(0,56,-21,90)))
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
case 197:return O(255,155,88,cream)+arc(255,155,191,111)+on(1,pulse(R(18,431,117,71)))+on(2,rect(225,56,60,43,sea))
case 198:return dial(27,k?27:0)+note(259,143,done?'13⅓°':k?'360°':'?')
case 199:return month(57,65,k?[14]:[])+month(285,65,done?[14]:[])+on(2,L(203,154,428,154))
case 200:return windowArt(k)+wave(flower(98+141*k,129,91))
case 201:return R(11,110,145,128)+A(k?done?2:6:0,i=>pulse(arc(195+i*39,144,13,39+i*10)))+on(2,A(5,i=>rect(323+i*28,52,28,190,rose)))
case 202:return P('M256 33L130 227H382Z','#254679')+on(1,O(256,33,11)+O(130,227,11)+O(382,227,11))+on(2,T(142,126,'a')+T(369,126,'a'))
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

case 45:return A(4,i=>G(90+i*40,229,L(0,0,10,-140,'#9ddd82')+seeds(10,-145,6,2,k?jade:gold,12)))+P('M296 160H469Q383 296 296 160')+on(1,seeds(334,135,18,6,k===1?gold:cream,17))+on(3,rain(382,55,6))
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
case 60:return G(111,155,wave(P('M-53 23Q-34 7 -31 -34Q0 -86 31 -34Q34 7 53 23Z')+O(0,30,10)))+on(1,arc(110,150,73,85))+on(2,A(6,i=>pulse(arc(202+i*39,147,13,27+i*10))))+arc(445,147,24,78,done?gold:ink)
case 61:return A(7,i=>G(116,60+27*i,L(0,0,99,0,i%2?rose:sea,11)+L(216,0,315,0,k?(i%3?rose:sea):ink,11)))+on(2,rays(281,140))
case 62:return arc(151,149,84,78,k?jade:ink)+O(158,146,27,sea)+rect(274,64,182,172,k===2?gold:ink)+rect(286,76,158,148,k?jade:ink)+O(367,142,26,sea)+on(2,A(4,i=>leaf(308+i*37,197,34)))
case 41:return (k?rect(67,112,85,83,sea):O(108,154,43,sea))+rect(202,107,k>1?117:48,99,cream)+L(412,113,412,204,'#ae482a',18)+L(390,112,434,112,'#ae482a',12)+on(3,pulse(note(407,68,'Rust stays')))
case 44:return tree(169,241,1.12)+L(162,120,422,120,'#ac7743',14)+A(3,i=>L(282+58*i,120,282+58*i,step(138,190,239,239),'#c89041',done?19:6))+L(68,244,470,244,'#5ee6a3',6)
case 47:return pot(270,218)+leaf(266,129,123)+on(1,rays(118,87))+on(2,A(5,i=>pulse(L(162,70+i*12,235,98+i*15,gold,4))))+on(2,leaf(344,144,97))
case 51:return A(2,i=>G(83,99+i*92,L(0,0,i?218:395,0)+O(0,0,15)+O(i?218:395,0,15)+on(i+1,wave(A(i?8:4,j=>arc(j*(i?26:96)+15,0,i?13:45,12))))))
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
exhibit(175,'Explore Partition through Amrita Pritam’s writing. Find the border first, then the expression of grief.','Map|Poem|Count words only','A map shows a line. A poem can convey loss.')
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
function point8(n,k){const val=places8[n].split(' ')[k];return val?[+val.slice(0,3),+val.slice(3)]:null}
function marker8(n,k,seq){
 const p=point8(n,k)
 if(!p||k>=seq.length||[1,6,7,8,20,42,51,69,97,200,203].includes(n))return ''
 return G(...p,pulse(arc(0,0,31,31,'none','#ffe5aa')+arc(0,0,35,35,'none','#a9ffe5'))+P('M0 -13Q2 -2 12 0Q2 2 0 13Q-2 2 -12 0Q-2 -2 0 -13Z',gold))
}
const hit8={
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
