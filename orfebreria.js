// Interpretaciones para observar por todos los lados. No son escaneos.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const pi=Math.PI,tau=2*pi,S=Math.sin,C=Math.cos
export function tallerPiezas(add,group,texture,base,request){
 const madera=new T.TextureLoader().load(ASSETS['arte/dark_wood_diff_1k.jpg'],request)
 madera.colorSpace=T.SRGBColorSpace
 const grano=texture(512,512,c=>{
  c.fillStyle='#cebf9c';c.fillRect(0,0,512,512)
  let n=194
  const rnd=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
  for(const escala of [13,5,2,1])for(let i=0;i<125000/(escala*escala);i++){
   c.fillStyle=rnd()>.53?'#fff5d524':'#1b323735'
   c.fillRect(rnd()*512,rnd()*512,rnd()*escala*2,escala)
  }
 })
 const mat=(color,metalness=0,roughness=.44,map=null)=>new T.MeshStandardMaterial({color,metalness,roughness,map,...(map?{bumpMap:map,bumpScale:.01}:{})})
 const oro=mat(0xffc358,.82,.27),bronce=mat(0xb78853,.69,.44,grano),cobre=mat(0xb15e38,.57,.43,grano),negro=mat(0x241f25,.24,.37),plata=mat(0xd8dadc,.85,.29)
 const laca=mat(0x991021,.32,.24),verde=mat(0x007776,.35,.22),azul=mat(0x15366d,.4,.24),marfil=mat(0xffedbc,.08,.35)
 const nogal=mat(0xe8b086,0,.49,madera),cedro=mat(0xb9784a,0,.49,madera),roca=[0xb8a58c,0x937f6b,0x807062,0xc39f79].map(c=>mat(c,0,.79,base))
 function bloque(g,m,x,y,z,w,h,d,r=.018){return add(g,new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z)}
 function esfera(g,m,x,y,z,a,b=a,d=a,n=18){const p=add(g,new T.SphereGeometry(1,n,Math.max(6,n/2)),m,x,y,z);p.scale.set(a,b,d);return p}
 function aro(g,m,x,y,z,r,t,h=false){const p=add(g,new T.TorusGeometry(r,t,10,60),m,x,y,z);if(h)p.rotation.x=pi/2;return p}
 function torno(g,m,perfil,x=0,y=0,z=0){return add(g,new T.LatheGeometry(perfil.map(p=>new T.Vector2(...p)),72),m,x,y,z)}
 function hilo(g,m,coords,r,loop=false,n=26){
  const curva=new T.CatmullRomCurve3(coords.map(p=>new T.Vector3(...p)),loop)
  return add(g,new T.TubeGeometry(curva,n,r,7,loop),m,0,0,0)
 }
 function cuentas(g,m,x,y,z,r,a,n,h=false){
  for(let i=0;i<n;i++){const u=tau*i/n;esfera(g,m,x+r*S(u),y+(h?0:r*C(u)),z+(h?r*C(u):0),a,a,a,9)}
 }
 function flor(g,x,y,z,r,m,centro,n=10){
  for(let i=0;i<n;i++){
   const u=tau*i/n
   const p=esfera(g,m,x+.58*r*S(u),y+.58*r*C(u),z,.155*r,.43*r,.145*r)
   p.rotation.z=-u
  }
  aro(g,centro,x,y,z+.11*r,.225*r,.048*r)
  esfera(g,centro,x,y,z+.1*r,.18*r,.18*r,.13*r)
 }
 function campana(g){
  const b=group(g,0,.035,0)
  torno(b,bronce,[[.509,0],[.552,0],[.574,.018],[.569,.057],[.532,.072],[.51,.108],[.47,.148],[.429,.214],[.392,.305],[.354,.468],[.327,.645],[.323,.79],[.31,.854],[.263,.918],[.202,.95],[.157,.973],[0,.978],[0,.91],[.21,.88],[.26,.822],[.293,.58],[.335,.37],[.394,.19],[.49,.06],[.509,0]])
  for(const [y,r,t] of [[.045,.563,.012],[.12,.50,.012],[.17,.46,.009],[.255,.414,.008],[.64,.329,.012],[.695,.325,.008],[.808,.32,.012],[.852,.309,.011],[.95,.2,.012]])aro(b,oro,0,y,0,r,t,true)
  cuentas(b,cobre,0,.665,0,.329,.013,54,true)
  for(let i=0;i<10;i++){
   const a=group(b);a.rotation.y=tau*i/10
   const p=group(a,0,.444,.365);p.rotation.x=-.2
   flor(p,0,0,0,.097,i%2?cobre:oro,oro,8)
   esfera(a,oro,0,.219,.429,.016,.02,.013)
  }
  torno(b,negro,[[0,.066],[.032,.066],[.032,.86],[0,.91]])
  esfera(b,bronce,0,.132,0,.084,.112,.084)
  for(let i=0;i<3;i++){const a=group(b);a.rotation.y=i*pi/3;aro(a,bronce,0,1.02,0,.111,.033)}
  aro(b,oro,0,.996,0,.135,.015,true)
 }
 function aldaba(g,casa=false){
  const m=casa?plata:oro
  for(let j=-1;j<=1;j++)bloque(g,j?nogal:cedro,.309*j,.64,0,.306,1.28,.115)
  for(const x of [-.4,.4])for(const y of [.065,1.217])esfera(g,m,x,y,.068,.032,.032,.02)
  for(const s of [-1,1]){
   hilo(g,bronce,[[0,.945,.078],[s*.183,1.116,.08],[s*.322,1.038,.08],[s*.252,.908,.08],[s*.2,.982,.08]],.022)
   hilo(g,m,[[0,.369,.08],[s*.19,.211,.08],[s*.304,.286,.08],[s*.235,.356,.08]],.014)
  }
  aro(g,bronce,0,.847,.088,.237,.034)
  flor(g,0,.848,.112,.225,m,bronce,14)
  esfera(g,bronce,0,.85,.183,.11,.117,.105)
  bloque(g,bronce,0,.235,.089,.202,.125,.085)
  aro(g,m,0,.553,.25,.292,.043)
  aro(g,bronce,0,.553,.25,.338,.011)
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const a=.28+i*.068
   esfera(g,bronce,s*.292*S(a),.553+.292*C(a),.25,.054,.018,.054).rotation.z=-s*a
  }
  esfera(g,bronce,0,.25,.25,.093,.075,.067)
 }
 function relieve(g){
  bloque(g,roca[1],0,.54,0,1.08,1.08,.195,.055)
  bloque(g,roca[0],0,.54,.09,1.01,1.01,.072)
  aro(g,roca[1],0,.54,.132,.46,.026)
  cuentas(g,roca[2],0,.54,.143,.408,.019,42)
  flor(g,0,.54,.146,.39,roca[3],roca[1],12)
  flor(g,0,.54,.195,.225,roca[0],roca[2],8)
  for(const x of [-.397,.397])for(const y of [.143,.937])flor(g,x,y,.134,.082,roca[3],roca[1],6)
 }
 function arco(g){
  for(const s of [-1,1]){
   bloque(g,roca[1],s*.462,.079,0,.336,.158,.39)
   bloque(g,roca[0],s*.462,.314,0,.235,.33,.3)
   bloque(g,roca[1],s*.462,.506,0,.311,.071,.375)
  }
  for(let j=0;j<9;j++){
   const a=j*pi/9+.009,b=(j+1)*pi/9-.009
   const f=new T.Shape()
   f.absarc(0,0,j===4?.305:.353,a,b,false);f.absarc(0,0,j===4?.657:.572,b,a,true);f.closePath()
   add(g,new T.ExtrudeGeometry(f,{depth:j===4?.4:.31,bevelSegments:2,bevelSize:.003,bevelThickness:.006}),j===4?roca[3]:roca[j%2],0,.545,j===4?-.2:-.155)
  }
  flor(g,0,1.025,.205,.089,roca[0],roca[2],8)
 }
 function celosia(g){
  for(const s of [-1,1]){
   bloque(g,cedro,s*.467,.645,0,.098,1.29,.164)
   bloque(g,nogal,0,.645+s*.57,0,1.11,.143,.211)
   bloque(g,cedro,0,.645+s*.48,0,.95,.041,.18)
   for(let i=-3;i<=3;i++){
    const t=i*.208,L=.832-Math.abs(t)
    bloque(g,s===1?nogal:cedro,t/2,.645+s*t/2,s*.028,.044,Math.SQRT2*L,.05,.006).rotation.z=s*pi/4
   }
   for(let i=-2;i<=2;i++)flor(g,.192*i,.645+s*.57,.11,.058,cedro,bronce,6)
  }
 }
 function umbral(g){
  for(const s of [-1,1])for(let i=0;i<3;i++){
   let w=.343+i*.035
   bloque(g,roca[(i+(s>0?1:0))%3],s*(.56-w/2),.14+.28*i,0,w,.277,.58,.036)
  }
  bloque(g,roca[0],0,.963,0,1.169,.248,.62,.04)
  bloque(g,roca[1],0,.024,.038,1.1,.048,.68,.018)
 }
 function cesta(g){
  const paja=[0xe3a750,0xdaa764,0xffd682,0xb5702d].map(c=>mat(c,0,.68,grano))
  torno(g,paja[1],[[0,.01],[.29,.01],[.529,.552],[.48,.556],[.26,.065],[0,.065]])
  for(let j=0;j<18;j++){
   let pts=[]
   for(let i=0;i<96;i++){const a=tau*i/96,r=.291+.0134*j+.011*C(a*24+pi*j);pts.push([r*S(a),.025+.031*j,r*C(a)])}
   hilo(g,paja[j===6||j===12?3:j%3],pts,.019,true,144)
  }
  for(let i=0;i<48;i++){
   const a=tau*i/48
   hilo(g,paja[2],[[.29*S(a),.03,.29*C(a)],[.44*S(a),.36,.44*C(a)],[.524*S(a),.56,.524*C(a)]],.012,false,6)
  }
  aro(g,paja[0],0,.56,0,.513,.039,true)
  for(let j=0;j<3;j++){
   const puntos=[]
   for(let i=0;i<=96;i++){
    const a=pi*i/96,t=30*a+tau*j/3,r=.491+.026*C(t)
    puntos.push([r*C(a),.532+r*S(a),.026*S(t)])
   }
   hilo(g,paja[j],puntos,.024,false,150)
  }
 }
 function mascara(g){
  bloque(g,negro,0,.041,0,.66,.082,.434)
  aro(g,oro,0,.082,0,.171,.012,true)
  torno(g,bronce,[[0,.076],[.074,.076],[.032,.144],[.032,.54],[0,.54]])
  esfera(g,laca,0,.689,0,.44,.48,.268,44)
  esfera(g,negro,0,.422,.136,.312,.179,.15)
  esfera(g,laca,0,.308,.137,.276,.09,.13)
  for(let i=-3;i<=3;i++){
   const x=i*.052
   esfera(g,marfil,x,.46+.04*i*i/9,.287-.003*i*i,.025,.048,.027)
   esfera(g,marfil,x,.379,.273-.003*i*i,.023,.031,.023)
  }
  for(let s of [-1,1]){
   const cuerno=new T.CatmullRomCurve3([[.29,.95,0],[.51,1.072,-.023],[.564,1.29,.066],[.436,1.496,.1]].map(([x,y,z])=>new T.Vector3(x*s,y,z)))
   for(let j=0;j<24;j++){
    const p=cuerno.getPoint(j/24),q=cuerno.getPoint((j+1)/24),v=q.clone().sub(p),w=p.clone().lerp(q,.5)
    const c=add(g,new T.CylinderGeometry((23-j)*.005,(24-j)*.005,v.length()+.006,22),j%5===0?oro:j<14?cobre:marfil,w.x,w.y,w.z)
    c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
   }
   esfera(g,verde,s*.429,.701,0,.092,.188,.077).rotation.z=-s*.45
   aro(g,oro,s*.447,.478,.036,.085,.016)
   esfera(g,azul,s*.188,.804,.2,.208,.182,.093)
   aro(g,oro,s*.188,.788,.275,.138,.021)
   esfera(g,marfil,s*.188,.788,.275,.123,.12,.098,28)
   esfera(g,verde,s*.175,.782,.364,.07,.07,.022)
   esfera(g,negro,s*.175,.782,.381,.041,.041,.018)
   esfera(g,marfil,s*.188,.801,.398,.011)
   hilo(g,oro,[[0,.865,.297],[s*.18,.972,.251],[s*.34,.986,.193],[s*.431,1.053,.142]],.035)
   hilo(g,oro,[[s*.08,.561,.282],[s*.21,.592,.245],[s*.382,.642,.171],[s*.29,.528,.18]],.022)
   esfera(g,marfil,s*.224,.474,.249,.036,.102,.045).rotation.z=-s*.21
  }
  esfera(g,laca,0,.66,.295,.089,.172,.107)
  esfera(g,oro,0,.581,.333,.099,.054,.084)
  flor(g,0,1.058,.166,.101,oro,verde,8)
 }
 function matraca(g){
  const t=group(g,0,.04,0)
  torno(t,nogal,[[0,0],[.064,0],[.082,.042],[.055,.153],[.071,.36],[.09,.426],[.051,.448],[.051,1.16],[0,1.16]],-.307)
  for(const y of [.424,1.125])bloque(t,cedro,.084,y,0,1.003,.087,.341)
  for(let i=0;i<14;i++){
   let a=i*tau/14
   bloque(t,nogal,-.307+.133*S(a),.776,.133*C(a),.043,.584,.079,.004).rotation.y=a
  }
  bloque(t,cedro,.531,.782,0,.1,.71,.324)
  bloque(t,nogal,.208,.771,0,.719,.414,.031,.004)
  for(const y of [.424,1.125])for(let j=0;j<5;j++)esfera(t,bronce,-.299+j*.201,y,.17,.018)
  flor(t,.194,.774,.025,.185,cedro,bronce,12)
 }
 function candelero(g){
  torno(g,plata,[[0,0],[.34,0],[.36,.048],[.34,.092],[.235,.125],[.131,.219],[.068,.248],[.067,.33],[.115,.378],[.136,.458],[.09,.528],[.065,.586],[.059,.697],[.19,.733],[.279,.786],[.291,.83],[.142,.811],[0,.802]])
  for(const [r,h] of [[.342,.068],[.1,.234],[.095,.347],[.106,.517],[.064,.676],[.282,.822]])aro(g,oro,0,h,0,r,.013,true)
  cuentas(g,plata,0,.097,0,.312,.021,38,true)
  torno(g,marfil,[[0,.803],[.101,.803],[.099,1.309],[.077,1.327],[0,1.309]])
  hilo(g,negro,[[0,1.31,0],[0,1.348,0],[.012,1.369,0]],.009)
  for(let i=0;i<10;i++)esfera(g,marfil,.094*S(i*2.4),1.29,.094*C(i*2.4),.013,.021+.076*S(i)**2,.013)
 }
 function corona(g){
  torno(g,oro,[[.318,.008],[.366,.008],[.411,.224],[.375,.224],[.318,.008]])
  for(const h of [.032,.211])aro(g,oro,0,h,0,.36+h*.254,.021,true)
  cuentas(g,marfil,0,.071,0,.38,.013,58,true)
  for(let j=0;j<12;j++){
   const a=group(g);a.rotation.y=j*pi/6
   const m=[verde,laca,azul][j%3]
   aro(a,oro,0,.146,.395,.046,.012)
   esfera(a,m,0,.146,.399,.039,.046,.026)
   flor(a,0,.304,.424,.086,oro,m,6)
   for(let s of [-1,1])hilo(a,oro,[[0,.21,.4],[s*.098,.344,.42],[s*.082,.418,.454],[s*.047,.382,.449]],.013)
   if(j%2===0){
    hilo(a,oro,[[0,.339,.431],[0,.517,.47],[0,.673,.309],[0,.738,0]],.023)
    for(let i=0;i<=10;i++)esfera(a,marfil,0,.499+.257*S(pi*i/20),.485*C(pi*i/20),.021)
   }else esfera(a,marfil,0,.426,.435,.027)
  }
  esfera(g,oro,0,.78,0,.076)
  bloque(g,oro,0,.948,0,.04,.236,.04)
  bloque(g,oro,0,.975,0,.171,.039,.04)
 }
 return {campana,aldaba,relieve,arco,celosia,umbral,cesta,mascara,matraca,candelero,corona}
}
