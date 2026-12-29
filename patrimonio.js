// La esquina visible en f17 es (-X,+Z). Dimensiones relativas, no un levantamiento.
// Los huecos atraviesan el enlucido. Las fachadas interiores son interpretativas.
import {deustua} from './deustua.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export function patrimonio(T,add,rawBox,col,ring,half,group,mapa,brass){
 const box=(g,m,x,y,z,w,h,d,r=0)=>r?add(g,new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z):rawBox(g,m,x,y,z,w,h,d)
 function arco(g){deustua(g,add,box,mapa)}
 function balcon(g){
  function cargar(url,color=false){
   const t=mapa('arte/'+url+'.jpg',color)
   t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
  }
  const pi=Math.PI
  const caliza=cargar('white_plaster_02-diff',true),n=cargar('white_plaster_02-nor_gl'),r=cargar('white_plaster_02-rough')
  const mate=(color,props={})=>new T.MeshStandardMaterial({color,roughness:.89,...props})
  const piedra=color=>mate(color,{map:caliza,normalMap:n,normalScale:new T.Vector2(.83,.83),roughnessMap:r})
  const pared=piedra(0xfffdf6),blanco=piedra(0xe9dfcc),pardo=piedra(0x99866f)
  const sillar=[0xbdaa90,0xc6ae91,0xd6c6ad,0xb6a48b].map(piedra)
  // La humedad, la cal gastada y la oclusión bajo el alero siguen la altura de la casa.
  const zocalo=mapa('arte/f17.webp',true)
  pared.onBeforeCompile=shader=>{
   shader.uniforms.zocalo={value:zocalo}
   shader.vertexShader='varying vec3 punto;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npunto=position;')
   shader.fragmentShader='uniform sampler2D zocalo; varying vec3 punto;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 uvCal=vec2(punto.x+punto.z,punto.y);
    float veta=texture2D(map,uvCal*.52).r;
    float perfil=texture2D(map,uvCal*1.77).g;
    float humedad=1.-smoothstep(.075,.38+max(0.,veta-.23)*.45,punto.y+perfil*.14);
    float s=abs(fract(uvCal.x*.27+.44)*2.-1.);
    vec2 muestra=vec2(mix(221.,422.,s),mix(594.,662.,s)-punto.y*103.);
    vec3 huella=texture2D(zocalo,vec2(muestra.x/920.,1.-muestra.y/690.)).rgb;
    diffuseColor.rgb*=mix(vec3(.065),texture2D(map,vMapUv).rgb,1.15)+.101+veta*.32;
    float pie=1.-smoothstep(.005,.14,punto.y);
    float sombra=smoothstep(3.10,3.72,punto.y);
    float voladizo=(1.-smoothstep(.36,1.17,length(punto.xz-vec2(-2.5,2.75))))*smoothstep(1.4,2.1,punto.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,huella*(.50+perfil),clamp(humedad*(.8+2.*perfil)+pie*.3,0.,1.));
    diffuseColor.rgb*=(1.-.5*sombra)*(1.-.83*voladizo);
   `)
  }
  const veta=cargar('dark_wood-diff',true),surco=cargar('dark_wood-nor_gl'),brillo=cargar('dark_wood-rough')
  function madera(color){
   const m=mate(color,{map:veta,normalMap:surco,normalScale:new T.Vector2(.46,.46),roughnessMap:brillo,roughness:.91})
   m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     float p=texture2D(map,vMapUv*vec2(.47,1.9)).r;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.008,.009,.011),.27)*(.72+.94*p);
     diffuseColor.rgb*=.80+.2*smoothstep(.0,.069,min(vMapUv.x,1.-vMapUv.x));
    `)
   }
   return m
  }
  const nogal=madera(0x354355),liston=madera(0x4a5b67),tablas=[0x4b515c,0x515866,0x464954,0x53505c].map(madera)
  const hierro=mate(0x201d1b,{metalness:.52,roughness:.56}),interior=mate(0x120e0c)
  const vidrio=mate(0x15202a,{roughness:.29,metalness:.5})
  function ventana(f,x,y,w,h,puerta){
   box(f,interior,x,y,-.206,w+.026,h+.025,.026)
   if(!puerta){
    box(f,vidrio,x,y,-.185,w-.033,h-.037,.018)
    for(const k of [-1,1]){
     box(f,nogal,x+k*w*.457,y,-.158,.032,h,.052)
     box(f,nogal,x,y+k*h*.46,-.158,w,.038,.052)
    }
    box(f,liston,x,y,-.145,.017,h,.035)
    if(y<1.7){
     for(let i=-3;i<=3;i++)col(f,hierro,x+i*w*.135,y,-.016,.0075,h+.02)
     for(let i=-2;i<=2;i++)box(f,hierro,x,y+i*h*.182,-.012,w,.013,.017)
     for(let i of [-1,1])box(f,hierro,x+i*w*.47,y,-.004,.026,h,.033)
     box(f,blanco,x,y-h/2-.014,-.066,w+.066,.036,.185)
    }else{
     box(f,nogal,x,y-.045,-.12,w,.026,.021)
    }
    return
   }
   for(let i=0;i<10;i++)box(f,tablas[i%4],x+(i-4.5)*w/10,y,-.138,w*.098,h,.058)
   for(const k of [-1,1]){
    for(let j=0;j<3;j++){
     const u=x+k*w*.24,v=y+h*.312*(j-1)
     box(f,nogal,u,v,-.098,w*.45,h*.30,.04)
     box(f,liston,u,v,-.076,w*.385,h*.255,.024)
     box(f,tablas[j],u,v,-.061,w*.325,h*.205,.02)
    }
    ring(f,brass,x+k*.073,y+.05,-.024,.039,.008)
    box(f,nogal,x+k*.48*w,y,-.07,.036,h,.12)
   }
   if(puerta!==1)return
   // Portal lateral de sillería y remate quebrado.
   for(let j=0;j<7;j++)for(let k of [-1,1])box(f,sillar[(j+k+5)%4],x+k*(w*.5+.075),h*(j+.5)/7,.013,.156,h/7-.003,.195,.009)
   for(let k of [-1,1]){
    box(f,pardo,x+k*(w*.5+.075),h-.017,.046,.231,.087,.22,.009)
    box(f,sillar[0],x+k*(w*.5+.075),.101,.016,.208,.2,.25,.009)
   }
   for(const [dy,l,H,z] of [[.048,.39,.058,.225],[.137,.34,.125,.166],[.215,.486,.046,.253],[.249,.515,.033,.282]]){
    box(f,sillar[1],x,h+dy,.044,w+l,H,z,.008)
   }
   for(let k of [-1,1])box(f,sillar[2],x+k*.23,h+.324,.061,.515,.069,.16,.019).rotation.z=-k*.31
   box(f,sillar[0],x,h+.365,.125,.153,.222,.109,.024)
  }
  const X=2.50,Z=2.75,H=3.72
  function muro(x,z,a,w,huecos){
   const f=group(g,x,0,z);f.rotation.y=a
   const s=new T.Shape()
   s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,H);s.lineTo(-w/2,H);s.closePath()
   for(const [u,v,l,h,d] of huecos){
    const p=new T.Path()
    p.moveTo(u-l/2,v-h/2);p.lineTo(u-l/2,v+h/2);p.lineTo(u+l/2,v+h/2);p.lineTo(u+l/2,v-h/2);p.closePath()
    s.holes.push(p);ventana(f,u,v,l,h,d)
   }
   const geo=new T.ExtrudeGeometry(s,{depth:.21,bevelEnabled:false}).translate(0,0,-.21)
   // Se hornea el espacio local al fusionar, sin depender de la cámara.
   const {position:v,uv}=geo.attributes
   for(let i=0;i<v.count;i++)uv.setXY(i,(v.getX(i)+v.getZ(i))*.49,v.getY(i)*.49)
   add(f,geo,pared,0,0,0)
   for(let i=0;i<3;i++)box(f,blanco,0,3.582+.051*i,0,w+.065+i*.07,.051,.065+i*.07)
   for(let j=0,N=Math.round(w/.248);j<=N;j++)box(f,blanco,(j/N-.5)*w,3.688,.107,.057,.088,.276)
   return f
  }
  muro(0,Z,0,2*X,[[-1.39,1.02,.462,1.14],[.42,1.01,.414,1.067],[1.708,.838,.731,1.67,1],[.39,2.958,.389,.69],[1.675,2.95,.351,.659]])
  const izq=muro(-X,0,-pi/2,2*Z,[[.389,1.111,.443,1.105],[-1.915,.834,.655,1.66,2],[.307,2.93,.375,.767],[-1.401,2.922,.352,.784]])
  muro(X,0,pi/2,2*Z,[[-1.19,2.93,.381,.67],[.91,2.93,.413,.67],[.945,1.034,.43,1.071]])
  muro(0,-Z,pi,2*X,[[-1.165,2.93,.386,.716],[1.074,2.93,.365,.686],[-.598,.829,.763,1.65,2]])
  box(izq,nogal,1.41,1.23,.057,.37,.104,.191,.025)
  box(izq,pardo,-1.344,1.862,.034,.274,.2,.055,.008)
  // La pequeña placa se proyecta desde la misma referencia, sin repintar la foto.
  // La placa y el zócalo comparten una sola textura en memoria de vídeo.
  const placa=box(izq,mate(0xcac6bd,{map:zocalo}),2.363,1.907,.012,.255,.117,.025)
  const uv=placa.geometry.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(379+27*uv.getX(i))/920,1-(399-13*uv.getY(i))/690)
  // Canes y faldones de teja. Cuatro vertientes y cumbrera, caras con UV a escala.
  const teja=cargar('tejado',true)
  const barro=mate(0xa89586,{map:teja,bumpMap:teja,bumpScale:.016})
  const arcilla=[0x81513f,0x784c39,0x905339,0x603929].map(c=>piedra(c))
  const alero=(p,l,y,a,longitud,profundidad,cresta,subida)=>{
   const f=group(g,p,y,l);f.rotation.y=a
   const cubierta=new T.BufferGeometry()
   const w=longitud/2,b=cresta/2
   cubierta.setAttribute('position',new T.Float32BufferAttribute([-w,0,0,w,0,0,b,subida,-profundidad,-b,subida,-profundidad],3))
   cubierta.setAttribute('uv',new T.Float32BufferAttribute([-w*.39,0,w*.39,0,b*.39,profundidad*.45,-b*.39,profundidad*.45],2))
   cubierta.setIndex([0,1,2,0,2,3]);cubierta.computeVertexNormals();add(f,cubierta,barro,0,0,0)
   box(f,blanco,0,-.052,-.079,longitud,.096,.16)
   const N=Math.floor(longitud/.128)
   for(let i=0;i<N;i++){
    const t=add(f,new T.CylinderGeometry(.052,.063,.189,9,1,true,-pi*.5,pi),arcilla[i*3%4],longitud*((i+.5)/N-.5),.01,-.043)
    t.rotation.x=-pi/2+Math.atan(subida/profundidad)
   }
  }
  const a=X+.258,b=Z+.258
  box(g,blanco,0,H+.005,0,a*2,.071,b*2)
  box(g,pardo,0,.012,0,X*2-.02,.024,Z*2-.02)
  for(const k of [-1,1]){
   alero(0,k*b,3.783,k>0?0:pi,a*2,b-.25,.001,.762)
   alero(k*a,0,3.783,k*pi/2,b*2,a,.5,.762)
   for(const s of [-1,1]){
    const inicio=new T.Vector3(k*a,3.793,b*s),fin=new T.Vector3(0,4.541,s*.25)
    for(let j=0;j<21;j++){
     const v=inicio.clone().lerp(fin,(j+.5)/21)
     const t=add(g,new T.CylinderGeometry(.069,.08,.212,10),arcilla[j%4],v.x,v.y,v.z)
     t.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),fin.clone().sub(inicio).normalize())
    }
   }
  }
  col(g,arcilla[0],0,4.548,0,.078,.58).rotation.x=pi/2
  // El cajón envuelve la esquina con dos frentes y dos retornos cortos cerrados.
  const u=-X-.47,v=Z+.47,L=1.52,D=1.372
  box(g,nogal,u+L/2,2.293,v-D/2,L+.067,.099,D+.067)
  box(g,nogal,u+L/2,3.573,v-D/2,L+.105,.078,D+.12)
  function celosia(f,x,y,w,h){
   // Se recorta cada diagonal en el borde del bastidor para que no sobresalga.
   box(f,vidrio,x,y,-.056,w,h,.026)
   for(const sentido of [-1,1]){
    const m=1.61*sentido
    for(let j=-6;j<=6;j++){
     const b=j*.156,lim1=(-h/2-b)/m,lim2=(h/2-b)/m
     const i=Math.max(-w/2,Math.min(lim1,lim2)),d=Math.min(w/2,Math.max(lim1,lim2))
     if(d-i<.006)continue
     const t=(i+d)/2
     box(f,liston,x+t,y+m*t+b,.006+sentido*.008,Math.hypot(d-i,m*(d-i)),.021,.017).rotation.z=Math.atan(m)
    }
   }
  }
  function paño(x,z,a,ancho,N){
   const f=group(g,x,0,z);f.rotation.y=a
   for(const [y,h,d] of [[2.32,.055,.112],[2.913,.048,.14],[2.971,.035,.089],[3.423,.043,.106],[3.521,.105,.089],[3.59,.04,.165]]){
    box(f,nogal,0,y,-.018,ancho+.056,h,d,.006)
   }
   const paso=ancho/N
   for(let i=0;i<N;i++){
    const pos=(i+.5)*paso-ancho/2
    celosia(f,pos,3.197,paso-.045,.445)
    for(let j=0;j<4;j++)box(f,tablas[(i*3+j)%4],pos,2.41+j*.137,-.012,paso-.012,.135,.052,.004)
    for(const k of [-1,1])box(f,liston,pos+k*(paso/2-.047),3.193,.021,.015,.422,.024)
    box(f,nogal,pos,3.46,.02,paso-.03,.019,.064)
   }
   for(let j=0;j<=N;j++)box(f,nogal,j*paso-ancho/2,2.948,.018,.044,1.234,.067,.005)
  }
  paño(u+L/2,v,0,L,3);paño(u,v-D/2,-pi/2,D,3)
  paño(u+L,v-.24,pi/2,.48,1);paño(u+.24,v-D,pi,.48,1)
  // Perfil curvo de las ménsulas de madera visto desde debajo del cajón.
  function can(x,z,a){
   const f=group(g,x,2.244,z);f.rotation.y=a
   const s=new T.Shape()
   s.moveTo(0,0);s.lineTo(.554,0);s.lineTo(.546,-.044);s.bezierCurveTo(.43,-.05,.41,-.135,.301,-.142);s.bezierCurveTo(.12,-.144,.134,-.245,0,-.253);s.closePath()
   add(f,new T.ExtrudeGeometry(s,{depth:.097,bevelSize:.009,bevelThickness:.007,bevelSegments:2,curveSegments:7}),nogal,-.023,0,-.048)
  }
  for(const t of [.054,.531,.99])can(-X+t,Z,-pi/2)
  for(const t of [.17,.806])can(-X,Z-t,pi)
  can(-X,Z,-3*pi/4)
  box(g,blanco,u+L*.5,3.653,v-D*.5,L+.273,.081,D+.26)
  for(let i=0;i<12;i++){
   const x=u-.122+(i+.5)*(L+.255)/12,z=v+.12-(i+.5)*(D+.25)/12
   add(g,new T.CylinderGeometry(.06,.067,.54,10,1,true,-Math.PI/2,Math.PI),arcilla[i%4],x,3.724,v-.124).rotation.x=-1.46
   add(g,new T.CylinderGeometry(.059,.065,.53,10,1,true,-Math.PI,Math.PI),arcilla[(i+1)%4],u+.13,3.722,z).rotation.z=-1.46
  }
 }
 return {arco,balcon}
}
