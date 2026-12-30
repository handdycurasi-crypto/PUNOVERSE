// Una presentación al abrir la ficha. Cada detalle enlaza luego dos
// pasajes de su parada, en orden, con las mismas grabaciones del pedestal.
import {origen,guias} from './contenido.js'
import {historias,pistaHistoria} from './historias.js'
import relatos from './relatos.json' with {type:'json'}

const pies={
 0:'Catedral de Puno',
 6:'La Plaza Mayor de Puno',
 7:'Fachada de la Catedral',
 8:'El retablo visto desde la nave',
 9:'La sirena del charango en la portada',
 15:'Frente del Arco Deustua',
 14:'La calle que conduce al arco',
 16:'El reverso del Arco Deustua',
 17:'El balcón sobre las dos fachadas',
 5:'Vista del jirón Conde de Lemos',
 1:'Las torres de Sillustani',
 2:'Interior de la chullpa abierta',
 3:'Chullpa de Sillustani',
 4:'La lagartija en relieve',
 33:'La bahía de Puno',
 29:'Balsa de totora en el lago',
 30:'Embarcaciones entre las islas',
 20:'La Diablada en la Candelaria',
 23:'Detalle de la máscara',
 21:'Traje de la Diablada de Azoguini',
 22:'Danzante de la Diablada en Juli',
 24:'La Morenada en Puno',
 25:'Detalles de la indumentaria',
 27:'Danzantes en la Candelaria',
 26:'El retablo de la Candelaria',
 28:'Fachada del santuario'
}

