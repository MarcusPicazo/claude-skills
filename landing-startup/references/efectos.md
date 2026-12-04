# Efectos: recetas y parámetros

Todo está implementado en `assets/main.js`; aquí están los valores que funcionaron en
apptaylor.com y por qué. Si ajustas algo, ajusta aquí también.

## 1. Fondo vivo (shader)

- WebGL puro, un triángulo que cubre la pantalla, `antialias: false`, `alpha: false`.
- Dos capas de ruido simplex 2D: `n = snoise(q + t*.1 + scroll*.8)` y
  `n2 = snoise(q + t*.2 + 10 - scroll*.3)`; color = `mix(deep, brand, n*.5+.5)` y luego
  `mix(…, soft, n2*.4)`. El scroll mueve el ruido: el fondo "respira" al bajar.
- Los 3 colores se leen de `--brand-deep`, `--brand`, `--brand-soft`. No hay que tocar GLSL.
- Se dibuja a **media resolución** (`SCALE = .5`): el ruido es suave, no se nota, y cuesta
  1/4. Opacidad del canvas .65 sobre un degradado CSS que sirve de respaldo.
- `scroll` normalizado y suavizado (lerp .05); `scrollMax` cacheado y recalculado solo en
  `resize` y en `ScrollTrigger` `refresh`.
- Se detiene con la pestaña oculta. Sin WebGL o con movimiento reducido: solo el degradado.

## 2. Nav flotante

`scrollY > 50` → `.nav--floating`: fondo blanco 8 %, `blur(20px) saturate(150%)`, borde
blanco 12 %, sombra. Transición .6 s `cubic-bezier(.16,1,.3,1)`.

## 3. Hero

- Salida: `[data-hero-content]` → `scale: 1.5, opacity: 0, ease: 'power2.in'`, scrub 1,
  de `top top` a `bottom top`. El hero lleva `overflow: clip` para que el zoom no desborde.
- Mockup: `rotate(-5deg)` que vuelve a 0 en hover (.7 s). Pulso con `@keyframes ping`
  (3 s). Ruta con `drop-shadow` del tono pastel.

## 4. Frases fijadas (promo)

- Sección 400 vh, escenario `sticky` 100 lvh. Frases apiladas en la misma celda del grid.
- Tramo por frase = 1/N; opacidad = `min(1, (p-a)/fade, (b-p)/fade)` con
  `fade = 18 %` del tramo. Calculado desde `progress`: funciona hacia atrás.
- Video opcional (`[data-promo-video]`): `currentTime = p * (duration - .05)` **solo si
  `!video.seeking`**; al entrar, `preload='auto'` + `play().then(pause)` (iOS no pinta el
  cuadro buscado hasta reproducir una vez). Clip con GOP corto: `ffmpeg -i in.mp4 -an
  -vf scale=1280:-2 -c:v libx264 -g 6 -crf 26 -movflags +faststart promo.mp4`.
- Si quieres el fondo difuminado de Taylor (el mismo cuadro, grande y con blur detrás),
  dibújalo en un canvas a 1/4 de resolución y deja que CSS lo estire; `blur()` sobre un
  canvas a resolución completa redibujado en cada frame es carísimo.

## 5. Manifiesto con zoom

- Sección 480 vh. Texto partido en palabras (`.w`, `inline-block`, `nowrap`) y letras
  (`.c`); el contenedor conserva el texto en `aria-label` y los spans son `aria-hidden`.
- Estado inicial de cada letra al crearla: `opacity .1; translateY(10px)`.
- Timeline scrub 1.3: letras a 1 (stagger .02, duración 3) → pausa (1.5) → `scale: 60`
  `power4.in` (4) con `opacity: 0` `power2.in` (2) arrancando junto (`'<'`).
- Al cambiar de idioma: reconstruir y **matar y recrear** el timeline.

## 6. Entradas por sección (cada una distinta)

| Sección | Coreografía | Parámetros |
|---|---|---|
| Genérico `[data-up]` | sube y aparece | y 40→0, `top bottom` → `top 80%`, scrub .6 |
| Ecosistema | convergen desde los lados | (-40, 30), (40, 30), (0, 60), scale .96→1, end `top 70%` |
| Cifras | la dominante se asienta; las otras entran de lado / abajo | scale .92→1; x 40; y 50; end `top 65%` |
| "Por qué falló" | texto desde la izquierda; barras crecen en orden | x -30; `scaleY 0→1` stagger .12 |
| Tecnología | número → icono (gira) → título → texto | posiciones 0, .1, .2, .3; end `top 55%` |
| B2B | giro 3D | `rotationY ±25`, `transformPerspective 900`, start escalonado 40 px |
| Tracción | cascada | y 60 + 12·i |
| Equipo | centro sube; laterales entran girando | y 80; x ±60, rotation ±6; en móvil solo suben |
| Resto del equipo | giro | rotation ±9 → 0 |
| Qué puedes probar | desde las esquinas | (±30, ±20) |

Desplazamientos ≤ 60 px en horizontal (en móvil se sale del ancho; `main` lleva
`overflow-x: clip`, pero compruébalo con el verificador).

## 7. Espiral 3D

- 35 palabras en `rotateY(i·35°) translateZ(r) translateY(i·gap − mitad)`; r = 380 (180
  en móvil), gap = 42 px (34 en móvil): ~1.5 vueltas por pantalla.
- Recorrido vertical = `±(mitad − 6·gap)`: entra con las primeras palabras al centro y
  sale con las últimas. **Error del sitio original**: un recorrido fijo de −3000 px con una
  espiral de 3150 px que empieza centrada deja vacía la segunda mitad de la sección.
- `rotationY: -720`, `ease: 'none'`, scrub 2.4 (mucha inercia: es decorativa).
- Alterna relleno y contorno (`-webkit-text-stroke: 1.5px`). Viñeta radial al
  `--brand-deep` para que las palabras se pierdan en los bordes.

## 8. Contadores y red de partículas

- Contadores: `ScrollTrigger` `once` en `top 85%`; `gsap.to({v:0}, {v: n, duration: 1.8,
  ease: 'power2.out'})` escribiendo `prefijo + round(v)`. El HTML ya trae el número final.
- Partículas en canvas 2D: 4 cúmulos (uno por contador) en espiral de girasol
  (`r = R·√(i/N)`, `θ = i·2.399963`), deriva senoidal, líneas entre puntos a menos de
  9 % del lado menor con alfa por distancia, paralaje con el puntero. 26 puntos por cúmulo
  (16 en móvil): el costo de las líneas es O(n²). Solo dibuja con la sección en pantalla.

## 9. Cursor

Punto 8 px (pastel) 1:1 con el mouse, anillo 36 px con lerp .45; ambos `mix-blend-mode:
difference`, escritos una vez por frame. Sobre enlaces, botones y tarjetas el anillo crece
a 48 px y se rellena. Solo con `(pointer: fine)` y sin movimiento reducido; nunca oculta
el foco del teclado.

## 10. Cambio de idioma

Barrido `clip-path: inset(0 0 0 100%)` (.4 s) → cambiar `innerHTML` → barrido desde
`inset(0 100% 0 0)` (.5 s), stagger .01, **solo en los elementos visibles**. Candado
`switching`. Después: manifiesto y espiral se reconstruyen, `lenis.resize()`,
`ScrollTrigger.refresh()`, `localStorage`, `<html lang>`, `<title>` y meta descripción.
