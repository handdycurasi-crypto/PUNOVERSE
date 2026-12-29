// Despiece del vano a partir de los dos alzados de Jordan Israel.
// Registro independiente en el espacio de referencia de 675 × 900 y 920 × 690.
// La cámara mira hacia -Z. La cara posterior invierte la abscisa del modelo.
import * as T from 'three'
const pi=Math.PI, {sin,cos}=Math
export function deustua(g,add,box,mapa){
 const tex=(f,s=true)=>{
  const t=mapa('arte/'+f,s)
  t.anisotropy=4;return t
 }
 const anverso=tex('f15.webp'),reverso=tex('f16.webp')
 const grano=tex('white_plaster_02-diff.jpg'),normal=tex('white_plaster_02-nor_gl.jpg',false)
 grano.wrapS=grano.wrapT=normal.wrapS=normal.wrapT=T.RepeatWrapping
 const piedra=color=>new T.MeshStandardMaterial({map:grano,normalMap:normal,normalScale:new T.Vector2(1.17,1.17),roughness:.94,color})
 const frente=[anverso,reverso].map((map,i)=>new T.MeshStandardMaterial({map,color:i?0xfdf1e9:0xfff7f0,bumpMap:map,bumpScale:.013,roughness:.95}))
 const bloques=[0x917e77,0x887774,0x937b70,0x796a63,0xa18c7d,0x907971].map(piedra)
 const borde=piedra(0x796051),relieve=piedra(0xfbe0b9),bronce=piedra(0x685344)
 let seq=9
 function veta(){seq=(seq*241+33)%1009;return bloques[seq%bloques.length]}
 const lerp=(a,b,t)=>a+(b-a)*t
 // Izquierda, hueco, eje, hueco, derecha y cota. Los paños altos
 // tienen sus propias referencias para excluir cielo, sombra y edificios.
 const guias=[
  [[.65,46,145,327,519,620,680],[2.62,55,153,328,508,603,433],[3.17,68,170,334,496,593,365],[3.91,75,177,334,490,585,279],[4.75,73,191,330,471,583,169]],
  [[.65,245,317,441,582,658,544],[2.62,262,325,440,581,653,352],[3.17,258,322,449,580,648,299],[3.91,258,327,454,572,645,234],[4.75,278,340,460,568,642,150]]
 ]
 const muestra=(x,y,lado)=>{
  const L=guias[lado]
  let i=1;while(i<L.length-1&&y>L[i][0])i++
  const a=L[i-1],b=L[i],f=(y-a[0])/(b[0]-a[0])
  const campo=k=>lerp(a[k],b[k],f),q=lado?-x:x
  const t=Math.abs(q)
  const interior=campo(q<0?2:4),exterior=campo(q<0?1:5)
  let u=t<1.185?lerp(campo(3),interior,t/1.185):lerp(interior,exterior,(t-1.185)/.96)
  let v=campo(6)+q*(lado?4.1:2.18)
  if(y>3.906){
   u=lado?lerp(457,459,(y-3.91)/.84)+q*80:331+q*106.1
   v=lado?234-(y-3.91)*99+q*4.38:278-(y-3.91)*127+q*2.32
  }
  if(y>4.86){
   u=lado?460+q*85:329+q*101
   v=(lado?144:159)-(y-4.89)*(lado?94:105)+q*2
  }
  return [u/(lado?920:675),1-v/(lado?690:900)]
 }
 // Las tapas tienen sus propios UV. El costado de cada sillar se labra sin
 // envolver la fotografía del frente ni inclinar las juntas de piedra.
 function sillar(vertices,d,mat=veta(),proyectar=true){
  const puntos=vertices.map(([x,y])=>new T.Vector2(x,y))
  if(T.ShapeUtils.isClockWise(puntos))puntos.reverse()
  const N=puntos.length,idx=T.ShapeUtils.triangulateShape(puntos,[]).flat()
  const cx=puntos.reduce((s,a)=>s+a.x,0)/N,cy=puntos.reduce((s,a)=>s+a.y,0)/N
  const geo=(xyz,uv,index,m)=>{
   const h=new T.BufferGeometry()
   h.setAttribute('position',new T.Float32BufferAttribute(xyz,3));h.setAttribute('uv',new T.Float32BufferAttribute(uv,2));h.setIndex(index);h.computeVertexNormals()
   add(g,h,m,0,0,0)
  }
  const esc=(a,b,r)=>a+Math.max(-r,Math.min(r,(b-a)*.027))
  const contorno=(p,r)=>[esc(p.x,cx,r),esc(p.y,cy,r)]
  for(let lado=0;lado<2;lado++){
   const xyz=[],uv=[],k=lado?-1:1
   for(let p of puntos){
    const [x,y]=contorno(p,.006)
    xyz.push(x,y,d*.5*k);uv.push(...(proyectar?muestra(x,y,lado):[x*.74+.1,y*.74]))
   }
   geo(xyz,uv,lado?[...idx].reverse():idx,proyectar?frente[lado]:mat)
  }
  const xyz=[],uv=[],indices=[]
  for(let i=0;i<N;i++){
   const p=puntos[i],q=puntos[(i+1)%N],l=p.distanceTo(q)
   const off=xyz.length/3
   for(const [r,z] of [[.006,-d*.5],[.001,-d*.5+.008],[.001,d*.5-.008],[.006,d*.5]]){
    xyz.push(...contorno(p,r),z,...contorno(q,r),z)
    uv.push(z*.61,cy*.65,z*.61,cy*.65+l*.65)
   }
   for(let j=off;j<off+6;j+=2)indices.push(j,j+1,j+2,j+2,j+1,j+3)
  }
  geo(xyz,uv,indices,mat)
 }
 const panel=(a,b,y,h,d,m,proj=true)=>sillar([[a,y],[b,y],[b,h],[a,h]],d,m,proj)
 function remate(x,y,z,R){
  const p=[[1,0],[1,.3],[.72,.37],[.63,.76],[.53,.85],[.46,1.23],[.76,1.42],[.69,1.94],[.37,2.1],[.35,2.34],[0,2.63]]
  add(g,new T.LatheGeometry(p.map(([u,v])=>new T.Vector2(u*R,v*R)),22),bronce,x,y,z)
  add(g,new T.SphereGeometry(R*.3,12,8),borde,x,y+2.49*R,z)
 }
 // Tallado de flores a ambos lados. El relieve nace sobre la marca de la foto.
 const flor=(x,y,z,R,signo,abanico=false)=>{
  function proyectar(m){
   m.updateMatrix()
   const geo=m.geometry,p=geo.attributes.position,uv=geo.attributes.uv
   for(let j=0;j<p.count;j++){
    const v=new T.Vector3().fromBufferAttribute(p,j).applyMatrix4(m.matrix)
    uv.setXY(j,...muestra(v.x,v.y,signo<0?1:0))
   }
   m.material=frente[signo<0?1:0]
  }
  const N=abanico?7:8
  for(let i=0;i<N;i++){
   const a=abanico?(i/(N-1)-.5)*2.4:i*2*pi/N
   const k=add(g,new T.SphereGeometry(1,9,6),relieve,x+R*.53*sin(a),y+R*.53*cos(a),z*signo)
   k.scale.set(R*(abanico?.105:.146),R*.442,R*.151);k.rotation.z=-a;proyectar(k)
  }
  const c=add(g,new T.SphereGeometry(R*.21,10,6),relieve,x,y,signo*z);c.scale.z=.72;proyectar(c)
 }
 for(const k of [-1,1]){
  const x=k*1.665
  for(let j=0;j<5;j++)box(g,j===3?borde:veta(),x,j*.126+.063,0,1.182-j*.036,.125,1.291-j*.042,.007)
  box(g,borde,x,.647,0,1.12,.067,1.16,.008)
  let h=.677
  for(let j=0;j<7;j++){
   const y=h;h=[.938,1.22,1.491,1.786,2.073,2.325,2.619][j]
   const mid=x+k*(j%2?.146:-.139)
   panel(x-.48,mid,y,h,1.02);panel(mid,x+.48,y,h,1.02)
  }
  for(const y of [2.623,3.048]){
   box(g,borde,x,y,0,1.046,.064,1.12,.006)
   box(g,veta(),x,y+.046,0,1.12,.042,1.198,.005)
   box(g,borde,x,y+.094,0,1.196,.057,1.277,.009)
  }
  panel(x-.484,x+.484,2.738,3.035,1.035)
  for(const s of [-1,1]){
   flor(x+(s>0?-.014:.012),s>0?1.536:1.471,.512,.114,s)
   flor(x,s>0?2.194:2.102,.512,.136,s,true)
  }
  // Los contrafuertes se unen a los pilares, sin barras exentas suspendidas.
  for(let i=0;i<9;i++){
   const y=i*.265
   panel(k*2.14,k*2.634,y,y+.264,.819,veta(),false)
  }
  box(g,borde,k*2.414,2.407,0,.614,.09,.929,.009)
  box(g,veta(),k*2.404,2.481,0,.689,.077,.99,.007)
  for(let i=0;i<2;i++)box(g,borde,k*2.385,.134+i*.26,0,.637,.258,1.052,.008)
  // Fragmentos de la media glorieta. Su eje es perpendicular al frente.
  const a=k*2.742
  box(g,borde,a,.125,0,.507,.249,1.044,.004)
  box(g,veta(),a,.313,0,.544,.124,1.031,.005)
  for(const z of [-.967,.967]){
   box(g,borde,a,.127,z*.73,.508,.254,1.058,.009)
   box(g,veta(),a,.314,z*.73,.551,.127,1.113,.009)
   for(let j=0;j<8;j++)box(g,veta(),a,.491+j*.223,z,.414,.222,.414,.006)
   for(const [Y,W] of [[2.165,.468],[2.234,.55],[2.314,.606]])box(g,borde,a,Y,z,W,.078,W,.008)
   remate(a,2.34,z,.128)
  }
  for(let j=0;j<3;j++)panel(k*1.735,k*2.145,3.17+j*.242,3.412+j*.242,1.034)
  for(let j=0;j<2;j++)box(g,j?borde:veta(),k*1.951,3.904+j*.071,0,.53+j*.063,.073,1.115+.087*j,.006)
  remate(k*1.956,3.966,0,.141);remate(k*1.571,4.91,0,.128)
 }
 // Dovelas verdaderas. El intradós permanece continuo entre el frente y el reverso.
 const polar=(a,r)=>[r*cos(a),3.167+(.879+(r-1.185)*.93)*sin(a)]
 const N=25
 for(let j=0;j<N;j++){
  const a=pi*j/N,b=pi*(j+1)/N
  const c=polar(a,1.411),f=polar(b,1.411)
  sillar([polar(a,1.185),c,f,polar(b,1.185)],j===12?1.111:1.065)
  const borde=a=>{const v=[cos(a),sin(a)],t=Math.min(1.737/Math.abs(v[0]),1.565/Math.max(.00001,v[1]));return [v[0]*t,3.167+v[1]*t]}
  const A=borde(a),B=borde(b),esquinas=[]
  if(Math.abs(A[1]-B[1])>.00001&&Math.abs(A[0]-B[0])>.00001)esquinas.push([1.737*Math.sign(A[0]),4.732])
  sillar([c,A,...esquinas,B,f],1.029)
 }
 for(let k=0;k<3;k++)box(g,k===1?veta():borde,0,4.746+k*.062,0,3.502+.112*k,.063,1.116+.065*k,.007)
 for(const s of [-1,1]){
  for(let i=-6;i<=6;i++){
   const a=pi/2+i*.206
   flor(1.49*cos(a),3.167+1.175*sin(a),.514,.078,s)
  }
 }
 // Frontón curvo. En f15 está la figura con escudo, f16 muestra otro emblema.
 const cima=[[-1.075,4.897],[1.075,4.897],[.489,5.417]]
 for(let j=0;j<=18;j++){
  const t=pi*(.24+.52*j/18)
  cima.push([.66*cos(t),5.01+.627*sin(t)])
 }
 cima.push([-.489,5.417])
 sillar(cima,.876)
 for(let i=1;i<cima.length;i++){
  const [x,y]=cima[i],[X,Y]=cima[(i+1)%cima.length]
  const l=box(g,borde,(x+X)/2,(y+Y)/2,0,Math.hypot(X-x,Y-y)+.015,.048,.94)
  l.rotation.z=Math.atan2(Y-y,X-x)
 }
 for(const k of [-1,1]){
  for(const s of [-1,1]){
   const espiral=new T.CatmullRomCurve3(Array.from({length:27},(_,j)=>{
    const a=j*.272,r=.161-j*.0053
    return new T.Vector3(k*(1.293+cos(a)*r),5.051+sin(a)*r,s*.363)
   }))
   add(g,new T.TubeGeometry(espiral,31,.032,7,false),veta(),0,0,0)
  }
 }
}
