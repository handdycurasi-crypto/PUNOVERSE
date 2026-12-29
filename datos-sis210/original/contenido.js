const fuentes=["https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=408","https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=954","https://www.ytuqueplanes.com/destinos/puno/ciudad-de-puno/balcon-del-conde-de-lemos","https://filminperu.peru.info/es-pe/locaciones/chullpas-de-sillustani","https://bdpi.cultura.gob.pe/pueblos/uro","https://busquedas.elperuano.pe/dispositivo/NL/1992375-1","https://www.gob.pe/institucion/cultura/normas-legales/1897352-108-2021-vmpcic-mc","https://ich.unesco.org/es/RL/la-festividad-de-la-virgen-de-la-candelaria-en-puno-00956"]
const datos=[
 ['MINCETUR','¿Qué detalles andinos hay en la fachada?','Entre los relieves de granito aparecen picaflores, pumas y flores del altiplano. Los canteros colocaron estos motivos junto a columnas en espiral. Busca la sirena entre las vistas de detalle y compárala con la escala de las torres.','Simón de Asto concluyó la fachada principal entre 1750 y 1757. Las intervenciones posteriores también cambiaron la distribución interior del templo.'],
 ['MINCETUR','¿Por qué aparecen dos fechas?','El arco lleva el año 1847 en la parte superior. Las medias glorietas laterales indican 1849. Al mirar el conjunto puedes reconocer dos momentos de una misma obra.','La piedra procedía de las canteras de Vilque. Los arrieros aprovecharon sus viajes de regreso a Puno para transportar los bloques.'],
 ['PROMPERÚ','¿Dónde se cruzan las dos fachadas?','En la esquina de los jirones Deustua y Conde de Lemos. En la fotografía completa puedes ver ambos lados a la vez. La continuidad de la madera permite reconocer la esquina incluso desde abajo.','La casa se construyó en la primera mitad del siglo XVII. Según la reseña de PROMPERÚ, en ella se alojó el virrey conde de Lemos.'],
 ['Film in Peru · PROMPERÚ','¿Qué protegían estas torres?','Las chullpas eran construcciones funerarias. En Sillustani se hallaron restos de personajes de alto rango, entre ellos sacerdotes y gobernantes. El conjunto se extiende junto a la laguna Umayo.','Las otras vistas permiten comparar la torre con los restos de otras construcciones del mismo paisaje funerario.'],
 ['Ministerio de Cultura · BDPI','¿Qué une la balsa con las islas?','La totora. Observa cómo los tallos se reúnen en haces para dar forma a la embarcación. Las familias uro de la bahía de Puno también la emplean para construir las islas flotantes.','La pesca y la caza de aves formaron parte de la vida de los antiguos uros. El conocimiento de la totora permitió aprovechar el entorno lacustre también como espacio para vivir.'],
 ['El Peruano · Ministerio de Cultura','¿Cómo cambia el rostro de un danzante?','La máscara y la indumentaria dan vida al personaje del diablo. Las comunidades reinterpretaron esta figura de origen católico desde sus propias prácticas culturales andinas.','En 2021, el Ministerio de Cultura declaró la Diablada Puneña Patrimonio Cultural de la Nación. Acerca la fotografía para observar cómo la máscara transforma el perfil del bailarín.'],
 ['Ministerio de Cultura · R. V. 108-2021','¿Qué papel cumplen las asociaciones?','Las asociaciones de morenadas reúnen a familias y barrios. La preparación colectiva de la danza fortalece los vínculos entre sus integrantes mucho antes de la presentación en las calles.','En 2021 se reconoció como Patrimonio Cultural de la Nación a la Morenada, Rey Moreno y Rey Caporal del departamento de Puno.'],
 ['UNESCO · Patrimonio cultural inmaterial','¿Cuándo se transforma la ciudad?','Cada febrero, Puno celebra a la Virgen de la Candelaria. Las prácticas católicas conviven con elementos de la cosmovisión andina. La celebración se extiende del santuario a las calles con músicos y danzantes.','En 2014 la UNESCO inscribió esta festividad en la Lista Representativa del Patrimonio Cultural Inmaterial de la Humanidad. La inscripción corresponde a la práctica cultural.'],
 ['UNESCO · Patrimonio cultural inmaterial','¿Cómo se transmite la celebración?','Músicos y danzantes de varias generaciones comparten ensayos durante meses. En los talleres familiares también se enseñan las técnicas para confeccionar y adornar los trajes.','La imagen del altar muestra el centro de la devoción. Durante la festividad, las agrupaciones trasladan su homenaje al espacio público mediante la música y la danza.']
]
const rutas=['catedral','arco','lemos','sillustani','uros','diablada','morenada','candelaria','altar']
export const guias={
 catedral:'Vamos a mirar la Catedral de Puno de cerca. Entre flores y aves andinas, dos sirenas tocan instrumentos de cuerda en la portada. ¿Puedes encontrar una de ellas?',
 arco:'En el barrio Independencia encontrarás el Arco Deustua. Hay dos fechas para buscar. Una está en lo alto del arco y la otra, en las construcciones laterales.',
 lemos:'El balcón del Conde de Lemos se asoma a dos calles. Si sigues sus paneles hasta la esquina, verás cómo se unen bajo el mismo alero.',
 sillustani:'Mira la torre de piedra. A orillas de la laguna Umayo, las chullpas de Sillustani guardaban a los muertos. Sigue con la mirada una junta entre dos bloques.',
 uros:'En la bahía de Puno, las familias de los Uros mantienen a flote sus islas de totora. La misma planta forma parte del suelo, de las casas y de las balsas.',
 diablada:'Si solo pudieras ver la sombra del danzante, ¿lo reconocerías? Mira los cuernos, el brillo del bordado y las manos del danzante. Ahora abre la fotografía de la máscara. ¿Qué rasgo reconoces primero?',
 morenada:'Abre la foto del conjunto. Elige un detalle dorado y búscalo en los otros trajes. Ahora fíjate en la matraca que lleva el danzante entre las manos.',
 candelaria:'Vamos a seguir una línea azul. Empieza en la puerta, sube por la fachada y mira hacia las cruces. En la próxima fotografía vamos a entrar en el santuario.',
 altar:'Deja que la vista se acostumbre a la luz del altar. ¿Qué viste primero? Quizá las flores, quizá el dorado. Busca a la Virgen en el centro y sigue la simetría del retablo hacia los lados.'
}
export const salas=[
 ['arquitectura','Arquitectura','De piedra y madera','Una sirena entre columnas, un arco que guarda dos fechas y un balcón que mira a dos calles. Recorre la ciudad a través de sus fachadas.',7],
 ['arqueologia','Arqueología','Frente a Umayo','En una península de la laguna se alzan torres funerarias. El recorrido sigue las juntas de la piedra hasta encontrar la silueta de un animal.',2],
 ['lago','Lago Titicaca','Sobre la totora','Sigue el viaje de una planta que crece en el agua y se convierte en suelo, refugio y embarcación en la bahía de Puno.',32],
 ['danzas','Danzas','Rostros en movimiento','Una mirada detrás de las máscaras. Descubre cómo el bordado, el sonido y el movimiento dan vida a los personajes de la fiesta.',23],
 ['festividades','Festividades','Febrero en Puno','Desde las puertas del santuario hasta el altar, sigue el camino de la devoción a la Virgen de la Candelaria.',27]
].map(([id,titulo,lema,texto,fondo],i)=>({id,titulo,lema,texto,fondo,i}))
// Los complementos pueden ser fotografías o estudios en volumen. Cada estación define sus propios pedestales.
const sitios=[
 [0,'Catedral de Puno',[0,6,7,8,9],'catedral',[
 ['La sirena del charango',9,'Entre las tallas de la portada, busca las manos de la sirena. Una sostiene el mástil y la otra alcanza las cuerdas. El encuadre hace visible un detalle diminuto en la fachada.',5],
 ['El retablo',8,'Desde la nave, las columnas y hornacinas guían la vista hacia el centro. Compara el dorado con la piedra de la portada exterior.',12],
 ['Campana',null,'El badajo golpea la pared interior. En el visor puedes inclinar la pieza y mirar la boca desde abajo.',2,'campana'],
 ['Relieve floral',null,'Sigue el ritmo de los pétalos desde el centro hacia el borde. Es un ejercicio de simetría radial inspirado en la ornamentación de la portada.',3,'flor'],
 ['Aldaba',null,'La anilla articulada de una puerta golpea una placa fija. Mira la unión entre las dos piezas.',4,'aldaba']]],
 [0,'Arco Deustua',[15,14,16],'arco',[
 ['El arco y la calle',14,'El paso abierto en el muro enmarca la calle. Mira cómo cambian las proporciones al alejarte del monumento.',12],
 ['La otra cara',16,'En el reverso se aprecia la relación entre el cuerpo central, los pilares laterales y la escalinata.',13],
 ['Dovela con flor',null,'Las dovelas son las piezas que siguen la curva de un arco. En este estudio el frente lleva un motivo floral.',9,'dovela'],
 ['La clave del arco',null,'Localiza la pieza central en lo alto de la curva. El modelo separa los bloques para mostrar su forma de cuña.',10,'clave']]],
 [0,'Balcón del Conde de Lemos',[17,5],'lemos',[
 ['A la vuelta de la esquina',5,'La casa forma parte de una calle estrecha. Desde la vereda se aprecia cuánto sobresale el balcón por encima del peatón.',12],
 ['La casa completa',17,'Mira dónde cambia la dirección de los muros y cómo el cuerpo del balcón envuelve la esquina.',13],
 ['Celosía de madera',null,'Inclina el enrejado para observar cómo las varillas ocultan y revelan lo que queda detrás.',11,'celosia'],
 ['Aldaba de la casa',null,'Una anilla, un soporte y una superficie de impacto. Observa la sombra que proyecta el aro sobre la madera.',8,'aldaba']]],
 [1,'Chullpa de Sillustani',[3,4,2,1],'chullpa',[
 ['La lagartija',4,'Busca la figura de perfil en la piedra. La luz lateral y la sombra bajo el cuerpo revelan la talla.',4],
 ['Junto a la laguna',2,'En esta torre parcialmente abierta se ven las diferencias entre la cara exterior y el núcleo de la construcción.',5],
 ['Hiladas de piedra',null,'Una hilada es una fila de bloques. En el modelo puedes comprobar cómo cambia la posición de las juntas de una fila a otra.',2,'hiladas'],
 ['Umbral de piedra',null,'La losa horizontal descansa en dos apoyos. Gira el estudio para observar cómo queda libre el espacio inferior.',3,'umbral']]],
 [2,'Islas de los Uros',[29,30,33,35],'isla_uros',[
 ['En los canales',30,'Las embarcaciones se agrupan junto a las islas. Sigue el reflejo de sus extremos curvados sobre el agua.',4],
 ['La bahía de Puno',33,'Mira la franja de vegetación entre el observador y la ciudad. El lago, las orillas y las viviendas comparten el mismo horizonte.',5],
 ['Haz de totora',null,'Muchos tallos delgados, unidos por una atadura, forman un cuerpo más resistente que cada tallo por separado.',2,'totora'],
 ['Cesta de fibra',null,'Sigue una vuelta del tejido y observa cómo se alterna su paso por delante y por detrás de las varillas.',3,'cesta']]],
 [3,'Diablada puneña',[20,23,21,22],null,[
 ['Máscara de la Diablada',23,'Observa la curva de cada cuerno y después los ojos y los dientes. La máscara amplifica el gesto para hacerlo visible desde lejos.',3,'mascara','mascara'],
 ['Azoguini',21,'En otro traje, la combinación de tonos fríos y reflejos metálicos modifica la silueta del personaje.',5],
 ['Diablada en Juli',22,'Compara los colores y las proporciones del traje con los de la primera fotografía.',6]]],
 [3,'Morenada',[24,25,27],null,[
 ['Bordado y volumen',25,'Las franjas del traje crean un ritmo horizontal. Busca las pequeñas piezas que recogen la luz al moverse.',5],
 ['La danza en la calle',27,'La repetición del gesto, los sombreros y la distancia entre las bailarinas permiten leer el movimiento colectivo.',6],
 ['Matraca de madera',null,'Una lámina vibra al rozar los dientes de una rueda. El modelo muestra por qué la rotación puede producir un sonido repetido.',4,'matraca']]],
 [4,'Santuario de la Candelaria',[28,27,26],null,[
 ['Fiesta en la calle',27,'La celebración también ocupa el espacio público. Observa la cercanía entre la fila de danzantes y el público.',5],
 ['Al otro lado de las puertas',26,'Tras los tres arcos de la entrada, la luz azul del interior conduce hacia el retablo.',6],
 ['Candelero de plata',null,'El pequeño plato bajo la vela recoge la cera. Inclina el modelo para descubrir su perfil.',3,'candelero']]],
 [4,'Altar de la Candelaria',[26,28,27],null,[
 ['La fachada',28,'Compara los tres ejes de la fachada con la distribución de las columnas del retablo.',7],
 ['La procesión y la danza',27,'La devoción sale del templo y se expresa también mediante la preparación de trajes, música y danza.',8],
 ['Corona de filigrana',null,'Sigue los arcos de metal alrededor del aro y busca los huecos que deja el entramado. Este diseño es un estudio libre.',4,'corona']]]
]
const numeracion=[1,6,7,1,1,1,2,1,2]
export const paradas=sitios.map(([s,titulo,fotos,modelo,extras],i)=>{
 const sala=salas[s],ruta=sala.id+'/'+rutas[i]
 const [fuente,pregunta,texto,contexto]=datos[i]
 const id=n=>sala.id+'-'+String(n).padStart(2,'0')
 const p={id:id(numeracion[i]),slug:rutas[i],ruta,titulo,fotos,sala,modelo,perfil:rutas[i],fuente,pregunta,texto,contexto,url:fuentes[Math.min(i,7)],principal:true}
 if(p.slug==='uros'){
  p.alternativo='balsa'
  p.nota='La distribución de las viviendas es interpretativa. En 3D puedes alternar entre la isla con una embarcación turística amarilla y el estudio de una balsa de totora natural.'
 }
 if(p.slug==='lemos')p.nota='La maqueta muestra un corte de las dos fachadas que se unen en la esquina. El interior de la casa queda fuera del estudio.'
 if(p.slug==='arco')p.nota='El estudio se centra en el paso de piedra y sus dos caras. Las galerías laterales están representadas solo en parte.'
 p.piezas=[p,...extras.map(([titulo,foto,texto,num,modelo,perfil])=>({id:id(num>=12?num+i*2:num==5&&i===6?7:num==6&&i===6?8:num),titulo,fotos:foto==null?[]:[foto],texto,ruta,sala,modelo,perfil}))]
 return p
})
for(const s of salas)s.paradas=paradas.filter(p=>p.sala===s)
export const piezas=paradas.flatMap(p=>p.piezas)
export const origen=o=>paradas.find(p=>p.ruta===o.ruta)

