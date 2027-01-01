(()=>{
if(!('IntersectionObserver' in window)||!window.matchMedia('(prefers-reduced-motion: no-preference)').matches)return;
const observer=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){observer.unobserve(item.target);item.target.classList.add('inview')}},{threshold:.08});
document.querySelectorAll('.door,.ritual li,#parents h2').forEach((el,i)=>{el.style.setProperty('--cue',el.matches('.door')?i*48+'ms':'0ms');observer.observe(el)});
})();