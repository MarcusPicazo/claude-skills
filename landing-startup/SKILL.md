---
name: landing-startup
description: Crea la landing completa de una startup o app en el estilo de apptaylor.com — fondo vivo del color de la marca (shader WebGL), navbar flotante en píldora, hero de tres columnas con un mockup de celular hecho en HTML, frases fijadas por scroll sobre un video, bento con números fantasma, manifiesto con zoom, cifras del problema, filas de tecnología, sección para organizaciones (B2B), espiral 3D de palabras, tracción con contadores y red de partículas, equipo, descarga por plataforma (Android, iOS, Windows) con pasos de instalación y cuentas demo, y Data Room, todo bilingüe sin recargar. Úsala cuando pidan "una landing como la de Taylor", una página de lanzamiento de una app o startup con lista de espera, tracción, equipo y descargas, o una landing para inversionistas, aceleradoras o concursos.
---

# Landing de startup (estilo Taylor)

Esta skill reproduce la estructura, el ritmo y los efectos de **apptaylor.com**: una sola
página donde el scroll cuenta la historia de una startup — qué es, qué problema ataca,
cómo funciona, quién paga, quién ya está esperando, quién la hace y cómo probarla.

Plantilla sin build en `assets/` (HTML + CSS + JS, sin Tailwind ni bundler).
Detalle por sección en `references/secciones.md`, efectos en `references/efectos.md`,
reglas de datos y honestidad en `references/datos-reales.md`.

## 0. Antes de escribir código: pregunta

Haz las preguntas en **un solo mensaje**, cortas, con valor por defecto para que el usuario
pueda contestar "lo que recomiendes". Si el pedido ya trae lo esencial (nombre, qué hace,
color de marca, idioma), no frenes: usa los valores por defecto y **enlista al final cada
decisión que tomaste**.

1. **Producto**: nombre, qué hace en una frase, para quién, y en qué estado está (idea,
   beta, app publicada). Define qué secciones tienen sentido (tabla de §1).
   **Y siempre: "¿Qué ve tu usuario en la pantalla principal al abrir la app?"** (qué dato
   manda, qué sigue, cuál es el botón principal). Con eso se dibuja el celular del hero
   (§1.1). No hay valor por defecto: si no contesta, propón una pantalla según su tipo de
   producto (`references/secciones.md` §Hero) y dilo en la entrega.
2. **Color de marca** (hex) y, si hay, logo en SVG/PNG. El estilo vive de **un** color
   saturado que llena toda la página; con él se derivan 3 tonos para el shader (§2.1).
3. **Problema**: 2–3 cifras **con fuente** (estudio, encuesta, INEGI, informe). Sin fuente
   no hay cifra: la tarjeta se queda con `[PENDIENTE: cifra + fuente]`.
4. **Tracción**: números reales (lista de espera, clientes, pilotos, escuelas) y la fecha
   en que se midieron. Si no hay, la sección se quita o se vuelve "Únete a la lista".
5. **Equipo**: nombres, roles, una línea cada quien, fotos (vertical 4:5, fondo limpio).
6. **Descargas**: qué plataformas existen hoy (APK, web app, .zip de escritorio, tiendas),
   sus URLs, y si hay cuentas demo para probar sin registro.
7. **Idiomas**: uno o dos (por defecto ES + EN con cambio sin recargar).
8. **Destino**: HTML estático (por defecto, Netlify) o framework (Astro, Next, Vite).
9. **Videos** (obligatorios, §2.4): ¿tiene un clip para el hero y otro para las frases
   fijadas? Si no, se le entrega el prompt para generarlos en Gemini (Veo).

