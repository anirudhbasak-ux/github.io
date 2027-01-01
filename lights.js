'use strict';
const Lights=(()=>{
const ids=['ganita','vigyan','prakriti','itihas','parampara','ghar'],labels=['Feather','Prism','Leaf','Seal','Beat','Flame'];
const key=(w,t)=>'kautara.'+(w==='ganita'?'observatory':w)+'.v1.'+t;
function read(w,t){try{let a=JSON.parse(localStorage.getItem(key(w,t)));if(!a||!Number.isSafeInteger(a.round)||a.round<0||!Number.isInteger(a.stage)||a.stage<0||a.stage>4||typeof a.solved!=='boolean'||!Number.isInteger(a.hints)||!Number.isInteger(a.tries))return 0;return a.stage===4||a.round>0?2:1}catch{return 0}}
function journey(t,current){
const earned=ids.map(w=>w===current||read(w,t)===2),n=earned.filter(Boolean).length;
const i=ids.indexOf(current),next=ids.slice(i+1).concat(ids.slice(0,i+1)).find(w=>!earned[ids.indexOf(w)]);
return {earned,n,next,link:next?next+'.html?trail='+t:'index.html?trail='+t+'#worlds',text:next?'Follow the light to '+next[0].toUpperCase()+next.slice(1):'See the six lights'}
}
return {ids,labels,read,key,journey}
})();
