// The illuminated pieces use the same saved move indices as the lesson controls.
let chimeEnabled=false,voiceBox;
function strike(k){
 if(!chimeEnabled||!voiceBox)return;
 const c=voiceBox,start=c.currentTime;
 for(const [hz,end,level,len] of (k===0?[[183,74,.14,.32],[367,151,.034,.14]]:[[698,698,.065,.54],[1411,1411,.019,.37],[2012,2012,.009,.21]])){
  const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(hz,start);o.frequency.exponentialRampToValueAtTime(end,start+.095);
  g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(level,start+.009);g.gain.exponentialRampToValueAtTime(.0001,start+len);o.connect(g).connect(c.destination);o.start(start);o.stop(start+len+.01)
 }
}
function soundChoice(){
 if(chimeEnabled){chimeEnabled=false;voiceBox?.suspend?.();return}
 try{voiceBox=voiceBox||new (window.AudioContext||window.webkitAudioContext)();voiceBox.resume().catch(()=>{chimeEnabled=false});chimeEnabled=true}catch{chimeEnabled=false}
}
const badge={vigyan:"1a7f6b5564",prakriti:"e649ea24c7",itihas:"9a571a5682",parampara:"4efb21f88d",ghar:"cf2e28851d"}[document.body.dataset.world];
const hostName={"ganita": "Aryabhata", "vigyan": "Priya", "prakriti": "Arjun", "itihas": "Anant", "parampara": "Kaveri", "ghar": "Nani"}[document.body.dataset.world];
'use strict';
const el=id=>document.getElementById(id),world=document.body.dataset.world,label=world[0].toUpperCase()+world.slice(1);
const play=el('play'),art=el('art'),pause=el('pause'),trail=['Sun','Moon'];
let t,state,locked=false,paused=false;
const fresh=(round=0)=>({stage:0,round,solved:false,hints:0,tries:0,help:false,miss:false,moves:[]});
function load(i){
 try{
 const raw=localStorage.getItem(Lights.key(world,i));if(raw===null)return fresh();
 const x=JSON.parse(raw);
 if(!['round','stage','tries','hints'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0)||x.stage>4||!['solved','help','miss'].every(k=>typeof x[k]==='boolean')||!Array.isArray(x.moves)||x.moves.length>6||!x.moves.every(n=>Number.isInteger(n)&&n>=0&&n<4))return null;
 return x
 }catch{return null}
}
function save(){
 if(document.body.dataset.demo)return
 state.hints=Math.min(4,state.hints);
 if(!locked)try{let k=Lights.key(world,t),v=JSON.stringify(state);localStorage.setItem(k,v);if(localStorage.getItem(k)===v){el('save').textContent=trail[t]+' · Saved in this browser';if(typeof KCloud!=='undefined')KCloud.sync(t,state.solved);return}}catch{}
 el('save').textContent='Session only. Keep this page open. Previous saves have been left alone.'
}
const button=(act,text,attr='')=>'<button data-op="'+act+'" '+attr+'>'+text+'</button>';
const scenes=['A locked peacock chest beneath marigolds','A scrapbook with leaves, a key, a flower and a feather','A kitchen with cardamom, milk, mangoes and mint','A glowing lamp on the windowsill','A beam crosses three golden mirrors','A peacock shadow on the wall','A rainbow touches the mountains','A butterfly leaves its chrysalis','A bee carries pollen from a flower','A heron watches fish in the pool','A horse coin beside an elephant coin','Clay, beads and a ring in an excavation','Stone steps reach a pool of water','A circle of flowers','Golden ankle bells on red cloth','A river filled with lamps'];
const places=['A prism splits sunlight','A spotted fawn by the waterfall','A desert fort and an hourglass','Tabla drums in a courtyard'];
function paint(id,open=false){
 art.classList.toggle('chest',open);
 const sheet=id<0?'worlds':['memory','rainbow','forest','river'][Math.floor(id/4)];
 const pos=id<0?-1-id:id%4;
 art.style.setProperty('--scene','url('+(open?'chest':'art/'+sheet+'-'+pos)+'.webp)');
 art.style.setProperty('--scale',open?'100%':'100.75%');
 art.style.setProperty('--x',pos%2?'100%':'0%');art.style.setProperty('--y',pos>1?'100%':'0%');
 art.setAttribute('aria-label',open?'The chest is open and filled with golden light':id<0?places[pos]:scenes[id]);
 art.innerHTML='';
}
const star='<path d="M0-30Q3-4 24 0Q3 4 0 30Q-3 4-24 0Q-3-4 0-30" fill="#fff9cc"/>'
const prism='<path d="M0-39L-38 27H38Z" fill="url(#ice)" stroke="#fff6c2" stroke-width="3"/><path d="M0-39V9L-38 27M0 9L38 27" stroke="white" fill="none" stroke-width="2"/><path d="M0-39V9L38 27Z" fill="#ac4cff85"/>'
const mirror=bit=>'<circle r="41" fill="#071536" stroke="#f5ba56" stroke-width="3"/><circle r="34" stroke="#fed889" stroke-dasharray="2 5" fill="none"/><rect transform="rotate('+(bit?-45:45)+')" x="-39" y="-7" width="78" height="14" rx="6" fill="url(#ice)" stroke="#fff8c5" stroke-width="3"/>'
const at=(x,y,shape,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+shape+'</g>'
const spark=(x,y)=>at(x,y,'<circle r="46" fill="url(#aura)"/>'+star)
const array=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const fan=(x,y,end,r)=>colors.map((c,i)=>'<path d="M'+x+' '+y+'L'+end+' '+(y-r+i*2*r/7)+'v'+(2*r/7+1)+'Z" fill="'+c+'" opacity=".83"/>').join('')
const ray=points=>'<polyline class="sunRay" points="'+points.join(' ')+'"/><polyline class="thread" points="'+points.join(' ')+'"/>'
const peacock='<g stroke="#ffdf8a" stroke-width="1.3">'+array(13,i=>'<g transform="rotate('+(i*14-84)+')"><path d="M0 0Q-21-49 0-68Q21-49 0 0" fill="url(#plume)"/><ellipse cy="-50" rx="6" ry="10" fill="#0a315a"/><circle cy="-52" r="3" fill="#39ece0"/></g>')+'<path fill="#101031" d="M-29-22Q-48-17-36 6Q-20 27 20 3Q-12 5-18-12L-20-27Q-22-41-36-34L-45-28L-30-28Z"/><path stroke-width="2" d="M-14 11V22M-5 10V22M-26-37L-31-45M-26-37L-23-46"/><circle cx="-29" cy="-32" r="2" fill="white"/></g>'
const defs='<defs><pattern id="current11" width="1" height="1" viewBox="0 0 640 200" preserveAspectRatio="xMidYMid slice"><image href="art/water.webp" width="640" height="200"/></pattern><pattern id="earth11" width="1" height="1" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice"><image href="art/earth.webp" width="400" height="240"/></pattern><pattern id="stone11" width="1" height="1" viewBox="0 0 178 160" preserveAspectRatio="xMidYMid slice"><image href="art/stone.webp" width="178" height="160"/></pattern><linearGradient id="lip11" x2="0" y2="1"><stop stop-color="#ffedaa"/><stop offset=".5" stop-color="#ac581f"/><stop offset="1" stop-color="#ffd68a"/></linearGradient><radialGradient id="blue11" cx=".36" cy=".27" r=".8"><stop stop-color="#498fb8"/><stop offset=".64" stop-color="#153460"/><stop offset="1" stop-color="#070f30"/></radialGradient><filter id="cutout" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 4 4 3 0 -0.76"/></filter><radialGradient id="aura"><stop stop-color="#ffea83"/><stop offset="1" stop-color="#ffa000" stop-opacity="0"/></radialGradient><linearGradient id="ice" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#40eeff"/><stop offset=".6" stop-color="#7569ed"/><stop offset="1" stop-color="#fe95ef"/></linearGradient><linearGradient id="plume" y2="1" x2="0"><stop stop-color="#22dcc0"/><stop offset="1" stop-color="#14145a"/></linearGradient></defs>'
const math=world==='ganita', beat=world==='parampara'
const normal=fresh,blank=(r=0)=>math?{round:r,stage:0,n:0,mask:0,tries:0,hints:0,solved:false,help:false,miss:false}:normal(r)
const read=load
function restore(i){
 if(!math){
 const a=read(i)
 if(a&&!a.solved&&a.stage<4){
 const m=a.moves
 if((world==='prakriti'&&a.stage===0&&m.some((n,k)=>n!==[[0,1,2],[2,1,0],[1,0,2]][a.round%3][k]))||(world==='parampara'&&a.stage===2&&m.some((n,k)=>n!==[[1,0,0],[1,1,0,1],[0,1,0,0]][a.round%3][k])))a.moves=[]
 if((world==='parampara'&&m.some(n=>n>1))||(world==='prakriti'&&a.stage===3&&m.some((n,k)=>n!==k))||(world==='itihas'&&a.stage===3&&m.some((n,k)=>n!==k))||(world==='ghar'&&a.stage===1&&m.some((n,k)=>n!==[2,0,1][k])))a.moves=[]
 }
 return a
}
 try{const s=JSON.parse(localStorage.getItem(Lights.key(world,i))||'null')
 if(!s)return blank()
 return ['round','stage','tries','hints','n','mask'].every(k=>Number.isSafeInteger(s[k])&&s[k]>=0)&&s.n<=[3,0,7,25,0][s.stage]&&s.mask<=511&&(s.stage!==0||s.solved===(s.n===3))&&['miss','help','solved'].every(k=>typeof s[k]==='boolean')?s:null}catch{return null}
}
const intro=math?['The Peacock Observatory','A star cracked into pieces over the lotus pond. Help the golden peacock carry them home to Bindu.']:chapter(world,0)
const portrait=math?'<span class="face arya"></span>':'<span class="face"><img class="guide" src="art/guide-'+badge+'.webp" alt=""></span>'
const guide=world==='itihas'?'Anant, the Archivist':hostName
function backdrop(j){
 art.className=''
 paint(math?0:{prakriti:[-2,7,8,9],itihas:[11,10,12,-3],parampara:[-4,13,14,15],ghar:[0,1,2,3]}[world][j],world==='ghar'&&!j&&state?.solved)
 if(math){j=[0,2,1,3][j];art.style.setProperty('--scene','url(art/sky-'+j+'.webp)');art.style.setProperty('--x',j%2?'100%':'0%');art.style.setProperty('--y',j>1?'100%':'0%')}
 art.className='hall';art.setAttribute('role','group')
}
const ringBase=(r,c='#101639')=>'<circle r="'+r+'" fill="'+c+'" stroke="#ffe395" stroke-width="3"/>'
const ring=(r,c='#101639')=>r>=22&&r<=62&&['#101639','#14395e','#087c80','#117d83','#be772a'].includes(c)?study11(c==='#101639'||c==='#14395e'?16:c==='#be772a'?19:17,0,0,2.26*r):r<22||c==='none'||c.length>7?ringBase(r,c):'<circle r="'+r+'" fill="'+(c==='#101639'||c==='#14395e'?'url(#blue11)':c)+'" stroke="url(#lip11)" stroke-width="5"/><circle r="'+(r-4)+'" fill="url(#stone11)" opacity=".18" stroke="#fff4ba"/>'
const ink=(v,y=11)=>'<text class="glyph" y="'+y+'">'+v+'</text>'
const shine=s=>'<g class="bloom">'+s+'</g>'
const flower=c=>array(8,i=>'<ellipse transform="rotate('+45*i+')" cy="-20" rx="10" ry="21" fill="'+c+'" stroke="#ffdeb0" stroke-width="2"/>')+ring(10,'#ffb834')
const lamp=gem(10,64),leaf=gem(16,84)
const wave='<path d="M-40 0Q-20-17 0 0T40 0" stroke="#64efff" fill="none" stroke-width="7"/>'
const feather=gem(6,90)
const shell=(s)=>ring(44)+s
const titles={ganita:['The leaping star','The counting wheel','The mirror bank','A bridge for Bindu'],prakriti:['A sleeping stream','The moon nursery','The pollen courier','A living pool'],itihas:['Below the sand','The coin witness','Steps into water','The impossible sign'],parampara:['Answer the drums','A missing petal','Untangle the dance','A river of your own'],ghar:['The hidden key','The torn page','A smudged recipe','A story to keep']}
const nudges={ganita:['Count the spaces between 1 and 3.','How many stars does one turn add?','Look straight across the golden line.','Try changing the number of arches.'],prakriti:['Look for rocks in the current.','Watch for wings.','Follow one colour at a time.','Begin with something that grows in sunlight.'],itihas:['Think about what was covered first.','What does the lens show?','Watch the waterline.','Check each sign against the plans.'],parampara:['Watch the rings.','Compare the flowers on both sides.','Start at the end.','Choose your own rhythm.'],ghar:['Search beneath the blossoms.','Look for the tip first.','When the ink runs out, ask.','Try a question that needs more than yes.']}
let note='',timer,playing=false
function puzzle(op=''){
 const s=state,j=s.stage,r=s.round%3,m=s.moves||[],i=Number(op.slice(1)),hit=op.startsWith('p'),x=m.length
 let body='',spots='',tools='',q='',hint='',why='',status='',done=false
 const object=(a,b,g,k,title)=>{body+=at(a,b,k==null?g:'<g data-piece="'+k+'">'+g+'</g>');if(k!=null)spots+=button('p'+k,'','class="touch" style="left:'+a/6+'%;top:'+b/4+'%" aria-label="'+title+'"')}
 const tool=(k,v)=>tools+=button('p'+k,v)
 const wrong=text=>{s.miss=true;s.tries++;note=text}
 const path=(a,b)=>'<path d="'+a+'" stroke="'+b+'" stroke-width="6" fill="none" stroke-linecap="round"/>'
 const row=(items,draw,y=174)=>items.forEach((v,k)=>object(300+(k-(items.length-1)/2)*128,y,draw(v,k),k,v))
 if(math){
 if(j===0){

 const jump=[2,3,2][r],startAt=[1,2,6][r],count=jump*3+1,spacing=464/(count-1)
 q='Hop from '+startAt+' to '+(startAt+jump)+'. Drag the arc or use − and +. Keep the same jump.'
 hint='Count the spaces. Each hop is '+jump+'.'
 let d=s.mask%3+1
 if(hit){if(i===2){if(d===jump)s.n++;else wrong(d>jump?'Splash! You passed the stone.':'Short of the next bright stone.')}else d=Math.max(1,Math.min(3,d+(i?1:-1)));s.mask=d-1}
 const a=68+s.n*jump*spacing
 body+=array(count,k=>at(68+k*spacing,250,ring(30,k%jump?'#14395e':'#087c80')+ink(startAt+k),Math.min(1,spacing/64)))
 if(s.n<3)body+=path('M'+a+' 203q'+d*spacing/2+' -140 '+d*spacing+' 0','#ffdc70')
 object(a,151,'<g class="'+(s.miss?'splash':'bloom')+'">'+gem(17,117)+'</g>',2,'Hop '+d)
 if(s.miss)body+=at(a,285,wave)
 tool(0,'−');tool(2,'Hop '+d);tool(1,'+');done=s.n===3;why='Three jumps of '+jump+' carried the star from '+startAt+' to '+(startAt+3*jump)+'.'
 }else if(j===1){
 const goal=[12,15,18][r],sizes=[4,3,6,5],pick=(s.mask>>5)%4
 let n=s.mask%32,unit=sizes[pick]
 if(hit){if(i===0){if(n+unit>goal)wrong(goal-n<3?'No group fits. Reset and try another grouping.':'That group would overshoot. Try a smaller group.');else n+=unit}else unit=sizes[i-1]
 s.mask=n+32*sizes.indexOf(unit)}
 q='Light exactly '+goal+' stars. Choose a group, then turn the wheel.'
 hint='Try groups of '+[4,5,6][r]+' from the start.'
 object(300,180,gem(18,286)+ring(74,'#031939da')+array(goal,k=>at(104*Math.sin(k*2*Math.PI/goal),104*Math.cos(k*2*Math.PI/goal),k<n?shine(star):ring(10),.64))+ink(n),0,'Turn wheel')
 sizes.forEach((v,k)=>tool(k+1,(v===unit?'✓ ':'')+'+'+v));tool(0,'Turn ✦ +'+unit)
 done=n===goal;why='Your groups made '+goal+' stars. Their reflections point to the lotus pond.'
 }else if(j===2){
 const goal=[21,13,26][r];q='Match the lower stones to their reflections above the water.';hint='Tap beneath each bright stone. Tap again to remove a spare.'
 if(hit)s.mask=(s.mask&31)^(1<<i)
 for(let k=0;k<5;k++){let f=1<<k,a=80+k*110;body+=at(a,94,goal&f?ring(34,'#be772a')+star:ring(12));object(a,246,s.mask&f?shine(ring(36,'#117d83')+star):ring(31),k,'Stone '+(k+1)+(s.mask&f?' lit':' dark')+(goal&f?', star above':', empty above'))}
 body+=ray(['42,170','558,170']);done=(s.mask&31)===goal
 if(done||s.solved)body+=at(300,114,'<g class="flight">'+gem(17,139)+'</g>',.72)+at(300,234,'<g transform="scale(1 -1)" opacity=".6"><g class="flight">'+gem(17,139)+'</g></g>',.72)
 why='Every stone has a twin across the water. The last star rests under the bridge.'
 }else{
 const goal=[12,18,16][r],pairs=Array.from({length:6},(_,k)=>k+1).filter(a=>goal%a===0&&goal/a<=9)
 let a=s.n>=1&&s.n<=6?s.n:1,b=s.mask%9+1,found=(s.mask/9|0)&((1<<pairs.length)-1)
 if(hit){if(i<2)a=Math.max(1,Math.min(6,a+(i?1:-1)));else if(i<4)b=Math.max(1,Math.min(9,b+(i===3?1:-1)));else if(a*b!==goal)wrong(a*b<goal?'The bridge needs more light.':'Too many lamps. Try fewer per arch.');else{found|=1<<pairs.indexOf(a);done=!s.round||found===(1<<pairs.length)-1;note=done?'': 'That works! Swap the groups or try another arch count.'}
 s.n=a;s.mask=b-1+9*found}
 q='Build with '+goal+' lamps.'+(s.round?' Find every arrangement that fits.':'');hint='Try '+pairs.find((p,k)=>!(found>>k&1))+' arches. Share the lamps equally.'
 status=a+(a===1?' arch × ':' arches × ')+b+(b===1?' lamp = ':' lamps = ')+a*b+(s.round?' · Found '+(pairs.filter((p,k)=>found>>k&1).join(', ')||'—')+' of '+pairs.length+' possible arch counts':'')
 for(let k=0;k<a;k++){let w=510/a;body+=at(45+w*k,283,path('M0 0v-72q'+w/2+' -100 '+w+' 0v72','#ffce76')+at(w/2,-126,gem(19,Math.min(w*.46,50)))+array(b,l=>at(w*(.23+.27*(l%3)),197-283+32*(l/3|0),lamp,Math.min(.48,w/245))))}
 ;['− arch','+ arch','− lamp','+ lamp','Send the peacock'].forEach((v,k)=>tool(k,v))
 if(done||s.solved)body+=at(300,83,'<g class="flight">'+gem(17,139)+'</g>')
 why='Your '+a+' groups of '+b+' light the crossing. Bindu catches the golden feather!'
 }
 }
 if(world==='prakriti'){
 const pink=gem(19,101),gold=gem(5,110)
 if(j)body+=at(66,55,leaf)+at(135,55,leaf,.7)+at(210,55,wave)
 if(!j){

 const route=[[0,1,2],[2,1,0],[1,0,2]][r]
 q='Release the water. Follow the blue current from rock to rock.';hint='Lift the rock beside the sparkling water.'
 if(hit){if(i===route[x])m.push(i);else wrong('Dry ground. Where does the water stop?')}
 const pts=route.map((v,k)=>[122+v*174,130+k*78])
 body+='<g class="current">'+ray([[pts[0][0],24],...pts.slice(0,m.length+1)])+'</g>'
 route.forEach((k,l)=>{let [px,py]=pts[l],clear=m.includes(k)
 object(px,py,clear?shine(wave+at(-40,-39,leaf,.54)):gem(32,125)+(l===m.length?at(0,-48,spark(0,0),.64):''),clear?null:k,'Lift rock '+(k+1)+(l===m.length?' by water':''))})
 done=m.length===3;if(done)body+=at(240,289,shine(gem(31,105)))
 why='Water reached the roots. Fresh leaves shelter tiny eggs, and the fawn steps into the light.'
 }else if(j===1){
 q='Turn the moon through a butterfly’s life. Turn back to look again.';hint='Follow egg, caterpillar, chrysalis, butterfly.'
 const goal=[3,1,2][r];let a=m[0]??[0,3,0][r];if(hit&&i<2){a=Math.max(0,Math.min(3,a+(i?1:-1)));s.moves=[a]}
 if(r)q=r===1?'Turn back to the leaf-eating stage.':'Find the stage when the caterpillar changes inside a case.'
 const shapes=[study11(20,0,0,112),study11(21,0,0,122),study11(22,0,0,113),study11(23,0,0,131)]
 object(300,185,ring(105,'#17144cbf')+at(0,0,shine(shapes[a]),1.4)+at(106*Math.sin(a*1.57),-106*Math.cos(a*1.57),study11(35,0,0,42)),1,'Advance moon')
 status=['Egg','Caterpillar','Chrysalis','Butterfly'][a];tool(0,'← Back');tool(1,'Turn moon');if(a===goal)tool(2,r?'Mark discovery':'Release butterfly');done=i===2&&a===goal
 why='One animal, four stages. Its wings lead you to the orchard.'
 }else if(j===2){
 q='Guide the bee between matching flowers. Make both kinds set seed.';hint='Visit two different pink flowers, then both gold flowers.'
 const colors=[[0,1,0,1],[1,1,0,0],[0,1,1,0]][r];let a=m[0],bits=m[1]||0
 if(hit&&i===4)note='Choose a flower to collect pollen.';else if(hit){if(a!=null&&i!==a&&colors[i]===colors[a]){bits|=1<<colors[i];note='Pollen delivered! Seeds are forming.'}else if(a!=null&&colors[i]!==colors[a])note='Different flower. You’re carrying new pollen now.'
 a=i;s.moves=[a,bits]}
 if(a==null)object(303,78,leaf+gem(12,102),4,'Bee · drag to a flower')
 row(colors.map((c,k)=>(c?'Gold':'Pink')+' flower '+(k+1)),(_,k)=>at(0,0,colors[k]?gold:pink)+(bits>>colors[k]&1?at(0,68,shine(gem(35,106)),.68):'')+(a===k?at(0,-76,shine(gem(12,89))+at(31,14,ring(9,colors[k]?'#ffb923':'#ff5493'))):'') ,199)
 done=bits===3;why='Pollen reached matching flowers. Their seeds will feed the forest.'
 }else{
 const foods=[['Algae','Tiny grazers','Small fish','Heron'],['Grass','Grasshopper','Frog','Snake'],['Leaves','Caterpillar','Small bird','Hawk']][r]
 q='Tap or drag creatures into the habitat. Give each new arrival something to eat.';hint=foods.join(' → ')
 if(hit){if(i===x)m.push(i);else wrong(i>x?foods[i]+' has no food here yet.':'Already here. Who eats it?')}
 ;[2,0,3,1].forEach((k,l)=>{tool(k,foods[k]);object(105+l*130,164,shell(gem([[36,37,30,29],[38,39,40,41],[26,14,42,43]][r][k],88)),k,foods[k])})
 status=m.map(k=>foods[k]).join(' → ');body+=array(m.length,k=>at(55+76*k,282,'<g class="swim">'+shine(gem([[36,37,30,29],[38,39,40,41],[26,14,42,43]][r][m[k]],79))+'</g>'))
 done=m.length===4;if(done)body+=at(388,312,gem(28,149));why='Energy passes from plants to animals. The fawn joins Bindu for a drink.'
 }
 }
 if(world==='itihas'){
 const finds=[['Glass','Bead','Clay jar'],['Tile','Ring','Pot'],['Shell','Bangle','Urn']][r]
 const jar=gem(2,108)
 if(!j){
 q='Brush away each layer. Which find was buried first in this undisturbed ground?';hint='The lowest layer was laid down first here.'
 if(hit){if(x<3){if(i===3)m.push(x);else wrong('Brush away the next layer first.')}else if(i===2)done=true;else wrong('Look below that layer. The sand has never been disturbed.')}
 q=m.length<3?'A pot is buried here. Brush away the sand, one layer at a time.':'Which object was buried first in these undisturbed layers?'
 for(let k=0;k<3;k++){
 let y=72+k*109;body+=at(58,y,'<rect width="320" y="-48" height="95" rx="15" fill="url(#earth11)"/><rect width="320" y="-48" height="95" rx="15" stroke="#f9ca80" fill="'+['#efbc68','#c08049','#884729'][k]+'" opacity=".53"/>')
 if(k<m.length){object(418,y,shine(shell([[prism,gem(3,111),jar],[gem(44,89),gem(45,89),jar],[gem(46,89),gem(47,89),jar]][r][k])),m.length>=3?k:null,finds[k]);body+=at(212,y,ink(finds[k]))}
 else if(k===m.length)object(221,y,gem(33,105),3,'Brush sand')}
 if(m.length<3)tool(3,'Brush sand');else finds.forEach((v,k)=>tool(k,v))
 why='The '+finds[2].toLowerCase()+' lay deepest. Digging or flooding can mix layers, so Anant checks the soil too.'
 }else if(j===1){
 const claims=[['An elephant design','The price of a mango','A horse design','The owner’s age'],['The mint worker’s name','An elephant trunk','How far the horse ran','A raised hoof'],['A saddle cloth on the elephant','The weight of the elephant','Where the horse lived','A horse tail']][r]
 let lens=(m[0]||0)%2,n=s.solved?4:m[1]||0
 if(hit){if(i<2)lens=i;else if(lens!==Math.floor(n/2))wrong('Move the lens to the other coin.');else if(i===2+[[0,1,0,1],[1,0,1,0],[0,1,1,0]][r][n])n++;else wrong('Check whether that detail is stamped on the coin.')
 s.moves=[lens,Math.min(3,n)]}
 ;['Elephant','Horse'].forEach((v,k)=>object(172+k*256,172,gem(k,177)+(lens===k?shine(at(51,40,gem(23,125))):''),k,'Inspect '+v))
 q='Inspect both coins. Can the coin itself show this?';if(n<4)q=lens!==Math.floor(n/2)?(n<2?'Move the lens to the elephant coin.':'Move the lens to the horse coin.'):'Can you prove this just by looking at the coin?';status=claims[n]||'Both inspected';hint='Pictures are visible. Prices and ages need other evidence.'
 tool(2,'I can see it');tool(3,'Need evidence');done=n===4;why='A design is evidence. A price requires another source. A well appears on the rim.'
 }else if(j===2){

 const seasons=[[0,1],[1,0],[0,1,0]][r]
 let phase=Math.min(m[1]||0,seasons.length-1),wet=seasons[phase],pick=m.length===3?m[2]:-1
 if(hit){
 if(i<2)pick=i
 else if(i!==2+wet)wrong(wet?'Those steps are underwater. Look just above the blue line.':'The pot cannot reach from here. Look farther down.')
 else if(pick!==wet)wrong('Choose how far Bindu should walk first.')
 else if(phase===seasons.length-1)done=true
 else{wet=seasons[++phase];pick=-1;note=wet?'Monsoon rain fills the well!':'The dry season returns.'}
 s.moves=pick<0?[wet,phase]:[wet,phase,pick]
 }
 const h=wet
 q=(wet?'August · Rain filled the stepwell. ':'May · The water is low. ')+(pick<0?'How far must Bindu walk to fill the pot?':'Touch the star just above the water.')
 status=pick<0?'People walk down these stairs to fetch water.':(pick?'2 steps':'9 steps')+(pick===wet?' · The pot can reach!':wet?' · Stop! The lower steps are under water.':' · Still too high. Try a longer walk.')
 hint=wet?'Take 2 steps to the upper star.':'Take 9 steps to the lower star.'
 body+='<defs><linearGradient id="sand" x2="0" y2="1"><stop stop-color="#ffd58d"/><stop offset=".24" stop-color="#bc7946"/><stop offset="1" stop-color="#693019"/></linearGradient></defs>'+array(11,k=>at(38+k*35,83+k*18.8,'<path d="M0 0h'+(k===10?164:85)+'l26-13H26Z" fill="#f5bc72" stroke="#ffdf97"/><rect width="'+(k===10?164:85)+'" height="22" fill="url(#stone11)"/><rect width="'+(k===10?164:85)+'" height="22" opacity=".62" fill="url(#sand)"/>'))
 object(98,73,star,3,'Top step');object(436,271,star,2,'Bottom step')
 body+='<image class="season15" href="art/water.webp" x="0" y="'+(h?108:302)+'" width="600" height="'+(h?292:98)+'" preserveAspectRatio="xMidYMin slice" opacity=".85"/>'
 if(pick>=0)body+=at(pick||wet?158:501,pick||wet?62:246,gem(2,83))
 tool(0,'Walk 9 steps');tool(1,'Walk 2 steps');why='One well, two walks. In our model Bindu walked 9 steps in May and 2 after the rain. The stairs let people reach water as its level changes.'
 }else{
 const parts=['Gate','Well','Wall'],years=['1420','1530','1640'],fake=r
 q=x<3?'Build from earliest to latest. Anant found three dated plans.':'Which sign disagrees with the plans?'
 hint='Open each drawing. When does each building first appear?';status=''
 if(hit){if(x<3){if(i===x)m.push(i);else wrong('Check the earliest unused plan.')}else if(i===fake)done=true;else wrong('That date agrees. Check the century.')}
 q=m.length<3?'Anant suspects a false sign. Build the fort from the oldest plan first.':'Which sign disagrees with the plans?'
 status=m.length<3?'Plans placed · '+m.length+' of 3':'One sign changed! '+hint
 if(m.length===3&&!done&&!s.solved)tools+=years.map((date,k)=>'<details class="plan16"><summary>Drawing · '+date+'</summary>'+parts.slice(0,k+1).map((part,l)=>'<span><svg aria-hidden="true" width="62" height="62" viewBox="-90 -90 180 180">'+gem(20+l,149)+'</svg>'+part+'</span>').join('')+'</details>').join('')
 ;[1,2,0].forEach((k,l)=>{let v=parts[k]+' '+(m.length>=3&&k===fake?+years[k]+100:years[k]);tool(k,v);object(108+l*192,148,(m.includes(k)?shine(gem(20+k,149)):'<g opacity=".66">'+gem(20+k,140)+'</g>')+ink(parts[k],89)+ink(v.split(' ')[1],140),k,v)})
 why='The '+parts[fake].toLowerCase()+' sign was a century late. This fort is fictional. Compare a claim with earlier evidence.'
 }
 }
 if(beat){
 const pattern=[[0,0,1],[1,0,1,1],[0,0,1,0]][r],target=j===2?[...pattern].reverse():pattern
 const marks=a=>a.map(k=>k?'R':'L').join(' · ')
 if(j===1){

 const gaps=[2,5,8],cycle=[[0,1,0,1],[1,1,0,0],[0,0,1,0]][r],petal=k=>cycle[k%4]
 q='Fill three gaps clockwise from the star. Start at the glowing ring.';hint='The first four flowers repeat. Next comes a '+(petal(gaps[x])?'marigold.':'lotus.')
 if(hit){if(i===petal(gaps[x]))m.push(i);else wrong('That flower breaks the repeating pattern.')}
 done=m.length===3
 body+='<g transform="translate(287 191)"><g class="'+(done||s.solved?'orbit':'')+'">'+array(12,k=>at(143*Math.sin(k*Math.PI/6),-143*Math.cos(k*Math.PI/6),gaps.indexOf(k)>=m.length&&!s.solved?(k===gaps[m.length]?spark(0,0):ring(26)):gem(petal(k)?5:19,71)))+'</g></g>'+at(233,39,star,.55)
 status=array(12,k=>(gaps.indexOf(k)>=m.length&&!s.solved?'?':petal(k)?'M':'L')+(k%4===3?'  ':' '))+' · L lotus, M marigold'
 tool(0,'Lotus');tool(1,'Marigold')
 }else{
 q=j===0?'Echo Kaveri’s drums. Follow the rings from left to right.':j===2?'Bindu danced backwards! Play the steps in reverse order.':'Make four beats for the lamps. Any pattern works.'
 hint=j===3?'Tap either drum.':marks(target)
 if(hit&&i<2&&x<4){if(j!==3&&i!==target[x])wrong('Keep your lit lamps. Try the other side.');else m.push(i)}
 if(j!==3){status=(j?'Dance · ':'Echo · ')+marks(pattern);tools+=button('demo','Show pattern')}
 ;[0,1].forEach(k=>object(164+k*265,174,gem(j===2?11:8+k,160)+ink(k?'R':'L',-84)+(hit&&k===i?'<g class="ripple">'+ring(68,'none')+'</g>':''),k,k?'Right':'Left'))
 body+=array(m.length,k=>at(72+107*k,331,'<g class="floatLamp" style="animation-delay:'+k*.15+'s">'+gem(10,79)+ink(m[k]?'R':'L',-38)+'</g>'))
 done=m.length===(j===3?4:target.length)
 if(j===3&&done){status='Your river · '+marks(m);tools+=button('demo','Play my pattern')+button('echo','Pass to a friend')}
 }
 why=['Your echo woke the first lamps. A flower is missing from their reflection.','The garland turns. Bindu tries its dance!','Reversing the order untangled Bindu’s feet. Now lead the dance.','Your own rhythm carries the lights downstream to Nani.'][j]
 }
 if(world==='ghar'){
 const dish=['cardamom milk','mango mash','mint cooler'][r],keepsake=['feather','flower','leaf'][r],item=[6,5,16][r]
 if(j===0){
 q='Search under the flowers. Find the key, then turn it in the lock.';hint='Lift the '+['middle','right','left'][(r)]+' flower first.'
 const key=(r+1)%3
 if(hit){if(!x&&i===key)m.push(i);else if(x===1&&i===key)m.push(i);else if(x===2&&i===3)done=true;else wrong(x===2?'Touch the lock.':x?'Pick up the key.':'Only petals here. Look under another flower.')}
 if(done||s.solved)body=at(300,180,shine(gem(7,260)))
 else{row(['Left flower','Middle flower','Right flower'].map((v,k)=>k===key&&m.length?(m.length===1?'Pick up key':'Empty space'):v),(_,k)=>k===key&&m.length?m.length===1?gem(4,114):spark(0,0):gem(5,120),130)
 object(300,268,m.length===2?gem(4,106):ring(42)+ring(14,'#ffbb45')+path('M0 5v22','gold'),3,'Turn lock')}
 }else if(j===1){
 q='Mend the pressed '+keepsake+'. Match the loose pieces to the missing edges.';hint='Start with the top, then the middle and bottom.'
 const order=[1,2,0]
 if(hit){if(order[i]===x){m.push(i);note=['“We followed a path…”','“…past an old tree…”','“…to our first picnic.”'][x]}else wrong('That edge belongs farther down the page.')}
 done=m.length===3;const piece=k=>'<svg x="-90" y="-31" width="180" height="62" viewBox="-90 '+(k*60-90)+' 180 62" overflow="hidden">'+gem(item,180)+'</svg>'
 body+=at(181,183,'<rect x="-106" y="-112" width="212" height="224" rx="12" fill="url(#stone11)" stroke="#ffde95" stroke-width="5"/><g opacity=".22">'+gem(item,180)+'</g>'+array(m.length,k=>at(0,k*60-60,shine(piece(k)))))
 order.forEach((k,l)=>{if(k>=m.length)object(393,69+l*109,'<rect x="-95" y="-36" width="190" height="72" rx="12" fill="#101431eb" stroke="#edc27b" stroke-width="2"/>'+piece(k),l,['Middle','Bottom','Top'][l]+' piece')})
 }else if(j===2){
 const steps=[['Open pods','Crush seeds','Stir milk'],['Wash mango','Peel mango','Mash fruit'],['Wash leaves','Crush mint','Mix water']][r]
 q='Make pretend '+dish+'. A splash hid the last line.';hint=steps[0]+', then '+steps[1]+'. Ask Nani next.'
 if(hit){if(i===x)m.push(i);else wrong('The ingredients are not ready for that yet.')}
 status=m.length>=3?'Nani whispers “'+steps[2]+'!”':steps.slice(0,m.length).join(' → ')

 const k=m.length
 if(!k)object(288,182,gem(24+r,216),0,steps[0])
 if(k===1){object(290,219,gem(27,206)+at(-65,-95,shine(gem(r?24+r:35,105))),1,steps[1])}
 if(k===2)object(289,179,gem(7,214)+ink('?',5),2,'Ask Nani')
 if(k===3)object(290,184,ring(113,'#bf853d')+ring(98,['#ffe8cb','#ffa73d','#7fbc66'][r])+'<g class="spoon"><path d="M0 5L92-112" stroke="#7d3f18" stroke-width="17" stroke-linecap="round"/><ellipse rx="22" ry="30" fill="#b36b26"/></g>',3,steps[2])
 if(k<4)status+=(status?' · ':'')+[steps[0]+' by tapping or swiping',steps[1]+' in the mortar','Tap the book to ask Nani',steps[2]+' with a swirl or tap'][k]
 done=m.length===4;if(done||s.solved)body=at(245,165,shine(gem(27,184)))+at(358,96,gem(24+r,102))+at(422,257,gem(10,110))
 }else{
 q='Ask Nani about the '+dish+'. Which question opens a longer story?';hint='Try a question beginning with Who.'
 if(hit){if(i>0){done=true;s.moves=[i]}else{note='Nani smiles. “Yes.” What else could you ask?';s.moves=[0]}}
 tool(0,'Was it nice?');tool(1,'Who taught you?');tool(2,'Where did you make it?');tool(3,'What went wrong?')
 body+=at(270,192,gem(7,263))+at(412,202,gem(24+r,132))
 if(done||s.solved)body+=at(114,106,shine(gem(10,124)))
 }
 why=['The chest opens. A torn page flutters out.','“That was our first picnic!” A recipe hides on the back.','A familiar scent stirs a memory. Who taught Nani?',['“My aunt taught me. We crushed the pods by moonlight so the baby could sleep. One rolled away and the cat chased it!”','“My brother showed me under our mango tree. A parrot stole the ripest one and we laughed until it flew away.”','“A neighbour taught me. We grew mint in a cracked cup and shared the first cooler on the hottest day.”'][r]+' Ask someone you trust, or imagine a story. Keep it just between you.'][j]
 }
 if(world==='ghar'&&j===3&&(done||s.solved)&&s.moves[0]>=2)why=(s.moves[0]===2?['“On the roof under a red kite. We took turns carrying the warm cups upstairs.”','“On a veranda in the rain. Mango juice ran down our wrists!”','“In the courtyard by the tulsi pot. The whole house smelled of mint.”'][r]:['“I forgot to open the pods. The milk tasted plain, so we crushed a fresh handful.”','“A mango slipped into the water jug. We made a drink instead!”','“I picked coriander by mistake. Now I always smell a leaf first.”'][r])+' Ask someone you trust, or make up your own memory.'
 return {body,spots,tools,q,hint,why,status,done}
}
function study11(n,x,y,size){
 const space=n>=32,i=space?n-32:n%16,cols=space?2:4,unit=1254/cols
 const box=space?[i%cols*unit+2,Math.floor(i/cols)*unit+2,unit-4,unit-4]:[[1,1,311,311],[314,1,312,311],[628,1,311,311],[941,1,312,311],[1,314,311,295],[314,314,311,295],[627,314,312,295],[941,314,312,295],[1,611,311,300],[314,611,312,300],[628,611,311,300],[941,611,312,300],[1,913,311,340],[314,913,312,340],[628,913,311,340],[941,913,312,340],[1,1,311,311],[314,1,312,311],[628,1,311,311],[941,1,312,311],[1,314,311,312],[314,314,312,312],[628,314,311,312],[941,314,312,312],[1,628,311,284],[314,628,312,284],[628,628,311,284],[941,628,312,284],[1,914,311,339],[314,914,312,339],[628,914,311,339],[941,914,312,339]][n],u=size/Math.max(box[2],box[3]),w=u*box[2],h=u*box[3]
 return '<svg class="jewel" x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" viewBox="'+box.join(' ')+'" overflow="hidden"><image filter="url(#cutout)" href="art/study-'+n+'.webp" x="'+Math.floor(box[0])+'" y="'+Math.floor(box[1])+'" width="'+(Math.ceil(box[0]+box[2])-Math.floor(box[0]))+'" height="'+(Math.ceil(box[1]+box[3])-Math.floor(box[1]))+'"/></svg>'
}

function gem(n,size=100){
 const u=n%16,a=Math.floor(n/16)
 return '<svg class="jewel" x="'+(-size/2)+'" y="'+(-size/2)+'" width="'+size+'" height="'+size+'" viewBox="'+(u%4*313.5+3)+' '+(Math.floor(u/4)*313.5+3)+' 307.5 307.5" overflow="hidden"><image filter="url(#cutout)" href="art/gems'+a+'-'+u+'.webp" x="'+Math.floor(u%4*313.5)+'" y="'+Math.floor(Math.floor(u/4)*313.5)+'" width="314" height="314"/></svg>'
}
function enter(){
 state=null;t=null;paused=false;el('returnMap').href='index.html#worlds';pause.hidden=true;backdrop(0)
 art.setAttribute('aria-label',intro[0]);art.innerHTML='<svg class="lightstage" viewBox="0 0 600 400">'+defs+at(300,192,shine(gem({ganita:17,prakriti:28,itihas:4,parampara:8,ghar:7}[world],246)))+'</svg>'
 el('map').textContent=label+' ✦ '+Lights.labels[Lights.ids.indexOf(world)]
 play.innerHTML=portrait+'<small>With '+guide+'</small><h1>'+intro[0]+'</h1><p>'+intro[1]+'</p><div class="row">'+trail.map((name,i)=>button('slot'+i,'<strong>'+name+'</strong><span>'+(!restore(i)?'Session only':restore(i).stage===4?'View light':Lights.read(world,i)?'Resume':'Start')+'</span>')).join('')+'</div>'+library()
 el('save').textContent='Choose a trail · Saved separately in this browser'
}
function library(){return '<a class="quiet" href="library.html#'+world+'">More from '+label+'</a>'}
let echo=null
function power(){
 const items={ganita:['ghar','Flame',10,'Trace the stars'],prakriti:['vigyan','Prism',13,'Reveal the butterfly'],itihas:['prakriti','Leaf',16,'Find the ancient spring'],parampara:['itihas','Seal',0,'Stamp the rhythm'],ghar:['parampara','Beat',11,'Wake the lamps']}
 const [id,name,n,action]=items[world]
 return Lights.read(id,t)===2?button('magic',name+' · '+action,'class="quiet"'):''
}
function cast(){
 const forms={ganita:[10,6,10],prakriti:[19,13,19],itihas:[16,21,16],parampara:[0,11,0],ghar:[10,10,10]}
 const svg=art.querySelector('svg');if(!svg)return
 svg.querySelector('.spell')?.remove()
 svg.insertAdjacentHTML('beforeend','<g class="spell">'+array(3,k=>at(166+k*129,94,shine(gem(forms[world][k],94))))+'</g>')
 if(beat&&[0,2].includes(state.stage))demo()
 if(world==='ghar'&&state.stage===3)art.classList.add('lit')
 if(world==='itihas'&&state.stage===3){const plan=play.querySelector('details');if(plan)plan.open=true}
 if(world==='prakriti'&&state.stage===2)art.classList.add('pollinate')
 if(math&&state.stage===2)art.classList.add('reflecting')
 const msg=play.querySelector('[role=status]');if(msg)msg.textContent=nudges[world][state.stage]
}
function draw(a){
 const s=state,j=s.stage
 pause.hidden=false;pause.textContent=paused?'Switch trails':'Pause here'
 el('map').textContent=trail[t]+' · '+label+'   '+'✦ '.repeat(Math.min(4,j+Number(s.solved)))+'◇ '.repeat(Math.max(0,4-j-Number(s.solved)))
 el('returnMap').href=document.body.dataset.demo?'teachers.html':'index.html?trail='+t+'#worlds'
 backdrop(Math.min(3,j))
 let panel='<div class="mentor">'+portrait+'<strong>'+guide+'</strong></div>'
 if(paused)panel+='<h1>Rest here</h1>'+button('resume','Keep playing','class="go"')
 else if(j===4){
 const route=Lights.journey(t,world)
 art.className=''
 play.innerHTML=panel+'<h1>'+(route.n===6?'Bindu is home!':'Keeper of the '+Lights.labels[Lights.ids.indexOf(world)])+'</h1><p>'+route.n+' of 6 lights</p><a class="go" href="'+route.link+'">'+route.text+' →</a><div class="tools">'+button('again','Play again')+library()+'</div>'
 play.insertAdjacentHTML("beforeend",bookLink(4));Mira.end(route,art,play);return
 }else{
 a=a||puzzle()
 art.setAttribute('aria-label',titles[world][j])
 art.innerHTML='<svg aria-hidden="true" class="lightstage" viewBox="0 0 600 400">'+defs+a.body+'</svg><span aria-label="Bindu" role="img" class="calf pose'+(s.solved?3:[0,1,2,0][j])+'"></span>'+(s.solved?'':a.spots)
 panel+='<h1>'+titles[world][j]+'</h1><p>'+(s.solved?a.why:a.q)+'</p>'
 if(a.status)panel+='<div class="insight">'+a.status+'</div>'
 if(s.solved){
 if(j===3&&world==='prakriti')panel+='<span aria-label="Golden peepal leaf" role="img" style="display:block;width:82px;height:82px;background:url(art/gems1-0.webp) center/100% auto;mix-blend-mode:screen"></span>';if(beat&&j===3)panel+='<div class="tools">'+a.tools+'</div>'
 panel+=button('next',j===3?'Collect the light':'Follow the spark →','class="go"')+Wonders15.reward(world,j,t)+bookLink(j)
 }else panel+='<div class="tools">'+a.tools+'</div><div class="tools">'+button('hint',s.help?'Stronger clue':'Show clue','class="quiet"')+button('clear','Reset puzzle','class="quiet"')+'</div>'
 if(!s.solved)panel+=power();if(beat)panel=button('sound',chimeEnabled?'Mute':'Enable sounds','class="quiet"')+panel
 panel+='<div role="status" class="insight">'+note+(!s.solved&&s.help&&!s.miss?(' '+(note==='Try this next. '?a.hint:nudges[world][j])):'')+'</div>'
 }
 play.innerHTML=panel
}
function demo(){
 const a=state.stage===3?state.moves:[[0,0,1],[1,0,1,1],[0,0,1,0]][state.round%3]
 let k=0
 function pulse(){
 const side=a[k++],b=art.querySelector('[data-op="p'+side+'"]')
 art.querySelectorAll('.pulse').forEach(n=>n.classList.remove('pulse'))
 if(side===undefined)return
 b?.classList.add('pulse');strike(side)
 play.querySelector('[role=status]').textContent=k+' · '+(side?'Right':'Left')
 timer=setTimeout(pulse,750)
 }
 pulse()
}
function stop(){clearTimeout(timer);echo=null;note=''}
function remember(i){
 const u=new URL(location.href)
 if(i==null)u.searchParams.delete('trail');else u.searchParams.set('trail',String(i))
 history.replaceState(history.state,'',u)
}
function start(i){remember(i);stop();t=i;const s=restore(i);locked=!s;state=s||blank();paused=false;el('save').textContent=locked?'Session only · Earlier save untouched':trail[t]+' · '+label;draw();if(beat&&!state.stage&&!state.solved)demo()}
pause.onclick=()=>{stop();if(paused){remember(null);enter()}else{paused=true;draw()}}
art.onclick=play.onclick=e=>{
 const op=e.target.closest('[data-op]')?.dataset.op
 if(!op)return
 clearTimeout(timer);note=''
 if(op.startsWith('slot'))return start(+op.slice(-1))
 const s=state
 if(op==='magic')return cast();if(op==='demo')return demo()
 if(op==='sound'){soundChoice();e.target.closest('button').textContent=chimeEnabled?'Mute':'Enable sounds';return}
 if(op==='resume'){paused=false;return draw()}
 if(op==='echo'){
 play.querySelector('[data-op=next]').remove();echo=[];art.insertAdjacentHTML('beforeend',[0,1].map(i=>button('p'+i,'','class="touch" aria-label="'+(i?'Right':'Left')+'" style="left:'+(164+i*265)/6+'%;top:43.5%"')).join(''))
 play.querySelector('.tools').innerHTML=button('demo','Show again')+button('cancel','End duet')
 return demo()
 }
 if(op==='cancel'){stop();return draw()}
 if(echo){if(!/^p[01]$/.test(op))return;
 const k=+op.slice(1);strike(k)
 if(k===s.moves[echo.length])echo.push(k);else note='Try the other drum.'
 if(echo.length===s.moves.length){stop();note='A perfect echo!';return draw()}
 play.querySelector('[role=status]').textContent=note||echo.length+' of 4';return
 }
 let a
 if(op==='next'&&s.solved)state={...blank(s.round),stage:s.stage+1,hints:s.hints,tries:s.tries}
 else if(op==='again'&&s.stage===4)state=blank(s.round+1)
 else if(s.solved||s.stage===4)return
 else if(op==='clear')state={...blank(s.round),stage:s.stage,hints:s.hints,tries:s.tries}
 else if(op==='hint'){s.miss=false;if(!s.help){s.hints=Math.min(4,s.hints+1);s.help=true}else note='Try this next. '}
 else if(/^p\d$/.test(op)){
 if(!math&&s.moves.length>=4)s.moves=[];if(beat&&s.stage!==1)strike(+op.slice(1))
 s.miss=false;a=puzzle(op);s.solved=a.done
 }else return
 save();draw(a)
 if(op==='next'||op==='again')art.scrollIntoView({block:'nearest'})
 if(e.detail===0)(art.querySelector('[data-op="'+op+'"]')||play.querySelector('[data-op="'+op+'"]')||play.querySelector('button'))?.focus({preventScroll:true})
}
if(document.body.dataset.demo){
 t=0;locked=true;state={...blank(),stage:+document.body.dataset.demo-1};draw();el('save').textContent='Classroom · Nothing saved'
}else{
enter()
const selected=new URLSearchParams(location.search).get('trail')
if(selected==='0'||selected==='1')start(+selected)}
window.addEventListener('kautara-restored',e=>{if(e.detail===t&&t!=null&&restore(t)){stop();state=restore(t);draw()}})
// Pointer gestures use exactly the same actions as the labelled controls.
let gesture=null
art.addEventListener('pointerdown',e=>{
 if(!state||paused||state.solved||state.stage>3||!e.isPrimary)return
 const box=art.getBoundingClientRect(),op=e.target.closest('[data-op]')?.dataset.op
 const startX=(e.clientX-box.left)*600/box.width,startY=(e.clientY-box.top)*400/box.height
 const upper=math&&state.stage===2&&startY<166
 const piece=op&&art.querySelector('[data-piece="'+op.slice(1)+'"]')
 gesture={x:e.clientX,y:e.clientY,w:box.width,op,piece,upper}
 if(op)e.target.closest('button').setPointerCapture(e.pointerId)
})
art.addEventListener('pointermove',e=>{
 const g=gesture;if(!g)return
 const dx=(e.clientX-g.x)*600/g.w,dy=(e.clientY-g.y)*600/g.w
 if(Math.hypot(dx,dy)<8)return
 if(g.upper&&!g.piece){const temp=document.createElementNS('http://www.w3.org/2000/svg','g');temp.innerHTML=star;art.querySelector('svg').append(temp);g.piece=temp;g.temp=true}
 if(g.piece){
 const box=art.getBoundingClientRect()
 const tx=g.temp?(e.clientX-box.left)*600/g.w:dx,ty=g.temp?(e.clientY-box.top)*600/g.w:dy
 g.piece.setAttribute('transform',math&&state.stage===1?'rotate('+dx+')':'translate('+tx+' '+ty+')')
 }
})
function clearDrag(g){if(g?.temp)g.piece.remove();else g?.piece?.removeAttribute('transform')}
art.addEventListener('pointercancel',()=>{clearDrag(gesture);gesture=null})
art.addEventListener('pointerup',e=>{
 const g=gesture;gesture=null;clearDrag(g)
 if(!g||!state||paused||state.solved)return
 const dx=(e.clientX-g.x)*600/g.w,dy=(e.clientY-g.y)*600/g.w
 if(Math.hypot(dx,dy)<24)return
 const j=state.stage,end=document.elementFromPoint(e.clientX,e.clientY)?.closest('#art [data-op]')?.dataset.op
 let actions=[]
 if(math&&j===0)actions=[dx>0?1:0]
 if(math&&j===1)actions=[0]
 if(math&&j===2&&end)actions=[+end.slice(1)]
 if(world==='prakriti'&&j===3&&g.op&&dy>15)actions=[+g.op.slice(1)]
 if(world==='ghar'&&j===2&&g.op)actions=[+g.op.slice(1)]
 if(beat&&g.op)actions=[+g.op.slice(1)]
 if(world==='prakriti'&&j===2&&!g.op&&end)actions=[+end.slice(1)]
 if(world==='itihas'&&!j&&state.moves.length<3)actions=[3]
 if(world==='itihas'&&j===1)actions=[dx>0?1:0]
 if(world==='itihas'&&j===2)actions=[dy>0?0:1]
 if(world==='prakriti'&&j===1)actions=[dx>0?1:0]
 if(world==='prakriti'&&j===2&&g.op&&end&&end!=='p4'&&end!==g.op)actions=g.op==='p4'?[+end.slice(1)]:[+g.op.slice(1),+end.slice(1)]
 if(world==='ghar'&&j===1&&g.op&&dx<0)actions=[+g.op.slice(1)]
 if(!actions.length)return
 const suppress=ev=>{if(ev.isTrusted){ev.stopImmediatePropagation();ev.preventDefault()}}
 art.addEventListener('click',suppress,true);setTimeout(()=>art.removeEventListener('click',suppress,true),280)
 for(const k of actions){if(state.solved)break;const b=document.querySelector('[data-op="p'+k+'"]');b?.click()}
})

function bookLink(j){return '<a style="display:block;color:#ffe2a0;padding:12px 4px;font-size:16px" href="atlas.html?trail='+t+'&amp;world='+world+(j<4?'&amp;scene='+j:'')+'">✦ '+(j<4?'Optional discovery':'Explore the Atlas')+' →</a>'}