const entradas={
 'arquitectura-05':'En la portada de la Catedral de Puno, esta sirena toca un instrumento de cuerdas. El cantero logró que hasta los dedos se distinguieran en el granito.',
 'arquitectura-12':'Este es el retablo de la Catedral. Sus columnas dividen el conjunto en espacios más pequeños, donde cada imagen tiene su lugar.',
 'arquitectura-02':'Esta campana nos ayuda a entender cómo se llama a los fieles. Al moverse, el badajo golpea el metal y hace vibrar todo el cuerpo de la campana.',
 'arquitectura-03':'Esta flor se inspira en los relieves de la Catedral de Puno. Para dar volumen a los pétalos, el tallador rebaja la piedra que los rodea.',
 'arquitectura-04':'La aldaba servía para llamar a la puerta. En esta pieza, una bisagra permite levantar el aro sin separarlo de la madera.',
 'arquitectura-14':'El Arco Deustua forma parte del recorrido de la calle. Desde esta distancia se aprecia cómo los dos pilares enmarcan el paso de las personas.',
 'arquitectura-15':'Visto desde atrás, el Arco Deustua revela el desnivel de la calle. La escalinata permite cruzar de un lado al otro del monumento.',
 'arquitectura-09':'Esta pieza se llama dovela. Su forma permite que varias piedras se apoyen unas en otras y formen un arco. Aquí la cara visible lleva una flor tallada.',
 'arquitectura-10':'La clave es la piedra que cierra el arco por arriba. Sus caras inclinadas encajan entre las dos dovelas vecinas, como puedes ver en esta maqueta.',
 'arquitectura-16':'Estamos en la calle, al pie del Balcón del Conde de Lemos. El piso superior se proyecta hacia afuera y deja una franja de sombra en la fachada.',
 'arquitectura-17':'Esta vista nos permite entender la casa del Conde de Lemos. Sus muros dan a dos calles y un solo balcón de madera las une en la esquina.',
 'arquitectura-11':'Esta celosía se inspira en el balcón de la casa. Las varillas de madera se cruzan y forman pequeñas aberturas por donde pasan el aire y la luz.',
 'arquitectura-08':'Antes del timbre, una aldaba anunciaba la llegada de una visita. Este modelo te permite ver cómo se sujeta a la puerta sin perder el movimiento.',
 'arqueologia-04':'Una lagartija tallada interrumpe la superficie de esta chullpa de Sillustani. El relieve es tan sutil que la dirección de la luz cambia lo que podemos ver.',
 'arqueologia-05':'Junto a la laguna Umayo, esta chullpa abierta nos da una oportunidad poco común. Podemos mirar al mismo tiempo el interior y el exterior de la torre.',
 'arqueologia-02':'Este modelo muestra cómo se organiza un muro de piedra. Las filas se superponen de modo que una sola piedra puede descansar sobre dos bloques.',
 'arqueologia-03':'Esta abertura nos ayuda a entender una entrada de piedra. El bloque que atraviesa la parte superior se llama dintel y reparte su peso entre los apoyos laterales.',
 'lago-04':'Estos son los canales entre las islas de los Uros. Aquí las embarcaciones cumplen una tarea cotidiana, comunicar a las familias que viven sobre el lago.',
 'lago-05':'Esta es la bahía de Puno, en el lago Titicaca. En una misma vista se encuentran la ciudad, la vegetación de la orilla y el agua donde viven las familias uro.',
 'lago-02':'Aquí vemos un haz de totora. Al juntar y atar varios tallos, las familias de los Uros consiguen un material que pueden moldear para construir sus balsas.',
 'lago-03':'Esta cesta nos ayuda a ver cómo se construye un tejido. Las varillas le dan su forma, y una fibra flexible las rodea para cerrar las paredes.',
 'diablada':'En la Diablada puneña, el danzante se transforma en un personaje de cuernos y ojos enormes. La máscara cambia su rostro y el bordado hace visible cada movimiento del cuerpo.',
 'danzas-03':'Esta máscara de la Diablada transforma el rostro del bailarín. Los cuernos dibujan una silueta que se reconoce sobre la multitud, incluso antes de distinguir los ojos.',
 'danzas-05':'En este traje de la Diablada de Azoguini, los reflejos del bordado cambian a cada paso. Hasta un giro pequeño del danzante se vuelve visible desde lejos.',
 'danzas-06':'Aquí vemos la Diablada en Juli. La forma de los cuernos, las proporciones de la máscara y el color del traje le dan a este personaje su propia expresión.',
 'morenada':'La Morenada reúne a familias y barrios de Puno. En la calle, los pasos de los danzantes se acompañan con el sonido de las matracas y el movimiento de los trajes.',
 'danzas-07':'En este traje de la Morenada, el bordado da volumen a la figura del danzante. Las franjas rodean el cuerpo y marcan el movimiento cuando cambia de dirección.',
 'danzas-08':'En las calles de Puno, las bailarinas avanzan en conjunto. El espacio entre una y otra permite que cada giro se distinga sin romper la formación.',
 'danzas-04':'La matraca es un instrumento de percusión que acompaña a la Morenada. El sonido que escuchamos al girarla nace del contacto entre una rueda dentada y una lámina.',
 'candelaria':'Estamos ante el Santuario de la Virgen de la Candelaria, en Puno. Cada febrero, la celebración reúne a familias, músicos y danzantes, desde el interior del templo hasta las calles de la ciudad.',
 'festividades-05':'En la fiesta de la Candelaria, la calle también es un lugar de encuentro. Los vecinos acompañan a las agrupaciones y ven pasar los trajes a pocos pasos de distancia.',
 'festividades-06':'Esta es la vista desde el interior del santuario de la Candelaria. El azul que vimos en la fachada reaparece en la nave y enmarca el dorado del retablo.',
 'festividades-03':'Este candelero sostiene una vela encendida. Su base ancha le da estabilidad, mientras el soporte eleva la llama por encima de la mesa.',
 'altar':'Este es el altar del santuario de la Candelaria. En el centro del retablo está la imagen de la Virgen, a quien las agrupaciones de Puno dedican su música y sus danzas.',
 'festividades-07':'Desde la plaza vemos la fachada del santuario. Tres puertas organizan la entrada y nos permiten comparar el ritmo de sus arcos con el de las columnas del retablo.',
 'festividades-08':'La devoción a la Virgen de la Candelaria se expresa en la procesión y también en la danza. La música y los trajes llevan el homenaje del altar a las calles.',
 'festividades-04':'Este estudio de una corona de filigrana muestra cómo se puede dibujar con hilos de metal. Las curvas se unen alrededor del aro y dejan espacios abiertos entre ellas.',
}

