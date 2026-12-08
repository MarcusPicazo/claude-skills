---
name: landing-startup
description: Crea la landing completa de una startup o app con la estructura y los efectos de apptaylor.com — fondo vivo (shader WebGL), navbar flotante, hero con un mockup de celular hecho en HTML que muestra el producto real, frases fijadas por scroll sobre video, bento de pilares, manifiesto con zoom, cifras del problema con fuente, tecnología, sección B2B, espiral 3D de palabras, tracción con contadores, equipo, descarga por plataforma y Data Room, bilingüe sin recargar — pero con una dirección de arte propia en cada proyecto (paleta, tipografía, layout del hero, bento, frases, celular, forma y tono), que el usuario elige entre 2 o 3 propuestas antes de escribir código. Úsala cuando pidan "una landing como la de Taylor", una página de lanzamiento de una app o startup con lista de espera, tracción, equipo y descargas, o una landing para inversionistas, aceleradoras o concursos.
---

# Landing de startup (estructura de Taylor, diseño propio)

Esta skill toma de **apptaylor.com** la estructura, el ritmo y los efectos: una sola página
donde el scroll cuenta la historia de una startup — qué es, qué problema ataca, cómo
funciona, quién paga, quién ya está esperando, quién la hace y cómo probarla. **No** toma su
look: cada proyecto lleva su propia dirección de arte, para que dos landings hechas con esta
skill no parezcan la misma con otro color.

- `assets/` (HTML + CSS + JS sin build): **base técnica**, no un diseño. Trae los efectos,
  la accesibilidad, el idioma y los diálogos funcionando, con un diseño de ejemplo (Inter,
  rosa, tres columnas, vidrio) que **siempre** se reemplaza.
- `references/variantes.md`: varias variantes reales por sección (paleta, tipografía,
  tarjetas, botones, hero, bento, frases, celular, ritmo, tono) para **combinar**.
- `references/secciones.md`: qué contenido lleva cada bloque y cuánto mide.
- `references/efectos.md`: recetas de los efectos. `references/datos-reales.md`: reglas de
  datos y honestidad.
- `scripts/verificar.cjs`: verificador en navegador. `scripts/revisar-plantilla.cjs`: avisa si
  la landing conserva la tipografía, los colores, los textos o la composición de la plantilla.

## Qué es fijo y qué cambia en cada proyecto

| Fijo (no se negocia) | Cambia siempre (sale de la dirección de arte) |
|---|---|
| Las 13 secciones, su orden y su contenido (§2); quitar una solo con la regla de la tabla | **Paleta**: modo (marca a sangre, noche con acento, papel claro), fondo, texto, acento, botón |
| Efectos: fondo vivo de 3 tonos, Lenis + ScrollTrigger, hero que se agranda al bajar, frases fijadas, manifiesto letra por letra con zoom, espiral 3D, contadores con partículas, cursor, aviso de scroll | **Tipografía**: par display + cuerpo, peso, tracking, mayúsculas |
| Videos obligatorios en hero y frases fijadas (§3.4) | **Layout del hero** (4 variantes) |
| El celular muestra la pantalla real del producto, con "DATOS DE DEMO" (§2.2) | **Composición del bento** (4) y de las **frases** (3) |
| Datos con fuente, nada inventado (`references/datos-reales.md`) | **Celular**: acabado del aparato e inclinación (3) |
| Contraste AA medido, reduced motion, sin JS legible, `<dialog>`, menú móvil | **Forma**: tarjetas (4) y botones (4), radios |
| Bilingüe con `data-es` / `data-en`, enlaces centralizados en `DESCARGAS` | **Ritmo**: aire entre secciones, encabezados, alineación |
| `verificar.cjs` y `revisar-plantilla.cjs` sin ✗ | **Tono del copy**: sobrio, cálido, técnico o juguetón — todos los textos |

Regla de oro: si al terminar la landing se puede describir como "la plantilla con otro
color", no está terminada.

## 0. Antes de escribir código: pregunta

