// Pieza cinética para el vestíbulo. Los tres aros se mueven a velocidades independientes.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {luz} from './estudio.js'

const giro=Math.PI*2
function malla(g,geometria,m,z){
 const objeto=new T.Mesh(geometria,m)
 objeto.position.z=z;g.add(objeto);return objeto
}
function aro(g,r,a,z,m){
 malla(g,new T.TorusGeometry(r,a,8,160),m,z)
}
function metal(color,brillo=.34){
 return new T.MeshStandardMaterial({metalness:.79,roughness:brillo,color})
}
function marcas(g,n,r,l,a,z,m,rombo=false){
 const lote=[]
 for(let i=0;i<n;i++){
  let theta=i/n*giro
  const punto=rombo?new T.OctahedronGeometry(a,0).scale(1,l/a,.65):
                        new T.BoxGeometry(a,i%4===0?l*1.9:l,.016)
  punto.translate(0,r,0).rotateZ(theta);lote.push(punto)
 }
 malla(g,mergeGeometries(lote),m,z)
 lote.forEach(geo=>geo.dispose())
}
export function crearSol(portada,src,puede,pausa){
 let iniciado=false,gl,escena,camara,disco,halo,orla,destello,lateral
 let mx=0,my=0,raf=0,t=0,ultimo=0,res=0,fallo=false
 const cargar=()=>{
  gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  gl.setClearColor(0,0);gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.04
  const el=gl.domElement
  el.id='solAndino';el.setAttribute('aria-hidden','true')
  el.addEventListener('webglcontextlost',()=>{fallo=true;el.remove();cancelAnimationFrame(raf)})
  escena=new T.Scene();camara=new T.PerspectiveCamera(28.4,1,.1,15);camara.position.z=6
  disco=new T.Group();halo=new T.Group();orla=new T.Group();destello=new T.Group()
  escena.add(disco);disco.add(halo,orla,destello)
  const oro=metal(0xe9a951),filo=metal(0xffdb8b,.22),cobre=metal(0x88401f,.42)
  const andes=metal(0x22565c,.31)
  // La textura se toma del medallón del atrio. Se conserva el grabado fino en el anverso.
  const foto=new T.TextureLoader().load(src,()=>{if(!fallo){portada.append(el);cambiar()}},undefined,()=>{fallo=true})
  foto.colorSpace=T.SRGBColorSpace;foto.anisotropy=4
  foto.repeat.set(.174,.306);foto.offset.set(.4925-.087,1-.411-.153)
  const frente=new T.MeshStandardMaterial({map:foto,emissiveMap:foto,emissive:0xffffff,emissiveIntensity:.4,
       bumpMap:foto,bumpScale:.009,metalness:.45,roughness:.44})
  malla(disco,new T.CylinderGeometry(1,1,.11,128),cobre,-.06).rotation.x=Math.PI/2
  malla(disco,new T.CircleGeometry(1,160),frente,0)
  aro(disco,.99,.024,.01,oro);aro(disco,.96,.008,.019,filo)
  aro(disco,.205,.014,.028,cobre);aro(disco,.186,.016,.033,filo)
  const centro=malla(disco,new T.SphereGeometry(.176,48,24),oro,.022)
  centro.scale.z=.52
  aro(halo,1.045,.014,-.025,filo);aro(halo,1.118,.009,-.025,oro)
  marcas(halo,112,1.082,.037,.013,-.018,oro)
  marcas(halo,28,1.084,.038,.024,-.002,filo,true)
  aro(orla,1.19,.009,-.074,filo)
  marcas(orla,12,1.192,.058,.037,-.07,cobre,true)
  marcas(orla,12,1.192,.042,.024,-.043,andes,true)
  aro(destello,1.29,.005,.08,oro)
  marcas(destello,4,1.29,.035,.017,.086,filo,true)
  lateral=new T.DirectionalLight(0xffe2ad,2.2);lateral.position.set(2,3,2)
  const borde=new T.DirectionalLight(0xffead1,1.06);borde.position.set(-4,-1,1)
  escena.add(lateral,borde,new T.HemisphereLight(0xffecd4,0xffb373,1.08))
  luz().then(tex=>{escena.environment=tex;escena.environmentIntensity=.87;cambiar()}).catch(()=>{})
  iniciado=true
 }
 function pintar(ms){
  raf=0
  if(fallo||!puede()||document.hidden||!gl.domElement.isConnected)return
  if(ultimo&&ms-ultimo<32&&!pausa()){raf=requestAnimationFrame(pintar);return}
  const dt=ultimo?Math.min((ms-ultimo)*.001,.1):0
  ultimo=ms
  let r=Math.round(Math.min(810,Math.max(240,gl.domElement.clientHeight*Math.min(1.4,devicePixelRatio))))
  if(r!==res){res=r;gl.setSize(r,r,false)}
  if(!pausa())t+=dt
  const fuerza=pausa()?0:1-Math.exp(-dt*4)
  disco.rotation.y+=((.114*Math.sin(t*.59)+mx*.122)-disco.rotation.y)*fuerza
  disco.rotation.x+=((.075*Math.cos(t*.71)+my*.092)-disco.rotation.x)*fuerza
  disco.position.y=Math.sin(t*.86)*.018
  halo.rotation.z=.105*t;orla.rotation.z=-.073*t;orla.rotation.y=.28*Math.sin(t*.41)
  destello.rotation.set(.31*Math.cos(.58*t),.39*Math.sin(.53*t),t*.16)
  lateral.position.set(3.5*Math.sin(.63*t+.8),2.8+.78*Math.cos(t*.44),2.36)
  gl.render(escena,camara)
  if(!pausa())raf=requestAnimationFrame(pintar)
 }
 function cambiar(){
  cancelAnimationFrame(raf);ultimo=0
  if(fallo)return
  if(iniciado)gl.domElement.hidden=!puede()
  if(!puede()||document.hidden)return
  try{if(!iniciado){
   raf=requestAnimationFrame(()=>{if(!puede()||document.hidden)return
    try{cargar()}catch{fallo=true;gl?.domElement.remove()}
   })
  }else raf=requestAnimationFrame(pintar)}catch{fallo=true;gl?.domElement.remove()}
 }
 window.addEventListener('resize',cambiar)
 document.addEventListener('visibilitychange',cambiar)
 window.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true})
 return cambiar
}
