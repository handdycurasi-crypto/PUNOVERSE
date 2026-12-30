// Una sola salida de audio por edificio. En la ruta normal, solo "ended"
// da paso a la próxima fecha. Los segundos de cada pista se usan sin voz.
export function crearLectura({pasajes,fuente,mostrar,progreso,estado,conVoz=true,audio=new Audio()}){
 audio.preload='none'
 let indice=0,activa=false,oculta=false,fin=false,bloqueada=false
 let turno=0,reloj=null,segundos=0,inicio=0
 const tiempo=()=>segundos+(reloj===null?0:(performance.now()-inicio)/1000)
 const duracion=()=>pasajes[indice].duracion
 function parar(){
  ++turno
  if(reloj!==null){
   segundos=tiempo()
   clearInterval(reloj);reloj=null
  }else if(conVoz&&!bloqueada&&audio.currentTime>0)segundos=audio.currentTime
  audio.onended=audio.onerror=audio.ontimeupdate=null
  audio.pause()
 }
 function terminar(){
  if(indice+1<pasajes.length){elegir(indice+1);return}
  parar();activa=false;fin=true;progreso(1);estado()
 }
 function sinVoz(id){
  // En enlaces directos el navegador puede exigir un gesto para oír la voz.
  // Se conserva el ritmo de las grabaciones sin obligar a cerrar un aviso.
  inicio=performance.now()
  reloj=setInterval(()=>{
   if(id!==turno)return
   const fraccion=tiempo()/duracion()
   if(fraccion>=1)terminar()
   else progreso(fraccion)
  },150)
 }
 function reproducir(){
  const id=++turno
  estado()
  if(!activa||oculta)return
  if(!conVoz||bloqueada){sinVoz(id);return}
  function fallo(){
   if(id!==turno)return
   parar();bloqueada=true;sinVoz(turno);estado()
  }
  audio.onerror=fallo
  audio.onended=()=>{if(id===turno&&audio.ended)terminar()}
  audio.ontimeupdate=()=>{
   if(id===turno)progreso(audio.currentTime/(audio.duration||duracion()))
  }
  audio.play().catch(fallo)
 }
 function elegir(i){
  parar()
  indice=(i+pasajes.length)%pasajes.length
  fin=false;segundos=0
  audio.src=fuente(indice)
  mostrar(indice);progreso(0);reproducir()
 }
 return {
  get activa(){return activa&&!oculta},
  get finalizada(){return fin},
  get audible(){return conVoz&&!bloqueada},
  iniciar(auto){activa=auto;elegir(0)},
  cambiar(paso){if(fin)activa=true;elegir(indice+paso)},
  alternar(){
   if(fin){activa=true;elegir(0);return}
   if(activa)this.pausar()
   else {activa=true;reproducir()}
  },
  pausar(){if(activa){parar();activa=false;estado()}},
  voz(si){
   // Al habilitar la voz se escucha el pasaje completo, desde el título.
   if(si){conVoz=true;bloqueada=false;activa=true;elegir(fin?0:indice)}
   else {parar();conVoz=false;reproducir()}
  },
  ocultar(si){
   if(si===oculta)return
   oculta=si
   if(!activa)return
   if(si){parar();estado()}else reproducir()
  },
  cerrar(){parar();activa=false;audio.removeAttribute('src');audio.load()}
 }
}
