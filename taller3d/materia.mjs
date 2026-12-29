// Materiales paramétricos continuos en los dos ejes. Los mapas se incorporan al GLB.
// No intervienen en el bucle de dibujo ni requieren descargas en el navegador.
import jpeg from 'jpeg-js'
const {PI,cos,sin,floor,abs,min,max,pow}=Math,tau=2*PI
const sat=v=>min(1,max(0,v))
function azar(x,y){
 let k=Math.imul(x,1720419413)^Math.imul(y,19349663)
 k=Math.imul(k^k>>>16,0x7feb352d)
 k=Math.imul(k^k>>>15,0x846ca68b)
 return ((k^k>>>16)>>>0)/4294967296
}
function ruido(x,y,w,h=w){
 x*=w;y*=h
 const a=floor(x),b=floor(y),q=k=>k*k*(3-2*k),f=q(x-a),g=q(y-b)
 function pixel(i,j){return azar((i+w)%w,(j+h)%h)}
 return (1-g)*((1-f)*pixel(a,b)+f*pixel(a+1,b))+g*((1-f)*pixel(a,b+1)+f*pixel(a+1,b+1))
}
export function materia(o,nombre,tallos=false){
 const m=o.mat(nombre,null,0,0,tallos?.87:.97),mat=o.j.materials[m]
 const w=tallos?512:768,h=tallos?512:768,N=w*h
 const H=new Float32Array(N),albedo=Buffer.alloc(N*4),relieve=Buffer.alloc(N*4)
 const byte=x=>Math.round(sat(x)*255)
 function grabar(a,i,r,g,b){a[i*4]=byte(r);a[i*4+1]=byte(g);a[i*4+2]=byte(b);a[i*4+3]=255}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h,i=y*w+x
  const sal=azar(x,y)-.5
  if(tallos){
   // U rodea el haz. V recorre el largo de los tallos hasta los amarres.
   const q=u+.004*sin(tau*v)+.0018*sin(tau*(3*v+5*u))
   const w=48*q,a=w-floor(w),t=floor(w+48)%48
   const estria=ruido(q,v,171,9),corte=ruido(q,v,83,3)
   const canal=pow(max(0,sin(PI*a)),.24)
   const fibras=.038*sin(1011.59*q+.4*sin(v*tau))+.05*sal
   const tono=(.61+.26*azar(t,23)+.15*estria+.064*corte+fibras)*(.64+.36*canal)
   H[i]=.84*canal+.18*estria+.04*sal
   grabar(albedo,i,tono,tono*(.909+.06*corte),tono*(.78+.08*corte))
  }else{
   const a=ruido(u,v,5),b=ruido(u,v,17),c=ruido(u,v,49),d=ruido(u,v,131),e=ruido(u,v,328)
   const macro=.37*a+.31*b+.19*c+.13*d
   const poro=sat((.176-d*.74-e*.26)*8)+sat((.17-c*.58-d*.42)*6)*.76
   const veta=sat(.93-abs(ruido(u+.013*c,v+.023*d,5,9)-.52)*28)
   const fe=sat(2.2*(macro-.5))
   const base=.81+.23*(macro-.48)+.092*(d-.5)+.1*(e-.5)+.086*sal-.46*poro-.06*veta
   H[i]=macro*.75+.149*d+.093*e-.606*poro+.045*sal-.034*veta
   grabar(albedo,i,base+.046*fe,base-.023*fe,base-.093*fe)
  }
 }
 const k=tallos?2.1:2.92
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x
  const dx=k*(H[y*w+(x+w-1)%w]-H[y*w+(x+1)%w])
  const dy=k*(H[(i+w)%N]-H[(i+N-w)%N])
  const t=.5/Math.hypot(dx,dy,1)
  grabar(relieve,i,.5+t*dx,.5+t*dy,.5+t)
 }
 function tex(data,name){
  const b=jpeg.encode({width:w,height:h,data},91).data
  const source=o.j.images.push({mimeType:'image/jpeg',name,bufferView:o.view(b)})-1
  return o.j.textures.push({source})-1
 }
 mat.pbrMetallicRoughness.baseColorTexture={index:tex(albedo,nombre)}
 mat.normalTexture={index:tex(relieve,nombre+' · microrelieve'),scale:tallos?.91:.84}
 return m
}