Haz las preguntas en **un solo mensaje**, cortas, con valor por defecto para que el usuario
pueda contestar "lo que recomiendes". Si el pedido ya trae lo esencial (nombre, qué hace,
personalidad, idioma), no frenes con preguntas: pasa directo a la dirección de arte (§1) y
**enlista al final cada decisión que tomaste**. La dirección de arte no se salta nunca.

1. **Producto**: nombre, qué hace en una frase, para quién, y en qué estado está (idea,
   beta, app publicada). Define qué secciones tienen sentido (tabla de §2).
   **Y siempre: "¿Qué ve tu usuario en la pantalla principal al abrir la app?"** (qué dato
   manda, qué sigue, cuál es el botón principal). Con eso se dibuja el celular del hero
   (§2.2). No hay valor por defecto: si no contesta, propón una pantalla según su tipo de
   producto (`references/secciones.md` §Hero) y dilo en la entrega.
2. **Marca y personalidad**: color de marca (hex) si ya lo tiene, logo en SVG/PNG si hay, y
   **3 adjetivos** de cómo debe sentirse ("seria, precisa, confiable"; "cálida, suave,
   segura"; "divertida, apetitosa"). Si tiene páginas que le gustan (no de su competencia
   directa), que las nombre. Con esto se proponen las direcciones de arte (§1).
3. **Problema**: 2–3 cifras **con fuente** (estudio, encuesta, INEGI, informe). Sin fuente
   no hay cifra: la tarjeta se queda con `[PENDIENTE: cifra + fuente]`.
4. **Tracción**: números reales (lista de espera, clientes, pilotos, escuelas) y la fecha
   en que se midieron. Si no hay, la sección se quita o se vuelve "Únete a la lista".
5. **Equipo**: nombres, roles, una línea cada quien, fotos (vertical 4:5, fondo limpio).
6. **Descargas**: qué plataformas existen hoy (APK, web app, .zip de escritorio, tiendas),
   sus URLs, y si hay cuentas demo para probar sin registro.
7. **Idiomas**: uno o dos (por defecto ES + EN con cambio sin recargar).
8. **Destino**: HTML estático (por defecto, Netlify) o framework (Astro, Next, Vite).
9. **Videos** (obligatorios, §3.4): ¿tiene un clip para el hero y otro para las frases
   fijadas? Si no, se le entrega el prompt para generarlos en Gemini (Veo).

| Falta | Valor por defecto |
|---|---|
| Personalidad | Dedúcela del producto y del público y dila en las direcciones (§1): una fintech para pymes no se siente como una app de comida. |
| Color de marca | Cada dirección de arte (§1) propone su paleta con contraste comprobado. Si el usuario no elige, usa la recomendada y dilo. |
| Tipografía | La del par de la dirección elegida (`references/variantes.md` §2). Nunca Inter / pila del sistema como display: es la de la plantilla. |
| Diseño en general | **No hay valor por defecto**: siempre pasa por la dirección de arte (§1). "Lo que recomiendes" = propones 2–3, eliges la recomendada y explicas por qué. |
| Videos del hero y de las frases fijadas | **Obligatorios, sin excepción.** Si no hay, entrega los prompts de §3.4 adaptados a su producto, deja puestos los `<video>` con sus rutas y un poster provisional, y avisa que **no se publica** hasta tenerlos. Nunca un clip de banco ajeno cargado desde otro dominio. |
| Pantalla del celular del hero | La pantalla principal de **su** producto (§2.2). Nunca el mapa de Taylor, salvo productos de movilidad. |
| Cifras, tracción, fechas | `[PENDIENTE: …]` visible. Nunca inventadas, nunca "aproximadas". |
| Enlaces de descarga | `null` en `DESCARGAS` → el botón sale deshabilitado con "(próximamente)". |
| Correo para B2B | `[PENDIENTE: correo]` y el botón deshabilitado hasta tenerlo. |
| Data Room | Solo enlaces que existan y sean públicos. Si no hay, se quita el bloque. |

### Proyecto ficticio o demo

Si el usuario dice que es un ejemplo: `<meta name="robots" content="noindex">`, pie con
"Proyecto ficticio de demostración", equipo genérico sin fotos de personas reales, y aun
así nada de cifras, logos de clientes ni testimonios inventados (`references/datos-reales.md`).

