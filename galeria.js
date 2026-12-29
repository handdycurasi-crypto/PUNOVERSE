// Galería en perspectiva. La posición continua del visitante mueve una única cámara.
// En escritorio se comparte el espacio entre las tres construcciones de Arquitectura.
import * as T from 'three'
import {modelo,luz,lados,observar} from './estudio.js'
import fotos from './fotografias.json'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const planos={catedral:['campana',1],arco:[1,'dovela'],lemos:['celosia',1],sillustani:[1,'hiladas'],uros:[1,'cesta']}
const colorDeSala=[0xc18d79,0xa5856d,0x6c9097]
// Luz lateral de estuco, luz rasante de cantería y rebote frío del agua.
const luces=[
 {sol:0xffead2,intensidad:2.09,x:-12,y:14,z:7,cielo:0xe6efff,tierra:0xa37763,contra:0xffd098,entorno:.427,velo:.0129},
 {sol:0xffedd3,intensidad:2.045,x:-16,y:9,z:5,cielo:0xd4e6ff,tierra:0x9d7654,contra:0xffc887,entorno:.381,velo:.0124},
 {sol:0xfff4de,intensidad:1.836,x:-8,y:12,z:8,cielo:0xd2edff,tierra:0x7397a8,contra:0xffe3b0,entorno:.408,velo:.0141}
]
const texturas=new Map()
let renderer,repintar=()=>{}
function materialFoto(f){
 if(!texturas.has(f)){
  const tex=new T.TextureLoader().load(ASSETS['arte/'+f],()=>repintar())
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.wrapS=tex.wrapT=T.RepeatWrapping
  texturas.set(f,tex)
 }
 return texturas.get(f)
}
function parte(g,geo,mat,x,y,z){
 const v=new T.Mesh(geo,mat)
 v.position.set(x,y,z);g.add(v);return v
}
const bloque=(g,m,x,y,z,w,h,d,r=0)=>parte(g,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m,x,y,z)
const plano=(g,m,x,y,z,w,h)=>parte(g,new T.PlaneGeometry(w,h),m,x,y,z)
const mate=(tinta,extras={})=>new T.MeshStandardMaterial({color:tinta,roughness:.88,...extras})
function grupo(p,x=0,y=0,z=0){
 const v=new T.Group();v.position.set(x,y,z);p.add(v);return v
}
// Veladuras de luz diagonal en coordenadas de mundo. No se desplazan con el ratón.
function estuco(color,pedestal=false){
 const m=mate(color,{map:materialFoto('estuco.jpg')})
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 lugar;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nlugar=(modelMatrix*vec4(transformed,1.)).xyz;')
  shader.fragmentShader='varying vec3 lugar;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=lugar;vec3 N=normalize(cross(dFdx(p),dFdy(p)));
   vec2 st=(abs(N.z)>.6?p.xy:abs(N.y)>.6?p.xz:p.zy)/5.0;
   float grano=texture2D(map,st).g;
   float u=mod(p.x-.62*p.y+.2*p.z+1.,9.45);
   float g=smoothstep(1.5,2.35,u)-smoothstep(5.4,6.45,u);
   float k=smoothstep(3.25,3.55,u)-smoothstep(3.65,3.96,u);
   float luz=.66+.78*g-.41*k;
   float sombraPilar=abs(mod(p.x+3.375,6.75)-3.375);
   float rincon=(1.-smoothstep(.63,1.76,sombraPilar))*smoothstep(7.3,9.6,-p.z);
   luz*=1.-.44*rincon;
   luz*=.78+.22*smoothstep(-10.1,-8.3,p.z);
   float borde=1.-.25*smoothstep(3.55,5.6,p.y);
   diffuseColor.rgb*=clamp(.69+grano*.87,.68,1.32)*luz*borde;
   diffuseColor.rgb*=mix(vec3(.63,.45,.37),vec3(1.),smoothstep(-6.7,-.5,p.y));
  `)
 }
 return m
}
function fondo(scene,tipo){
 const recinto=grupo(scene)
 const pared=estuco(colorDeSala[tipo])
 const vano=estuco([0xb18a75,0x856750,0x52737b][tipo])
 const cielo=mate([0xefceaa,0xd9c5a3,0xc3d3d1][tipo])
 const luz=new T.MeshBasicMaterial({color:0xfffaeb})
 const tierra=mate(0xb58b71,{map:materialFoto('arcilla.jpg')})

 const radio=[1.86,2.05,2.36][tipo],alto=1.5,hueco=[-2.45,-2.11,-2.85][tipo],ancho=6.75
 // Cada vano lleva jambas, intradós, alféizar y un hueco abierto al paisaje.
 for(let j=-3;j<=(tipo===0?8:2);j++){
  const x=j*ancho+3.375
  const rec=new T.Shape()
  rec.moveTo(-ancho/2,-8);rec.lineTo(-ancho/2,6);rec.lineTo(ancho/2,6);rec.lineTo(ancho/2,-8);rec.closePath()
  const arco=new T.Path()
  arco.moveTo(-radio,hueco);arco.lineTo(radio,hueco)
  if(tipo===1){
   // Vano trapezoidal de dos hombros. La altura varía con el módulo del muro.
   const h=2.98+.24*(j%2)
   arco.lineTo(radio*.84,h-.5);arco.lineTo(radio*.58,h-.5);arco.lineTo(radio*.58,h)
   arco.lineTo(-radio*.58,h);arco.lineTo(-radio*.58,h-.5);arco.lineTo(-radio*.84,h-.5)
  }else if(tipo===2){
   arco.lineTo(radio,1.78);arco.bezierCurveTo(radio,3.77,-radio,3.77,-radio,1.78)
  }else{
   arco.lineTo(radio,alto);arco.absarc(0,alto,radio,0,Math.PI,false)
  }
  arco.lineTo(-radio,hueco);arco.closePath()
  rec.holes=[arco]
  parte(recinto,new T.ExtrudeGeometry(rec,{depth:.92,curveSegments:22,bevelEnabled:false}),pared,x,0,-10.4)
  bloque(recinto,vano,x,hueco-.06,-9.88,radio*2+.3,.16,1.26,.035)
  const y=[.35,-.15,.56][(j+6)%3]
  const l=1.48+.36*((j+6)%3)
  bloque(recinto,pared,x-3.375,y-1.95,-9.49+l*.5,tipo===2?1.12:1.57,15,l,.065)
  if(tipo===1)bloque(recinto,vano,x,3.83,-9.39,radio*2+.18,.17,.26,.024)
  for(let a=0;a<3;a++){
   const point=parte(recinto,new T.CylinderGeometry(.106,.126,.028,24),luz,x-2.33*a,5.33,-7)
   point.scale.y=.85
   parte(recinto,new T.CylinderGeometry(.095,.115,.028,24),luz,x-2.33*a,5.33,-1.4)
  }
 }
 bloque(recinto,cielo,8,5.58,-2,96,.47,32)
 bloque(recinto,tierra,8,-6.62,-4,96,.22,32)
}
function plinto(g,ancho,fondo,tipo,grande,huella,circular=false){
 const sal=estuco((grande?[0xc38c70,0x896653,0x527581]:[0xd6a188,0xb89975,0x80a0a1])[tipo],true)
 const dorado=mate(0xb77e3d,{metalness:.77,roughness:.38})
 const tablero=mate([0xb98967,0xb19980,0xb19a7e][tipo],{map:materialFoto('arcilla.jpg'),roughness:.82})
 if(circular){
  const disco=(m,r,h,y)=>parte(g,new T.CylinderGeometry(r,r,h,96),m,0,y,0)
  const cuerpo=disco(sal,ancho/2,5.66,-2.96)
  cuerpo.name='fuste';cuerpo.receiveShadow=true
  disco(dorado,ancho/2+.007,.046,-.142)
  disco(tablero,ancho/2+.02,.128,-.062).receiveShadow=true
  return
 }
 const cuerpo=bloque(g,sal,0,-2.96,0,ancho,5.66,fondo,.037)
 cuerpo.receiveShadow=true;cuerpo.name='fuste'
 bloque(g,dorado,0,-.142,0,ancho+.014,.046,fondo+.014,.012)
 const mesa=bloque(g,tablero,0,-.062,0,ancho+.042,.128,fondo+.042,.028)
 mesa.receiveShadow=true
 const sombra=new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'varying vec2 q;void main(){vec2 d=(q-.5)*2.;float v=length(d);gl_FragColor=vec4(.13,.055,.025,.66*(1.-smoothstep(.18,1.05,v)));}'})
 if(!huella)plano(g,sombra,0,.012,0,ancho*.996,fondo*.985).rotation.x=-Math.PI/2
 else sombra.dispose()
 if(grande){
  const icon=grupo(g,0,-.52,fondo*.5+.006)
  for(let i=0;i<3;i++)bloque(icon,dorado,0,0,0,[.36,.226,.095][i],[.095,.225,.36][i],.012)
  bloque(icon,mate(0x74351f),0,0,.009,.075,.075,.008)
 }
}
// Un nicho con jambas y dintel de la misma piedra que el pedestal.
// Imagen y marco están por detrás del plano de la cara delantera.
function cuadro(soporte,o,tipo){
 const foto=fotos[o.fotos[0]],aspecto=foto.w/foto.h
 const h=Math.min(2.36,2.67/aspecto),w=h*aspecto
 const borde=.072,rebaje=.092,fondo=1.12
 const W=w+borde*2,H=h+borde*2,margen=Math.max(.22,W*.097),ancho=W+2*margen
 const cantera=estuco([0xc9937f,0xb89975,0x73969a][tipo],true)
 const oro=mate(0xcc9457,{metalness:.7,roughness:.36}),madera=mate(0x42291d,{roughness:.54})
 const z=fondo/2
 const centro=H*.5
 // La base se prolonga hasta el suelo al cambiar el tamaño de la ventana.
 const base=bloque(soporte,cantera,0,-2.83,0,ancho,5.66,fondo)
 base.name='fuste'
 const dintel=.33
 bloque(soporte,cantera,0,H+dintel/2,0,ancho,dintel,fondo)
 bloque(soporte,cantera,0,centro,-rebaje-.015,W,H,fondo-.23)
 for(let lado of [-1,1])
  bloque(soporte,cantera,lado*(W+margen)*.5,centro,0,margen,H,fondo)
 const local=grupo(soporte,0,centro,z-rebaje)
 bloque(local,madera,0,0,-.04,W,H,.078)
 for(const lado of [-1,1]){
  bloque(local,oro,0,lado*(H-borde)*.5,.022,W,borde,.056,.009)
  bloque(local,oro,lado*(W-borde)*.5,0,.022,borde,h,.056,.009)
 }
 plano(local,new T.MeshBasicMaterial({map:materialFoto('f'+o.fotos[0]+'.webp'),toneMapped:false}),0,0,.003,w,h)
 // Sombra de contacto en el canto interior y discreto filo de latón.
 const sombra=new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'varying vec2 q;void main(){float v=min(min(q.x*.83,1.-q.x),min(q.y, .45*(1.-q.y))); gl_FragColor=vec4(.07,.025,.012,.55*(1.-smoothstep(0.,.032,v)));}'})
 plano(local,sombra,0,0,.009,w,h)
 bloque(soporte,oro,0,-.187,z,.31,.022,.016)
 return {local,ancho,altura:H,fondo,tam:new T.Vector3(W,H,.11),empotrado:true}
}
const boxPoint=new T.Vector3()
function proyectar(obj,cam,w,h,b,d){
 const s=obj.tam
 let x1=w*4,y1=h*4,x2=-w*4,y2=-h*4
 for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1]){
  boxPoint.set(x*s.x*.5,y*s.y*.5,z*s.z*.5).applyMatrix4(obj.local.matrixWorld).project(cam)
  const a=(boxPoint.x+1)*w*.5,c=(1-boxPoint.y)*h*.5
  x1=Math.min(x1,a);x2=Math.max(x2,a);y1=Math.min(y1,c);y2=Math.max(y2,c)
 }
 const px=Math.max(1,x2-x1),py=Math.max(1,y2-y1)
 b.style.cssText='left:'+x1+'px;top:'+y1+'px;width:'+px+'px;height:'+py+'px;z-index:'+d+';'
 b.inert=x1>w*.966||x2<w*.034
}
function limpiar(scene){
 const mats=new Set(),geo=new Set()
 scene.traverse(x=>{if(x.isMesh&&!x.userData.conservar){mats.add(x.material);geo.add(x.geometry)}if(x.shadow)x.shadow.dispose()})
 mats.forEach(m=>m.dispose());geo.forEach(g=>g.dispose())
}
export function montar(contenedor,sala,bloques,listo,fallo,inicial=0){
 let activo=true,loaded=false,ultimo,frame=0
 const S=new T.Scene(),C=new T.PerspectiveCamera(2*Math.atan(5/17)*180/Math.PI,1,.12,90)
 S.background=null
 const luzSala=luces[sala.i]
 S.fog=new T.FogExp2([0xf5c3a2,0xe4c7ad,0xc2dbdb][sala.i],luzSala.velo)
 if(!renderer){
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.011
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
 }
 const canvas=renderer.domElement
 canvas.id='mundo';canvas.setAttribute('aria-hidden','true');contenedor.prepend(canvas)
 renderer.setClearColor(0x000000,0);fondo(S,sala.i)
 const sol=new T.DirectionalLight(luzSala.sol,luzSala.intensidad)
 sol.castShadow=true;sol.shadow.mapSize.set(sala.i?1024:2048,1024);sol.shadow.normalBias=.007;sol.shadow.bias=-.000143
 S.add(sol,sol.target,new T.HemisphereLight(luzSala.cielo,luzSala.tierra,.82))
 const contra=new T.DirectionalLight(luzSala.contra,1.22)
 contra.position.set(4,6,-4);S.add(contra)
 const piezas=[]
 let ultimoMovimiento=0,W=0,H=0,escala=1,reposo,calidad=1,ultimaPos=null,rapidos=0
 function organizar(w,h){
  const m=w/h<.94,span=Math.min(21,10*w/h)
  W=w;H=h
  escala=Math.min(devicePixelRatio,1.35,1840/w,1170/h)
  renderer.setPixelRatio(escala*calidad)
  renderer.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()
  Object.assign(sol.shadow.camera,{near:.5,far:60})
  renderer.shadowMap.needsUpdate=true
  for(const a of piezas){
   const {g,i,k,o,ancho,fondo,altura,local}=a
   const dz=k===1?-1.62:k===2?1.6:0
   const ratio=(17-dz)/17
   let base=k===1?-.85:k===2?-2.55:-1.77
   if(k===2&&sala.paradas[i].modelo==='catedral')base=-1.76
   if(!k&&o.modelo==='isla_uros')base=-.83
   if(!k&&o.modelo==='lemos')base=-1.25
   let x=k?(k===1?-.353:.365)*span*ratio:0
   const v=a.empotrado?.182:k?.164:(o.modelo==='isla_uros'?.46:o.modelo==='lemos'?.35:o.modelo==='catedral'?.334:.397)
   const size=Math.min(1,span*v*ratio/ancho)
   if(m){
    base=k===1?.28:k===2?-2.29:-.95
    x=k?(k===1?-.351:.373)*span*ratio:0
   }
   a.scale=Math.min(size,m?(k?.24:.53)*span*ratio/ancho:1)
   if(m)a.scale=(k?.213:o.modelo==='catedral'?.392:o.modelo==='lemos'?.436:.53)*span*ratio/ancho
   a.scale=Math.min(1.04,a.scale)
   // El tamaño de la pieza cambia con la pantalla. El pie siempre llega hasta el piso.
   const margen=a.empotrado?0:.13
   const fuste=g.getObjectByName('fuste'),altoBase=(6.6+base)/a.scale-margen
   fuste.scale.y=altoBase/5.66;fuste.position.y=-margen-altoBase/2
   g.scale.setScalar(a.scale);g.position.set(i*span+x+(o.modelo==='catedral'?-.033*span:0),base,dz)
  }
 }
 function dibujar(pos,apertura,w,h){
  ultimo=[pos,apertura,w,h]
  if(!activo||!loaded)return
  const m=w/h<.94,span=Math.min(21,10*w/h)
  // Sólo pedir la siguiente parada al acercarse a su borde. Un salto por
  // teclado o enlace puede llevar a cualquier índice sin pasar por los demás.
  const centro=Math.max(0,Math.min(sala.paradas.length-1,Math.round(pos)))
  for(let i=0;i<sala.paradas.length;i++)if(Math.abs(i-pos)<.96&&!cargas.has(i))solicitar(i)
  espera.hidden=terminadas.has(centro)
  if(w!==W||h!==H)organizar(w,h)
  // Reducir la resolución durante un arrastre costoso. La cámara conserva su posición fraccionaria.
  const enMovimiento=ultimaPos!==null&&pos!==ultimaPos
  ultimaPos=pos
  if(enMovimiento){
   const ahora=performance.now()
   if(ultimoMovimiento&&ahora-ultimoMovimiento>27&&ahora-ultimoMovimiento<170)rapidos++
   ultimoMovimiento=ahora
   clearTimeout(reposo)
   if(rapidos>=3&&calidad===1&&W*H*escala*escala>850000){
    calidad=.76;renderer.setPixelRatio(escala*calidad)
   }
   reposo=setTimeout(()=>{
    if(!activo)return
    rapidos=0;ultimoMovimiento=0
    if(calidad!==1){calidad=1;renderer.setPixelRatio(escala)}
    // La proyección de sombras se actualiza al detenerse, incluso tras un salto largo.
    renderer.shadowMap.needsUpdate=true;repintar()
   },195)
  }
  C.position.set((pos+.64*apertura)*span-(m?0:.39*span)*apertura,apertura*(m?-2.98:.03),17+apertura*(m?3:4.85))
  // Cámara ligeramente elevada para leer el perímetro y la superficie de la isla.
  if(sala.i===2){
   const elevacion=(m?4.8:4.1)*(1-apertura*.65)
   C.position.y+=elevacion;C.rotation.x=-Math.atan2(elevacion,C.position.z)
  }
  C.updateMatrixWorld(true)
  for(const item of piezas){
   const {i,k,g,local,baseAng,b,o,altura,scale}=item
   const dx=i-pos-.64*apertura
   g.visible=terminadas.has(i)&&Math.abs(dx)<1.18&&!(m&&apertura>.5&&k)
   if(!item.empotrado)local.rotation.y=baseAng+Math.max(-.25,Math.min(.25,-dx*.38))
   if(!item.empotrado)g.children[0].rotation.y=local.rotation.y
   g.updateMatrixWorld(true)
   if(g.visible){proyectar(item,C,w,h,b,k===1?1:k===2?4:2); if(apertura>.65)b.inert=true}
   else{b.style.visibility='hidden';b.inert=true}
  }
  // Un único pase de sombras de las piezas visibles. La cámara de luz
  // sigue al visitante por tramos para dedicar los texeles al entorno inmediato.
  const tramo=Math.round(pos)
  if(sol.userData.tramo!==tramo||renderer.shadowMap.needsUpdate){
   sol.userData.tramo=tramo
   const cx=tramo*span
   sol.position.set(cx+luzSala.x,luzSala.y,luzSala.z);sol.target.position.set(cx,-1,0)
   const radio=span*.75+4
   Object.assign(sol.shadow.camera,{left:-radio,right:radio,bottom:-radio*.73,top:radio*.73})
   sol.shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true
  }
  const inicio=performance.now()
  renderer.render(S,C)
  if(enMovimiento&&performance.now()-inicio>19)rapidos++
 }
 repintar=()=>{if(loaded&&activo&&!frame)frame=requestAnimationFrame(()=>{frame=0;if(activo&&ultimo)dibujar(...ultimo)})}
 const quitar=observar(repintar)
 const espera=document.createElement('div')
 espera.className='esperaPieza';espera.textContent='Preparando la maqueta…'
 espera.setAttribute('role','status');espera.hidden=true;contenedor.append(espera)
 const cargas=new Map(),terminadas=new Set()
 async function construirEntrada(entry){
  const {o:original,k,b,i}=entry,p=sala.paradas[i]
  const ref=k?planos[p.slug]?.[k-1]:0
  const o=(k?(typeof ref==='string'?p.piezas.find(item=>item.modelo===ref):p.piezas[ref]):p)||original
  const g=grupo(S),soporte=grupo(g)
  const baseAng=k?(k===1?.24:-.29):(lados[o.modelo]??.1)
  if(!o.modelo){
   soporte.rotation.y=baseAng
   piezas.push({o,g,b,i,k,entry,baseAng,...cuadro(soporte,o,sala.i)})
   return
  }
  const {local,size}=await modelo(o)
  if(!activo)return
  local.traverse(x=>{x.userData.conservar=true})
  const alto=k?(k===1?2.51:2.23):o.modelo==='catedral'?3.7:o.modelo==='lemos'?4.05:4.66
  const f=Math.min(alto/size.y,(k?2.87:o.modelo==='catedral'?4.87:o.modelo==='isla_uros'?7.15:5.24)/size.x)
  const ancho=(size.x*f)*(k?1.14:1.07)+.17
  const profundidad=Math.max(k?1.18:2.19,size.z*f*(k?1.1:1.037)+.14)
  const altura=f*size.y
  plinto(soporte,ancho,profundidad,sala.i,!k,!!local.getObjectByName("huella"),o.modelo==="isla_uros")
  soporte.rotation.y=baseAng;local.scale.setScalar(f)
  local.position.y=altura/2+(o.modelo==="catedral"?.03:.013);local.rotation.y=baseAng;g.add(local)
  piezas.push({o,g,b,i,k,altura,local,baseAng,ancho,fondo:profundidad,tam:size,entry})
 }
 function solicitar(i){
  if(cargas.has(i))return cargas.get(i)
  const lote=bloques.filter(b=>b.i===i)
  const listo=Promise.all(lote.map(construirEntrada)).then(()=>{
   if(!activo)return
   terminadas.add(i)
   for(const a of piezas)if(a.i===i){
    a.entry.real=a.o
    a.b.setAttribute('aria-label',a.o.titulo);a.b.dataset.pieza=a.o.id
   }
   W=0
   if(loaded)repintar()
  }).catch(error)
  cargas.set(i,listo)
  return listo
 }
 let bloqueado=false
 function error(e){if(activo&&!bloqueado){bloqueado=true;console.warn('Visita fotográfica',e);fallo()}}
 function perdido(e){e.preventDefault();error('WebGL no disponible');renderer=null}
 canvas.addEventListener('webglcontextlost',perdido)
 Promise.all([solicitar(inicial),luz().catch(()=>null)]).then(res=>{
  if(!activo)return
  S.environment=res.at(-1);S.environmentIntensity=luzSala.entorno;loaded=true
  for(const {b,i} of bloques)if(!terminadas.has(i)){b.style.visibility='hidden';b.inert=true}
  listo()
 }).catch(error)
 return {dibujar,get activa(){return loaded&&activo},cerrar(){
  activo=false;clearTimeout(reposo);quitar();cancelAnimationFrame(frame);canvas.removeEventListener('webglcontextlost',perdido)
  espera.remove();canvas.remove();limpiar(S);renderer?.renderLists.dispose()
 }}
}
