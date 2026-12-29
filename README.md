# PUNOVERSE

Museo virtual del patrimonio cultural de Puno · Lago 1.2

Recorre cinco salas con 42 fichas, audioguías y maquetas interactivas. Abre **GUIA.html** para ir directamente al Arco Deustua, al Balcón del Conde de Lemos o a las islas de los Uros.

## Abrir el museo en Windows

1. En GitHub, elige **Code → Download ZIP**.
2. Haz clic derecho sobre el ZIP y selecciona **Extraer todo**.
3. Abre la carpeta extraída y haz doble clic en **index.html**. Pulsa **F11** para usar la pantalla completa.

El recorrido local funciona sin instalar programas ni conectarte a internet. Conserva la carpeta `offline` junto a `index.html` para cargar las maquetas. Las visitas panorámicas externas requieren conexión.

## Compartir por QR

Con Node.js 24 instalado, abre **INICIAR-WINDOWS.bat** en Windows o ejecuta `bash iniciar-linux.sh` en Linux. Conecta el teléfono a la misma red que la computadora. Consulta [00-EMPEZAR.txt](00-EMPEZAR.txt) para elegir una parada.

## Desarrollo

Ejecuta `npm test` para comprobar el catálogo y los recursos. Para generar un `index.html` autónomo que incluya las maquetas en un solo archivo, ejecuta `npm ci` y después `npm run build` en una copia del proyecto. La compilación también regenera `red.html`.

[Guía técnica](LEEME.md) · [Maquetas](MODELOS.md) · [Créditos](CREDITOS.md) · [Pruebas](PRUEBAS.md)