## 1. Dirección de arte (obligatorio, antes de escribir código)

Antes de copiar `assets/` o escribir una línea, propón **2 o 3 direcciones visuales
distintas** en un solo mensaje, y espera a que el usuario elija una (o pida mezclar). Solo
entonces se construye. Si el usuario ya dijo "decide tú" o no está disponible, elige la que
recomiendas, di por qué y sigue; nunca te saltes las propuestas.

Cada dirección, en 8–10 líneas:

```text
Dirección A — «Nombre corto y evocador»
Personalidad: 3 adjetivos + qué sensación deja (una frase)
Paleta: P1/P2/P3 · fondo #… · texto #… · acento #… · botón #…/#… · contraste medido (blanco/negro sobre fondo X:1)
Tipografía: Display + Cuerpo (T#), peso, mayúsculas sí/no
Hero: H# — una línea de cómo se ve
Bento: B# · Frases: F# · Celular: C# · Tarjetas: … · Botones: …
Ritmo: compacto/estándar/amplio · encabezados: …
Tono: sobrio/cálido/técnico/juguetón — el claim del hero escrito en ese tono
```

Reglas:

1. **Que sean distintas de verdad**: entre dos direcciones cambian al menos 4 de estas filas:
   paleta, tipografía, hero, bento, frases, tarjetas, botones (`references/variantes.md`).
   Tres tonos del mismo color con la misma tipografía no son tres direcciones.
2. **Que respondan al brief**: la personalidad manda. Ninguna dirección contradice los
   adjetivos del usuario (nada de stickers en una fintech seria, nada de negro industrial en
   una app de salud mental juvenil). Al menos una es la apuesta segura para su sector y otra
   se arriesga un poco más. Ojo con la "apuesta segura" de lo serio (papel claro + hero dividido +
   columnas + app clara): en la prueba de variedad salió recomendada para una fintech **y**
   para una app de salud, y las dos landings se parecieron. Si la recomiendas, cambia al menos
   el hero o el bento respecto a esa receta.
3. **Nunca la plantilla completa**: ninguna dirección es P1 + Inter + H1 + B1 + F1 + C1 +
   vidrio + píldora. Las variantes de la plantilla se pueden usar sueltas, no todas juntas.
4. **Contraste desde la propuesta**: cada paleta trae su relación de contraste medida; si el
   color de marca no da AA con texto blanco, la dirección usa texto oscuro u oscurece la marca.
5. **Variedad entre proyectos**: si hay otras landings hechas con esta skill (en la carpeta,
   en la conversación o en `examples/`), ninguna dirección repite más de 3 filas con ellas.
   Brizna (`examples/landing-startup`) es el ejemplo de la estructura, no un diseño a imitar.

Con la dirección elegida: anótala en un comentario al inicio de `styles.css`, pon sus tokens
en el bloque "DIRECCIÓN DE ARTE" de `:root`, cambia el enlace de fuentes del `<head>`, arma
cada sección con su variante (`data-variante` en hero, bento, frases y celular; clases
`tarjetas--…` y `botones--…` en `<body>`) y escribe todos los textos en su tono.

## 2. Qué secciones lleva (y cuándo quitar una)

Orden de la plantilla, igual que Taylor: esto es lo fijo. Cada sección es un bloque
independiente (`<section>` con su clase y atributos `data-*`); quitar una no rompe el JS. La
columna "Para qué" dice qué hace la sección, no cómo se ve: la composición sale de la
dirección de arte.

| # | Sección | Para qué | Quítala si… |
|---|---|---|---|
| 1 | **Nav flotante** | Píldora que se vuelve vidrio al bajar; idioma EN/ES; CTA "Descargar" | — |
| 2 | **Hero** (H1–H4) | Video de fondo + claim (`<h1>`) + mockup del celular (pantalla principal del producto) + nombre, 2 CTA, 2 sellos | — |
| 3 | **Frases fijadas** (`[data-promo]`, F1–F3) | 3–4 frases cortas que cuentan el uso en 4 tiempos, **sobre un video** | no hay un flujo de uso que contar |
| 4 | **Ecosistema** (B1–B4) | Los 3 pilares, numerados | — |
| 5 | **Manifiesto** (`.statement`) | Una frase de misión que se arma letra por letra y te atraviesa, sobre el fondo vivo (sin video) | no hay una frase que valga 4 pantallas |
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

