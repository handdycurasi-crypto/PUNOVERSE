// Huella local de las piezas. Rasteriza sólo las caras bajas una vez por modelo.
// Se conserva en caché junto con la geometría y gira con ella en sala y taller.
import * as T from 'three'
export function apoyo(pieza,size){
 const largo=Math.max(size.x,size.z),margen=largo*.071
 const w=size.x+margen*2,h=size.z+margen*2
 const res=156,esc=res/Math.max(w,h)
 const W=Math.ceil(w*esc),H=Math.ceil(h*esc)
 const plano=document.createElement('canvas');plano.width=W;plano.height=H
 const c=plano.getContext('2d'),v=new T.Vector3()
 const nivel=-size.y*.5,rango=Math.min(largo*.069,size.y*.176)
 pieza.updateMatrixWorld(true)
 c.fillStyle='#fff'
 pieza.traverse(m=>{
  if(!m.isMesh)return
  const p=m.geometry.attributes.position,idx=m.geometry.index?.array
  const xy=new Float32Array(p.count*2),bajo=new Uint8Array(p.count)
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   xy[2*i]=W*(v.x/w+.5);xy[2*i+1]=H*(v.z/h+.5)
   bajo[i]=v.y<=nivel+rango
  }
  const len=idx?idx.length:p.count
  c.beginPath()
  let n=0
  for(let j=0;j<len;j+=3){
   const a=idx?idx[j]:j,b=idx?idx[j+1]:j+1,d=idx?idx[j+2]:j+2
   if(!bajo[a]||!bajo[b]||!bajo[d])continue
   const x=xy[2*a],y=xy[2*a+1],u=xy[2*b],v=xy[2*b+1],s=xy[2*d],t=xy[2*d+1]
   if((u-x)*(t-y)-(v-y)*(s-x)<.002)continue
   c.moveTo(x,y);c.lineTo(u,v);c.lineTo(s,t);c.closePath()
   if(++n%240===0){c.fill();c.beginPath()}
  }
  c.fill()
 })
 const t=document.createElement('canvas');t.width=W;t.height=H
 const ctx=t.getContext('2d')
 for(const [difusion,alfa] of [[3.8,.52],[1.46,.48],[.6,.72]]){
  ctx.globalAlpha=alfa;ctx.filter='blur('+difusion+'px)';ctx.drawImage(plano,0,0)
 }
 const tex=new T.CanvasTexture(t)
 const m=new T.MeshBasicMaterial({map:tex,color:0x170d08,transparent:true,opacity:.83,depthWrite:false,toneMapped:false})
 const base=new T.Mesh(new T.PlaneGeometry(w,h),m)
 base.rotation.x=-Math.PI/2;base.position.y=nivel-largo*.00072;base.name='huella'
 return base
}