| Falta | Valor por defecto |
|---|---|
| Color de marca | Pide uno. Si no hay, propone 3 opciones con contraste comprobado y usa la primera. |
| Tipografía | Pila del sistema (`-apple-system, "SF Pro Display", Inter, system-ui`) + Inter de Google Fonts. Titulares 800, `letter-spacing: -0.04em`. |
| Videos del hero y de las frases fijadas | **Obligatorios, sin excepción.** Si no hay, entrega los prompts de §2.4 adaptados a su producto, deja puestos los `<video>` con sus rutas y un poster provisional, y avisa que **no se publica** hasta tenerlos. Nunca un clip de banco ajeno cargado desde otro dominio. |
| Pantalla del celular del hero | La pantalla principal de **su** producto (§1.1). Nunca el mapa de Taylor, salvo productos de movilidad. |
| Cifras, tracción, fechas | `[PENDIENTE: …]` visible. Nunca inventadas, nunca "aproximadas". |
| Enlaces de descarga | `null` en `DESCARGAS` → el botón sale deshabilitado con "(próximamente)". |
| Correo para B2B | `[PENDIENTE: correo]` y el botón deshabilitado hasta tenerlo. |
| Data Room | Solo enlaces que existan y sean públicos. Si no hay, se quita el bloque. |

### Proyecto ficticio o demo

Si el usuario dice que es un ejemplo: `<meta name="robots" content="noindex">`, pie con
"Proyecto ficticio de demostración", equipo genérico sin fotos de personas reales, y aun
así nada de cifras, logos de clientes ni testimonios inventados (`references/datos-reales.md`).

## 1. Qué secciones lleva (y cuándo quitar una)

Orden de la plantilla, igual que Taylor. Cada sección es un bloque independiente
(`<section>` con su clase y atributos `data-*`); quitar una no rompe el JS.

| # | Sección | Para qué | Quítala si… |
|---|---|---|---|
| 1 | **Nav flotante** | Píldora que se vuelve vidrio al bajar; idioma EN/ES; CTA "Descargar" | — |
| 2 | **Hero 3 columnas** | Video de fondo + claim + mockup del celular (pantalla principal del producto) + wordmark gigante, 2 CTA, 2 sellos | — |
| 3 | **Frases fijadas** (`[data-promo]`) | 3–4 frases cortas que cuentan el uso en 4 tiempos, **sobre un video** (tarjeta 16:9 + el mismo video difuminado detrás) | no hay un flujo de uso que contar |
| 4 | **Ecosistema** | Bento 7/5/12 con números fantasma 01–03: los 3 pilares | — |
| 5 | **Manifiesto** (`.statement`) | Una frase de misión que se arma letra por letra y te atraviesa, sobre el fondo vivo (sin video, como en Taylor) | no hay una frase que valga 4 pantallas |
| 6 | **El problema** | 3 cifras con fuente + "por qué lo actual falla" + barras comparativas | no hay cifras con fuente (deja solo el texto) |
| 7 | **Tecnología** | Filas numeradas: 3 capacidades concretas | — |
| 8 | **Organizaciones (B2B)** | Quién paga y por qué; 3 casos; botón de contacto | el modelo es solo B2C |
| 9 | **Espiral 3D** (`[data-spiral]`) | Respiro visual con 12 palabras del mundo del producto | la página ya es larga o el público es muy formal |
| 10 | **Tracción** | Contadores + red de partículas + fecha de medición | no hay números reales (cámbiala por un formulario de lista de espera) |
| 11 | **Equipo** | Fundadores al frente (el del centro destacado) + resto del equipo | equipo de una persona: tarjeta única centrada |
| 12 | **Descarga** | Botones por plataforma → diálogo con pasos; cuentas demo; qué probar; nota de permisos | no hay nada que descargar todavía (usa la lista de espera) |
| 13 | **Pie / Data Room** | Enlaces a investigación, repos, pitch deck; © | — |

Extras globales: **cursor personalizado** (punto + anillo con `mix-blend-mode:
difference`, solo `pointer: fine`) y **aviso de scroll** ("Empieza a scrolear" en el hero,
"Sigue scroleando" después, aparece tras 1 s quieto y se apaga al final).

Lee `references/secciones.md` antes de llenar los textos: tiene la fórmula de cada bloque
(longitudes, qué va en cada tarjeta, ejemplos tomados de Taylor).

### 1.1 El celular del hero muestra el producto del usuario, no el de Taylor

