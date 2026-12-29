import visitas from './visitas.cjs'
const vista=document.createElement('dialog')
vista.id='panorama';vista.setAttribute('aria-labelledby','titulo360');document.body.append(vista)
let conexion=null,anterior,limite,segundo,esDirecto=false,ancla
const online=()=>navigator.onLine!==false
export const ver360=p=>visitas[p?.ruta]
export const en360=()=>vista.open
export const cerrar360=()=>{if(vista.open)vista.close()}
export const globo='<svg width="25" height="25" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10v13m22-13v13M5 10q11 5 22 0M5 23q11 5 22 0M4 15c-6 3-1 6 13 6s18-4 11-6m-16 3 4 3-4 3M10 6c4 1.8 8 1.8 12 0"/></svg>'
function limpiar(){
 clearTimeout(limite);clearTimeout(segundo)
 conexion=null;vista.replaceChildren()
}
vista.addEventListener('close',()=>{
 if(vista.open)return
 limpiar()
 if(esDirecto&&location.hash===ancla){
  try{history.replaceState(null,'',location.href.split('#')[0]+(ancla.startsWith('#visitas/')?'':ancla.split('?visita=')[0]))}catch{}
 }
 if(anterior?.isConnected&&!anterior.closest('dialog:not([open])'))anterior.focus({preventScroll:true})
})
export function visitar(p,directo=false){
 const v=ver360(p)
 if(!v||vista.open)return
 esDirecto=directo;ancla=location.hash;anterior=document.activeElement
 vista.innerHTML='<header><button id="cerrar360" class="glass"><span aria-hidden="true">←</span> Volver</button><div><span class="small">Puno360 · Visita virtual</span><h2 id="titulo360">'+v.lugar+'</h2></div><a aria-label="Abrir fuente de Puno360 en otra pestaña" target="_blank" rel="noopener noreferrer" href="'+v.pagina+'">Puno360 ↗</a></header>'+
 '<div id="sitio360"><div id="tour360"></div><div id="aviso360" role="status"></div></div><footer><span>Arrastra para mirar alrededor</span><button id="intentar360">Recargar</button><a href="'+v.visor+'" target="_blank" rel="noopener noreferrer">Abrir aparte ↗</a></footer>'
 vista.querySelector('#cerrar360').onclick=cerrar360
 vista.showModal()
 const caja=vista.querySelector('#tour360'),msg=vista.querySelector('#aviso360')
 function cargar(){
  clearTimeout(limite);clearTimeout(segundo);caja.replaceChildren();conexion=null
  msg.hidden=false;msg.classList.remove('sugerencia')
  if(!online()){
   msg.textContent='La vista de '+v.lugar+' requiere internet. Puedes volver al museo y explorar las salas sin conexión.'
   return
  }
  msg.textContent='Conectando con Puno360…'
  const frame=document.createElement('iframe')
  conexion=frame;frame.title='Vista panorámica · '+v.lugar
  frame.setAttribute('allow','fullscreen; gyroscope; accelerometer')
  frame.allowFullscreen=true;frame.referrerPolicy='no-referrer'
  frame.addEventListener('load',()=>{
   if(conexion!==frame)return
   clearTimeout(limite)
   msg.classList.add('sugerencia')
   msg.textContent='Pulsa «Click para iniciar» en la visita'
   segundo=setTimeout(()=>msg.hidden=true,4100)
  })
  frame.addEventListener('error',()=>{if(conexion===frame)msg.textContent='No se pudo abrir el visor. Usa «Abrir aparte» o regresa a la sala.'})
  limite=setTimeout(()=>{msg.classList.add('sugerencia');msg.textContent='La visita está tardando. Prueba «Abrir aparte».'},17000)
  frame.src=v.visor;caja.append(frame)
 }
 vista.querySelector('#intentar360').onclick=cargar
 cargar()
}