### 2.1 Qué leer

Lee `references/secciones.md` antes de llenar los textos (qué lleva cada bloque y cuánto
mide) y `references/variantes.md` antes de armar cada sección (cómo se ve). Los ejemplos de
Taylor y los textos de la plantilla explican la forma: no se copian.

### 2.2 El celular del hero muestra el producto del usuario, no el de Taylor

Regla dura. El mockup del hero es **la pantalla principal del producto del usuario**: lo
que ve al abrir la app. En Taylor es un mapa con un coche y una ruta porque Taylor es una
app de transporte; copiar ese mapa a una app de composta, de salud o de finanzas no tiene
lógica y delata que la página es una plantilla.

- El acabado del aparato (vidrio, app clara, equipo oscuro) y su inclinación son de la
  dirección de arte (`variantes.md` §7); la pantalla es del producto.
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

## 3. Base visual: lo que la plantilla resuelve y lo que tú decides

### 3.1 Color

- **Fijo**: un fondo vivo. El shader mezcla 3 tonos (`--bg-1`, `--bg-2`, `--bg-3`) con dos
  capas de ruido simplex que se mueven con el tiempo y con el scroll (canvas al 65 %). Todo el
  texto sale de un solo color, `--fg`, con opacidades (`/100` titulares, `/88` párrafos,
  `/80` mínimos en texto pequeño). Velos y viñetas usan `--shade`.
- **Cambia**: de qué colores está hecho. Marca a sangre (el color de marca llena la página,
  como Taylor), noche con acento o papel claro con texto oscuro (`variantes.md` §1).
- **Contraste**: todo texto pasa AA (≥ 4.5:1 normal, ≥ 3:1 grande) contra `--bg`; el
  verificador lo mide. Con marcas claras (amarillo, cian, lima, naranja) el texto blanco no
  pasa: texto oscuro o marca más oscura. Las frases fijadas van siempre en claro sobre el
  video oscurecido; diálogos y menú móvil, paneles oscuros.

### 3.2 Tipografía y forma

- **Fijo** (jerarquía): titulares grandes y apretados, etiquetas pequeñas en mayúsculas con
  `letter-spacing: .2em`, cifras gigantes (`clamp(5rem, 14vw, 11rem)`) con la unidad en peso
  ligero, píldora de estado con punto verde para afirmaciones fuertes, botón principal sólido
  y secundario transparente, `will-change` solo en hover.
- **Cambia**: el par tipográfico, el peso y la caja de los titulares (`--font-display`,
  `--w-display`, `--tracking-display`, `--case-display`), el acabado de tarjetas (vidrio,
  sólidas, contorno, sombra dura), la forma de botones (píldora, recta, sombra dura) y los
  radios (`--radius-card`, `--radius-btn`). Ver `variantes.md` §2–§3. El vidrio
  (`backdrop-filter`, con prefijo `-webkit-`) es la opción de la plantilla, no la única.

### 3.3 Movimiento

Todo con **GSAP + ScrollTrigger + Lenis** (un solo reloj: Lenis avanza desde
`gsap.ticker`). Las entradas son *scrubeadas* (reversibles) y terminan alto en la pantalla
(`end: 'top 55%'` o antes) para dejar tiempo de lectura. Cada sección tiene una coreografía
distinta para que no se sienta repetida. Recetas en `references/efectos.md`. Los efectos
son fijos y funcionan igual con cualquier variante.

### 3.4 Videos: obligatorios en el hero y en las frases fijadas

Taylor lleva video en dos secciones, y esta skill también:

- **Hero:** video a sangre completa debajo del contenido (autoplay, muted, loop, playsinline,
  `object-fit: cover`, al 20 % en gris con `mix-blend-mode: screen`, un velo del color de
  marca y una viñeta radial hacia negro). Aquí además se desvanece abajo para pasar a las
  frases sin corte recto.