const recorridos={
 sillustani:[
  {duracion:13.92,epoca:'El lugar',titulo:'Torres junto a la laguna',foto:1,
   texto:'A orillas de la laguna Umayo se levantan las chullpas de Sillustani. Estas torres fueron recintos funerarios. En su interior se hallaron los restos de personas de alto rango, entre ellas sacerdotes y gobernantes.'},
  {duracion:14.73,epoca:'La construcción',titulo:'Dos caras de un muro',foto:2,
   texto:'Una abertura en la torre nos deja ver lo que normalmente oculta el muro. Por fuera, los bloques forman una superficie continua. Hacia el interior, las piedras son más irregulares. Así podemos leer la construcción desde dentro.'},
  {duracion:14.26,epoca:'La talla',titulo:'Una figura en la piedra',foto:4,
   texto:'Entre las piedras de una de las chullpas aparece una lagartija tallada. Su cuerpo sobresale apenas de la superficie. La sombra que deja sobre el bloque nos permite seguir el contorno, desde la cabeza hasta la cola.'},
 ],
 uros:[
  {duracion:14.99,epoca:'Los orígenes',titulo:'Una vida junto al lago',foto:33,
   texto:'La historia del pueblo uro está ligada al agua. La pesca y la caza de aves formaron parte de la vida de sus antepasados. Desde la bahía de Puno podemos imaginar la importancia de conocer las orillas y sus plantas.'},
  {duracion:13.32,epoca:'La totora',titulo:'Del tallo a la balsa',foto:29,
   texto:'En una balsa se puede leer el trabajo de muchas manos. Los tallos de totora se juntan en haces, se atan y se curvan. Lo que era una planta del lago se convierte así en una embarcación.'},
  {duracion:15.46,epoca:'Actualidad',titulo:'Las islas y sus caminos',foto:30,
   texto:'Hoy las familias uro de la bahía de Puno también usan la totora para construir sus islas flotantes. Entre una isla y otra quedan canales. En este paisaje, el agua es a la vez parte de la casa y camino hacia los vecinos.'},
 ],
 diablada:[
  {duracion:14.26,epoca:'Los orígenes',titulo:'Un personaje reinterpretado',foto:20,
   texto:'El personaje del diablo llegó al mundo andino a través de la tradición católica. En Puno, las comunidades lo reinterpretaron desde sus propias prácticas culturales. La danza es una de las formas que tomó ese encuentro.'},
  {duracion:13.53,epoca:'La máscara',titulo:'Un gesto para la calle',foto:23,
   texto:'Una máscara cambia la escala de un rostro. Los cuernos prolongan la silueta y los ojos parecen salir de la cara. Incluso a distancia, quienes siguen el recorrido pueden distinguir la expresión del personaje.'},
  {duracion:14.08,epoca:'2021',titulo:'La Diablada puneña',foto:22,
   texto:'En el año dos mil veintiuno, el Ministerio de Cultura declaró a la Diablada Puneña Patrimonio Cultural de la Nación. En esta imagen de Juli puedes apreciar cómo el traje y la máscara forman un solo personaje.'},
 ],
 morenada:[
  {duracion:13.32,epoca:'Los ensayos',titulo:'Una danza de barrio',foto:24,
   texto:'Mucho antes de que la Morenada llegue a la calle, las familias y los vecinos se reúnen en asociaciones. Preparar juntos la presentación fortalece los vínculos entre quienes bailan y quienes los acompañan.'},
  {duracion:12.04,epoca:'El traje',titulo:'El bordado en movimiento',foto:25,
   texto:'Mira las franjas bordadas del traje. Los pequeños adornos reflejan la luz de manera distinta cuando el danzante avanza o gira. Si sigues uno de esos destellos, puedes imaginar el ritmo de sus pasos.'},
  {duracion:15.12,epoca:'2021',titulo:'Un reconocimiento nacional',foto:27,
   texto:'En dos mil veintiuno, el Ministerio de Cultura reconoció a la Morenada, el Rey Moreno y el Rey Caporal del departamento de Puno como Patrimonio Cultural de la Nación. La danza sigue viva en las calles y en sus agrupaciones.'},
 ],
 candelaria:[
  {duracion:14.63,epoca:'Febrero',titulo:'El encuentro en el santuario',foto:28,
   texto:'Cada febrero, la ciudad de Puno celebra a la Virgen de la Candelaria. En el santuario, los fieles se reúnen en torno a su imagen. La devoción católica convive aquí con formas andinas de entender y celebrar el mundo.'},
  {duracion:13.98,epoca:'La devoción',titulo:'El centro del retablo',foto:26,
   texto:'Al cruzar la puerta, la luz azul acompaña la mirada hasta el retablo. Allí, entre flores y columnas, está la imagen de la Virgen. Desde este espacio podemos entender a quién dedican sus danzas las agrupaciones.'},
  {duracion:14.68,epoca:'2014',titulo:'La fiesta en las calles',foto:27,
   texto:'En dos mil catorce, la Unesco inscribió la festividad de la Virgen de la Candelaria de Puno en la lista del Patrimonio Cultural Inmaterial de la Humanidad. El reconocimiento celebra una tradición que la comunidad mantiene viva.'},
 ],
 altar:[
  {duracion:14.42,epoca:'El santuario',titulo:'En torno a la Virgen',foto:26,
   texto:'La mirada se detiene en el centro del retablo. A cada lado se repiten columnas y formas doradas que enmarcan a la Virgen. Este es el punto de partida para entender el homenaje que se extiende por la ciudad.'},
  {duracion:13.35,epoca:'Los preparativos',titulo:'Meses de ensayo',foto:28,
   texto:'Fuera del santuario, la preparación de la fiesta comienza con meses de anticipación. En los ensayos se encuentran músicos y danzantes de distintas edades. Al repetir juntos cada paso, una generación enseña a la siguiente.'},
  {duracion:14.68,epoca:'Febrero',titulo:'Del taller a la calle',foto:27,
   texto:'En los talleres familiares también se transmite la tradición. Allí se aprende a confeccionar los trajes y a colocar cada adorno. Cuando las agrupaciones salen en febrero, el trabajo de esos meses llega a las calles de Puno.'},
 ],
}

