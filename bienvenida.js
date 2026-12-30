// Motivos de luz inspirados en la chakana, los rombos tejidos y el sol.
export function bienvenida(quiet){
 const $=id=>document.getElementById(id)
 const formas=['cruz','rombo','luz','rombo','luz','cruz','luz']
 const lugares=[[7,29],[19,50],[84,23],[92,57],[74,39],[31,26],[61,14],[97,37],[11,72],[86,77],[24,15],[78,59],[39,18],[66,31],[14,39],[5,56],[90,35],[29,68],[58,61],[76,17],[82,47],[36,48],[46,26],[64,77],[3,44],[94,65],[69,54],[52,32]]
 for(const [i,[x,y]] of lugares.entries()){
  const m=document.createElement('i')
  m.className=formas[i%formas.length]
  m.style.cssText='--x:'+x+'%;--y:'+y+'%;--tam:clamp(8px,'+(9+i*11%18)*.078+'vw,28px);--dur:'+(15+i%7*2)+'s;--ret:-'+(4+i*17%26)+'s;--brillo:'+(i%3===0?.59:.39)
  $('destellos').append(m)
 }
 const carga=$('carga'),sala=$('sala'),foco=$('foco')
 let inicial=true,preparada=false,espera,cierre,limite
 function ocultar(){
  clearTimeout(limite);carga.classList.add('listo')
  carga.setAttribute('aria-hidden','true')
 }
 function revisar(){
  const enSala=document.body.dataset.vista==='sala'
  const preparando=enSala?sala.classList.contains('cargando'):!$('detalle').hidden&&foco.querySelector('#enMano span')
  clearTimeout(espera);clearTimeout(cierre)
  if(!preparada||inicial&&preparando)return
  if(preparando){
   // Si la maqueta ya está en memoria se evita el parpadeo de otra portada.
   espera=setTimeout(()=>{
    $('estadoCarga').textContent=enSala?'Preparando la sala':'Preparando la maqueta'
    carga.removeAttribute('aria-hidden');carga.classList.remove('listo')
    clearTimeout(limite);limite=setTimeout(ocultar,11000)
   },440)
  }else{
   const lapso=inicial&&!quiet()?Math.max(0,1450-performance.now()):0
   cierre=setTimeout(()=>{inicial=false;ocultar()},lapso)
  }
 }
 const observar=new MutationObserver(revisar)
 observar.observe(sala,{attributes:true,attributeFilter:['class']})
 observar.observe(foco,{childList:true,subtree:true})
 observar.observe(document.body,{attributes:true,attributeFilter:['data-vista']})
 // La carga inicial espera fuentes e interfaz. No depende de vistas 360° externas.
 limite=setTimeout(()=>{inicial=false;preparada=true;ocultar()},11000)
 requestAnimationFrame(()=>document.fonts.ready.then(()=>{
  preparada=true;revisar()
 }))
}
