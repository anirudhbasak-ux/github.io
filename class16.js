(()=>{
const p=new URLSearchParams(location.search),w=p.get('world'),n=Number(p.get('chapter'))
if(!Lights.ids.includes(w)||!Number.isInteger(n)||n<1||n>4){location.replace('teachers.html');return}
document.body.dataset.demo=n;document.body.dataset.world=w
const script=document.createElement('script')
script.src=(w==='vigyan'?'sun-hall':'lanterns')+'.js?v=field16'
document.body.appendChild(script)
})()