Regla dura. El mockup del hero es **la pantalla principal del producto del usuario**: lo
que ve al abrir la app. En Taylor es un mapa con un coche y una ruta porque Taylor es una
app de transporte; copiar ese mapa a una app de composta, de salud o de finanzas no tiene
lógica y delata que la página es una plantilla.

- Pregunta (§0): "¿Qué ve tu usuario al abrir la app?". Dibuja eso: el dato que manda
  (saldo, cubeta, progreso, cita), lo que sigue (próxima entrega, toma, lección) y el
  botón principal ("Pedir recolección", "Continuar", "Transferir").
- **Nunca reutilices el mapa de Taylor** salvo que el producto sea de movilidad
  (transporte, viajes, reparto con seguimiento en vivo). La plantilla ya no lo trae; trae
  una pantalla genérica (saludo, tarjeta de estado con un visual, hoja con "lo que sigue"
  y botón) que se adapta. Ejemplos por tipo de producto en `references/secciones.md` §Hero.
- Los datos del celular son **de demo**: van marcados con el chip "DATOS DE DEMO" (y
  "(demo)" en nombres propios), y la descripción `.sr-only` lo dice. Son estados de
  interfaz ("70 %", "Jueves 8:00"), nunca cifras del negocio (usuarios, kilos, ahorro):
  esas siguen la regla de `references/datos-reales.md`.
- Revisa también iconos, palabras de la espiral, sellos y textos: nada de escudos,
  coches, "seguridad" o "trayecto" si el producto no va de eso.

## 2. Identidad visual (lo que hace que "se vea como Taylor")

### 2.1 Un color que lo llena todo

- `body { background: var(--brand) }` y **todo el texto en blanco** con opacidades
  (`/100` titulares, `/70` párrafos, `/50` secundarios, `/40` etiquetas). No hay fondo
  oscuro: la página entera es del color de la marca.
- El shader de fondo mezcla 3 tonos derivados del color: `--brand-deep` (más oscuro y
  saturado), `--brand` y `--brand-soft` (más claro), con dos capas de ruido simplex que se
  mueven con el tiempo y con el scroll. Opacidad del canvas 0.65.
- Un tono pastel (`--brand-pastel`) solo para iconos y etiquetas destacadas.
- **Contraste**: el blanco sobre el color de marca debe pasar AA (≥ 4.5:1 en texto normal,
  ≥ 3:1 en titulares grandes). Con colores claros (amarillo, cian, lima) no pasa: oscurece
  el color base o cambia a texto `#111` y ajusta todas las opacidades. Compruébalo con
  el script de §5 y dilo en la entrega.

### 2.2 Tipografía y forma

- Titulares 800, `tracking-tighter`, frases que terminan en punto ("The Waitlist.",
  "Extreme Technology."). Etiquetas pequeñas en MAYÚSCULAS, `letter-spacing: .2em`.
- Cifras gigantes (`clamp(5rem, 14vw, 11rem)`) con la unidad en peso 300 y opacidad 30 %
  ("9 /10", "58 %").
- Tarjetas de vidrio (`.glass`): degradado blanco 4 % → 1 %, borde blanco 5 %, radio
  2.5rem, `backdrop-filter: blur(40px) saturate(150%)` (con prefijo `-webkit-`), sombra
  interior de 1 px arriba. En hover sube 6 px; `will-change` **solo** en hover.
- Números fantasma (`01`, `02`) enormes al 8 % de opacidad detrás del título de la tarjeta.
- Botón principal: píldora blanca con texto del color oscuro y halo blanco; secundario:
  píldora transparente con borde blanco 30 %.
