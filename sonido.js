// El ambiente y la guía son controles independientes. Se inicia solo con un gesto.
export function paisaje(boton,fuente,nivel,guardar,avisar){
 const audio=new Audio()
 audio.preload='none';audio.loop=true
 let activo=false,habla=false,meta=0,anim=0,intento=0
 const panel=document.getElementById('panorama')
 function icono(){
  boton.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" aria-hidden="true"><path d="M2 9Q4.5 6 7 9T12 9T17 9T22 9M2 14Q4.5 11 7 14T12 14T17 14T22 14M2 19Q4.5 16 7 19T12 19T17 19T22 19"/></svg>'
  boton.setAttribute('aria-pressed',String(activo))
  boton.title=(activo?'Silenciar':'Escuchar')+' el lago'
  boton.setAttribute('aria-label',boton.title)
 }
 function ajustar(){
  meta=nivel/100*(habla?.26:1)
  cancelAnimationFrame(anim)
  function paso(){
   let d=meta-audio.volume
   if(Math.abs(d)<.005){audio.volume=meta;return}
   audio.volume+=d*(d<0?.24:.08);anim=requestAnimationFrame(paso)
  }
  paso()
 }
 function sincronizar(){
  const id=++intento
  if(!activo||document.hidden||panel.open){audio.pause();return}
  if(!audio.src)audio.src=fuente
  audio.volume=0
  audio.play().then(()=>{if(id===intento)ajustar()}).catch(()=>{
   if(id===intento){activo=false;icono();avisar('Pulsa las ondas para activar el ambiente del lago.')}
  })
 }
 boton.onclick=()=>{activo=!activo;icono();sincronizar()}
 document.addEventListener('visibilitychange',sincronizar)
 new MutationObserver(sincronizar).observe(panel,{attributes:true,attributeFilter:['open']})
 icono()
 return {
  voces(si){if(habla!==si){habla=si;ajustar()}},
  conectar(input,rotulo){
   input.value=nivel;rotulo.textContent=nivel+' %'
   input.oninput=()=>{nivel=+input.value;rotulo.textContent=nivel+' %';guardar(nivel)
    if(!activo&&nivel)boton.click();else ajustar()
   }
  }
 }
}
