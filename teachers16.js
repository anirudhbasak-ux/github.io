'use strict'
const goals16={
ganita:['Predict equal jumps','Count by equal groups','Reflect across a line','Represent a product with arches'],
vigyan:['Separate colours in sunlight','Redirect a beam','Plan two reflections','Compare shadow sizes'],
prakriti:['Trace water to roots','Order life stages','Trace pollen between flowers','Build a food chain'],
itihas:['Order undisturbed soil layers','Separate evidence from inference','Connect stairs to water levels','Check a claim against dated plans'],
parampara:['Repeat a beat sequence','Find rotational repetition','Reverse a dance sequence','Vary a repeating pattern'],
ghar:['Infer a use from an object','Reconstruct a torn picture','Restore a missing recipe step','Ask an open question']}
document.querySelector('#plans').innerHTML=Lights.ids.map(w=>'<h2>'+w[0].toUpperCase()+w.slice(1)+'</h2>'+Wonders15.chapters[w].map(([title,idea,paper],j)=>`<details><summary>${j+1} · ${title}</summary><p>Grades ${w==='itihas'?'4–6':w==='ghar'?'1–3':'2–5'} · 12 minutes</p><strong>${goals16[w][j]}</strong><p><a href="classroom.html?world=${w}&amp;chapter=${j+1}">Show this chapter →</a></p><p>Before moving, ask “What do you notice? Which clue would you try first?”</p><p>Listen for this idea — ${idea}</p><p>Paper activity — ${paper} Sketch what happened and circle the most important clue.</p><p>Exit question — What could you change to test your idea again?</p></details>`).join('')).join('')