- Píldora de estado con punto verde brillante para afirmaciones fuertes ("Taylor es
  prevención absoluta. Siempre.").

### 2.3 Movimiento

Todo con **GSAP + ScrollTrigger + Lenis** (un solo reloj: Lenis avanza desde
`gsap.ticker`). Las entradas son *scrubeadas* (reversibles) y terminan alto en la pantalla
(`end: 'top 55%'` o antes) para dejar tiempo de lectura. Cada sección tiene una coreografía
distinta para que no se sienta repetida. Recetas en `references/efectos.md`.

### 2.4 Videos: obligatorios en el hero y en las frases fijadas

Taylor lleva video en dos secciones, y esta skill también:

- **Hero:** video a sangre completa debajo del contenido (autoplay, muted, loop, playsinline,
  `object-fit: cover`, al 20 % en gris con `mix-blend-mode: screen`, un velo del color de
  marca y una viñeta radial hacia negro). Aquí además se desvanece abajo para pasar a las
  frases sin corte recto.
- **Frases fijadas** (`#promo-scroll` en apptaylor.com, la sección justo debajo del hero):
  una tarjeta 16:9 con el video nítido (esquinas redondeadas, sombra), y detrás el mismo
  cuadro difuminado (`blur(25px) saturate(1.3) brightness(.7)`, agrandado 1.2×) llenando la
  sección, con un degradado del color de marca más fuerte arriba y abajo. Las frases van
  encima y cambian con el scroll. Como en Taylor, cada cuadro se dibuja en dos canvas (la
  tarjeta y el fondo); el `<video>` es la fuente y queda invisible. Aquí además: velo radial
  en la tarjeta para que las frases pasen AA, y el fondo se desvanece arriba y abajo para
  entrar y salir sin corte recto.

El **manifiesto no lleva video**: va sobre el fondo vivo (shader), como en Taylor.
**No se publica sin los dos videos.**

Lo que ya trae la plantilla en las frases (no lo quites):

```html
<div class="promo__backdrop" aria-hidden="true">
  <div class="promo__blur" style="--poster: url('video/promo-poster.jpg')"><canvas data-promo-bg width="160" height="90"></canvas></div>
  <div class="promo__glow"></div>
</div>
<div class="promo__frame" aria-hidden="true" style="--poster: url('video/promo-poster.jpg')">
  <video data-promo-video data-bgvideo autoplay muted loop playsinline preload="auto" poster="video/promo-poster.jpg">
    <source src="video/promo.mp4" type="video/mp4">
  </video>
  <canvas data-promo-canvas></canvas>
  <div class="promo__shade"></div>
</div>
```

- Rutas fijas: `video/hero.mp4` + `video/hero-poster.jpg`, `video/promo.mp4` +
  `video/promo-poster.jpg`. Alójalos en el mismo sitio, nunca desde un CDN ajeno.
- El video de las frases se reproduce solo, en bucle. No lo amarres al scroll con
  `currentTime`: buscar cuadros así se ve a saltos (Taylor lo resolvió con hojas de sprites;
  aquí basta el bucle).
- Con `prefers-reduced-motion` solo se ve el poster (CSS oculta el video y `main.js` lo
  detiene); fuera de pantalla se pausa. Sin JS se reproduce igual (autoplay + muted).
- Contraste: mide el texto blanco de cada frase sobre el peor cuadro del video (con el velo
  de la tarjeta). Debe dar al menos 4.5:1; si no, sube el velo del centro de `.promo__shade`.
- `verificar.cjs` marca ✗ si al hero o a las frases les falta el `<video>`, el archivo o el
  poster, y si con movimiento reducido siguen reproduciéndose.

**Si el usuario no tiene video**, dale estos prompts en inglés listos para pegar en Gemini
(Veo), con lo que va entre corchetes ya llenado para **su** producto y su color (no los
dejes genéricos). Uno por video:

```text
Hero background (8 s): Cinematic 8-second background video, 16:9 landscape, 1080p.
[SCENE: the everyday world where the product is used, wide and atmospheric — e.g. for a
neighborhood compost service: "a quiet tree-lined residential street at dawn, a cargo
bicycle with green buckets rolling slowly past, seen from far away"]. Camera: very slow,
steady lateral tracking shot, no cuts, no handheld shake. Lighting: soft and low-key, with
strong but gentle contrast so it still reads at 20% opacity in black and white. Color
palette: [brand tones, e.g. "deep forest green #0C4430, emerald #17694A, muted sage, warm
earthy browns"]. Motion is continuous and subtle; the last frame matches the first so the
clip loops seamlessly. No text, no letters, no logos, no watermarks, no UI, no
recognizable faces. Photorealistic, shallow depth of field, light film grain. No audio.
```

```text
Promo phrases video (8 s): Cinematic 8-second video, 16:9 landscape, 1080p, shown in a
rounded card behind short white phrases. [SCENE: one slow, emotional close-up that
embodies what the product does — e.g. "extreme close-up of dark, rich compost soil with
tiny green sprouts pushing through, drops of morning dew, leaves slowly settling"]. Camera:
extremely slow push-in (dolly forward), no cuts, no shake. Lighting: moody and dark, deep
shadows and a soft glow in the center, so large white text on top stays easy to read.
Color palette: [brand tones, e.g. "deep forest green #0C4430 and emerald #17694A with warm
brown accents"], low saturation. Motion is gentle and continuous (drifting particles,
slight breeze); the last frame matches the first so it loops seamlessly. No text, no
letters, no logos, no watermarks, no UI, no people. Photorealistic, macro lens, light film
grain. No audio.
```

Comprímelo (sin audio, H.264, `-preset veryfast`, ancho 1920, < 4 MB):

```bash
ffmpeg -i descarga.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart video/promo.mp4
ls -lh video/promo.mp4   # si pasa de 4 MB, repite con -crf 30 (o 32)
```

Versión para celular (ancho 1080). Taylor no la usa, así que la plantilla carga un solo
archivo; si quieres ahorrar datos en celular, sácala y pon su `<source>` **antes** del
de 1920:

```bash
ffmpeg -i descarga.mp4 -an -vf "scale=1080:-2,fps=24" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart video/promo-movil.mp4
```
```html
<source src="video/promo-movil.mp4" media="(max-width: 767px)" type="video/mp4">
```

Poster (el primer cuadro, para que no "salte" al arrancar el video):

```bash
ffmpeg -i video/promo.mp4 -frames:v 1 -q:v 4 video/promo-poster.jpg
```

Lo mismo con `hero.mp4` / `hero-poster.jpg`. Mientras llegan los videos, deja un poster
provisional (un degradado de los tonos de la marca) y enlístalo en Pendientes.

## 3. Técnica base (resumen; la plantilla ya lo hace)

- **Sin Tailwind por CDN en producción**: imprime una advertencia en consola y pesa
  ~300 KB de JS. La plantilla usa CSS propio con variables. Si el usuario quiere
  Tailwind, que sea con build (Vite/Astro) y `content` configurado.
- Lenis 1.1.x con `autoRaf: false` + `gsap.ticker`; `lagSmoothing(0)`.
- Saltos del menú con `lenis.scrollTo(destino, { duration: 1.4, easing: easeInOutCubic })`
  **suspendiendo** `ScrollTrigger.update` durante el viaje y llamándolo al llegar: si no,
  todas las animaciones de en medio se reproducen a toda velocidad.
- Lo funcional (menú móvil, idioma, diálogos de descarga, enlaces, año del pie) se
  inicializa **antes** de comprobar si cargó GSAP. Si el CDN falla, la página sigue usable.
- Escenas fijadas con `position: sticky` (no `pin: true`); `main { overflow-x: clip }`
  (nunca `overflow-x: hidden` en `html` ni en un ancestro de un sticky).
- `history.scrollRestoration = 'manual'` + `scrollTo(0,0)`.
- `prefers-reduced-motion`: sin Lenis, sin shader, sin espiral, sin zoom, videos de fondo
  detenidos (solo poster); entradas por opacidad. Todo el texto sigue ahí.
- Todo loop de `requestAnimationFrame` (shader, partículas) se detiene fuera de pantalla
  y con la pestaña oculta. DPR ≤ 1.5 en el shader y ≤ 2 en las partículas.
- Diálogos con `<dialog>` nativo (`showModal`, Escape, foco atrapado), no `div`s.
- Idioma: cada texto traducible lleva `data-es` y `data-en`. Al cambiar: barrido
  `clip-path` → `innerHTML` → barrido de regreso; reconstruir el manifiesto y la espiral y
  **matar y recrear** sus timelines; `lenis.resize(); ScrollTrigger.refresh()`; guardar en
  `localStorage`; actualizar `<html lang>`, `<title>` y la meta descripción.

## 4. Errores comunes (encontrados en el sitio real)

1. **Contadores que dicen "+0" sin JS** (y para buscadores y lectores de pantalla): el
   HTML lleva el **número final**; el JS lo pone en 0 justo antes de contar.
2. **Cifras sin fuente o gráficas con valores ilustrativos** presentados como datos. Cada
   número visible lleva fuente en el HTML (`<cite>` o nota al pie de la tarjeta). Si una
   gráfica compara contra competidores, los valores salen de un estudio citado; si no, se
   quita la gráfica.
3. **Logo como imagen que no existe** con `onerror` que lo reemplaza: usa el SVG en línea o
   el texto del nombre como logo desde el principio.
4. **Menú sin versión móvil**: el nav de escritorio se oculta en móvil y no queda forma de
   navegar. La plantilla trae botón hamburguesa + panel con `aria-expanded` y Escape.
5. **Cursor personalizado que se despega**: el punto **no** lleva `transition` en
   `transform`; se escribe una vez por frame en el ticker. El anillo sigue con lerp 0.45.
6. **`will-change` permanente** en 20+ tarjetas de vidrio → decenas de capas. Solo en hover.
7. **`blur()` de CSS sobre un canvas a resolución completa** redibujado cada frame (fondo
   de la secuencia promo): dibuja ese canvas a 1/4 de resolución y deja que CSS lo estire.
8. **Rebote lateral en móvil** por decoraciones difuminadas y palabras de la espiral:
   `body { overscroll-behavior-x: none }` + `main { overflow-x: clip }`; verifica a 375 px.
9. **Saltos de nav que reproducen todo** (ver §3).
10. **Bios con superlativos** ("mente maestra", "operaciones en Londres") que nadie puede
    verificar: una línea de qué hace cada quien y qué hizo antes, con hechos.
11. **Enlaces de descarga muertos**: centralízalos en el objeto `DESCARGAS` de `main.js`;
    `null` → botón deshabilitado con "(próximamente)" en ambos idiomas.
12. **Credenciales demo**: solo de cuentas demo con datos simulados, y dilo en la nota
    ("pagos y verificación simulados"). Nunca credenciales reales ni de producción.
13. **`.apk` servido como texto**: en Netlify agrega `_headers` con
    `Content-Type: application/vnd.android.package-archive` para `/app/*.apk`.
14. **Video del hero de un banco ajeno** cargado desde su CDN: se cae o cambia sin aviso.
    Aloja tu propio clip en `video/` (< 4 MB, H.264, sin audio, con poster; §2.4).
15. **Espiral que se vacía a la mitad**: Taylor crea 35 palabras centradas y las sube
    3000 px; a la mitad de la sección ya no queda ninguna. **No lo arregles cambiando la
    separación ni el recorrido** (se ve aplastada y deja de parecerse): conserva las medidas
    de Taylor y crea las palabras que hagan falta para cubrir el recorrido
    (`references/efectos.md` §7). Tampoco deben verse palabras en espejo (las que pasan por
    detrás llevan una cara girada 180°) ni por detrás de la nav (máscara arriba).
16. **Rosa de marca demasiado claro para texto blanco**: `#FF3E81` da 3.4:1. La plantilla
    usa `#B80D49` (6.6:1) por defecto; con otro color, corre el verificador.
17. **Mockup de Taylor en otro producto**: el mapa con un coche y "¿A dónde vamos?" en una
    app que no es de transporte. El celular muestra la pantalla principal del producto
    (§1.1).
18. **Frases fijadas o hero sin video**: la sección queda plana y no se parece a la
    referencia. Son obligatorios (§2.4). Y al revés: el video va en las frases, no en el
    manifiesto (en Taylor el manifiesto va sobre el fondo vivo).

## 5. Flujo de trabajo

1. Preguntas (§0) → decide qué secciones quedan (§1) → lee `references/secciones.md`.
2. Copia `assets/` al proyecto. Cambia los tokens de color en `styles.css` (`:root`) y los
   3 tonos del shader (se leen de las mismas variables, no hay que tocar el GLSL).
3. Llena los textos en ambos idiomas (`data-es` / `data-en` y el texto inicial del idioma
   por defecto). Marca lo que falte con `[PENDIENTE: …]`.
4. Dibuja en el celular del hero la pantalla principal de **su** app (§1.1 y
   `references/secciones.md` §Hero): HTML/SVG, no una captura, con datos de demo marcados.
   Cambia también las 12 palabras de la espiral y cualquier icono que venga de Taylor.
4b. Videos (§2.4): coloca `video/hero.mp4`, `video/promo.mp4` y sus posters. Si no los
   hay, entrega los prompts de Gemini ya adaptados y deja los posters provisionales.
5. Llena `DESCARGAS` y las cuentas demo; quita los diálogos de plataformas que no existan.
6. Revisa a 375 px y a 1440 px, con y sin JS.
7. Verifica:
   ```bash
   npx -y serve -l 8000 .   # o python3 -m http.server 8000
   node scripts/verificar.cjs http://localhost:8000/ --out capturas
   node scripts/verificar.cjs http://localhost:8000/ --reduced --out capturas
   node scripts/verificar.cjs http://localhost:8000/ --nojs --out capturas
   ```
   El script revisa consola, peticiones, desborde horizontal, que baje y suba completo,
   **contraste del texto blanco sobre el color de marca**, contadores sin número en el HTML,
   botones de descarga sin destino, cifras sin fuente y **videos faltantes** (hero y frases).
   Revisa las capturas a ojo (la espiral: llena de principio a fin, nada en espejo, nada
   detrás de la nav).
8. Entrega (§6).

## 6. Entrega

Siempre incluye:
- Cómo correrlo localmente y cómo publicarlo (Netlify: arrastrar la carpeta; `_headers`
  si hay APK).
- **Pendientes**: cada `[PENDIENTE: …]` visible, cada botón deshabilitado y cada medio que
  falte (nombre de archivo, medida, peso objetivo). Si faltan los videos: los dos prompts
  de Gemini ya adaptados, los comandos de compresión y "no publicar hasta tenerlos".
- **Decisiones que tomaste** (color, tipografía, secciones quitadas, textos propuestos).
- Resultado del verificador en los tres modos y el contraste medido.

## 7. Checklist

- [ ] Cada cifra visible tiene fuente; ninguna gráfica con valores inventados.
- [ ] Contadores con el número real en el HTML y fecha de medición visible.
- [ ] Texto blanco sobre la marca pasa AA (o se cambió a texto oscuro).
- [ ] Menú móvil, idioma y diálogos funcionan sin GSAP.
- [ ] Ningún `href="#"` ni enlace de descarga muerto sin "(próximamente)".
- [ ] Escape cierra diálogos y menú; foco visible en todo.
- [ ] Reduced motion y sin JS: todo el texto legible, nada oculto.
- [ ] 375 px: sin desborde horizontal (espiral, hero, decoraciones).
- [ ] El celular del hero muestra la pantalla principal de este producto (no el mapa de
      Taylor, salvo movilidad), con datos de demo marcados.
- [ ] Hero y frases fijadas con `<video>` propio + poster; con movimiento reducido solo poster.
- [ ] Cada frase pasa 4.5:1 sobre el peor cuadro del video; la sección entra y sale sin corte recto.
- [ ] Espiral: llena al 0, 25, 50, 75 y 100 %, sin palabras en espejo ni detrás de la nav.
- [ ] `verificar.cjs` sin ✗ en los tres modos; capturas revisadas.