// Duración del detalle en segundos, fotografía de contexto y dos capítulos
// de la parada. Los índices de capítulo empiezan en cero.
const detalles={
 'arquitectura-05':[9.35,9,0,2],
 'arquitectura-12':[10.66,8,0,1],
 'arquitectura-02':[5.46,0,0,2],
 'arquitectura-03':[8.62,9,0,1],
 'arquitectura-04':[8.99,7,1,2],
 'arquitectura-14':[8.93,14,0,2],
 'arquitectura-15':[8.36,16,0,1],
 'arquitectura-09':[8.49,15,1,2],
 'arquitectura-10':[8.96,15,1,2],
 'arquitectura-16':[8.86,5,0,2],
 'arquitectura-17':[4.99,17,1,2],
 'arquitectura-11':[8.36,17,0,1],
 'arquitectura-08':[8.41,5,0,2],
 'arqueologia-04':[9.3,4,0,1],
 'arqueologia-05':[5.3,2,0,2],
 'arqueologia-02':[8.91,3,1,2],
 'arqueologia-03':[7.13,2,0,2],
 'lago-04':[8.65,30,0,1],
 'lago-05':[8.96,33,1,2],
 'lago-02':[8.39,29,0,2],
 'lago-03':[4.81,30,0,1],
 'danzas-03':[9.2,23,0,2],
 'danzas-05':[8.59,21,1,2],
 'danzas-06':[8.1,22,0,1],
 'danzas-07':[9.38,25,0,2],
 'danzas-08':[6.4,27,0,1],
 'danzas-04':[7.81,24,1,2],
 'festividades-05':[7.97,27,0,1],
 'festividades-06':[7.29,26,0,2],
 'festividades-03':[8.54,26,0,2],
 'festividades-07':[9.06,28,0,2],
 'festividades-08':[9.43,27,0,1],
 'festividades-04':[7.73,26,1,2],
}

export function presentacion(o){
 const id=o.principal?o.slug:o.id
 if(entradas[id])return {texto:entradas[id],pista:'historia-'+id+'.mp3'}
 return {texto:guias[id],pista:(id==='arco'?'deustua':id)+'-resumen.mp3'}
}

// En los retratos verticales se mantiene el rostro en el encuadre del pedestal.
const posiciones={3:'50% 30%',4:'53% 52%',20:'50% 28%',21:'50% 24%',22:'50% 30%',23:'50% 33%',25:'50% 52%',26:'50% 41%',28:'50% 32%'}
const centro=n=>posiciones[n]||'50% 45%'

export function pasajesDe(o){
 const {slug}=origen(o)
 const serie=historias[slug]||recorridos[slug]
 function capitulo(i){
  const h=serie[i]
  return {posicion:centro(h.foto),pie:pies[h.foto],...h,pista:pistaHistoria(slug,i)}
 }
 if(o.principal)return serie.map((_,i)=>capitulo(i))
 const [duracion,foto,a,b]=detalles[o.id]
 const modelo=!o.fotos.length
 const detalle={
  titulo:o.titulo,epoca:modelo?'Estudio 3D':'En detalle',duracion,foto,modelo,
  posicion:centro(foto),pie:(modelo?'Contexto · ':'')+pies[foto],
  texto:relatos[o.id],pista:o.id+'.mp3'
 }
 return [detalle,capitulo(a),capitulo(b)]
}