- **Frases fijadas** (`#promo-scroll` en apptaylor.com, la sección justo debajo del hero).
  En F1 (la de la plantilla): una tarjeta 16:9 con el video nítido (esquinas redondeadas, sombra), y detrás el mismo
  cuadro difuminado (`blur(25px) saturate(1.3) brightness(.7)`, agrandado 1.2×) llenando la
  sección, con un degradado del color de marca más fuerte arriba y abajo. Las frases van
  encima y cambian con el scroll. Como en Taylor, cada cuadro se dibuja en dos canvas (la
  tarjeta y el fondo); el `<video>` es la fuente y queda invisible. Aquí además: velo radial
  en la tarjeta para que las frases pasen AA, y el fondo se desvanece arriba y abajo para
  entrar y salir sin corte recto.

El **manifiesto no lleva video**: va sobre el fondo vivo (shader), como en Taylor.
**No se publica sin los dos videos.**

F2 (pantalla completa) y F3 (ventana lateral) cambian solo el CSS: el marcado de abajo y el
video siguen igual (`variantes.md` §6). Lo que ya trae la plantilla en las frases (no lo
quites):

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

## 4. Técnica base (resumen; la plantilla ya lo hace)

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

## 5. Errores comunes (encontrados en el sitio real y en pruebas de la skill)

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
9. **Saltos de nav que reproducen todo** (ver §4).
10. **Bios con superlativos** ("mente maestra", "operaciones en Londres") que nadie puede
    verificar: una línea de qué hace cada quien y qué hizo antes, con hechos.
11. **Enlaces de descarga muertos**: centralízalos en el objeto `DESCARGAS` de `main.js`;
    `null` → botón deshabilitado con "(próximamente)" en ambos idiomas.
12. **Credenciales demo**: solo de cuentas demo con datos simulados, y dilo en la nota
    ("pagos y verificación simulados"). Nunca credenciales reales ni de producción.
13. **`.apk` servido como texto**: en Netlify agrega `_headers` con
    `Content-Type: application/vnd.android.package-archive` para `/app/*.apk`.
14. **Video del hero de un banco ajeno** cargado desde su CDN: se cae o cambia sin aviso.
    Aloja tu propio clip en `video/` (< 4 MB, H.264, sin audio, con poster; §3.4).
15. **Espiral que se vacía a la mitad**: Taylor crea 35 palabras centradas y las sube
    3000 px; a la mitad de la sección ya no queda ninguna. **No lo arregles cambiando la
    separación ni el recorrido** (se ve aplastada y deja de parecerse): conserva las medidas
    de Taylor y crea las palabras que hagan falta para cubrir el recorrido
    (`references/efectos.md` §7). Tampoco deben verse palabras en espejo (las que pasan por
    detrás llevan una cara girada 180°) ni por detrás de la nav (máscara arriba).
16. **Rosa de marca demasiado claro para texto blanco**: `#FF3E81` da 3.4:1. La plantilla
    usa `#B80D49` (6.6:1) solo como ejemplo; la paleta real sale de la dirección de arte y
    el verificador mide el contraste contra `--bg`.
17. **Mockup de Taylor en otro producto**: el mapa con un coche y "¿A dónde vamos?" en una
    app que no es de transporte. El celular muestra la pantalla principal del producto
    (§2.2).
18. **Frases fijadas o hero sin video**: la sección queda plana y no se parece a la
    referencia. Son obligatorios (§3.4). Y al revés: el video va en las frases, no en el
    manifiesto (en Taylor el manifiesto va sobre el fondo vivo).
19. **La plantilla con otro color.** En una prueba con 4 briefs muy distintos (fintech
    seria, salud mental juvenil, logística industrial, comida divertida), la skill sin
    dirección de arte produjo 4 landings con el mismo hero de tres columnas, el mismo bento,
    las mismas tarjetas de vidrio, la misma Inter y los mismos titulares ("El ecosistema …",
    "DESCUBRE MÁS"); tres de las cuatro, además, en terracota. Por eso la dirección de arte
    (§1) es obligatoria y `revisar-plantilla.cjs` marca ✗ si quedan la tipografía, los
    colores, los textos o la composición de la plantilla.
