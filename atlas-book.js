import {progress as restoredProgress} from './restoration.js'
import {places,homeOf,phase,stages} from './places.js?v=3'
import {items,hooks} from './atlas-data.js?v=discovery21'
import {reader,complete,record} from './atlas-store.js?v=atlas17'
import {play,task15,model,shell,picture15} from './atlas-studio.js?v=wonder15'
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
 if(Lights.ids.includes(q.get('book'))){shelf15(s,r,age,all,q.get('book'));return}
 if(!Lights.ids.includes(world)){
 root.innerHTML=heading+'<h1>Explorer’s Atlas</h1>'+link(base+'&book=itihas','✦ Book of Wonders')+link('restore.html?trail='+t,'My 24 places')+'<p>Atlas discoveries are separate from library lessons. Solve a mystery to paint a page in your book.</p><div class="grid">'+Lights.ids.map(w=>{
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
 const prev=memory15(s,r,x.n)
 note15(s,r,x.n,{seen:prev.seen||day15(),independent:!!prev.independent||(!stats.misses&&!stats.helped)})
 queueMicrotask(()=>queueMicrotask(()=>bind15(s,r,age)))
 if(r.link)$('syncStatus').textContent='Saved here · checking Atlas sync…';window.KCloud?.sync(t,false)
 }catch{$('hint').textContent='Could not save. Check storage and the selected trail before trying again.';return false}
 const won=new Set(items.filter(done).map(y=>y.n))
 const place=places.find(p=>String(p.id)===q.get('fromPlace')&&restoredProgress(p,age,won).ids.includes(x.n))||homeOf(x.n)
 const {count,ids:targets,stage:earnedStage}=restoredProgress(place,age,won)
 const restored=link('restore.html?trail='+t+'&place='+place.id,place.name+' · '+stages[earnedStage]+' · '+count+'/'+targets.length+' →')
 const linkId=x.subject==='ganita'?x.id.slice(7):x.id
 const library='library.html?atlasTrail='+t+'&atlasWorld='+w+'#'+x.subject+'/try-'+band+'/'+linkId
 return '<h2>✦ '+(!side&&!next?'Atlas page earned':'Discovery saved')+'</h2><p>'+text+'</p>'+restored+wonder15(x,age)+link(base+'&book='+w,'Book of Wonders')+(side?'<p>Look for the new seal beside Bindu’s discovery link.</p>':'')+'<nav>'+(side?link(w+'.html?trail='+t,'Return to Bindu','gold'):next?link(u+'&play='+next.n,'Next · '+title(next),'gold'):link(u+'&page='+x.n,'See my page','gold'))+'</nav>'+(w==='ganita'?link(u+'&practice=1','Practise with Aryabhata'):'')+link(library,'Try the separate library lesson ↗')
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
 root.innerHTML=heading+'<h1>'+cap(w)+'</h1>'+link(base,'‹ Explorer’s Atlas')+link(base+'&book='+w,'✦ Book of Wonders')+(w==='ganita'?festivalMenu14(s,r,age,u)+practiceLink(s,r,age,u):'')+'<div class="paper"><h2>Side quests</h2>'+quests.map((x,i)=>x?link(u+'&scene='+i,'<em>'+(done(x)?'✓':'→')+'</em>'+title(x)+'<small>'+sides[i].group+'</small>','line'):'<small>'+sides[i].group+' · from age '+sides[i].age+'</small>').join('')+'</div>'+(groupsHere.length?'<h2>Choose a mystery</h2>'+groupsHere.map(g=>link(u+'&page='+trail(g)[0].n,'<em>'+trail(g).filter(done).length+' / '+trail(g).length+'</em>'+g,'line')).join(''):'<p>More mysteries open as you grow.</p>')+foot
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
 const choices=options16(i,(h.rounds||0)*5+deck[j],age,answer)
 for(let k=2;k;k--){let v=Math.floor(Math.random()*(k+1));[choices[k],choices[v]]=[choices[v],choices[k]]}
 root.innerHTML=back+'<section class="paper math14"><small>Aryabhata’s workshop · '+(j+1)+' / '+deck.length+'</small><h1>'+skills14[i]+'</h1><div>'+art+'</div><h2 tabindex="-1">'+prompt+'</h2><div>'+choices.map(n=>'<button data-answer="'+n+'">'+n+'</button>').join('')+'</div><output aria-live="polite"></output><button id="help14">Show a clue</button></section><details><summary>Choose a skill</summary>'+unlocked.map(z=>link(u+'&practice=1&skill='+z.i,z.label+' · '+(z.level||0)+'/3','line')).join('')+'</details><p>Practice stays on this browser. Try again on different days to light three stars.</p>'
 const msg=root.querySelector('output')
 root.querySelector('h2').focus({preventScroll:true})
 const help=()=>{miss=true;msg.textContent=hint}
 $('help14').onclick=help
 for(let btn of root.querySelectorAll('[data-answer]'))btn.onclick=()=>{
 if(+btn.dataset.answer!==answer){help();btn.disabled=true
 if(i===10){
 const garden=root.querySelector('.tray').parentElement,rows=[...garden.querySelectorAll('.tray')],a=rows[0].children.length,b=rows.length
 garden.className='garden16'
 if(+btn.dataset.answer===a*b){msg.textContent='That counts the flowers inside. Trace the outside edge instead.';garden.classList.add('area16')}
 else if(+btn.dataset.answer===a+b){msg.textContent='You walked only two sides. Keep going around the other two.';garden.classList.add('half16')}
 }
 return}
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
 state[i]={rounds:old.rounds+1,level,clean,last:earned?date:old.last,due:clean?date+[1,1,3,7][level]:date+1}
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
const jobs16=["Light $ lamps for Bindu.", "Make ₹$ using just tens and ones. Use the fewest pieces.", "Serve Bindu @ of a roti.", "Make two full rows of $ petals.", "Lay handspans along the sari until you reach $.", "Set the clock to $ o’clock.", "Start with five. Light $ more lamps.", "Give each of $ friends a quarter of a roti.", "Copy the flowers as if you were looking in a mirror.", "Pay ₹$ using as few coins and notes as you can.", "Build ₹$ with hundreds, tens and ones. Use the fewest pieces.", "The kite costs ₹$. Give change for ₹100 using the fewest pieces.", "Round ₹$ to the nearest ten. Pay with the fewest pieces.", "Use equal quarters to serve $ of a roti.", "Serve $ of a roti using eighths.", "Reflect the pattern across the golden seam.", "Set the clock for @.", "The train leaves at two. Move the hands forward $ minutes.", "Find $ in the week that starts on Monday.", "Start at four. Move $ spaces east.", "Make three full rows of $ jasmine flowers.", "Make two full rows using $ tiles altogether.", "Balance $ grams using seeds that each weigh two grams.", "Find the next number after $.", "Pay both prices together using the fewest pieces. The prices are $.", "Add the last two numbers to continue this pattern: $.", "Light the odd numbers from one through $.", "Find the value of one lotus if $.", "Mark every multiple shared by $ up to 15.", "From zero go down five steps, then climb $ steps. Where are you?", "Each space is a tenth of a metre. Mark $.", "Arrange $ stones into three full rows.", "Each batch needs two scoops. Measure enough for $ batches.", "Grow a square with $ tiles along each side.", "Buy for ₹80 and sell for ₹$. Show the profit with the fewest pieces.", "Show what remains after serving $ of a whole roti."]
function pieces16(total,bills){
 const best=[0]
 for(let i=1;i<=total;i++)best[i]=1+Math.min(...bills.filter(b=>b<=i).map(b=>best[i-b]))
 return best[total]
}
function options16(i,round,age,answer){
 const a=2+round%4,b=2+Math.floor(round/4)%3,c=1+round%9,d=2+round%3,e=age>=10?10+a:a
 const errors=[[a,b,a*b],[c,10,10+c],[b,a*b,a*b-b],[a,a+b],[a+b,a,b],[a,a+2,a*a],[a+2*d,3*d,a+4*d],[2*e,2*e-2],[e-a,e,2*a],[2*a,4,4*a],[a*b,a+b,a+b+a],[4*a,2*a,a]][i]
 const rank=Math.floor(Math.random()*Math.min(3,answer+1)),out=[answer]
 for(const dir of [-1,1]){
 let need=dir<0?rank:2-rank
 for(let v of [...errors,answer+dir*d,answer+dir,answer+dir*2,answer+dir*3,answer+dir*4,answer+dir*5]){
 if(need&&v>=0&&dir*(v-answer)>0&&!out.includes(v)){out.push(v);need--}
 }
 }
 return out
}
function spec14([tag,title,kind,story,...args],j){
 const v=args[j],size=kind==='slice'?8:4
 let target=({dots:v*2,tally:v+5,change:100-v,round:Math.round(v/10)*10,half:[2,3,1][j],eighth:[2,4,6][j],elapsed:2+v/60,week:[5,7,3][j],east:4+v,groups:v*3,balance:v/2,sequence:[8,10,5][j],budget:[32,75,123][j],virahanka:[5,8,13][j],cipher:[4,7,9][j],integer:v-5,decimal:[4,9,12][j],ratio:2*v,profit:v-80,fraction:[7,6,3][j]})[tag]??v
 let width=({dots:v,groups:v,area:v/2,tile:v/3})[tag]||5
 let mask=tag==='parity'?Array.from({length:(v+1)/2},(_,k)=>2*k):tag==='multiples'?[[5,11],[9],[14]][j]:kind==='mirror'?Array.from({length:9},(_,i)=>i).filter(i=>(v>>i%4)&1).map(i=>Math.floor(i/3)*3+2-i%3):null
 let label=tag==='minute'?Math.floor(v)+':'+(v%1*60):tag==='share'?['½','¼','¾'][j]:tag==='integer'?v+' steps':v
 return {tag,title,kind,j,story:jobs16[festival14.findIndex(m=>m[0]===tag)].replace('$',v).replace('@',label).replace('each of 1 friends','one friend').replace('2x','2 × a lotus'),target,size,width,mask,v}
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
 function reset(){state=tag==='elapsed'?2:kind==='clock'?12:tag==='east'?4:tag==='week'?1:0;mask=[];notes=[]}
 reset()
 function render(){
 const a=spec14(mission,j),{v,target,width,size}=a
 const icon=(id,cls='')=>'<img class="'+cls+'" src="art/ka14-ico'+id+'.webp" alt="">'
 const btn=(name,action)=>'<button data-act="'+action+'">'+name+'</button>'
 const controls=(step=1)=>btn('−'+step,-step)+btn('+'+step,step)
 const cells=(n,create)=>Array.from({length:n},(_,i)=>create(i)).join('')
 let board='',tools='',hint='',result='',ok=false
 if(kind==='coin'){
 const value=notes.reduce((x,y)=>x+y,0),bills=tag==='ten'?[1,10]:tag==='place'?[1,10,100]:[1,2,5,10,20,50,100],min=pieces16(target,bills)
 board='<strong>₹'+value+'</strong><div>'+notes.map(x=>'<span class="rupee">'+icon(83)+'₹'+x+'</span>').join('')+'</div>'
 tools=bills.map(x=>btn('₹'+x,x)).join('')+btn('Undo','undo')
 ok=value===target&&notes.length===min
 hint=value===target?'The amount is right. Can you swap smaller pieces for a larger one?':value>target?'You have too much. Undo a piece.':({change:'Count up from the price to 100.',profit:'Keep only what is left after the ₹80 cost.',round:'Look at the ones. Five or more rounds up.'})[tag]||'Start with the biggest piece that fits.'
 result='₹'+target+' in '+min+(min===1?' piece':' pieces')
 }else if(kind==='grid'||kind==='mirror'){
 const mirror=kind==='mirror',rows16=['dots','groups','area','tile'].includes(tag),count=mirror?9:rows16?target+width:15
 const grid=(locked)=>'<div class="squares" style="--cols:'+(mirror?3:width)+'">'+cells(count,i=>{
 const on=locked?!!(v>>(i%4)&1):mask.includes(i)
 return '<button aria-label="Place '+(i+1)+'" aria-pressed="'+on+'" '+(locked?'disabled':'data-act="cell'+i+'"')+'>'+(on?icon(mirror?82:['dots','groups','area'].includes(tag)?15:18):i+1)+'</button>'}).trim()+'</div>'
 board=mirror?'<div class="reflection">'+grid(true)+grid(false)+'</div>':grid(false)
 ok=a.mask?mask.length===a.mask.length&&a.mask.every(i=>mask.includes(i)):mask.length===target&&(!rows16||mask.every(i=>Array.from({length:width},(_,j)=>Math.floor(i/width)*width+j).every(v=>mask.includes(v))))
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
 const low=tag==='integer'?-5:tag==='week'?1:0
 board='<div class="path14 '+(tag==='week'?'week16':'')+'">'+cells(low===1?7:low?11:14,i=>'<button data-act="at'+(i+low)+'" aria-pressed="'+(i+low===state)+'">'+(i+low===state?icon(68):'')+(low===1?['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]+' '+(i+1):i+low)+'</button>')+'</div>'
 ok=state===target;hint=({integer:'Going down subtracts. Climbing adds.',virahanka:'Each new term is the sum of its two neighbours on the left.',decimal:'One metre contains ten tenths.',sequence:'Look for the same jump between neighbours.',week:'Count Monday as 1, not 0.'})[tag]||'Start from the marked position. Each space counts as one step.'
 result=tag==='week'?v+' is day '+target:tag==='decimal'?target+' tenths = '+target/10+' m':'Mark '+target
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
 root.innerHTML=link(u,'‹ Ganita')+'<section class="paper fair14"><div class="market16"><img src="art/calf-'+j+'.webp" alt="Bindu">'+cells(3,k=>'<img class="'+(k<j?'lit':'dim')+'" alt="" src="art/ka14-ico18.webp">')+'</div><small>The lantern fair · '+(j+1)+' of 3</small><h1>'+title+'</h1><h2>'+a.story+'</h2><div class="bench">'+board+'</div>'+tools+'<nav>'+btn('Reset','reset')+btn('Check','test')+'</nav><output role="status"></output></section>'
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
 root.querySelector('.market16 .dim')?.setAttribute('class','lit');root.querySelectorAll('[data-act]').forEach(el=>el.disabled=true)
 out.innerHTML='<p>✦ '+result+'</p>'+(completed?'<p>'+icon(82)+' A new lantern glows for Bindu.</p>'+fairCard15(mission)+link(u,'See my lanterns','gold'):btn('Next challenge','next'))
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

import {home15,trials15} from './wonder-data15.js?v=16'
const esc15=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const day15=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function memory15(s,r,n){
 try{return JSON.parse(s.getItem('kautara.wonder15.'+r.owner+'.'+n))||{}}catch{return {}}
}
function note15(s,r,n,values){
 try{
 if(reader(s,t).owner!==r.owner)return false
 s.setItem('kautara.wonder15.'+r.owner+'.'+n,JSON.stringify({...memory15(s,r,n),...values}))
 return true
 }catch{return false}
}
function wonder15(x,age,shelf=false){
 const why=task15(x.n,age)[3]
 return '<details class="wonder15" data-card="'+x.n+'"><summary>✦ '+(shelf?esc15(x.title):'Turn over the Wonder Card')+'</summary><div class="reel15"></div><p>'+esc15(why)+'</p><strong>Try it with a grown-up</strong><p>'+esc15(home15[x.n])+'</p>'+(trials15[x.n]?'<div class="test15"></div>':'')+link(url(x.world)+'&play='+x.n,'Play again')+'</details>'
}
function bind15(s,r,age){
 for(const card of root.querySelectorAll('[data-card]')){
 const n=+card.dataset.card,[question,options,seq]=task15(n,age)
 const reel=card.querySelector('.reel15'),test=card.querySelector('.test15')
 card.ontoggle=()=>{
 if(!card.open||reel.childElementCount)return
 let k=seq.length
 function frame(){
 const body=shell(model(n,k,seq[k-1]??-1,seq.length)).replaceAll('id="','id="w'+n+'-').replaceAll('url(#','url(#w'+n+'-')
 reel.innerHTML=body+'<span aria-live="polite">'+(k?'Move '+k+' / '+seq.length+' · '+esc15(n===8?'Sun position '+seq[k-1]:options[seq[k-1]]):esc15(question))+'</span><nav><button data-dir="-1">‹ Back</button><button data-dir="1">Forward ›</button></nav>'
 for(const b of reel.querySelectorAll('[data-dir]')){
 const next=k+Number(b.dataset.dir);b.disabled=next<0||next>seq.length
 b.onclick=()=>{k=next;frame();reel.querySelector('button[data-dir="'+(k===0?1:k===seq.length?-1:b.dataset.dir)+'"]').focus({preventScroll:true})}
 }
 }
 frame()
 const sort=document.createElement('div')
 reel.after(sort)
 sort.innerHTML='<button>Repair Bindu’s picture trail</button>'
 sort.firstElementChild.onclick=()=>{
 const frames=[0,Math.ceil(seq.length/2),seq.length]
 if(seq.length<2)frames.splice(1,1)
 let pos=0
 const scrambled=n%2?[...frames].reverse():[...frames.slice(1),0]
 sort.innerHTML='<p>Put the pictures in order, from the first scene to the last.</p><div class="tiles15">'+scrambled.map(i=>'<button data-frame="'+i+'">'+shell(model(n,i,seq[i-1]??-1,seq.length)).replaceAll('id="','id="sort'+n+'-'+i+'-').replaceAll('url(#','url(#sort'+n+'-'+i+'-')+'<small>'+esc15(!i?'Before the first move':n===8?'Sun position '+seq[i-1]:options[seq[i-1]])+'</small></button>').join('')+'</div><p role="status"></p>'
 const out=sort.querySelector('[role=status]')
 sort.querySelectorAll('[data-frame]').forEach(b=>b.onclick=()=>{
 k=+b.dataset.frame;frame()
 if(k!==frames[pos]){out.textContent='Something happened before this picture. Look at the scene above.';return}
 b.disabled=true;pos++;out.textContent=pos===frames.length?'✦ The story is back in order!':'Now find what came next.'
 })
 }
 if(!test)return
 let step=0,clean=true
 function challenge(){
 const [job,right,other,reason]=trials15[n].slice(step*4)
 const answers=Math.random()<.5?[right,other]:[other,right]
 test.innerHTML='<h3>Another way to use it · '+(step+1)+'/'+trials15[n].length/4+'</h3><p>'+esc15(job)+'</p>'+answers.map(a=>'<button>'+esc15(a)+'</button>').join('')+'<p role="status"></p>'
 const out=test.querySelector('[role=status]')
 for(const b of test.querySelectorAll('button'))b.onclick=()=>{
 out.textContent=reason
 if(b.textContent!==right){clean=false;b.disabled=true;return}
 test.querySelectorAll('button').forEach(el=>el.disabled=true)
 if(!step&&trials15[n].length>4){let more=document.createElement('button');more.textContent='Next experiment';more.onclick=()=>{step++;challenge();test.querySelector('button').focus()};test.append(more);more.focus({preventScroll:true})}
 else{out.textContent+=trials15[n].length===8?' ✦ Both explored.':' ✦ Explored.';if(!note15(s,r,n,clean?{transfer:day15(),retry16:false}:{retry16:true}))out.textContent+=' Practice could not be saved.'}
 }
 }
 challenge()
 }
 }
}
function recall15(el,x,s,r,age){
 const [question,o,seq]=task15(x.n,age),prior=memory15(s,r,x.n)
 let k=0,clean=true,guessed=false,pick=null
 const choices=x.n===8?[0,1,2,3,4]:o.map((_,i)=>i)
 if(x.n%2)choices.reverse()
 function ask(){
 el.innerHTML='<h3>Help Bindu remember · '+esc15(x.title)+'</h3><p>'+esc15(question)+'</p>'+shell(model(x.n,k,seq[k-1]??-1,seq.length))+'<p>Move '+(k+1)+' of '+seq.length+'</p>'+choices.map(i=>'<button data-choice="'+i+'">'+(age<=7?picture15(x.n,i,o[i]):'')+esc15(x.n===8?'Sun position '+i:o[i])+'</button>').join('')+'<p role="status"></p><div hidden><button>I’m sure</button><button>My best guess</button></div>'
 const out=el.querySelector('[role=status]'),confirm=el.lastElementChild
 for(const b of el.querySelectorAll('[data-choice]'))b.onclick=()=>{
 pick=+b.dataset.choice;confirm.hidden=false
 el.querySelectorAll('[data-choice]').forEach(c=>c.setAttribute('aria-pressed',String(b===c)))
 }
 confirm.querySelectorAll('button').forEach((b,index)=>b.onclick=()=>{
 if(pick===null)return
 const hit=pick===seq[k]
 if(!hit)clean=false;if(index)guessed=true
 if(!hit){out.textContent='Look at what changed. Try another move.';el.querySelector('.sky').outerHTML=shell(model(x.n,k,pick,seq.length));confirm.hidden=true;pick=null;return}
 pick=null
 if(++k<seq.length){ask();el.querySelector('button').focus({preventScroll:true});return}
 const today=day15(),later=prior.seen&&prior.seen<today
 const saved=note15(s,r,x.n,{seen:prior.seen||today,review:today,guessed,revisit:!clean,...(clean&&later?{remembered:today}:{})})
 el.innerHTML='<p role="status">'+esc15(task15(x.n,age)[3])+' '+(clean?'✦ You rebuilt the scene!'+(guessed?' Thank you for sharing your guess.':''):'Let’s explore this again another day.')+(saved?'':' Practice could not be saved.')+'</p>'
 })
 }
 ask()
}
function shelf15(s,r,age,all,w){
 const earned=items.filter(x=>complete(s,r,x)),pages=earned.filter(x=>x.world===w)
 let stages=0
 try{const a=JSON.parse(s.getItem(Lights.key(w,t)));if(a&&Lights.read(w,t))stages=a.round?4:Math.min(4,a.stage+Number(a.solved))}catch{}
 const today=day15(),due=earned.filter(x=>x.age<=age).map(x=>({x,h:memory15(s,r,x.n)})).filter(({x,h})=>h.review!==today&&(x.world===w?h.seen!==today:h.seen&&Date.parse(today)-Date.parse(h.review||h.seen)>=604800000)).sort((a,b)=>Number(!!b.h.revisit)-Number(!!a.h.revisit)||Number(!!b.h.guessed)-Number(!!a.h.guessed)||Number(a.x.world===w)-Number(b.x.world===w)||(a.h.review||'').localeCompare(b.h.review||''))
 root.innerHTML='<section id="shelf15">'+link(base,'‹ Explorer’s Atlas')+'<h1>Book of Wonders</h1><nav>'+Lights.ids.map(id=>link(base+'&book='+id,cap(id),id===w?'gold':'')).join('')+'</nav><h2>'+gate15(w)+cap(w)+'</h2>'+link(url(w),'Explore '+cap(w))+(due.length?'<details class="wonder15"><summary>Help Bindu remember · optional</summary><div id="recall15"></div></details>':'')+'<h3>Story · '+stages+' of 4</h3>'+Wonders15.chapters[w].slice(0,stages).map(([name],j)=>Wonders15.card(w,j).replace('Turn over the Wonder Card',name)).join('')+'<h3>Atlas · '+pages.length+' discoveries</h3>'+(pages.map(x=>wonder15(x,age,true)).join('')||'<p>Finish a discovery to paint your first card here.</p>')+(w==='ganita'?fairShelf15(s,r):'')+'</section>'
 if(due.length)recall15($('recall15'),due[0].x,s,r,age)
 bind15(s,r,age)
}
function gate15(w){return '<span class="gate '+w+'"></span>'}
function fairShelf15(s,r){
 const history=festivalRecord14(s,r)
 return '<h3>Lantern Fair · this browser</h3>'+festival14.filter(([tag])=>history[tag]?.won).map(m=>fairCard15(m)).join('')
}
const insights15=["Count each lamp once. How many would glow if you added two more?", "Ten ones make a ten. Can you show 23 using only five coins?", "Equal shares must be the same size. How many quarters make half?", "Two equal rows are a double. Draw two rows of five and count them.", "A measurement needs equal units without gaps. Measure a book in finger widths.", "The short hand points to the hour on the hour. Draw seven o’clock.", "A full row of five lets you count on. What are five and four more?", "Four quarters make one roti. Can six friends have a quarter each from two rotis?", "A reflection swaps left and right. Fold a paper design to check the match.", "Trade ten single rupees for a ten. How many pieces would you need for ₹32?", "A hundred is ten tens. What happens when you add one to 199?", "Check your change by adding it to the price. How much comes back from ₹100 for ₹68?", "Find the tens on either side. Is ₹73 closer to ₹70 or ₹80?", "Two quarters cover half. How many quarters cover a whole and a half?", "Two eighths cover a quarter. Draw three quarters using eighths.", "A mirror keeps each point the same distance from the fold. Where does the middle square go?", "A quarter turn of the long hand takes 15 minutes. What time is a quarter past six?", "An hour holds 60 minutes. What time is 75 minutes after three?", "Seven days bring you back to the same weekday. What comes nine days after Monday?", "East adds steps on this line. Start at 3, go east four and then west two.", "Three equal rows make three groups. Draw three rows of five flowers.", "Area counts the squares inside. Can two different rectangles both cover twelve squares?", "Divide the weight by the weight of one seed. How many 2 g seeds balance 16 g?", "Look at what changes between neighbours. What follows 20, 17, 14?", "Add both prices before making change. How much for ₹36 and ₹29 together?", "The next count comes from the last two. What follows 3, 5, 8, 13?", "Odd numbers leave one lamp without a partner. Does 17 leave one?", "Equal symbols stand for equal amounts. If two flowers cost ₹16, what does one cost?", "A common multiple fits both rhythms. When do groups of four and six first meet?", "Down and up cancel in pairs. Descend seven and climb four. Where are you relative to zero?", "Ten tenths make one metre. How many tenths make 1.5 metres?", "Divide the tile count by three to find the row length. Can 14 tiles fill three equal rows?", "Each batch needs two scoops. How many scoops would eight batches need?", "The two smaller squares cover 9 and 16 tiles. Together they match the 25 tiles of the largest square.", "In this stall there are no extra costs. Subtract the buying price from the selling price. What if both are ₹90?", "Start with eight eighths. If you give away three eighths, how many remain?"]
function fairCard15(mission){
 const [tag,title]=mission,idx=festival14.indexOf(mission)
 return '<details class="wonder15"><summary>✦ '+esc15(title)+'</summary><p>'+esc15(spec14(mission,2).story)+'</p><p>'+esc15(insights15[idx])+'</p>'+link(url('ganita')+'&fair='+tag,'Revisit the stall')+'</details>'
}

try{show()}catch{root.innerHTML='<h1>Atlas resting</h1><p>Check browser storage and family links. No saves were replaced.</p>'}
window.addEventListener('atlas-sync',e=>{if(e.detail?.review||e.detail?.waiting)$('syncStatus').textContent='Check lesson sync in Parents. ';if(!$('game')&&!root.querySelector('.fair14,.math14,#shelf15')&&t>=0)show()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
