# Bar Rush · Calistenia

Juego incremental en español. Esta versión se puede publicar como web estática independiente. El personaje, los escenarios y las animaciones se dibujan en el navegador. Las fuentes y sus licencias están incluidas. El juego funciona sin registro, dependencias externas, claves de API ni compilación.

## Publicar en GitHub Pages

1. Descomprime el ZIP en tu equipo. Abre la carpeta en la que aparece `index.html`.
2. Crea un repositorio público, por ejemplo `bar-rush`, en tu cuenta de GitHub.
3. En **Add file → Upload files**, arrastra el contenido de la carpeta, incluidos los subdirectorios. Guarda los cambios en la rama `main`. Comprueba que `index.html` está en la raíz del repositorio, junto a `app.js` y las carpetas `clasico` y `fonts`. Si has subido solo el archivo ZIP, extráelo y sube los archivos del interior.
4. En **Settings → Pages**, elige **Deploy from a branch**. Selecciona la rama `main`, la carpeta `/ (root)` y pulsa **Save**.
5. Cuando aparezca **Visit site**, abre el enlace que ofrece GitHub. Para un repositorio llamado `bar-rush`, normalmente tendrá la forma `https://TU-USUARIO.github.io/bar-rush/`.

El archivo vacío `.nojekyll` permite servir los archivos como contenido estático. Las rutas relativas mantienen el juego operativo dentro de la carpeta de un repositorio. La carpeta `tests` contiene las pruebas y solo se usa durante el desarrollo.

[Guía de GitHub Pages sobre la rama y la carpeta de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Llevar tu progreso a otra web

El navegador guarda una partida para cada modo mediante `localStorage`. El progreso está vinculado al navegador, al perfil y al dominio. Un visitante nuevo empieza desde cero. Para trasladar tu partida de la web anterior, sigue [la guía para copiar el guardado](COPIAR-PARTIDA.txt). La página de destino tiene las mismas instrucciones en **Ajustes → Exportar o importar partida → Pegar el guardado en texto**.

Guarda tus archivos de progreso JSON fuera de la carpeta pública del proyecto. Cada copia conserva la fecha guardada para calcular la producción durante la ausencia. El reloj se obtiene del propio servidor que entrega el icono del juego. Si falta su cabecera de fecha, el juego sigue funcionando y deja pendiente la acreditación de las ausencias entre sesiones.

## Probar la web antes de subirla

El juego usa módulos JavaScript. Para probarlo en tu ordenador utiliza un servidor HTTP local, ya que el doble clic sobre el HTML puede bloquear la carga de módulos. En Windows, si tienes Python instalado, abre una terminal en la carpeta descomprimida y ejecuta lo siguiente.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

En macOS o Linux puedes usar `python3` en lugar de `py`. Abre [el servidor local](http://127.0.0.1:8000/) y pulsa Ctrl+C en la terminal para detenerlo. Para jugar en la web publicada solo necesitas el navegador.

## Código y pruebas

El código fuente se entrega directamente en los archivos HTML, CSS y JavaScript. El directorio `clasico` conserva el juego anterior. En [MECANICAS.md](MECANICAS.md) se explican el motor, las decisiones de equilibrio y las simulaciones.

Con Node.js 24 puedes comprobar los cálculos, las compras, los récords, el prestigio, el traslado de partidas y las simulaciones desde cero con estos comandos.

```sh
node --test tests/*.test.mjs
node tests/play.mjs
```

