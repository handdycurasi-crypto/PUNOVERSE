import assert from 'node:assert/strict'
import {crearLectura} from './lectura.js'
import {piezas} from './contenido.js'
import {pasajesDe} from './coleccion.js'

// npm test no requiere navegador. El reproductor de prueba permite terminar
// cada pista de manera independiente y simular una denegación de autoplay.
export async function comprobarLectura(){
 for(const o of piezas){
  const pasajes=pasajesDe(o)
  let visible=-1,sonando=false
  const audio={
   play(){sonando=true;this.ended=false;return Promise.resolve()},
   pause(){sonando=false},
   acabar(){this.ended=true;this.onended()},
   removeAttribute(){},load(){}
  }
  const fuente=i=>pasajes[i].pista
  const lectura=crearLectura({audio,pasajes,fuente,mostrar:i=>{visible=i},progreso(){},estado(){}})
  function verificar(i,suena){
   assert.equal(visible,i);assert.equal(audio.src,fuente(i))
   assert.equal(lectura.activa,suena);assert.equal(sonando,suena)
  }
  // La maqueta está a la vista. La primera pista espera al pedestal.
  lectura.ocultar(true);lectura.iniciar(true);verificar(0,false)
  lectura.ocultar(false)
  for(let i=0;i<pasajes.length;i++){verificar(i,true);audio.acabar()}
  verificar(2,false);assert(lectura.finalizada)
  lectura.alternar();verificar(0,true)
  const atrasada=audio.onended
  lectura.cambiar(1);audio.ended=true;atrasada();verificar(1,true)
  lectura.ocultar(true);verificar(1,false)
  lectura.ocultar(false);verificar(1,true)
  lectura.pausar();lectura.cambiar(1);verificar(2,false)
  lectura.ocultar(true);lectura.ocultar(false);verificar(2,false)
  lectura.alternar();verificar(2,true)
  const pendiente=audio.onended
  lectura.cerrar();audio.ended=true;pendiente();verificar(2,false)
 }
 let visible=-1
 const audio={play:()=>Promise.reject(new Error('NotAllowedError')),pause(){},removeAttribute(){},load(){}}
 const lectura=crearLectura({audio,pasajes:[{duracion:.01},{duracion:20}],fuente:String,
  mostrar:i=>{visible=i},progreso(){},estado(){}})
 try{
  lectura.iniciar(true)
  await new Promise(resolve=>setTimeout(resolve,240))
  assert.equal(visible,1);assert(lectura.activa&&!lectura.audible)
  audio.play=()=>Promise.resolve()
  lectura.voz(true);assert(lectura.audible);assert.equal(visible,1)
 }finally{lectura.cerrar()}
}