// Cada punto se expresa como fracción de la foto completa, ya orientada.
export const puntos={
 0:[['Campanario',.28,.33,4],['Reloj',.79,.42,4],['Portada',.53,.59,2.65]],
 3:[['Coronación',.4,.23,2.5],['Talla',.47,.45,4.5]],
 4:[['Relieve',.54,.47,2]],8:[['Retablo',.53,.36,2.6]],
 9:[['Instrumento',.58,.51,2.25]],
 15:[['Fecha',.49,.216,5],['Dovelas',.25,.318,3.2]],
 17:[['Balcón',.50,.30,3.35],['Soportes',.50,.42,5]],
 20:[['Máscara',.49,.21,3],['Bordado',.45,.45,3]],
 23:[['Rostro',.47,.47,2.7],['Cuernos',.47,.19,1.7]],
 24:[['Sombrero',.615,.20,3.55],['Matraca',.66,.70,4.25]],
 26:[['Imagen central',.51,.43,4.25],['Retablo',.5,.41,1.8]],
 27:[['Danzantes',.43,.46,2]],
 28:[['Arcos',.49,.51,1.8],['Cruz',.5,.17,3.1]],
 29:[['Embarcación',.50,.46,2],['Proa',.34,.46,4.3]],
 30:[['Canal',.57,.51,2.8]]
}
