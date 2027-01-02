// Stable Atlas numbers. The groups follow subject matter, independent of display rank or age.
export const places=[
 ['ganita','Peacock Landing','sky-0',[1,4,25,26,30],'flower0 sparrow butterfly peacock','Count the steps between the feathers.'],
 ['ganita','The Factor Vault','sky-2',[2,29,31,34],'ring feather moon sun','Find the numbers that turn the same wheel.'],
 ['ganita','Mirror Court','sky-3',[27,28,36,37],'flower1 flower2 butterfly peacock','Look for the square hiding in a pattern.'],
 ['ganita','The Balance Arch','gdn-gate-open',[3,32,33,35],'pot0 flower0 sparrow deer','Keep the two sides in balance.'],
 ['vigyan','Prism Pavilion','rainbow-0',[5,6,42,51,59,60,62],'flower2 butterfly dragonfly peacock','Follow a wave from its source.'],
 ['vigyan','The Sky Terrace','worlds-2',[7,8,55,56,57,58],'moon sparrow hornbill sunbird','Track the sky as the Earth moves.'],
 ['vigyan','The Courtyard Lab','flow1',[38,39,40,41,48,49,50,52,53,54],'grass pot1 dragonfly kingfisher','Change one thing and watch what follows.'],
 ['vigyan','Seed House','rainbow-1',[43,44,45,46,47,61],'grass flower1 caterpillar butterfly','Look for life inside a seed.'],
 ['prakriti','Rain Pool','forest-1',[9,73,74,75,82,83,84,85,86],'grass frog dragonfly egret','Follow a raindrop through the seasons.'],
 ['prakriti','Pawprint Path','forest-2',[10,12,63,64,65,66,67,68],'grass flower2 butterfly deer','Find the visitors who left these prints.'],
 ['prakriti','Wing Island','flow2',[11,69,70,71,72,76,77,78,79,80,81],'grass dragonfly kingfisher egret','Make room for wings along the shore.'],
 ['prakriti','The High Pass','worlds-1',[87,88,89,90,91,92,93],'flower1 butterfly sparrow hornbill','Find the paths that cross mountains.'],
 ['itihas','The Dig','forest-3',[13,14,15,125,126,127,148,149,150,160,162,166,169,170,171,174],'pot0 ring feather sparrow','Rebuild a story from the evidence.'],
 ['itihas','Makers’ Hall','memory-1',[128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143],'feather flower1 butterfly sunbird','Meet people who changed what seemed possible.'],
 ['itihas','The People’s Steps','flow4',[144,145,146,147,151,163,164,165,167,168,172,173,175,176,177,178,179,180],'grass flower0 sparrow peacock','Discover whose voices shaped a community.'],
 ['itihas','Anant’s Fort','worlds-3',[16,152,153,154,155,156,157,158,159,161,181,182,183,184],'moon flower2 hornbill peacock','See the fort through different eyes.'],
 ['parampara','Drum Court','river-0',[17,20,201,203,204,205,206],'flower1 flower2 feather sparrow','Find the beat that brings a pattern home.'],
 ['parampara','Rangoli House','river-1',[18,185,186,187,188,189,202],'flower2 flower1 flower0 butterfly','See how a design repeats and turns.'],
 ['parampara','The Dance Hall','river-3',[19,190,191,192,193,207,208,209,210,211],'flower0 flower1 feather peacock','Read the stories in gestures and rituals.'],
 ['parampara','Festival Steps','flow5',[194,195,196,197,198,199,200],'moon flower0 flower2 sparrow','Follow the seasons to the river.'],
 ['ghar','Nani’s Kitchen','memory-2',[23,98,99,100,101,102,103,111,112,113,114,115],'leaf mango flower0 laddoo','Remember a recipe through its ingredients.'],
 ['ghar','The Key Cupboard','memory-0',[21,94,95,96,97,104,105],'ring feather pot2 sparrow','Find the tools that made a home.'],
 ['ghar','Story Courtyard','flow3',[22,106,107,108,109,110,121,123,124],'pot1 flower1 butterfly peacock','Pass a family story to the next listener.'],
 ['ghar','The Orchard','gdn-garden-day',[24,116,117,118,119,120,122],'grass flower2 mango sunbird','Watch a family garden through the year.']
].map(([world,name,image,ids,parts,clue],id)=>({id,world,name,image:'art/'+image+(/flow/.test(image)?'.jpg':'.webp'),ids,parts:parts.split(' '),clue}))
export const homeOf=n=>places.find(p=>p.ids.includes(n))
export const stages=['Asleep','First light','Stirring','In bloom','Restored']
export const phase=(p,count)=>count===0?0:1+Math.floor((count-1)*3/(p.ids.length-1))
export const tally=(p,won)=>p.ids.filter(n=>won.has(n)).length
export function scene(p,count){
 const k=phase(p,count)
 if(places[p.id]===p)return '<div class="painting bespoke step'+k+'" role="img" aria-label="'+p.name+' · '+stages[k]+'"><img class="land" alt="" src="art/kingdom-'+p.id+'-'+k+'.webp"></div>'
 const layers=p.parts.slice(0,k).map((name,i)=>{
 const flying=['moon','sun','dragonfly','butterfly','sunbird','hornbill'].includes(name)
 return '<img alt="" class="arrival a'+i+(flying?' high':'')+'" src="art/gdn-'+name+'.webp">'
 }).join('')
 return '<div class="painting step'+k+'" role="img" aria-label="'+p.name+' · '+stages[k]+'"><img alt="" class="land" src="'+p.image+'">'+layers+'</div>'
}
export function keepsake(wins,all,items,month){
 const marked=new Set(wins.map(([n])=>n)),through=new Set(all.filter(([,d])=>d&&d.slice(0,7)<=month).map(([n])=>n))
 const featured=places.filter(p=>tally(p,marked)).sort((a,b)=>tally(b,marked)-tally(a,marked))
 if(!featured.length)return ''
 return '<section class="souvenir"><small>KAUTARA · '+month+'</small><h2>Places I helped bring back</h2><div class="folioGrid">'+featured.map(p=>{
 const example=items.find(x=>marked.has(x.n)&&p.ids.includes(x.n))
 return '<article>'+scene(p,tally(p,through))+'<strong>'+p.name+'</strong><p>'+tally(p,marked)+' new · '+example.title.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p></article>'
 }).join('')+'</div><p>Which place would you take someone to first?</p></section>'
}
