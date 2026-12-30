> Archivo histórico de la propuesta anterior. Para continuar con Lago 1.2 consulta CONTINUAR.md.

# PUNOVERSE · Continuidad del proyecto

**Empieza aquí · 28 de diciembre de 2026**  
Esta es la versión Lago del museo virtual del patrimonio cultural de Puno. El museo conserva su código y sus recursos originales. Esta guía reúne las decisiones del proyecto y las recomendaciones para la próxima etapa. Describe el contexto necesario para continuar desde otra cuenta. No contiene el historial literal del chat.

**Primera tarea.** Lee este documento y, dentro de `Punoverse-Lago/`, revisa `00-EMPEZAR.txt`, `LEEME.md`, `CREDITOS.md` y `PRESENTACION.md`. Ejecuta `npm test` en esa carpeta y abre el museo antes de editar. En tu primer avance resume en español qué funciona, qué vas a conservar y qué mejorarás primero. Distingue las observaciones de la aplicación de lo que solo hayas podido leer en los archivos. Continúa según la petición del estudiante.

**Decisión de alcance.** Trabaja sobre las cinco salas y sus 42 fichas. La prioridad es que el patrimonio de Puno se reconozca al observarlo de cerca y desde distintos ángulos. Conserva la libertad de detenerse, escuchar, acercarse a un detalle y volver al mismo lugar. Evita ampliar la colección, añadir salas o rediseñar la interfaz en esta etapa.

## Punto de partida

Esta copia contiene la entrega funcional Lago. Trabaja sobre una copia de la carpeta `Punoverse-Lago`. Conserva el original como respaldo. El objetivo de la siguiente entrega es que el resto de las piezas se acerque al realismo de la Catedral de Puno y que la visita sea fluida en la laptop del estudiante. El proyecto pertenece al curso de Algoritmos y Estructuras de Datos de Ingeniería de Sistemas de la Universidad Nacional del Altiplano de Puno. La portada de LEEME.md contiene la autoría y los créditos académicos.

## Petición para retomar el trabajo

Revisa la aplicación y los recursos que ya contiene. Primero compara cada maqueta con las fotografías reales. Busca modelos, materiales y fotos adicionales cuando aporten fidelidad y su uso esté permitido. Prioriza el Balcón y el Arco. Haz las mejoras en una actualización integral, pruébala y entrega un único ZIP funcional con código fuente, documentación y páginas compiladas. Comunica en español los avances importantes. Pregunta únicamente por los recursos o decisiones que realmente falten. Evita enviar una versión por cada cambio.

## Qué funciona y debe conservarse

- Cinco salas separadas con nueve paradas, 42 fichas y 20 vistas 3D. Las categorías son Arquitectura, Arqueología, Lago Titicaca, Danzas y Festividades. Mantén el alcance actual.
- La referencia de interacción es https://museum.unesco.org/es y su recorrido https://museum.unesco.org/es/stolen-objects/regions/latin-america-and-the-caribbean. La identidad visual es puneña. Mantén el diseño minimalista, los textos al pasar el cursor y la navegación táctil.
- La portada tiene un disco solar animado. La sala presenta una introducción seguida de un recorrido continuo. Se puede arrastrar o usar la rueda y detenerse entre piezas. Evita el avance forzado al siguiente monumento. Conserva los botones de navegación voluntaria, el enfoque al seleccionar y el retorno a la misma posición.
- Los pedestales se adaptan a las piezas. Las fotos rectangulares van empotradas en la cara frontal con marco y sombra interior. Las maquetas y siluetas se apoyan encima. Mantén las partículas luminosas, el agua animada, la atenuación del ambiente durante el relato y la opción Reducir movimiento.
- Hay 56 narraciones MP3 de Ana María integradas, con una bienvenida, nueve paradas, 33 piezas, cuatro pistas extra y nueve lecturas de historia. Mantén las grabaciones. La sirena del charango usa arte/arquitectura-05.mp3. La Catedral usa arte/catedral-resumen.mp3. El archivo arte/agua.mp3 es el ambiente. Los MP3 funcionan sin acceder a la cuenta de origen. Este ZIP no contiene el perfil privado para sintetizar más frases. Si falta una grabación, mostrar el texto y evitar una voz diferente del navegador.
- El museo ofrece favoritos, búsqueda, progreso local, transcripciones, visor de modelos y fotos, acercamientos y enlaces directos por QR. Las 18 visitas externas de Puno360 requieren internet. Ejemplo en https://puno360.com/virtual-tour/arco-deustua/. Las panorámicas externas se distinguen de las maquetas propias y de la galería.

## Orden sugerido para mejorar el realismo

1. Usa modelos/catedral.glb como referencia de calidad. Guárdalo intacto mientras trabajas en los demás. Los modelos del proyecto son interpretaciones educativas. Identifica qué detalles se pueden verificar con fotos y qué partes son aproximadas.
2. Balcón del Conde de Lemos. Contrasta las dos fachadas con arte/f17.webp y arte/f5.webp. Revisa las proporciones, el voladizo, el color de la madera, la celosía, las ventanas y las sombras bajo el alero. El modelo se construye en patrimonio.js.
3. Arco Deustua. Revisa deustua.js y las fotografías f14, f15 y f16. El frente ya usa una textura fotográfica. Concéntrate en laterales, reverso, hueco del arco, juntas y relieves. Examina de cerca la continuidad al girar.
4. Sillustani y Uros. Mejora las juntas de piedra, el desgaste y las texturas de las fibras y amarres de totora. Comprueba siempre los modelos con las fotos. Para la balsa distingue las diferentes embarcaciones que muestran las referencias.
5. Aplica iluminación de contacto y profundidad diferenciada por sala. Evita el estilo de polígonos visibles y el exceso de texto o efectos. Una foto auténtica con un montaje cuidado es válida cuando no existe un modelo fiable. Conserva los créditos y registra los nuevos recursos y sus licencias en CREDITOS.md.

