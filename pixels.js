// Keep atlas cells at or below the source pixel budget, including Retina displays.
if(typeof document!=='undefined'&&typeof window!=='undefined'&&window.devicePixelRatio){
 const resolution=()=>{
 const density=Math.max(1,window.devicePixelRatio)
 for(const [name,pixels] of [['scene',760],['full',1536],['guide',1980]])document.documentElement.style.setProperty('--'+name+'-width',Math.floor(pixels/density)+'px')
 }
 resolution();window.addEventListener('resize',resolution)
}
