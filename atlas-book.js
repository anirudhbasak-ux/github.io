import {items,hooks} from './atlas-data.js?v=9'
import {reader,complete,record} from './atlas-store.js?v=paint16'
import {play} from './atlas-studio.js?v=paint16'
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
 const x=scene>=0?quests[scene]:all.find(y=>y.n===+q.get('play')&&y.world===w)
 if(x){
 const g=x.group,set=trail(g),next=set.find(a=>a!==x&&!done(a)),side=scene>=0||x.side
 root.innerHTML='<small>'+cap(w)+' · '+(side?'Side quest':g+' · '+x.order+' / '+set.length)+'</small><h1>'+title(x)+'</h1><div class="paper" id="game"></div><nav>'+back(w)+link(u,'More in '+cap(w))+'</nav>'
 const finish=async (text,stats)=>{
 try{
 let place;const save=()=>place=record(s,t,r.owner,x,stats)
 if(navigator.locks?.request)await navigator.locks.request('sutra.play.lessons',AbortSignal.timeout?{signal:AbortSignal.timeout(3000)}:{},save);else save()
 if(place==='local-only')text+=' Saved on this device only. Your family history is full. Please tell a parent.';else window.KCloud?.sync(t,false)
 }catch{$('hint').textContent='Could not save. Close other lessons and check the selected trail before trying again.';return false}
 const linkId=x.subject==='ganita'?x.id.slice(7):x.id
 const library='library.html?atlasTrail='+t+'&atlasWorld='+w+'#'+x.subject+'/try-'+band+'/'+linkId
 return '<h2>✦ '+(!side&&!next?'Atlas page earned':'Discovery saved')+'</h2><p>'+text+'</p>'+(side?'<p>Look for the new seal beside Bindu’s discovery link.</p>':'')+'<nav>'+(side?link(w+'.html?trail='+t,'Return to Bindu','gold'):next?link(u+'&play='+next.n,'Next · '+title(next),'gold'):link(u+'&page='+x.n,'See my page','gold'))+'</nav>'+link(library,'Try the separate library lesson ↗')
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
 root.innerHTML=heading+'<h1>'+cap(w)+'</h1>'+link(base,'‹ Explorer’s Atlas')+'<div class="paper"><h2>Side quests</h2>'+quests.map((x,i)=>x?link(u+'&scene='+i,'<em>'+(done(x)?'✓':'→')+'</em>'+title(x)+'<small>'+sides[i].group+'</small>','line'):'<small>'+sides[i].group+' · from age '+sides[i].age+'</small>').join('')+'</div>'+(groupsHere.length?'<h2>Choose a mystery</h2>'+groupsHere.map(g=>link(u+'&page='+trail(g)[0].n,'<em>'+trail(g).filter(done).length+' / '+trail(g).length+'</em>'+g,'line')).join(''):'<p>More mysteries open as you grow.</p>')+foot
}
try{show()}catch{root.innerHTML='<h1>Atlas resting</h1><p>Check browser storage and family links. No saves were replaced.</p>'}
window.addEventListener('atlas-sync',e=>{if(e.detail?.review||e.detail?.waiting)$('syncStatus').textContent='Check lesson sync in Parents. ';if(!$('game')&&t>=0)show()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
