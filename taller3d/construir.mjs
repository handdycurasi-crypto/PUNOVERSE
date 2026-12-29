// Generación sin conexión con Three.js. No se ejecuta durante la visita.
import * as T from 'three'

import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const {sin:S,cos:C,PI:P}=Math, tau=2*P, V=T.Vector3
let seed=7215
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const rand=(a,b)=>a+rnd()*(b-a)
const tint=(hex,v=1)=>new T.Color(hex).multiplyScalar(v)
const num=n=>{const b=Buffer.alloc(4);b.writeUInt32LE(n);return b}
function pad(b,v=0){return Buffer.concat([b,Buffer.alloc((4-b.length%4)%4,v)])}
class Modelo{
 constructor(nombre,base=null){
  this.name=nombre;this.map={};this.batch=new Map()
  if(base){
   let b=fs.readFileSync(base),n=b.readUInt32LE(12)
   this.j=JSON.parse(b.subarray(20,20+n));this.bin=[b.subarray(28+n)]
  }else{
   this.j={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:nombre}],meshes:[{primitives:[]}],accessors:[],bufferViews:[],materials:[],textures:[],images:[],buffers:[]}
   this.bin=[]
  }
  this.offset=this.bin[0]?.length||0
  this.j.asset.generator='PUNOVERSE · Taller de Puno'
 }
 view(a,target){
  const b=Buffer.isBuffer(a)?a:Buffer.from(a.buffer,a.byteOffset,a.byteLength)
  const id=this.j.bufferViews.push({buffer:0,byteOffset:this.offset,byteLength:b.length,target})-1
  const padded=pad(b);this.bin.push(padded);this.offset+=padded.length;return id
 }
 tex(name){
  if(name in this.map)return this.map[name]
  const b=fs.readFileSync('taller3d/mapas/'+name+'.jpg')
  const source=this.j.images.push({mimeType:'image/jpeg',bufferView:this.view(b),name})-1
  return this.map[name]=this.j.textures.push({source})-1
 }
 mat(name,map=null,n=.45,metal=0,rough=.89){
  const p={metallicFactor:metal,roughnessFactor:rough}
  const m={name,pbrMetallicRoughness:p}
  if(map){
   p.baseColorTexture={index:this.tex(map+'-diff')}
   p.metallicRoughnessTexture={index:this.tex(map+(map==='roca'?'-arm':'-rough'))}
   m.normalTexture={index:this.tex(map+'-nor_gl'),scale:n}
  }
  return this.j.materials.push(m)-1
 }
 add(m,g,c,x=0,y=0,z=0){
  if(!this.batch.has(m))this.batch.set(m,{p:[],n:[],u:[],c:[],i:[]})
  const B=this.batch.get(m),start=B.p.length/3
  const {position:p,normal:n,uv:u,color:vc}=g.attributes
  let k=typeof c==='number'?tint(c):c
  for(let i=0;i<p.count;i++){
   B.p.push(x+p.getX(i),y+p.getY(i),z+p.getZ(i))
   const nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i),length=Math.hypot(nx,ny,nz)
   if(length>1e-8)B.n.push(nx/length,ny/length,nz/length)
   else B.n.push(0,1,0)
   B.u.push(u.getX(i),1-u.getY(i))
   const f=vc?vc.getX(i):1
   for(const ch of [k.r,k.g,k.b])B.c.push(Math.min(255,Math.max(0,Math.round(255*ch*f))))
   B.c.push(255)
  }
  if(g.index)for(const j of g.index.array)B.i.push(start+j)
  else for(let j=0;j<p.count;j++)B.i.push(start+j)
 }
 ball(m,c,x,y,z,rx,ry=rx,rz=rx,res=12){this.add(m,new T.SphereGeometry(1,res,Math.max(6,res/2)).scale(rx,ry,rz),c,x,y,z)}
 box(m,c,x,y,z,w,h,d,rot=0){this.add(m,new T.BoxGeometry(w,h,d).rotateZ(rot),c,x,y,z)}
 cable(m,c,path,r,n=14,faces=6,loop=false){
  this.add(m,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(v=>new V(...v)),loop),n,r,faces,loop),c)
 }
 torus(m,c,x,y,z,r,d,h=false){const g=new T.TorusGeometry(r,d,7,40);if(h)g.rotateX(P/2);this.add(m,g,c,x,y,z)}
 lathe(m,c,perfil,x,y,z){this.add(m,new T.LatheGeometry(perfil.map(v=>new T.Vector2(...v)),32),c,x,y,z)}
 save(){
  const j=this.j
  const att=(arr,type,index=false,color=false)=>{
   const dims={VEC2:2,VEC3:3,VEC4:4,SCALAR:1}[type]
   const small=index&&arr.every(v=>v<65536)
   const a=color?new Uint8Array(arr):index?small?new Uint16Array(arr):new Uint32Array(arr):new Float32Array(arr)
   if(!a.every(Number.isFinite))throw Error('Geometría no válida')
   const obj={type,count:a.length/dims,componentType:color?5121:index?small?5123:5125:5126,bufferView:this.view(a,index?34963:34962)}
   if(color)obj.normalized=true
   if(type==='VEC3'){
    obj.min=[Infinity,Infinity,Infinity];obj.max=obj.min.map(x=>-x)
    a.forEach((v,i)=>{obj.min[i%3]=Math.min(v,obj.min[i%3]);obj.max[i%3]=Math.max(v,obj.max[i%3])})
   }
   return j.accessors.push(obj)-1
  }
  for(const [material,b] of this.batch){
   j.meshes[0].primitives.push({material,indices:att(b.i,'SCALAR',true),attributes:{POSITION:att(b.p,'VEC3'),NORMAL:att(b.n,'VEC3'),TEXCOORD_0:att(b.u,'VEC2'),COLOR_0:att(b.c,'VEC4',false,true)}})
  }
  j.buffers=[{byteLength:this.offset}]
  const json=pad(Buffer.from(JSON.stringify(j)),32),bin=Buffer.concat(this.bin)
  const f=Buffer.concat([Buffer.from('glTF'),num(2),num(28+json.length+bin.length),num(json.length),Buffer.from('JSON'),json,num(bin.length),Buffer.from('BIN\0'),bin])
  // El taller genera candidatos. La carpeta publicada se actualiza tras revisión.
  const salida='taller3d/salida/'
  fs.mkdirSync(salida,{recursive:true})
  fs.writeFileSync(salida+this.name+'.glb',f);console.log(salida+this.name+'.glb',Math.round(f.length/1024),'KiB')
 }
}
import {materia} from './materia.mjs'
function chullpa(){
 const o=new Modelo('chullpa'),piedra=materia(o,'Piedra porosa · Sillustani')
 const alturas=[0,.383,.829,1.286,1.752,2.239,2.377,2.755,3.081,3.269]
 const rad=y=>1.29+.069*y, revest=.39
 const paleta=[0xc1aa93,0xd2b79d,0xc2ad9e,0xbda58e,0x967e72,0xab968b,0xb9a594,0xb9a99d,0x9e938e]
 // Una hilada bien ajustada comparte su perfil de contacto con la siguiente.
 const junta=(y,a)=>y===0?0:.017*S(5*a+y*6)+.009*C(9*a+y*2)+.004*S(19*a-y)
 const curva=(a,y)=>.012*S(9*a+4*y)+.006*C(23*a-y*5)
 // Perfil del bajorrelieve trazado con referencia a f4. Cada punto
 // aporta una distancia al contorno y una altura sobre el propio sillar.
 const tramos=[
  [[-.159,.049,.011],[-.133,.049,.024],[-.106,.047,.018],[-.069,.036,.029],[-.019,.011,.034],[.04,-.009,.017],[.076,-.014,.013],[.148,-.021,.01],[.222,-.037,.004]],
  [[-.089,.036,.012],[-.087,.077,.012],[-.121,.101,.01],[-.138,.106,.005]],
  [[-.073,.023,.012],[-.124,.008,.01],[-.13,-.014,.009],[-.116,-.027,.004]],
  [[.005,.012,.015],[.033,.022,.013],[.01,.065,.012],[-.008,.075,.006]],
  [[-.013,.004,.015],[-.002,-.021,.013],[.029,-.041,.014],[-.014,-.046,.011],[-.036,-.055,.006]]
 ]
 function talla(x,y){
  let distancia=5
  for(const tira of tramos)for(let i=1;i<tira.length;i++){
   const [a,b,r]=tira[i-1],[u,v,t]=tira[i],dx=u-a,dy=v-b
   const k=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)))
   distancia=Math.min(distancia,Math.hypot(x-a-dx*k,y-b-dy*k)-r-k*(t-r))
  }
  const f=Math.min(1,Math.max(0,(.004-distancia+.0019*S(510*x+83*y))/.013))
  return (.013+.003*S(175*y+105*x)+.0018*S(187*x-280*y))*f*f*(3-2*f)
 }
 for(let j=0;j<alturas.length-1;j++){
  const cant=[13,13,12,12,13,16,14,13,15][j],paso=tau/cant
  const abajo=alturas[j],arriba=alturas[j+1],saliente=j===5?.085:j>5?.055:0
  const giro=[0,0,.62,.27,.75,.25,.48,1,.36][j]
  const limites=Array.from({length:cant+1},(_,i)=>(i-.5+giro+(i>0&&i<cant&&!(j<2&&i===1)?rand(-.158,.158):0))*paso)
  const sesgos=limites.map((v,i)=>i===0||i===cant||(j<2&&i===1)?0:rand(-.042,.042))
  for(let i=0;i<cant;i++){
   if(j<2&&i===0)continue
   const a=limites[i],b=limites[i+1],h=arriba-abajo-.002,w=(b-a)*rad(abajo)-.003,d=revest+saliente+rand(-.006,.007)
   const r=rand(.009,.018),medio=(arriba+abajo)*.5
   const tallado=j===3&&i===0,nxSeg=tallado?136:10,nySeg=tallado?84:5
   const g=new T.BoxGeometry(1,1,1,nxSeg,nySeg,3),{position:v,uv,normal}=g.attributes
   const origin=rnd(),off=rnd(),shade=[],roto=j===7&&i===2||j===8&&[2,3,8].includes(i)
   const humeda=j===3&&i===cant-1
   function borde(t,n,l){
    const u=Math.round((t+.5)*n)
    return u===0?-l/2:u===n?l/2:-l/2+r+(l-2*r)*(u-1)/(n-2)
   }
   for(let k=0;k<v.count;k++){
    let x=borde(v.getX(k),nxSeg,w),y=borde(v.getY(k),nySeg,h),z=borde(v.getZ(k),3,d)
    const vec=new V(x,y,z),max=new V(w/2-r,h/2-r,d/2-r)
    const q=vec.clone().clamp(max.clone().negate(),max),n=vec.sub(q).normalize()
    const t=.5+x/w
    const ang=(a+b)/2+(q.x+n.x*r)/rad(abajo)+(sesgos[i]*(1-t)+sesgos[i+1]*t)*y/h
    const alto=medio+q.y+n.y*r
    const desgaste=.0029*S(54*ang+alto*11)+.0018*C(80*ang-22*alto)
    const esquina=Math.pow(Math.abs(2*x/w)*Math.abs(2*y/h),4)
    const volumen=tallado&&z>0?talla((ang-.095)*1.407,alto-1.574):0
    const rr=volumen+rad(alto)+q.z+n.z*r+d/2-revest+curva(ang,alto)+desgaste-esquina*(.005+.008*S(ang*12))
    let nivel=alto+junta(abajo,ang)*(.5-y/h)+junta(arriba,ang)*(.5+y/h)
    if(j===8)nivel+=(.5+y/h)*(.034*S(ang*5)+.022*C(ang*13))
    if(roto&&j===8)nivel-=Math.pow(.5+y/h,2)*(.08+.055*S(16*ang))
    v.setXYZ(k,rr*S(ang),nivel,rr*C(ang))
    const nx=normal.getX(k),ny=normal.getY(k)
    uv.setXY(k,origin+1.05*(nx?z:x),off+(ny?z:alto)*1.05)
    const bordeOscuro=(Math.abs(x)>.499*w||Math.abs(y)>.499*h)?.72:1
    const humedad=humeda?1-.58*Math.exp(-9*(t-.46)**2)*(.94+.13*S(43*ang+alto*12)):1
    const f=(.983+.034*C(28*ang+alto*13)+rand(-.03,.03))*bordeOscuro*humedad*(z<0?.39:1)*(j===4&&y>.16?.57:1)*(j===0?.81+.15*y/h:1)
    shade.push(f,f,f)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(shade,3));g.computeVertexNormals()
   const color=tint(paleta[Math.floor(rnd()*paleta.length)],rand(.922,1.064)).multiply(new T.Color(.69,.775,.876))
   if(tallado)color.setRGB(.346,.292,.284)
   o.add(piedra,g,color)
  }
 }
 const fondo=o.mat('Interior en sombra')
 o.add(fondo,new T.CylinderGeometry(1.113,.748,3.064,64),0x302927,0,1.534,0)
 o.add(piedra,new T.CylinderGeometry(1.238,1.226,.122,64),0x837462,0,3.064,0)
 o.add(fondo,new T.CylinderGeometry(1.06,1.08,.036,64),0x433b31,0,.02,0)
 o.save()
}
function balsa(){
 const o=new Modelo('balsa')
 const junco=materia(o,'Totora seca · fibras paralelas',true)
 const tabla=o.mat('Madera oscura','dark_wood',.48),liga=o.mat('Sogas de amarre',null,0,0,.94)
 const trenza=0x78512e,hilo=0xd2ae75,crudo=0xd2a967,terracota=0x952e21
 const curva=(n,fn,a=-1,b=1)=>Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n))
 // El marco normal se inclina en las puntas. La soga rodea el haz en ese mismo plano.
 const cota=t=>.268+.069*t*t+.768*t**6+.147*t**16-.068*t**5
 const dim=t=>.247*(1-.16*t*t-.45*t**10)
 const ancho=t=>.524*(1-.09*t*t-.22*t**8)
 function punto(t,s,a,d=0){
  const ang=Math.atan2(cota(t+.002)-cota(t-.002),.01048)
  const r=dim(t)*(1+.008*S(11*a+5*t)+.006*S(29*a-8*t))+d
  return [2.62*t-r*C(a)*S(ang),cota(t)+r*C(a)*C(ang),s*ancho(t)+r*S(a)*.946]
 }
 const madeja=(pts,radio,color,n,caras=6)=>o.cable(liga,color,pts,radio,n,caras)
 const nudo=(s,t,a,radio)=>{
  const aro=(r,col,n,d)=>{
   const pts=Array.from({length:n},(_,j)=>punto(t+d+.0013*C(j*tau/n),s,a+j*tau/n,r))
   o.cable(liga,col,pts,radio,24,6,true)
  }
  const tono=tint(trenza,rand(.64,1.17))
  aro(.012,tono,22,-.0038);aro(.015,tint(hilo,rand(.6,.87)),22,.0038)
  const q=curva(6,x=>punto(t+.006*x,s,a+.12*S(P*x),.021+.006*C(P*x)))
  madeja(q,.007,tono,11)
  madeja([punto(t,s,a,.023),punto(t+.013,s,a+.122,.021),punto(t+.024,s,a+.139,.013)],.0053,trenza,6)
 }
 for(const s of [-1,1]){
  // La corteza y la envoltura de fibras comparten tangente y sección.
  const tubo=new T.CylinderGeometry(1,1,2,39,64)
  const {position:p,uv}=tubo.attributes,shade=[]
  for(let i=0;i<p.count;i++){
   let t=p.getY(i),a=Math.atan2(p.getX(i),p.getZ(i)),r=Math.hypot(p.getX(i),p.getZ(i))
   p.setXYZ(i,...punto(t,s,a,dim(t)*(r-1)))
   uv.setXY(i,uv.getX(i)*3,1.73*t)
   const ao=(.805+.153*C(a))*(1-.22*Math.max(-s*S(a),0))*(.96+.039*S(9*a+t*7))
   shade.push(ao,ao,ao)
  }
  tubo.setAttribute('color',new T.Float32BufferAttribute(shade,3));tubo.computeVertexNormals()
  o.add(junco,tubo,0xd1b084)
  for(let i=0;i<56;i++){
   const a=tau*(i+rand(-.31,.31))/56,tono=tint([0xb8894e,0xbda573,0xffdd96,0xd4a560,0xf0d99e,0xb39057][i%6],rand(.49,.9)*(.92+C(a)*.13))
   const pts=curva(38,t=>punto(t,s,a+.014*S(8*t+i*.13),.0001+.004*S(16*t+i)),rand(-1.003,-.976),rand(.975,1.005))
   madeja(pts,rand(.003,.0091),tono,34,4)
  }
  for(let i=-9;i<=9;i++){
   const t=i*.102+rand(-.012,.012)
   nudo(s,t,s*(.68+rand(-.2,.22)),.0078)
   if(i%3===0)madeja(curva(13,x=>punto(t+.013*S(x*P),s,s*x*1.9,.019)),.0069,trenza,15)
  }
  for(const k of [-1,1]){
   const aro=(t,r,col)=>{
    const pts=Array.from({length:20},(_,j)=>punto(t,s,j*tau/20,r))
    o.cable(liga,col,pts,.013,24,6,true)
   }
   for(let j=0;j<7;j++)aro(k*(.951+.0069*j),.007,[trenza,hilo,terracota,terracota,terracota,hilo,trenza][j])
   for(let j=0;j<21;j++){
    const a=tau*j/21
    madeja([punto(.994*k,s,a,-.041),punto(k,s,a,-.038),punto((1+rand(.001,.006))*k,s,a,-.036)],.008,hilo,3)
   }
  }
  // Haz superior, de menor diámetro, ceñido con la misma dirección de amarre.
  for(let j=0;j<9;j++){
   const a=j*tau/9
   const pts=curva(28,t=>{
    const [x,y,z]=punto(t,s,.126*s,.051)
    return [x,y+.043*C(a),z+.052*S(a)]
   },-.918,.916)
   madeja(pts,.021,tint(crudo,rand(.59,.99)),38,6)
  }
  for(let j=-8;j<=8;j++){
   const [x,y,z]=punto(j*.103,s,.126*s,.051)
   o.add(liga,new T.TorusGeometry(.062,.009,5,14).rotateY(P/2).rotateZ(Math.atan(1.8*(j*.103)**5)),trenza,x,y,z)
  }
 }
 for(let i=-20;i<=20;i++){
  const t=i*.039,h=cota(t)+.029
  const g=new T.BoxGeometry(.102,.071,ancho(t)*1.98).rotateZ(Math.atan((cota(t+.01)-cota(t-.01))/.0524))
  const p=g.attributes.position,u=g.attributes.uv
  for(let j=0;j<p.count;j++)u.setXY(j,p.getX(j)*1.4+.08*i,p.getZ(j)*.89)
  o.add(junco,g,tint(crudo,rand(.61,.94)),t*2.62,h,0)
 }
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)madeja(curva(17,t=>[2.62*t,cota(t)-.085,(j+.5)*.086*s],-.778,.778),.063,j%2?0x91683b:0xbe955d,24,7)
  for(let x of [-1.04,0,1.04]){
   const z=.347*s
   o.add(tabla,new T.CylinderGeometry(.033,.038,1.04,12),0xefdaa7,x,.842,z)
   for(const h of [.557,1.239])for(let j=0;j<4;j++)o.torus(liga,j%2?hilo:trenza,x,h+.016*j,z,.04,.009,true)
   for(let lado of [-1,1])if(Math.abs(x+.22*lado)<1.19)o.box(tabla,crudo,x+.091*lado,1.196,z,.037,.292,.041,-lado*.73)
  }
  for(let h of [.561,.821])o.box(tabla,0xffefcd,0,h,.356*s,2.18,.044,.045)
  for(let i=-10;i<=10;i++){
   const x=i*.102
   o.add(liga,new T.CylinderGeometry(.012,.016,.25,7),i%2?trenza:hilo,x,.699,.351*s)
   if(i%2===0)for(let lado of [-1,1])o.box(liga,trenza,x+.047*lado,.701,.338*s,.012,.251,.015,lado*.407)
  }
  o.box(liga,terracota,0,.641,s*.362,2.142,.089,.041)
  for(let i=-12;i<=12;i++){
   o.box(liga,i%2?hilo:0xc18435,i*.086,.641,s*.385,.043,.043,.009,P/4)
   o.box(liga,0x57221a,i*.086,.641,s*.39,.018,.018,.005,P/4)
  }
  o.box(tabla,0xffd497,0,1.32,s*.39,2.49,.073,.069)
  const m=new T.BoxGeometry(2.504,.077,.761)
  const {position:v,uv}=m.attributes
  for(let i=0;i<uv.count;i++)uv.setXY(i,1.31*v.getX(i),v.getZ(i))
  m.rotateX(s*.545);o.add(junco,m,0xd5b57a,0,1.502,s*.327)
  for(let j=-73;j<=73;j++){
   const x=j*.017,a=rand(.651,.736),k=rand(-.007,.007)
   const camino=[[x,1.738,.005*s],[x+k,1.547,.33*s],[x,1.736-a*.617+rand(-.024,.014),s*a]]
   madeja(camino,rand(.005,.012),tint(j%4?0xd1af79:0xe4d198,rand(.46,1.01)),4,5)
  }
  for(let j=-4;j<=4;j++)madeja([[j*.301,1.76,.001*s],[j*.301,1.553,.36*s],[j*.301,1.339,.661*s]],.009,trenza,6)
  for(let d=0;d<2;d++)madeja(curva(21,t=>[1.258*t,1.389+d*.012+.006*S(49*t),s*(.594+.006*C(49*t))]),.0072,d?trenza:hilo,68)
 }
 for(let x of [-1.04,0,1.04])o.box(tabla,0xffd6a2,x,1.317,0,.064,.072,.934)
 for(const x of [-.611,.498]){
  o.box(tabla,0xe9c698,x,.469,0,.229,.034,.844)
  for(let k of [-1,1])o.box(tabla,0xe9c698,x,.389,k*.231,.158,.17,.048)
 }
 madeja([[-1.293,1.75,0],[0,1.748,0],[1.293,1.75,0]],.045,crudo,18,10)
 for(let i=-4;i<=4;i++)o.add(liga,new T.TorusGeometry(.051,.009,6,14).rotateY(P/2),trenza,i*.301,1.745,0)
 o.save()
}
import jpeg from 'jpeg-js'
// Convierte las variaciones locales de la textura original en normales tangentes.
// Se limita la pendiente para no convertir sombras amplias en salientes falsos.
function normalLocal(o,id){
 const j=o.j,v=j.bufferViews[j.images[j.textures[id].source].bufferView]
 const foto=jpeg.decode(o.bin[0].subarray(v.byteOffset,v.byteOffset+v.byteLength),{useTArray:true})
 const {width:w,height:h,data}=foto
 const escala=Math.max(1,Math.ceil(Math.max(w,h)/1024)),W=Math.floor(w/escala),H=Math.floor(h/escala)
 const l=new Float32Array(W*H),bits=Buffer.alloc(4*W*H)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let v=0
  for(let a=0;a<escala;a++)for(let b=0;b<escala;b++){
   const p=((y*escala+b)*w+(x*escala+a))*4
   v+=data[p]*.26+data[p+1]*.63+data[p+2]*.11
  }
  l[y*W+x]=v/(escala*escala)
 }
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const p=y*W+x
  const a=(x===0||x===W-1)?0:(l[p-1]-l[p+1])*.014
  const b=(y===0||y===H-1)?0:(l[p+W]-l[p-W])*.014
  const f=127/Math.hypot(a,b,1)
  bits.set([128+a*f,128+b*f,128+f,255],p*4)
 }
 const jpg=jpeg.encode({width:W,height:H,data:bits},89).data
 const source=j.images.push({name:'Relieve '+id,mimeType:'image/jpeg',bufferView:o.view(jpg)})-1
 return j.textures.push({source})-1
}
function templo(){
 const o=new Modelo('catedral','taller3d/catedral-base.glb')
 const normales=new Map()
 for(const m of o.j.materials){
  const p=m.pbrMetallicRoughness,id=p.baseColorTexture?.index
  if(![0,1,2,3,4,5,9,10,11,20,24,25].includes(id))continue
  if(!normales.has(id))normales.set(id,normalLocal(o,id))
  m.normalTexture={index:normales.get(id),scale:id===5?.83:.53}
  p.metallicRoughnessTexture={index:o.tex('white_plaster_02-rough')};p.roughnessFactor=1
  if(id===9)p.baseColorFactor=[.65,.59,.54,1]
 }
 const metal=o.mat('Bronce envejecido',null,0,.77,.41)
 const piedra=o.mat('Molduras de piedra','white_plaster_02',.44)
 const oro=0xbb8952,negro=0x352b29,claro=0xd0b392,gris=0xb59375
 function cruz(x,y,z,k){
  o.box(metal,negro,x,y+.97*k,z,.13*k,2.09*k,.14*k)
  o.box(metal,negro,x,y+1.43*k,z,1.17*k,.138*k,.14*k)
  for(const [dx,h] of [[0,2.027],[.586,1.43],[-.586,1.43]])o.ball(metal,oro,x+dx*k,y+h*k,z,.108*k)
 }
 for(const s of [-1,1]){
  const x=s*10.5,z=36.61
  cruz(x,33.06,z,1.04)
  // Los soportes se sitúan dentro del volumen de las torres del SKP original.
  for(const d of [-1,1]){
   const u=z+2.36*d
   o.box(metal,negro,x,26.95,u,3.28,.225,.25)
   o.box(metal,negro,x,26.55,u,.14,.8,.12)
   o.lathe(metal,0x876038,[[0,0],[.82,0],[.82,.084],[.69,.21],[.56,.55],[.48,1.18],[.394,1.34],[.18,1.42],[0,1.44]],x,24.82,u)
   for(const [h,r] of [[.08,.815],[.23,.69],[1.12,.503],[1.2,.48]])o.torus(metal,oro,x,24.82+h,u,r,.027,true)
   o.ball(metal,negro,x,24.78,u,.113,.19,.113)
  }
  for(const lateral of [-1,1]){
   const lado=x+lateral*2.97
   for(const altura of [23.58,29.13]){
    o.box(piedra,gris,lado,altura,39.62,1.12,.24,.68)
   }
  }
  // Nervios de la cúpula y bandas en las cornisas.
  for(let i=0;i<12;i++){
   const a=tau*i/12
   o.cable(piedra,gris,Array.from({length:11},(_,j)=>{
    const t=j*P/20,r=2.52*C(t)
    return [x+r*S(a),29.43+2.53*S(t),z+r*C(a)]
   }),.048,12,5)
  }
  for(const [altura,w] of [[12.1,8.32],[17.22,8.37],[22.58,8.64],[23.38,8.91]]){
   o.box(piedra,gris,x,altura,40.95,w,.105,.35)
  }
 }
 cruz(0,21.054,39.07,.79)
 // Remates y fustes de las columnas. El color de cada hilo varía ligeramente.
 for(const s of [-1,1])for(const centro of [2.96,5.19]){
  const x=s*centro
  for(let nivel=0;nivel<2;nivel++){
   const y=nivel?8.64:4.03,L=nivel?3.27:3.89
   for(let j=0;j<3;j++){
    const v=Array.from({length:47},(_,i)=>{
     const a=i/46*tau*3.5+j*tau/3
     return [x+.276*S(a),y+L*i/46,39.46+.276*C(a)]
    })
    o.cable(piedra,j===1?0xc29e80:0xa98571,v,.063,76,6)
   }
   for(let h of [y-.12,y+.014,y+L,y+L+.105])o.lathe(piedra,gris,[[.21,-.065],[.389,-.055],[.352,.065],[.21,.078]],x,h,39.48)
  }
  for(const h of [3.73,8.16,12.08])o.box(piedra,claro,x,h,39.52,.98,.15,.77)
 }
 for(let i=0;i<=30;i++){
  const t=P*i/30
  o.ball(piedra,gris,2.16*C(t),5.705+2.16*S(t),39.57,.102,.096,.116,8)
 }
 o.save()
}
// Conservar el original por defecto. La catedral requiere una orden explícita.
if(process.argv.includes("--catedral"))templo()
else{chullpa();seed=1337;balsa()}
