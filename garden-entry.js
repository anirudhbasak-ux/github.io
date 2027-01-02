(()=>{
const entry=document.getElementById('garden-entry')
function refresh(){
 const t=document.querySelector('.switch button[aria-pressed=true]')===document.querySelector('.switch button:last-child')?1:0
 entry.href='kingdom.html?trail='+t
 entry.querySelector('span').textContent=(t?'Moon':'Sun')+' · The River That Forgot Its Way'
}
new MutationObserver(refresh).observe(document.querySelector('.switch'),{attributes:true,subtree:true,attributeFilter:['aria-pressed']})
refresh()
})()
