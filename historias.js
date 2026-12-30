// Duración de cada MP3 en segundos para el avance automático sin sonido.
// Las fotografías se identifican por su número en fotografias.json.
// "zona" enlaza un acercamiento del visor. La referencia histórica es la de la parada.
// Cada pasaje tiene su propia grabación de Ana María, distinta del resumen de la parada.
export const pistaHistoria=(slug,indice)=>'historia-'+slug+'-'+String(indice+1).padStart(2,'0')+'.mp3'
export const historias={
 catedral:[
  {duracion:18.34,epoca:'Hacia 1669',titulo:'El templo de la plaza',foto:6,posicion:'50% 37%',pie:'La Catedral desde la Plaza Mayor',
   texto:'En el lugar conocido como Supay Kancha comenzó a levantarse un templo dedicado a la Inmaculada Concepción. En la obra trabajaron alarifes indígenas y mestizos junto a misioneros.'},
  {duracion:20.35,epoca:'1750 – 1757',titulo:'La piedra cuenta historias',foto:9,posicion:'50% 51%',pie:'La sirena del charango en la portada',
   texto:'Simón de Asto terminó la fachada principal. Entre las columnas en espiral, los canteros tallaron pumas, picaflores y flores andinas. Mira las manos de la sirena sobre las cuerdas del charango.'},
  {duracion:19.44,epoca:'Hacia 1794',titulo:'El templo por dentro',foto:8,posicion:'50% 45%',pie:'El retablo visto desde la nave',
   texto:'Al terminar el siglo XVIII se renovaron los muros y las cubiertas. El templo adquirió su planta de cruz latina. Desde la nave, la mirada sigue el eje más largo de esa cruz hasta el altar.'}
 ],
 arco:[
  {duracion:17.95,epoca:'1847',titulo:'El Arco de la Independencia',foto:15,posicion:'50% 10%',pie:'El frente del Arco Deustua',
   texto:'Así se conocía este monumento del barrio Independencia. Los canteros puneños lo levantaron bajo la dirección del general Alejandro Deustua. Sobre la curva grabaron el año de la obra.'},
  {duracion:20.43,epoca:'1847 – 1849',titulo:'El camino de la piedra',foto:14,posicion:'50% 49%',pie:'La calle que conduce al arco',
   texto:'La piedra llegó desde las canteras de Vilque. Los arrieros aprovechaban el regreso de sus viajes comerciales para traer bloques a Puno. Con ellos se labraron los pilares del conjunto.'},
  {duracion:19.17,epoca:'1849',titulo:'Una segunda fecha',foto:16,posicion:'50% 48%',pie:'El reverso y los apoyos laterales',
   texto:'Las dos medias glorietas a los lados del arco llevan otra fecha, 1849. Una pileta al oeste abastecía de agua a los vecinos. La del lado opuesto servía de bebedero.'}
 ],
 lemos:[
  {duracion:18.05,epoca:'Siglo XVII',titulo:'Una casa en la esquina',foto:17,posicion:'50% 18%',pie:'El balcón sobre las dos fachadas',
   texto:'La casa se levantó hacia el final de la primera mitad del siglo XVII. En el encuentro de los jirones Deustua y Conde de Lemos, el balcón de madera se prolonga de una fachada a la otra.'},
  {duracion:18.65,epoca:'Época virreinal',titulo:'El huésped de la casa',foto:5,posicion:'50% 52%',pie:'Vista del jirón Conde de Lemos',
   texto:'Según la reseña de PROMPERÚ, en esta casa se alojó el virrey conde de Lemos. Su nombre permanece en el balcón y en la calle que pasa junto a la vivienda, a una cuadra de la plaza.'},
  {duracion:17.24,epoca:'Patrimonio cultural',titulo:'La madera que sobresale',foto:17,posicion:'50% 32%',aumento:2.3,zona:'Balcón',pie:'Detalle de la celosía y los soportes',
   texto:'PROMPERÚ identifica este balcón como el más antiguo de la región y recoge su reconocimiento como Patrimonio Cultural de la Nación. Bajo la celosía se ven las ménsulas que sostienen la estructura.'}
 ]
}