20. **Copiar el ejemplo anterior.** Brizna copió el mapa de Taylor; la siguiente landing
    puede copiar a Brizna. Los ejemplos explican la estructura; compara con
    `revisar-plantilla.cjs --contra` y no repitas más de 3 decisiones.
21. **Variar por variar.** Una variante que contradice la personalidad (stickers en un
    banco) es peor que repetir. Cada fila de la dirección se justifica con el brief.

## 6. Flujo de trabajo

1. Preguntas (§0) → decide qué secciones quedan (§2).
2. **Dirección de arte (§1)**: propón 2–3 direcciones distintas con `references/variantes.md`,
   espera la elección. Sin dirección elegida no se copia la plantilla.
3. Copia `assets/` al proyecto como base técnica y aplica la dirección: tokens del bloque
   "DIRECCIÓN DE ARTE" de `:root` (paleta, tipografía, forma, ritmo; el shader lee
   `--bg-1/2/3`), enlace de fuentes del `<head>`, `theme-color`, variante de hero, bento,
   frases y celular (pega su HTML/CSS de `variantes.md` y borra lo que no uses), clases de
   tarjetas y botones en `<body>`.
3b. Llena los textos en ambos idiomas, **en el tono elegido** (`data-es` / `data-en` y el
   texto inicial del idioma por defecto), con las longitudes de `references/secciones.md`.
   Ningún titular ni botón de la plantilla se queda igual. Marca lo que falte con
   `[PENDIENTE: …]`.
4. Dibuja en el celular del hero la pantalla principal de **su** app (§2.2 y
   `references/secciones.md` §Hero): HTML/SVG, no una captura, con datos de demo marcados.
   Cambia también las 12 palabras de la espiral y cualquier icono que venga de Taylor.
4b. Videos (§3.4): coloca `video/hero.mp4`, `video/promo.mp4` y sus posters. Si no los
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
   Y que no sea la plantilla con otro color (lee archivos, sin navegador):
   ```bash
   node scripts/revisar-plantilla.cjs .                       # tipografía, color, textos, composición
   node scripts/revisar-plantilla.cjs . --contra ../otra-landing   # si hay otras landings de la skill
   ```
   El script revisa consola, peticiones, desborde horizontal, que baje y suba completo,
   **contraste del texto sobre el fondo (`--bg`)**, contadores sin número en el HTML,
   botones de descarga sin destino, cifras sin fuente y **videos faltantes** (hero y frases).
   Revisa las capturas a ojo (la espiral: llena de principio a fin, nada en espejo, nada
   detrás de la nav) y contra la dirección elegida: ¿se siente como los 3 adjetivos?
8. Entrega (§7).

## 7. Entrega

Siempre incluye:
- Cómo correrlo localmente y cómo publicarlo (Netlify: arrastrar la carpeta; `_headers`
  si hay APK).
- **Pendientes**: cada `[PENDIENTE: …]` visible, cada botón deshabilitado y cada medio que
  falte (nombre de archivo, medida, peso objetivo). Si faltan los videos: los dos prompts
  de Gemini ya adaptados, los comandos de compresión y "no publicar hasta tenerlos".
- **La dirección de arte elegida** (paleta, tipografía, variantes de cada sección, tono) y
  las que se descartaron.
- **Decisiones que tomaste** (secciones quitadas, textos propuestos, lo que dedujiste).
- Resultado del verificador en los tres modos, el contraste medido y el de
  `revisar-plantilla.cjs`.

## 8. Checklist

- [ ] Se propusieron 2–3 direcciones de arte distintas y el usuario eligió una (o se dijo por qué se eligió la recomendada).
- [ ] Tipografía, paleta, hero, bento, frases, celular, tarjetas, botones y tono son los de la dirección, no los de la plantilla.
- [ ] `revisar-plantilla.cjs` sin ✗ (y con `--contra` si hay otras landings de la skill).
- [ ] Cada cifra visible tiene fuente; ninguna gráfica con valores inventados.
- [ ] Contadores con el número real en el HTML y fecha de medición visible.
- [ ] Todo el texto pasa AA sobre `--bg` (claro u oscuro, según la paleta).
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
