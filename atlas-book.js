import {items,hooks} from './atlas-data.js?v=discovery21'
import {reader,complete,record} from './atlas-store.js?v=atlas17'
import {play} from './atlas-studio.js?v=discovery21'
const $=id=>document.getElementById(id),root=$('atlas'),q=new URLSearchParams(location.search),t=['0','1'].includes(q.get('trail'))?+q.get('trail'):-1
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),link=(to,text,c='')=>'<a class="'+c+'" href="'+to+'">'+text+'</a>'
const base='atlas.html?trail='+t,world=q.get('world'),url=w=>base+'&world='+w,back=w=>link(w+'.html?trail='+t,'‹ Back to Bindu')
const title=x=>x.title==='An open courtyard'?x.title+' · '+cap(x.subject):x.title
function show(){
 if(t<0){root.innerHTML='<h1>Explorer’s Atlas</h1><p>Whose discoveries shall we open?</p><nav>'+['Sun','Moon'].map((s,i)=>link('atlas.html?trail='+i,s,'gold')).join('')+'</nav>';return}
 const s=localStorage,r=reader(s,t),key='kautara.atlas.age.'+r.owner,age=+(s.getItem(key)||({ankur:7,jigyasu:9,khojkar:12}[r.band]||0))
 $('home').href='index.html?trail='+t+'#worlds';$('who').innerText=['Sun','Moon'][t]+' · Switch'
 const choices='<label>Challenge age <select id="age"><option value="">Choose</option>'+Array.from({length:10},(_,i)=>'<option '+(i+5===age?'selected':'')+'>'+ (i+5)+'</option>').join('')+'</select></label>'
 function bind(){$('age').onchange=e=>{if(e.target.value){s.setItem(key,e.target.value);show()}}}
 if(!age){root.innerHTML='<h1>Explorer’s Atlas</h1><p>Choose an age for the puzzles. You can change it later on this device.</p>'+choices;bind();return}
 const band=age<8?0:age<11?1:2,done=x=>complete(s,r,x),all=items.filter(x=>x.age<=age).sort((a,b)=>a.rank[band]-b.rank[band])
 const groups=[...new Set(all.filter(x=>!x.side).map(x=>x.group))],trail=g=>all.filter(x=>x.group===g),finished=g=>trail(g).every(done)
 const gate=w=>'<span class="gate '+w+'"></span>',heading='<small>'+['Sun','Moon'][t]+' ✦ '+all.filter(done).length+' of '+all.length+' discoveries · '+groups.filter(finished).length+' of '+groups.length+' pages</small>'
 $('progress').innerText=r.link?'Atlas practice is saved separately from finished lessons.':'Saved on this browser for '+['Sun','Moon'][t]+'.'
 if(!Lights.ids.includes(world)){
 root.innerHTML=heading+'<h1>Explorer’s Atlas</h1><p>Atlas discoveries are separate from library lessons. Solve a mystery to paint a page in your book.</p><div class="grid">'+Lights.ids.map(w=>{
 const gs=groups.filter(g=>trail(g)[0].world===w)
 return link(url(w),gate(w)+cap(w)+'<small>'+(gs.length?gs.filter(finished).length+' / '+gs.length+' pages':'Side quests')+'</small>')}).join('')+'</div>'+choices+'<p><small>Choose a different age to explore other puzzles. Your discoveries stay saved.</small></p>';bind();return
 }
 const w=world,u=url(w),sides=items.filter(x=>x.side&&x.world===w),eligible=x=>x.age<=age?x:items.find(y=>y.id===x.swap&&(y.age<=age||w==='parampara'))
 const quests=sides.map(eligible),scene=q.has('scene')?Number(q.get('scene')):-1
 const groupsHere=groups.filter(g=>trail(g)[0].world===w)
 const row=x=>link(u+'&play='+x.n,'<em>'+(done(x)?'✓':'→')+'</em>'+title(x),'line')
 const foot='<nav>'+back(w)+link(base,'All pages')+'</nav>'
 const mission=festival14.find(a=>a[0]===q.get('fair'));if(w==='ganita'&&mission){fair14(root,s,r,t,u,mission);return}
 if(w==='ganita'&&q.has('practice')){workshop(root,s,r,t,age,u);return}
 const x=scene>=0?quests[scene]:all.find(y=>y.n===+q.get('play')&&y.world===w)
 if(x){
 const g=x.group,set=trail(g),next=set.find(a=>a!==x&&!done(a)),side=scene>=0||x.side
 root.innerHTML='<small>'+cap(w)+' · '+(side?'Side quest':g+' · '+x.order+' / '+set.length)+'</small><h1>'+title(x)+'</h1><div class="paper" id="game"></div><nav>'+back(w)+link(u,'More in '+cap(w))+'</nav>'
 const finish=async (text,stats)=>{
 try{
 const save=()=>record(s,t,r.owner,x,stats)
 save()
 if(r.link)$('syncStatus').textContent='Saved here · checking Atlas sync…';window.KCloud?.sync(t,false)
 }catch{$('hint').textContent='Could not save. Check storage and the selected trail before trying again.';return false}
 const linkId=x.subject==='ganita'?x.id.slice(7):x.id
 const library='library.html?atlasTrail='+t+'&atlasWorld='+w+'#'+x.subject+'/try-'+band+'/'+linkId
 return '<h2>✦ '+(!side&&!next?'Atlas page earned':'Discovery saved')+'</h2><p>'+text+'</p>'+(side?'<p>Look for the new seal beside Bindu’s discovery link.</p>':'')+'<nav>'+(side?link(w+'.html?trail='+t,'Return to Bindu','gold'):next?link(u+'&play='+next.n,'Next · '+title(next),'gold'):link(u+'&page='+x.n,'See my page','gold'))+'</nav>'+(w==='ganita'?link(u+'&practice=1','Practise with Aryabhata'):'')+link(library,'Try the separate library lesson ↗')
 }
 document.body.dataset.world=w
 const seen=done(x)
 play($('game'),x,finish,seen,age,r.owner);return
 }
 const page=all.find(x=>x.n===+q.get('page')&&x.world===w&&!x.side)
 if(page){
 const group=page.group,seq=trail(group),next=seq.find(x=>!done(x))
 const coords=seq.map((x,i)=>[42+456*i/Math.max(1,seq.length-1),75+Math.sin((page.n+i)*1.8)*37])
 const constellation='<svg class="skyline" viewBox="0 0 540 150" role="img" aria-label="'+seq.filter(done).length+' of '+seq.length+' stars lit"><polyline points="'+coords.join(' ')+'" fill="none" stroke="#aa915e" stroke-width="2"/>'+coords.map(([a,b],i)=>'<g transform="translate('+a+' '+b+')"><path d="M0 -23 Q3 -3 20 0 Q3 3 0 23 Q-3 3 -20 0 Q-3 -3 0 -23" fill="'+(done(seq[i])?'#ffe594':'#1a2c51')+'" stroke="#f6cb81"/></g>').join('')+'</svg>'
 root.innerHTML=heading+'<div class="paper">'+constellation+'<h1>'+group+'</h1><p>'+hooks[group]+'</p>'+(next?link(u+'&play='+next.n,'Continue · '+title(next),'gold'):'<h2>✦ Page complete</h2><p>Show someone your favourite discovery. What changed when you tried again?</p>')+seq.map(row).join('')+'</div>'+link(u,'‹ '+cap(w))+foot;return
 }
 root.innerHTML=heading+'<h1>'+cap(w)+'</h1>'+link(base,'‹ Explorer’s Atlas')+(w==='ganita'?festivalMenu14(s,r,age,u)+practiceLink(s,r,age,u):'')+'<div class="paper"><h2>Side quests</h2>'+quests.map((x,i)=>x?link(u+'&scene='+i,'<em>'+(done(x)?'✓':'→')+'</em>'+title(x)+'<small>'+sides[i].group+'</small>','line'):'<small>'+sides[i].group+' · from age '+sides[i].age+'</small>').join('')+'</div>'+(groupsHere.length?'<h2>Choose a mystery</h2>'+groupsHere.map(g=>link(u+'&page='+trail(g)[0].n,'<em>'+trail(g).filter(done).length+' / '+trail(g).length+'</em>'+g,'line')).join(''):'<p>More mysteries open as you grow.</p>')+foot
}
const skills14=['Count the lamps','Make ten','Share the coins','Missing petals','Equal rows','Double the treasure','Grow a pattern','Half the necklace','Reverse the trade','A quarter of the hoard','The perimeter walk','Build a square']
function progress14(s,r,age){
 const key='kautara.ganita.practice.v1.'+r.owner+'.'+(age<8?0:age<11?1:2)
 let history={}
 try{history=JSON.parse(s.getItem(key)||'{}')||{}}catch{}
 const today=new Date(),date=new Date(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()))/86400000
 const unlocked=skills14.map((label,i)=>({label,i,...history[i]})).slice(0,age<6?4:age<8?6:age<10?9:12)
 const queue=unlocked.filter(a=>!a.due||a.due<=date).sort((a,b)=>(a.due||date)-(b.due||date)||Number(!a.rounds)-Number(!b.rounds))
 return {key,date,history,unlocked,queue}
}
function practiceLink(s,r,age,u){
 const {unlocked,queue}=progress14(s,r,age)
 return '<section class="paper"><h2>Aryabhata’s workshop</h2><p>'+unlocked.filter(x=>x.level>=3).length+' of '+unlocked.length+' skills recalled on three different days.</p>'+link(u+'&practice=1',queue.length?'Practise · '+queue[0].label:'Choose a skill to revisit','gold')+'</section>'
}
function puzzle14(i,round,age){
 const a=2+round%4,b=2+Math.floor(round/4)%3,c=1+round%9,d=2+round%3,e=age>=10?10+a:a
 const row=(n,id=13)=>'<span class="tray">'+Array.from({length:n},()=>'<img alt="" src="art/ka14-ico'+id+'.webp">').join('')+'</span>'
 const rows=(m,n,id)=>row(n,id).repeat(m)
 switch(i){
 case 0:return ['How many lamps in all?',row(a,18)+row(b,18),a+b,'Count the two groups together.',a+' + '+b+' = '+(a+b)]
 case 1:return ['How many coins will fill a tray of ten?',row(c),10-c,'Count on from '+c+' to ten.',c+' + '+(10-c)+' = 10']
 case 2:return ['Divide '+a*b+' coins equally among '+b+' friends. How many each?',rows(b,a),a,'Each friend gets one row.',a*b+' ÷ '+b+' = '+a]
 case 3:return ['There were '+(a+b)+' flowers. How many have floated away?',row(a,15),b,'Count from the flowers left up to '+(a+b)+'.',(a+b)+' − '+a+' = '+b]
 case 4:return ['How many flowers in '+b+' rows of '+a+'?',rows(b,a,15),a*b,'Add '+a+' once for each row.',b+' × '+a+' = '+a*b]
 case 5:return ['Double '+a+'. How many coins now?',row(a)+row(a),2*a,'Double means two equal groups.',a+' + '+a+' = '+2*a]
 case 6:return ['Keep adding the same amount. What comes next?',row(d,15)+'<p>'+[a,a+d,a+2*d,'?'].join(' → ')+'</p>',a+3*d,'Find the gap between the first two numbers.',(a+2*d)+' + '+d+' = '+(a+3*d)]
 case 7:return ['Half of '+2*e+' beads make one bracelet. How many beads?',row(2,13),e,'Two identical bracelets use the whole necklace.',2*e+' ÷ 2 = '+e]
 case 8:return ['After trading '+a+' coins away you have '+e+'. How many did you start with?',row(a),e+a,'Undo the trade by adding the coins back.',e+' + '+a+' = '+(e+a)]
 case 9:return ['One quarter of '+4*a+' lamps will light the gate. How many?',rows(4,a,18),a,'Choose one of four equal rows.',4*a+' ÷ 4 = '+a]
 case 10:return ['Walk around a rectangular garden '+a+' m by '+b+' m. How many metres?',rows(b,a,15),2*(a+b),'Include both long and both short sides.',a+' + '+b+' + '+a+' + '+b+' = '+2*(a+b)]
 case 11:return ['A square mosaic has '+a+' tiles along each side. How many tiles cover it?',rows(a,a),a*a,'There are as many rows as tiles in a row.',a+' × '+a+' = '+a*a]
 }
}
function workshop(root,s,r,t,age,u){
 const {key,date,history,queue,unlocked}=progress14(s,r,age)
 const i=unlocked.find(a=>String(a.i)===q.get('skill'))?.i??queue[0]?.i??0
 const h=history[i]||{level:0,rounds:0}
 let j=0,miss=false,first=0,deck=[0,1,2,3],last=false
 const back=link(u,'‹ Ganita')
 function showQuestion(){
 const [prompt,art,answer,hint,why]=puzzle14(i,(h.rounds||0)*5+deck[j],age)
 const choices=[answer,answer+1,answer>1?answer-1:answer+2]
 for(let k=2;k;k--){let v=Math.floor(Math.random()*(k+1));[choices[k],choices[v]]=[choices[v],choices[k]]}
 root.innerHTML=back+'<section class="paper math14"><small>Aryabhata’s workshop · '+(j+1)+' / '+deck.length+'</small><h1>'+skills14[i]+'</h1><div>'+art+'</div><h2 tabindex="-1">'+prompt+'</h2><div>'+choices.map(n=>'<button data-answer="'+n+'">'+n+'</button>').join('')+'</div><output aria-live="polite"></output><button id="help14">Show a clue</button></section><details><summary>Choose a skill</summary>'+unlocked.map(z=>link(u+'&practice=1&skill='+z.i,z.label+' · '+(z.level||0)+'/3','line')).join('')+'</details><p>Practice stays on this browser. Try again on different days to light three stars.</p>'
 const msg=root.querySelector('output')
 root.querySelector('h2').focus({preventScroll:true})
 const help=()=>{miss=true;msg.textContent=hint}
 $('help14').onclick=help
 for(let btn of root.querySelectorAll('[data-answer]'))btn.onclick=()=>{
 if(+btn.dataset.answer!==answer){help();btn.disabled=true;return}
 if(!miss)first++
 else if(deck.length===4)deck.push(4)
 for(let b of root.querySelectorAll('[data-answer]'))b.disabled=true
 msg.textContent='✦ '+why
 const next=$('help14');next.textContent=j+1===deck.length?'See my stars':'Next puzzle';next.focus()
 next.onclick=()=>{if(++j<deck.length){miss=false;showQuestion();return}
 if(last)return;last=true
 if(reader(s,t).owner!==r.owner||s.getItem('kautara.atlas.age.'+r.owner)!=age&&s.getItem('kautara.atlas.age.'+r.owner)){location.reload();return}
 const state=progress14(s,r,age).history,old=state[i]||h
 const clean=first===deck.length,earned=clean&&old.last!==date
 const level=Math.min(3,(old.level||0)+Number(earned))
 state[i]={rounds:old.rounds+1,level,last:earned?date:old.last,due:clean?date+[1,1,3,7][level]:date+1}
 s.setItem(key,JSON.stringify(state))
 root.innerHTML=back+'<section class="paper math14"><h1>'+skills14[i]+'</h1><h2>'+first+' of '+deck.length+' without help</h2><p>'+('✦ '.repeat(level))+' '+level+' of 3 recall days</p><p>'+(clean?'Show someone how you found the answer.':'You worked through the tricky part. Come back tomorrow for a new example.')+'</p>'+link(u+'&practice=1&skill='+i,'Try another set')+'</section>'+practiceLink(s,r,age,u)
 }
 }
 }
 showQuestion()
}
// Stable concept keys, independent from numbered cloud discoveries.
const festival14=[
['count','Lamps by the ghat','grid','Light this many lamps',3,5,8],
['ten','A string of ten','coin','Bundle beads into tens and ones',10,12,16],
['share','Roti for two','plate','Give one child half. Then share a second roti into quarters',2,1,3],
['dots','Petals for Bindu','grid','Make two equal rows of this many petals',2,3,4],
['length','Measure the sari','line','Each hop is one handspan. Reach this mark',3,5,7],
['hour','Temple clock','clock','Set the hour for the procession',3,6,9],
['tally','Bundles at the market','grid','Fill a row of five. Add this many more',1,3,5],
['quarter','Four friends','plate','Choose quarters for this many friends',1,2,4],
['mirror','A door of flowers','mirror','Reflect the flowers across the gold seam',1,3,5],
['trade','The sweet seller','coin','Pay the exact price with as few coins as possible',7,13,21],
['place','Aryabhata’s counting room','coin','Build the smallest stack of notes and coins worth',103,132,205],
['change','The kite stall','coin','Give change from ₹100. The kite costs',80,56,27],
['round','The brass bazaar','coin','Round the price to the nearest ten. Use the fewest pieces',23,68,146],
['half','The travelling kitchen','plate','Use quarters to serve this share','½','¾','¼'],
['eighth','A feast for eight','slice','Use eighths to match this share','¼','½','¾'],
['symmetry','Surajkund foldout','mirror','Complete the mirror design',7,11,13],
['minute','Meet at the stepwell','clock','Set both hands',3.5,6.25,9.75],
['elapsed','The Jaipur train','clock','Leave at 2 o’clock. Add this many minutes',30,75,135],
['week','Festival fortnight','line','It is Monday, day 1. Find this day in the first week','Friday','Sunday','Wednesday'],
['east','The eastern gate','line','Start at 4. Travel east this many steps',3,5,6],
['groups','Rows of jasmine','grid','Build three rows of this many blossoms',2,3,4],
['area','The courtyard tiles','grid','Make a rectangle of 2 rows with this area',6,10,8],
['balance','The spice scales','scale','Balance the left tray. Each seed weighs 2 g',6,10,14],
['sequence','Steps of the baoli','line','Continue the pattern','2, 4, 6','1, 4, 7','11, 9, 7'],
['budget','A garland and a kite','coin','Pay for both items with the fewest pieces','₹20 + ₹12','₹54 + ₹21','₹86 + ₹37'],
['virahanka','Virahāṅka’s staircase','line','Add the last two counts of short and long step patterns','1, 2, 3','2, 3, 5','3, 5, 8'],
['parity','Odd lanterns','grid','Light only the odd numbered lamps through',5,9,13],
['cipher','One symbol, one digit','scale','Both lotuses stand for the same digit. Solve for one','2x = 8','2x = 14','2x = 18'],
['multiples','Idli and vada','grid','Mark common multiples up to 15 for','2 and 3','2 and 5','3 and 5'],
['integer','Below the stepwell','line','Start at zero, descend 5 and climb back this many',1,3,8],
['decimal','The silk merchant','line','Each step is one tenth of a metre. Measure','0.4 m','0.9 m','1.2 m'],
['tile','Stone mosaics','grid','Fill a rectangle three rows tall. Its area is',6,9,15],
['ratio','Two scoops of saffron','scale','One batch uses two scoops. Set the scoops for this many batches',3,4,6],
['square','Baudhāyana’s courtyard','proof','Build squares on a right triangle’s sides',3,4,5],
['profit','Keeping the accounts','coin','Build the profit with the fewest pieces. Buy for ₹80 and sell for',105,144,209],
['fraction','The last roti','slice','Show the pieces left from a whole after serving','⅛','¼','⅝']
]
function spec14([tag,title,kind,story,...args],j){
 const v=args[j],size=kind==='slice'?8:4
 let target=({dots:v*2,tally:v+5,change:100-v,round:Math.round(v/10)*10,half:[2,3,1][j],eighth:[2,4,6][j],elapsed:2+v/60,week:[5,7,3][j],east:4+v,groups:v*3,balance:v/2,sequence:[8,10,5][j],budget:[32,75,123][j],virahanka:[5,8,13][j],cipher:[4,7,9][j],integer:v-5,decimal:[4,9,12][j],ratio:2*v,profit:v-80,fraction:[7,6,3][j]})[tag]??v
 let width=({dots:v,groups:v,area:v/2,tile:v/3})[tag]||5
 let mask=tag==='parity'?Array.from({length:(v+1)/2},(_,k)=>2*k):tag==='multiples'?[[5,11],[9],[14]][j]:kind==='mirror'?Array.from({length:9},(_,i)=>i).filter(i=>(v>>i%4)&1).map(i=>Math.floor(i/3)*3+2-i%3):null
 let label=tag==='minute'?Math.floor(v)+':'+(v%1*60):tag==='share'?['½','¼','¾'][j]:tag==='integer'?v+' steps':v
 return {tag,title,kind,j,story:tag==='share'?'Split this roti into quarters. Serve '+label+'.':story+' · '+label,target,size,width,mask,v}
}
function festivalMenu14(s,r,age,u){
 const data=festivalRecord14(s,r)
 return '<section class="paper"><h2>The lantern fair</h2><p>Help Bindu open the night market. Build, share and measure with Aryabhata.</p>'+['First steps · 5+','Market mysteries · 8+','The observatory · 11+'].map((title,b)=>{
 const rows=festival14.slice([0,10,25][b],[10,25,36][b]),won=rows.filter(([tag])=>data[tag]?.won).length
 return '<details '+(b===(age<8?0:age<11?1:2)?'open':'')+'><summary>'+title+' · '+won+'/'+rows.length+'</summary>'+rows.map(([tag,title])=>link(u+'&fair='+tag,(data[tag]?.won?'✦ ':'')+title,'line')).join('')+'</details>'
 }).join('')+'<small>Fair progress stays on this browser, separate from Atlas discoveries.</small></section>'
}
function festivalRecord14(s,r){
 try{return JSON.parse(s.getItem('kautara.fair.1.'+r.owner)||'{}')||{}}catch{return {}}
}
function fair14(root,s,r,t,u,mission){
 const [tag,title,kind]=mission,key='kautara.fair.1.'+r.owner,prior=festivalRecord14(s,r)[tag]
 let j=prior?.won?0:prior?.stage||0,help=!!(!prior?.won&&prior?.help),state,mask,notes
 const num=(n)=>String(n).padStart(2,'0')
 function reset(){state=kind==='clock'?12:tag==='east'?4:0;mask=[];notes=[]}
 reset()
 function render(){
 const a=spec14(mission,j),{v,target,width,size}=a
 const icon=(id,cls='')=>'<img class="'+cls+'" src="art/ka14-ico'+id+'.webp" alt="">'
 const btn=(name,action)=>'<button data-act="'+action+'">'+name+'</button>'
 const controls=(step=1)=>btn('−'+step,-step)+btn('+'+step,step)
 const cells=(n,create)=>Array.from({length:n},(_,i)=>create(i)).join('')
 let board='',tools='',hint='',result='',ok=false
 if(kind==='coin'){
 const value=notes.reduce((x,y)=>x+y,0),min=Math.floor(target/100)+Math.floor(target%100/10)+target%10
 board='<strong>₹'+value+'</strong><div>'+notes.map(x=>'<span class="rupee">'+icon(83)+'₹'+x+'</span>').join('')+'</div>'
 tools=[1,10,100].slice(0,target<100?2:3).map(x=>btn('₹'+x,x)).join('')+btn('Undo','undo')
 ok=value===target&&notes.length===min
 hint=value===target?'Exchange ten small pieces for one larger piece.':value>target?'You have too much. Undo a piece.':({change:'Count up from the price to 100.',profit:'Keep only what is left after the ₹80 cost.',round:'Look at the ones. Five or more rounds up.'})[tag]||'Start with the biggest piece that fits.'
 result='₹'+target+' in '+min+' pieces'
 }else if(kind==='grid'||kind==='mirror'){
 const mirror=kind==='mirror',count=mirror?9:['dots','groups','area','tile'].includes(tag)?target:15
 const grid=(locked)=>'<div class="squares" style="--cols:'+(mirror?3:width)+'">'+cells(count,i=>{
 const on=locked?!!(v>>(i%4)&1):mask.includes(i)
 return '<button aria-label="Place '+(i+1)+'" aria-pressed="'+on+'" '+(locked?'disabled':'data-act="cell'+i+'"')+'>'+(on?icon(mirror?82:['dots','groups','area'].includes(tag)?15:18):i+1)+'</button>'}).trim()+'</div>'
 board=mirror?'<div class="reflection">'+grid(true)+grid(false)+'</div>':grid(false)
 ok=a.mask?mask.length===a.mask.length&&a.mask.every(i=>mask.includes(i)):mask.length===target
 hint=mirror?'Count from the gold seam on both sides.':tag==='parity'?'Start at 1. Skip every second lamp.':tag==='multiples'?'Each lit number must divide evenly by both numbers.':mask.length>target?'Tap an extra tile to take it away.':'Count each full row, then check the spaces.'
 result=mirror?'Each flower has a twin across the seam.':a.mask?'Lit numbers · '+a.mask.map(i=>i+1).join(', '):mask.length+' tiles in place'
 }else if(kind==='plate'||kind==='slice'){
 board='<div class="roti">'+cells(size,i=>'<button data-act="cell'+i+'" aria-label="Slice '+(i+1)+'" aria-pressed="'+mask.includes(i)+'" style="--i:'+i+';--end:'+(size===8?0:50)+'%;--angle:'+360/size+'deg"></button>')+'</div><strong>'+mask.length+' / '+size+' on the plate</strong>'
 tools=cells(size,i=>btn((mask.includes(i)?'✓ ':'')+(i+1),'cell'+i))
 ok=mask.length===target
 hint=tag==='fraction'?'Take the served pieces away from all eight.':'One half fills half the circle. A quarter takes only half that much.'
 result=target+' of '+size+' equal parts'
 }else if(kind==='clock'){
 board='<div class="dial">'+cells(12,i=>'<span style="--i:'+i+'">'+'<b>'+(i||12)+'</b></span>')+'<i style="transform:rotate('+state*30+'deg)"></i><i class="minutes" style="transform:rotate('+state*360+'deg)"></i></div>'
 tools=btn('−1 hour',-1)+btn('+1 hour',1)+(tag==='hour'?'':btn('+15 min',.25))
 ok=state%12===target%12;hint='The turquoise hand travels a quarter circle in 15 minutes. The gold hand points to the hour.'
 result=Math.floor(target)+':'+num(target%1*60)
 }else if(kind==='line'){
 const low=tag==='integer'?-5:0
 board='<div class="path14">'+cells(low?11:14,i=>'<button data-act="at'+(i+low)+'" aria-pressed="'+(i+low===state)+'">'+(i+low===state?icon(68):'')+(i+low)+'</button>')+'</div>'
 ok=state===target;hint=({integer:'Going down subtracts. Climbing adds.',virahanka:'Each new term is the sum of its two neighbours on the left.',decimal:'One metre contains ten tenths.',sequence:'Look for the same jump between neighbours.',week:'Count Monday as 1, not 0.'})[tag]||'Start from the marked position. Each space counts as one step.'
 result=tag==='decimal'?target+' tenths = '+target/10+' m':'Mark '+target
 }else if(kind==='proof'){
 board='<div class="squares" style="--cols:'+Math.max(1,state)+'">'+cells(state*state,i=>'<span>'+icon(82)+'</span>')+'</div><strong>'+state+' × '+state+' = '+state*state+'</strong>'
 tools=controls();ok=state===target;hint='Set the side length. The number of tiles is its square.'
 result=j===2?'A 3–4–5 triangle has a right angle. The two smaller squares cover 9 + 16 = 25 tiles, just like the largest.':state*state+' square tiles'
 }else{
 const factor=tag==='ratio'?1:2
 board='<div class="beam14" style="transform:rotate('+Math.sign(state-target)*9+'deg)">'+icon(73)+'</div><b>'+target*factor+' ↔ '+factor+' × '+state+' ?</b><div>'+cells(state,()=>icon(15))+'</div>'
 tools=controls()+btn('+2',2);ok=state===target;hint=state>target?'The right side is heavy. Take some away.':tag==='ratio'?'Add two scoops for each batch.':'Two equal groups must match the total.'
 result=target*factor+' ↔ '+factor+' × '+state
 }
 root.innerHTML=link(u,'‹ Ganita')+'<section class="paper fair14"><small>The lantern fair · '+(j+1)+' of 3</small><h1>'+title+'</h1><h2>'+a.story+'</h2><div class="bench">'+board+'</div>'+tools+'<nav>'+btn('Reset','reset')+btn('Check','test')+'</nav><output role="status"></output></section>'
 const out=root.querySelector('output')
 for(let b of root.querySelectorAll('[data-act]'))b.onclick=()=>{
 const action=b.dataset.act
 if(action==='test'){

 if(reader(s,t).owner!==r.owner){location.reload();return}
 const data=festivalRecord14(s,r),old=data[tag]||{}
 if(!ok){help=true;out.textContent=hint
 if(!old.won&&(old.stage||0)===j){data[tag]={...old,concept:tag,stage:j,help:true};try{s.setItem(key,JSON.stringify(data))}catch{out.textContent+=' Storage full. Practice is not saved.'}}
 return}
 help=help||!!(!old.won&&old.help)
 const completed=j===2
 data[tag]={concept:tag,stage:completed?0:j+1,won:!!old.won||completed,help,independent:!!old.independent||completed&&!help}
 try{s.setItem(key,JSON.stringify(data))}catch{out.textContent='Storage is full. This result has not saved.';return}
 root.querySelectorAll('button').forEach(el=>el.disabled=true)
 out.innerHTML='<p>✦ '+result+'</p>'+(completed?'<p>'+icon(82)+' A new lantern glows for Bindu.</p>'+link(u,'See my lanterns','gold'):btn('Next challenge','next'))
 const go=out.querySelector('button')
 if(go){go.onclick=()=>{j++;reset();render()};go.focus()}
 return
 }
 if(action==='reset')reset()
 else if(action==='undo')notes.pop()
 else if(action.startsWith('cell')){const i=+action.slice(4);mask=mask.includes(i)?mask.filter(x=>x!==i):[...mask,i]}
 else if(action.startsWith('at'))state=+action.slice(2)
 else if(kind==='coin'){if(notes.length<22)notes.push(+action)}
 else if(kind==='clock')state=(state+Number(action)+12)%12||12
 else state=Math.max(0,Math.min(kind==='proof'?5:15,state+Number(action)))
 render();root.querySelector('[data-act="'+action+'"]')?.focus({preventScroll:true})
 }
 }
 render()
}

try{show()}catch{root.innerHTML='<h1>Atlas resting</h1><p>Check browser storage and family links. No saves were replaced.</p>'}
window.addEventListener('atlas-sync',e=>{if(e.detail?.review||e.detail?.waiting)$('syncStatus').textContent='Check lesson sync in Parents. ';if(!$('game')&&!root.querySelector('.fair14,.math14')&&t>=0)show()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
