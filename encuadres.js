// Coordenadas fraccionales respecto al centro de la caja y a la dimensión en cada eje.
// Nombre, centro de interés, acimut, pendiente vertical, campo vertical en el objeto.
export const detalles={
 lemos:[
  ['Celosía',[-.424,.145,.438],.77,-.095,.366],
  ['Ménsulas',[-.42,.013,.44],.83,-.49,.329],
  ['Portada',[.345,-.292,.43],-.26,.06,.58]
 ],
 arco:[
  ['Dovelas',[0,.196,.079],-.22,-.27,.61],
  ['Paso interior',[0,-.135,0],-.31,-.14,.864],
  ['Reverso',[0,0,0],Math.PI,.098,1.36]
 ],
 chullpa:[
  ['Lagartija',[.047,-.028,.439],-.21,.054,.173],
  ['Juntas',[.247,.151,.366],-.727,.211,.476],
  ['Acceso',[0,-.37,.382],.226,.078,.529]
 ],
 isla_uros:[
  ['Viviendas',[0,-.04,-.08],.15,.63,1.95],
  ['Embarcadero',[-.12,-.30,.145],.45,.55,1.05],
  ['Balsa turística',[.052,-.20,.263],-.42,.33,1.02]
 ],
 balsa:[
  ['Amarres',[.319,-.293,.332],-.317,.173,.551],
  ['Cubierta',[0,.355,0],-.57,.52,1.96],
  ['Proa',[-.437,.013,0],1.135,.225,1.446]
 ],
 catedral:[
  ['Torres',[0,.226,.392],.26,.093,.832],
  ['Portada',[0,-.195,.439],-.092,.035,.709]
 ]
}

// Referencias disponibles para alternar desde un detalle sin perder su contexto.
// El número corresponde a la foto del inventario, y el nombre a contenido.puntos.
export const correspondencias={
 lemos:{Celosía:[17,'Balcón'],Ménsulas:[17,'Soportes'],Portada:[17]},
 arco:{Dovelas:[15,'Dovelas'],'Paso interior':[14],Reverso:[16]},
 chullpa:{Lagartija:[4,'Relieve'],Juntas:[4],Acceso:[3]},
 isla_uros:{Viviendas:[30],Embarcadero:[30,'Canal'],'Balsa turística':[29,'Embarcación']},
 balsa:{Proa:[29,'Proa'],Amarres:[29,'Embarcación'],Cubierta:[29]},
 catedral:{Torres:[0],Portada:[0,'Portada']}
}
