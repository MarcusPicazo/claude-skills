---
name: landing-startup
description: Crea la landing completa de una startup o app en el estilo de apptaylor.com — fondo vivo del color de la marca (shader WebGL), navbar flotante en píldora, hero de tres columnas con un mockup de celular hecho en HTML, frases fijadas por scroll, bento con números fantasma, manifiesto con zoom, cifras del problema, filas de tecnología, sección para organizaciones (B2B), espiral 3D de palabras, tracción con contadores y red de partículas, equipo, descarga por plataforma (Android, iOS, Windows) con pasos de instalación y cuentas demo, y Data Room, todo bilingüe sin recargar. Úsala cuando pidan "una landing como la de Taylor", una página de lanzamiento de una app o startup con lista de espera, tracción, equipo y descargas, o una landing para inversionistas, aceleradoras o concursos.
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

| Falta | Valor por defecto |
|---|---|
| Color de marca | Pide uno. Si no hay, propone 3 opciones con contraste comprobado y usa la primera. |
| Tipografía | Pila del sistema (`-apple-system, "SF Pro Display", Inter, system-ui`) + Inter de Google Fonts. Titulares 800, `letter-spacing: -0.04em`. |
| Video del hero | Sin video: fondo del shader + velo. Nunca un clip de banco de imágenes ajeno al producto sin licencia clara. |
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
| 2 | **Hero 3 columnas** | Claim + mockup del celular + wordmark gigante, 2 CTA, 2 sellos | — |
| 3 | **Frases fijadas** (`[data-promo]`) | 3–4 frases cortas que cuentan el uso en 4 tiempos; opcional video que avanza con el scroll | no hay un flujo de uso que contar |
| 4 | **Ecosistema** | Bento 7/5/12 con números fantasma 01–03: los 3 pilares | — |
| 5 | **Manifiesto** (`.statement`) | Una frase de misión que se arma letra por letra y te atraviesa | no hay una frase que valga 4 pantallas |
| 6 | **El problema** | 3 cifras con fuente + "por qué lo actual falla" + barras comparativas | no hay cifras con fuente (deja solo el texto) |
| 7 | **Tecnología** | Filas numeradas: 3 capacidades concretas | — |
| 8 | **Organizaciones (B2B)** | Quién paga y por qué; 3 casos; botón de contacto | el modelo es solo B2C |
| 9 | **Espiral 3D** (`[data-spiral]`) | Respiro visual con 10–12 palabras de marca | la página ya es larga o el público es muy formal |
| 10 | **Tracción** | Contadores + red de partículas + fecha de medición | no hay números reales (cámbiala por un formulario de lista de espera) |
| 11 | **Equipo** | Fundadores al frente (el del centro destacado) + resto del equipo | equipo de una persona: tarjeta única centrada |
| 12 | **Descarga** | Botones por plataforma → diálogo con pasos; cuentas demo; qué probar; nota de permisos | no hay nada que descargar todavía (usa la lista de espera) |
| 13 | **Pie / Data Room** | Enlaces a investigación, repos, pitch deck; © | — |

Extras globales: **cursor personalizado** (punto + anillo con `mix-blend-mode:
difference`, solo `pointer: fine`) y **aviso de scroll** ("Empieza a scrolear" en el hero,
"Sigue scroleando" después, aparece tras 1 s quieto y se apaga al final).

Lee `references/secciones.md` antes de llenar los textos: tiene la fórmula de cada bloque
(longitudes, qué va en cada tarjeta, ejemplos tomados de Taylor).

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
- `prefers-reduced-motion`: sin Lenis, sin shader, sin espiral, sin zoom; entradas por
  opacidad. Todo el texto sigue ahí.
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
    Aloja tu propio clip (≤ 1.5 MB, 720p, sin audio) o no uses video.
15. **Espiral que se vacía a la mitad**: un recorrido vertical fijo (−3000 px) que no
    coincide con la altura de la espiral deja la segunda mitad de la sección sin palabras.
    El recorrido se calcula de la altura (`references/efectos.md` §7).
16. **Rosa de marca demasiado claro para texto blanco**: `#FF3E81` da 3.4:1. La plantilla
    usa `#B80D49` (6.6:1) por defecto; con otro color, corre el verificador.

## 5. Flujo de trabajo

1. Preguntas (§0) → decide qué secciones quedan (§1) → lee `references/secciones.md`.
2. Copia `assets/` al proyecto. Cambia los tokens de color en `styles.css` (`:root`) y los
   3 tonos del shader (se leen de las mismas variables, no hay que tocar el GLSL).
3. Llena los textos en ambos idiomas (`data-es` / `data-en` y el texto inicial del idioma
   por defecto). Marca lo que falte con `[PENDIENTE: …]`.
4. Ajusta el mockup del celular del hero a la pantalla principal de la app (ver
   `references/secciones.md` §Hero): es HTML/SVG, no una captura.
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
   botones de descarga sin destino y cifras sin fuente. Revisa las capturas a ojo.
8. Entrega (§6).

## 6. Entrega

Siempre incluye:
- Cómo correrlo localmente y cómo publicarlo (Netlify: arrastrar la carpeta; `_headers`
  si hay APK).
- **Pendientes**: cada `[PENDIENTE: …]` visible, cada botón deshabilitado y cada medio que
  falte (nombre de archivo, medida, peso objetivo).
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
- [ ] `verificar.cjs` sin ✗ en los tres modos; capturas revisadas.
