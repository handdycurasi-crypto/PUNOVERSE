import {apoyo} from './apoyo.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js'
import {tallerPiezas} from './orfebreria.js'
const add=(g,geo,m,x,y,z)=>{let o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o}
function group(g,x=0,y=0,z=0){let b=new T.Group();g.add(b);b.position.set(x,y,z);return b}
function textura(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {patrimonio} from './patrimonio.js'
// Reutilizamos el entorno entre aperturas. Una sola llamada de dibujo por material.
function combinar(p){
 const batches=new Map()
 p.updateMatrixWorld(true)
 p.traverse(o=>{
  if(!o.isMesh)return
  const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  geo.applyMatrix4(o.matrixWorld)
  if(!batches.has(o.material))batches.set(o.material,[])
  batches.get(o.material).push(geo);o.geometry.dispose()
 })
 p.clear()
 for(let [m,gs] of batches)add(p,mergeGeometries(gs),m,0,0,0)
}
function arquitectura(p,n,render){
 const mapa=(url,color)=>{
  if(!mapas.has(url)){
   const t=new T.TextureLoader().load(ASSETS[url],render)
   if(color)t.colorSpace=T.SRGBColorSpace
   mapas.set(url,t)
  }
  return mapas.get(url)
 }
 const box=(p,m,x,y,z,w,h,d)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z,w)
 const col=(p,m,x,y,z,r,h,b=r)=>add(p,new T.CylinderGeometry(r,b,h,20),m,x,y,z)
 const ring=(p,m,x,y,z,r,w,a=2*Math.PI)=>add(p,new T.TorusGeometry(r,w,8,32,a),m,x,y,z)
 const half=(p,m,x,y,z,r)=>add(p,new T.SphereGeometry(r,24,14,0,2*Math.PI,0,Math.PI/2),m,x,y,z)
 const arq=patrimonio(T,add,box,col,ring,half,group,mapa,new T.MeshStandardMaterial({color:0xc3944f,roughness:.4,metalness:.8}))
 arq[n==='arco'?'arco':'balcon'](p)
}
let renderer,ambiente
const cache=new Map(),mapas=new Map()
const cambios=new Set()
export function luz(){
 if(!ambiente)ambiente=new RGBELoader().loadAsync(ASSETS['arte/qwantani_sunset_puresky_1k.hdr']).then(e=>{e.mapping=T.EquirectangularReflectionMapping;return e})
 return ambiente
}
export function observar(fn){cambios.add(fn);return ()=>cambios.delete(fn)}
const actualizar=()=>{for(let cb of cambios)cb()}
async function construir(p){
 const n=p.modelo,url=ASSETS['modelos/'+n+'.glb'],pieza=new T.Group()
 if(url)pieza.add((await new GLTFLoader().loadAsync(url)).scene)
 else if(n==='arco'||n==='lemos')arquitectura(pieza,n,actualizar)
 else{
  const mapa=new T.TextureLoader().load(ASSETS['arte/estuco.jpg'],actualizar)
  const t=tallerPiezas(add,group,textura,mapa,actualizar)
  t[n==='clave'?'arco':n==='flor'?'relieve':n](pieza,p.id==='arquitectura-08')
 }
 if(!url)combinar(pieza)
 const bounds=new T.Box3().setFromObject(pieza,true)
 const size=bounds.getSize(new T.Vector3()),centro=bounds.getCenter(new T.Vector3())
 if(n==='catedral'){
  add(pieza,new T.BoxGeometry(size.x,.33,size.z),new T.MeshStandardMaterial({color:0x9c7660,roughness:.9}),centro.x,bounds.min.y-.17,centro.z)
 }
 pieza.position.copy(centro).negate()
 pieza.traverse(v=>{if(v.isMesh){v.castShadow=true;v.receiveShadow=true;if(v.material?.map)v.material.map.anisotropy=4;if(v.material?.normalMap)v.material.normalMap.anisotropy=2}})
 const local=new T.Group();local.add(pieza)
 if(["arco","lemos","chullpa","balsa"].includes(n))local.add(apoyo(pieza,size))
 return {local,size}
}
export async function modelo(p){
 const clave=p.modelo==='aldaba'?p.id:p.modelo
 if(!cache.has(clave))cache.set(clave,construir(p).catch(e=>{cache.delete(clave);throw e}))
 const {local,size}=await cache.get(clave)
 return {local:local.clone(),size:size.clone()}
}
export const lados={catedral:.46,arco:-.39,lemos:.72,isla_uros:-.32,chullpa:-.46,balsa:-.42}
export async function estudio(p,box,vigente,cerca=false,recordar=null,quiet=()=>false,resaltar=()=>{}){
 let activo=true
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.025,160)
 const [{local:pieza,size},env]=await Promise.all([modelo(p),luz().catch(()=>null)])
 if(!vigente())return
 const n=p.modelo
 scene.environment=env;scene.environmentIntensity=n==='balsa'?.39:n==='isla_uros'?.37:.465
 if(!renderer){
  renderer=new T.WebGLRenderer({antialias:true,alpha:true})
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.992
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 }
 const factor=3.9/size.length(),dim=size.clone().multiplyScalar(factor)
 pieza.scale.setScalar(factor);scene.add(pieza);pieza.updateMatrixWorld(true)
 // En la ficha, la maqueta se apoya en una base de piedra y bronce.
 // Se añade solamente al clon de esta vista para mantener libre el visor ampliado.
 const conBase=cerca
 const partes=[]
 if(conBase){
  const recurso='arte/estuco.jpg'
  if(!mapas.has(recurso)){
   const t=new T.TextureLoader().load(ASSETS[recurso],actualizar)
   t.colorSpace=T.SRGBColorSpace;mapas.set(recurso,t)
  }
  const piedra=new T.MeshStandardMaterial({map:mapas.get(recurso),color:0xd39871,roughness:.85})
  const bronce=new T.MeshStandardMaterial({color:0xe5ac58,roughness:.3,metalness:.72})
  const largo=Math.max(size.x,size.z),y=-size.y/2-(n==='catedral'?.34:0)
  for(const [m,w,espesor,bajo] of [[piedra,.088,.034,0],[bronce,.073,.009,.034],[piedra,.053,.060,.043],[piedra,.089,.022,.103]]){
   const geo=new RoundedBoxGeometry(size.x+w*largo,espesor*largo,size.z+w*largo,2,.005*largo)
   const nivel=add(pieza,geo,m,0,y-(bajo+espesor/2)*largo,0)
   nivel.receiveShadow=true;partes.push(nivel)
  }
  pieza.updateMatrixWorld(true)
 }
 const sun=new T.DirectionalLight(0xfff3e7,n==='balsa'?1.765:n==='isla_uros'?1.96:2.17)
 sun.position.set(-5.2,7.2,3.9);sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{top:2.12,bottom:-2.12,left:-2.12,right:2.12,near:.4,far:18})
 sun.shadow.normalBias=.0022;sun.shadow.bias=-.00014;sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
 const rebote=new T.DirectionalLight(0xffdbab,1.56);rebote.position.set(3,3,-4)
 const cielo=new T.HemisphereLight(0xdceaff,0xa88b79,.746)
 scene.add(sun,rebote,cielo)
 if(n==='lemos'||n==='arco'){
  const relleno=new T.DirectionalLight(0xffecd0,n==='lemos'?.64:.46)
  relleno.position.set(-3,-2,n==='lemos'?3:-4)
  scene.add(relleno)
 }
 const canvas=renderer.domElement
 box.replaceChildren(canvas)
 const ctrl=new OrbitControls(camera,canvas)
 if(conBase)ctrl.maxPolarAngle=Math.PI*.495
 ctrl.enablePan=false;ctrl.rotateSpeed=.57;ctrl.minDistance=2.04;ctrl.maxDistance=70
 // Zoom óptico. La cámara nunca atraviesa los muros en un acercamiento.
 ctrl.enableZoom=false
 // Centrar el frente visible del disco, no el punto medio entre fondo y mirador.
 const V=T.Vector3,origen=new V(0,conBase?-.095*Math.max(dim.x,dim.z):n==='isla_uros'?-.39*dim.y:n==='lemos'?-.09*dim.y:0,0),Y=new V(0,1,0)
 let ticket=0,vuelo=0,inicio,selector=null
 const render=()=>{if(!ticket&&activo)ticket=requestAnimationFrame(()=>{ticket=0;if(activo&&vigente())renderer.render(scene,camera)})}
 const quitar=observar(render)
 const aplicar=()=>{
  camera.updateProjectionMatrix();ctrl.update();render()
 }
 const detener=()=>{cancelAnimationFrame(vuelo);vuelo=0}
 const orientar=(az,alt)=>new V(-Math.sin(az),alt,Math.cos(az)).normalize()
 function fijar(direccion,centro,d,zoom,animar){
  detener()
  const a=ctrl.target.clone(),inicioZoom=camera.zoom
  const v=camera.position.clone().sub(a),radio=v.length(),dir=v.normalize()
  const angulo=Math.atan2(dir.x,dir.z),inclinacion=Math.asin(dir.y)
  const delta=Math.atan2(direccion.x,direccion.z)-angulo
  const recorrido=Math.atan2(Math.sin(delta),Math.cos(delta))
  const elevar=Math.asin(direccion.y)-inclinacion
  const t0=performance.now(),duracion=animar&&!quiet()?(Math.abs(recorrido)>2?950:650):0
  const paso=ms=>{
   if(!activo||!vigente())return
   const t=duracion?Math.max(0,Math.min(1,(ms-t0)/duracion)):1,u=t*t*(3-2*t)
   const giro=angulo+recorrido*u,e=inclinacion+elevar*u
   ctrl.target.lerpVectors(a,centro,u)
   camera.position.set(Math.sin(giro)*Math.cos(e),Math.sin(e),Math.cos(giro)*Math.cos(e))
     .multiplyScalar(radio+(d-radio)*u).add(ctrl.target)
   camera.zoom=inicioZoom*Math.pow(zoom/inicioZoom,u)
   aplicar();vuelo=t<1?requestAnimationFrame(paso):0
  }
  paso(t0)
 }
 // Encuadre por proyección de la malla real. Evita sobredimensionar los márgenes
 // por el tejado de la casa o la planta longitudinal de la Catedral.
 function encuadre(){
  const dir=orientar(lados[n]??.2,n==='catedral'?.12:n==='balsa'?.213:n==='isla_uros'?.62:n==='lemos'?.207:.145)
  const x=new V().crossVectors(Y,dir).normalize(),y=new V().crossVectors(dir,x),v=new V()
  let dist=0
  const tang=Math.tan(camera.fov*Math.PI/360),margen=cerca?1.119:1.151
  pieza.traverse(mesh=>{
   if(!mesh.isMesh||mesh.name==='huella')return
   const p=mesh.geometry.attributes.position
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld).sub(origen)
    const alto=Math.max(Math.abs(v.dot(x))/camera.aspect,Math.abs(v.dot(y)))
    dist=Math.max(dist,v.dot(dir)+alto*margen/tang)
   }
  })
  // Si se mira casi de canto se compensa el margen con zoom, nunca con clipping.
  const radio=Math.max(4.25,dist)
  return {dir,radio,zoom:radio/Math.max(1.1,dist)}
 }
 // Durante el giro se reduce sólo el búfer de dibujo, sin cambiar ni la
 // perspectiva ni los recursos. El último fotograma siempre recupera detalle.
 let densidad=1,girando=false
 function resolucion(){
  const pixels=box.clientWidth*box.clientHeight
  const escala=girando?Math.min(densidad,Math.sqrt(560000/Math.max(1,pixels))):densidad
  if(Math.abs(renderer.getPixelRatio()-escala)>.0001)renderer.setPixelRatio(escala)
 }
 const medir=()=>{
  const w=Math.max(1,box.clientWidth),h=Math.max(1,box.clientHeight)
  densidad=Math.min(devicePixelRatio,1.72,1960/w,1340/h)
  resolucion()
  renderer.setSize(w,h,false);canvas.style.width='100%';canvas.style.height='100%'
  camera.aspect=w/h;camera.updateProjectionMatrix();inicio=encuadre()
 }
 const reset=(animar=true)=>{
  selector=null;resaltar(null)
  fijar(inicio.dir,origen,inicio.radio,inicio.zoom,animar)
 }
 const enfoque=(datos,animar=true)=>{
  selector=datos;resaltar(datos)
  const [,centro,a,b,alto]=datos
  const target=new V(...centro).multiply(dim)
  const dir=orientar(a,b)
  const altura=alto*dim.y/Math.min(1,camera.aspect*1.12)
  const zoom=inicio.radio*2*Math.tan(camera.fov*Math.PI/360)/altura
  fijar(dir,target,inicio.radio,Math.min(13,zoom),animar)
 }
 const resize=()=>{
  const escala=camera.zoom/inicio.zoom
  const dir=camera.position.clone().sub(ctrl.target).normalize()
  medir()
  if(selector)enfoque(selector,false)
  else fijar(dir,ctrl.target.clone(),inicio.radio,escala*inicio.zoom,false)
 }
 const zoom=f=>{
  detener()
  camera.zoom=T.MathUtils.clamp(camera.zoom/f,inicio.zoom*.51,Math.max(14,inicio.zoom*6))
  aplicar()
 }
 const rueda=e=>{e.preventDefault();zoom(Math.exp(T.MathUtils.clamp(e.deltaY*(e.deltaMode?15:1),-230,230)*.00168))}
 let distancia=0
 const pinza=e=>{
  if(e.touches.length!==2){distancia=0;return}
  const [a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  if(distancia>0&&d>0)zoom(distancia/d)
  distancia=d
 }
 ctrl.addEventListener('change',render)
 ctrl.addEventListener('start',()=>{
  detener();selector=null;resaltar(null)
  girando=true;resolucion();render()
 })
 ctrl.addEventListener('end',()=>{
  if(!activo||!vigente())return
  girando=false;resolucion();render()
 })
 if(!cerca){
  canvas.addEventListener('wheel',rueda,{passive:false})
  for(const tipo of ['touchstart','touchmove','touchend','touchcancel'])canvas.addEventListener(tipo,pinza,{passive:true})
 }
 medir()
 if(recordar?.modelo===n){
  const {dir,target,escala}=recordar;selector=recordar.seleccion
  fijar(dir,target,inicio.radio,escala*inicio.zoom,false)
 }else reset(false)
 window.addEventListener('resize',resize)
 // Captura estática del modelo únicamente cuando la ficha carece de foto.
 // El renderizador se comparte con el visor, sin retener el búfer WebGL.
 let captura
 function imagen(){
  if(!captura&&activo&&vigente()){
   renderer.render(scene,camera)
   captura=canvas.toDataURL('image/webp',.88)
  }
  return captura
 }
 return {reset,zoom,enfoque,imagen,estado:()=>({modelo:n,seleccion:selector,dir:camera.position.clone().sub(ctrl.target).normalize(),target:ctrl.target.clone(),escala:camera.zoom/inicio.zoom}),cerrar:()=>{
  activo=false;detener();cancelAnimationFrame(ticket);quitar();window.removeEventListener('resize',resize)
  canvas.removeEventListener('wheel',rueda)
  for(const tipo of ['touchstart','touchmove','touchend','touchcancel'])canvas.removeEventListener(tipo,pinza)
  for(const m of partes)m.geometry.dispose()
  for(const m of new Set(partes.map(p=>p.material)))m.dispose()
  ctrl.dispose();sun.shadow.dispose();renderer.renderLists.dispose()
 }}
}
