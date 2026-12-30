# PUNOVERSE · Lago 1.2

**29 de diciembre de 2026 · Integración de las tres maquetas**

Esta carpeta contiene el museo completo. Abre **index.html** para visitar las cinco salas o **GUIA.html** para ir directamente a las tres piezas nuevas. Las instrucciones para compartir la visita por QR están en **00-EMPEZAR.txt**. Los documentos de la versión anterior en HISTORIAL-LAGO.md sirven como contexto histórico.

## Estado de la entrega

- Se conservan 5 salas, 9 paradas, 42 fichas, 28 fotografías, 26 acercamientos fotográficos, 56 pistas narradas, incluidas nueve lecturas de los pedestales de Arquitectura, y 18 recorridos externos. Hay 20 fichas con visor y 21 vistas de maqueta porque una ficha contiene dos estudios independientes. Los 14 enfoques anteriores siguen disponibles y se añadieron 3 a la isla.
- Las fichas arquitectura-06 y arquitectura-07 usan los GLB del Arco y del Balcón. En el Arco se representan parcialmente las galerías laterales. La maqueta del Balcón es un corte de las dos fachadas. El código histórico sigue disponible como referencia.
- La ficha lago-01 abre la isla sobre un pedestal circular. La planta es interpretativa. El visor permite volver a la balsa natural de estudio sin perder la vista anterior. La isla conserva sus cinco grupos y una sola superficie de agua. La animación ambiental permanece en la sala. La embarcación del modelo queda fija.
- El visor reduce la resolución durante el arrastre en superficies grandes y recupera el detalle al soltar. El modo ligero mantiene el recorrido fotográfico. El historial, los favoritos y las preferencias se guardan en el navegador del visitante.

## Si vas a editar

1. Guarda el ZIP y trabaja sobre otra copia. Para el proyecto web bastan las fuentes y los GLB de esta carpeta. Conserva por separado los tres paquetes de Blender si necesitas editar las mallas de origen.
2. Revisa **MODELOS.md** y **LEEME.md**. El catálogo se define en contenido.js. El visor y la carga de modelos se gestionan en estudio.js. galeria.js monta la escena. museo.js controla navegación, ventanas y selección. encuadres.js enlaza cámaras y fotos.
3. Con Node.js 24, ejecuta npm ci una vez y después npm run build, npm test y npm run verificar3d. El archivo de la Catedral tiene un control de integridad. El taller opcional deposita los candidatos en taller3d/salida, fuera del museo publicado.
4. Comprueba las vistas desde disco y con npm start. El comparador incluye 13 pares. Las diez comparaciones del Arco, el Balcón y los Uros corresponden al paso de Lago 1.1 a 1.2. Las tres de Sillustani son históricas.

## Antes de exponer

Consulta **PRUEBAS.md** para los ensayos y **PRESENTACION.md** para el guion de tres minutos. Quedan las mediciones en las computadoras físicas, la prueba de sonido en el aula y el escaneo del QR desde la red real. Las visitas externas dependen de internet y de Puno360.

## Ideas posteriores

Si se decide ampliar el proyecto, se puede estudiar una guía opcional sobre la sirena del charango, un mapa de Puno y consultas basadas en fuentes. Son propuestas futuras. Esta entrega mantiene las salas actuales y la audioguía grabada.
