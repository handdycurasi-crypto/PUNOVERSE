# Punoverse · Guion de exposición

**CURASI ZEVALLOS HANDDY RONALD**  
Ingeniería de Sistemas · Universidad Nacional del Altiplano de Puno  
Docente **ALDO HERNÁN ZANABRIA GÁLVEZ**

## Antes de empezar

Conecta el proyector y ajusta el zoom del navegador al 100 % con Ctrl+0. Desde la carpeta del proyecto, ejecuta `npm start`. Abre el museo en una pestaña y el panel QR en otra. Prueba el sonido de la Catedral y la vista de la maqueta. El botón de ondas horizontales reproduce el agua. Las barras verticales activan a Ana María. Si el aula es ruidosa, usa solo la voz. Conserva `index.html` como respaldo sin red.

## Demostración en tres minutos

**0:00–0:40 · Catedral de Puno**

«¿Cómo podemos ver un detalle de la fachada desde el salón de clase?». Escanea el QR de la Catedral o abre **Arquitectura → Iniciar recorrido**. Pulsa la Catedral y luego **3D → Portada**. Con **V** enseña la fotografía y con **V** vuelve al mismo detalle. Si hay tiempo, entra en **Información y piezas** y abre la sirena del charango para escuchar a Ana María.

**0:40–1:20 · Arco Deustua**

Cierra el visor con **Esc**. Pulsa **M**, escribe “Arco Deustua” y selecciona la parada. Elige **3D → Dovelas**. Señala las flores y la fecha de 1847. Pulsa **Paso interior** y después **Reverso**. «Puedo asomarme al paso y reconocer el cambio de las figuras en la otra cara. El inicio de las galerías laterales está representado de forma parcial».

**1:20–2:00 · Balcón del Conde de Lemos**

Pulsa **Esc → M** y busca “balcon” sin tilde para demostrar la búsqueda. Abre la parada y elige **3D → Celosía**. Señala los rombos de madera y cambia a **Ménsulas**. «Estos soportes sostienen la parte que sobresale del muro. La maqueta muestra un corte de las dos fachadas y permite estudiar la esquina». Guarda la ficha con el marcador.

**2:00–2:40 · Islas de los Uros**

Busca “Uros”. Pulsa **3D · Isla y balsa → Viviendas**. Señala el mirador y las cuatro casas. Selecciona **Balsa turística** y después **Balsa → Amarres**. «En la isla vemos una embarcación pintada. El estudio separado permite ver cómo se sujetan los haces de totora». Vuelve a **Isla** para recuperar el acercamiento anterior. Aclara que la distribución de la isla es interpretativa.

**2:40–3:00 · Qué programé**

«Organizamos 42 fichas en nueve paradas y cinco salas. La búsqueda recorre la colección, un conjunto registra cada parada visitada una sola vez y un mapa conserva los modelos ya preparados. Al volver a una pieza puedo reutilizar su geometría». Con **Esc → M → Guardados** recupera el Balcón.

## Algoritmos y Estructuras de Datos

| Archivo y función | Entrada | Operación | Resultado |
|---|---|---|---|
| contenido.js · construcción de paradas y piezas | Salas, destinos y objetos adicionales | Construye arreglos con map, filter y flatMap. Cada ficha tiene un identificador. | Catálogo plano de 42 elementos y agrupación por sala. |
| museo.js · menu y evento de buscar | Texto escrito por el visitante | Normaliza tildes y mayúsculas y usa filter e includes sobre título, sala, parada y texto. | Lista de coincidencias. Con textos de longitud acotada, el recorrido es lineal en el número de fichas. |
| museo.js · ruta y abrir | Fragmento de URL y parámetro pieza | find localiza la parada y busca el identificador dentro de ella. | Abre la ficha o la parada correspondiente a un enlace. |
| museo.js · abrir y vistas | Ruta de la parada | Set.add registra rutas sin duplicar. Al guardar, el conjunto se convierte en un arreglo JSON. | Progreso local que se puede recuperar tras recargar. |
| museo.js · guardar y menu | Identificador de ficha | Inserta o elimina una propiedad en fav. Al mostrar Guardados, filtra el catálogo. | Nombre y ruta persistentes en ese navegador. |
| estudio.js · modelo y construir | Clave de modelo o identificador para las dos aldabas | Busca en un Map. Si falta, guarda la promesa, carga el GLB o genera la pieza. Elimina la entrada si hay un error. | Clones de la escena que reutilizan geometría y materiales. |
| galeria.js · dibujar y solicitar | Posición continua de la cámara | Busca paradas próximas, registra las cargas por índice en un Map y las terminadas en un Set. | Se puede abrir directamente el Balcón sin descargar primero el Arco y la Catedral. |
| museo.js · mostrarModelo, mostrarFoto y poses | Maqueta, detalle y foto | Consulta correspondencias. Guarda dirección, centro, escala y selección por clave. | V recupera la cámara y cada vista de Uros mantiene su propio encuadre. |
| estudio.js · encuadre | Posiciones de los vértices, cámara y proporción de pantalla | Proyecta cada vértice y elige la distancia que abarca la pieza real. | El encuadre inicial se adapta al teléfono o al monitor. El cálculo recorre los vértices. |

## Cinco preguntas que puede hacer el docente

1. **¿Dónde está la base de datos?** El catálogo y las narraciones viven en archivos locales JS y JSON. Los favoritos, la visita y las preferencias se guardan en localStorage. No se necesita una base de datos remota.
2. **¿Qué diferencia hay entre Map y Set?** Un Map asocia una clave con un valor, como el modelo ya preparado. Un Set conserva valores únicos, como las rutas visitadas.
3. **¿Por qué la búsqueda es lineal?** Al escribir, se revisan las 42 fichas. Si se multiplica el catálogo, se podría evaluar un índice. Ahora la búsqueda usa un filtro de texto.
4. **¿Cómo funciona un QR?** servidor.cjs genera una dirección de red con la ruta de la parada. El móvil abre el museo y museo.js interpreta el fragmento de la URL. El QR contiene la dirección. El servidor entrega los recursos.
5. **¿Qué necesita internet?** Las fotos, los modelos y la audioguía se pueden usar desde el archivo local. Para el celular basta la red del servidor. Las vistas externas de Puno360 y las fuentes enlazadas requieren internet. La guía reproduce voz sintética previamente grabada.

Si el proyector es lento, activa **Menú → Preferencias → Reducir movimiento**. Puedes abrir **GUIA.html** o **COMPARAR.html** para mostrar las capturas incluso sin aceleración gráfica.