## Últimas recomendaciones y orden de trabajo

### Próxima entrega · Modelos, iluminación y cámara

Empieza por el Balcón del Conde de Lemos y el Arco Deustua en ese orden. Después revisa Sillustani y los Uros. Antes de modelar, reúne referencias y contrasta las proporciones, las superficies y los perfiles. Si hay modelos documentados, capturas de fotogrametría o texturas reales con licencia adecuada, evalúa su fidelidad y su coste en la laptop antes de integrarlos. Guarda la fuente y la atribución. Identifica las reconstrucciones dudosas como aproximaciones educativas.

| Elemento | Cómo comprobar la mejora |
|---|---|
| Balcón | Compara ambas fachadas con las fotos 17 y 5. Al girar desde la esquina deben entenderse la profundidad del voladizo y la separación entre madera, muro y alero. |
| Arco | Revisa el frente, el paso interior, los laterales y el reverso con las fotos 14, 15 y 16. Comprueba que las juntas de la piedra mantengan su escala y que la imagen frontal no se estire hacia los lados. |
| Chullpa y balsa | Compara las hiladas y el relieve con las fotografías de Sillustani. En la balsa revisa el sentido de las fibras, cómo se agrupan y dónde van los amarres. |
| Cámara y luz | Comprueba las piezas desde la sala y el visor. Revisa que apoyen sobre los pedestales, que las sombras de contacto sean visibles y que se distingan los materiales al girar. Evita recortes y saltos al entrar y salir del visor. |

Guarda capturas del antes y el después desde los mismos ángulos. Prueba el movimiento con la rueda, el arrastre y la pantalla táctil. Comprueba la fluidez con los efectos activos y con el modo ligero. Informa las condiciones en las que se hizo cada prueba.

### Siguientes etapas · Propuestas pendientes de implementación

1. **Ambiente propio de cada sala.** Diferencia la profundidad, la iluminación y los fondos de Arquitectura, Arqueología, Lago Titicaca, Danzas y Festividades. Conserva la sobriedad visual, las partículas y el lago animado. Evalúa sonido espacial por sala con volumen independiente y atenuación cuando hable Ana María.
2. **Guía opcional de Ana María.** Prueba primero un caso completo en la Catedral. Al oír la pregunta sobre la sirena, ofrece acercar la portada. Si el visitante acepta, muestra el detalle de las manos en `arte/f9.webp` y reproduce la pista de la pieza. Sincroniza el enfoque con el audio existente. Deja que el visitante pause, omita o salga de la guía y retome la exploración libre en su posición anterior. Respeta la opción Reducir movimiento.
3. **Visitas de 3, 5 y 10 minutos.** Ofrece recorridos de distinta duración como alternativa a la visita libre. Calcula los tiempos con los audios y las transiciones reales. La duración es un objetivo de diseño pendiente de medición.
4. **Mapa interactivo de Puno.** Vincula lugares y rutas con sus paradas, fichas, QR y panorámicas disponibles. Verifica las ubicaciones y diferencia una ruta sugerida de una navegación comprobada en campo.
5. **Preguntas a la guía.** Empieza con preguntas sobre la pieza abierta y respuestas respaldadas por las fuentes de la colección. Evalúa las consultas por voz como opción posterior. El proyecto incluye los MP3, pero el perfil privado para crear nuevas frases de Ana María no viaja en el ZIP. Si no hay una grabación compatible, utiliza texto.

Estas propuestas quedan registradas para conservar la dirección del proyecto. Prioriza la calidad de los modelos, la iluminación, la cámara y la estabilidad antes de incorporar las funciones posteriores.

## Ejecución y comprobación

- Entra en Punoverse-Lago. Abre index.html para la versión local sin instalar dependencias. Para el servidor usa Node.js 24 y `npm start`. La app usa http://127.0.0.1:5188/ y el panel http://127.0.0.1:5188/qr en la computadora. El teléfono debe estar en la misma red privada y usar la dirección de red del QR.
- Para modificar el proyecto ejecuta `npm ci` con conexión, edita los archivos fuente, ejecuta `npm run build` y luego `npm test`. La compilación genera index.html y red.html. Evita editar a mano las páginas generadas. El comando opcional `npm run modelos` sobrescribe tres modelos. Revisa taller3d antes de usarlo.
- Consulta 00-EMPEZAR.txt, LEEME.md, PRESENTACION.md y CREDITOS.md. El código usa Three.js y JavaScript. galeria.js contiene la cámara y los expositores. estudio.js administra las maquetas. atmosfera.js mueve el agua y las partículas. museo.js controla la interacción. contenido.js, fotografias.json y relatos.json contienen fichas y guiones.
- Prioriza PC. Equipo de exposición previsto con Linux Mint, Intel Core i7-13620H, Intel UHD, 24 GB y pantalla de 1920 × 1200. Segundo equipo con Windows, Ryzen 5 5500, GTX 1660 SUPER y 16 GB. Mantén el modo ligero y revisa una vista móvil de 390 × 844.
- Comprueba la Catedral, el Arco y el Balcón desde varios ángulos. Prueba el arrastre a 15 %, 30 % y 50 %, el regreso desde una pieza, la voz de la sirena desde la ficha y el visor, la reproducción sin internet y el acceso por QR. Verifica que el ZIP final se extrae y funciona sin node_modules. Distingue las pruebas realizadas de las pendientes en el equipo físico.
