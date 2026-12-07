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
- Video (obligatorio, SKILL.md §2.4), con las capas de Taylor (`#promo-scroll`), de atrás
  hacia adelante:
  1. `.promo__backdrop > .promo__blur > canvas[data-promo-bg]` (160×90): el mismo cuadro,
     estirado a toda la sección con `blur(25px) saturate(1.3) brightness(.7)` y
     `scale(1.2)`. Dibujarlo en chico y dejar que CSS lo estire cuesta casi nada; `blur()`
     sobre un canvas a resolución completa redibujado en cada frame es carísimo.
  2. `.promo__glow`: degradado del color de marca, 50 % arriba y 60 % abajo.
  3. `.promo__frame`: tarjeta 16:9, ancho `min(90vw, 1100px, 82 % del alto útil × 16/9)`,
     radio 1rem, sombra `0 30px 80px rgb(0 0 0 / .45)`. Adentro, `canvas[data-promo-canvas]`
     con el video nítido (a `devicePixelRatio`, máx. 2) y `.promo__shade`, un velo radial
     (55 % al centro → 30 % en la orilla) para que las frases pasen AA.
  4. Las frases, con `text-shadow`.
- El `<video data-promo-video>` es solo la fuente: autoplay, muted, loop, playsinline, con
  poster; con JS queda en `opacity: 0` y un `requestAnimationFrame` copia cada cuadro a los
  dos canvas, solo mientras la sección está en pantalla. Como en Taylor, el video no queda
  como capa aparte encima del fondo WebGL. Sin JS se ve el `<video>` directo; con movimiento
  reducido, el poster.
- Se reproduce en bucle, **no** amarrado al scroll: `currentTime` en cada evento de scroll se
  ve a saltos (por eso Taylor lo cambió por hojas de sprites).
- Entrada y salida sin corte recto: `.promo__blur` lleva `mask-image` en curva suave que
  llega a cero antes del borde (`transparent 14%, .3 24%, #000 36%`… y simétrico abajo),
  porque el blur de 25 px extiende lo opaco hasta el borde. El glow también termina en
  transparente, y el video del hero se desvanece abajo (`mask-image` al 70 %).

## 5. Manifiesto con zoom

- Sección 480 vh. Texto partido en palabras (`.w`, `inline-block`, `nowrap`) y letras
  (`.c`); el contenedor conserva el texto en `aria-label` y los spans son `aria-hidden`.
- Estado inicial de cada letra al crearla: `opacity .1; translateY(10px)`.
- Timeline scrub 1.3: letras a 1 (stagger .02, duración 3) → pausa (1.5) → `scale: 60`
  `power4.in` (4) con `opacity: 0` `power2.in` (2) arrancando junto (`'<'`).
- Al cambiar de idioma: reconstruir y **matar y recrear** el timeline.
- Sin video: la frase va sobre el fondo vivo, como en Taylor (el video va en las frases
  fijadas, §4).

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

Medidas exactas de apptaylor.com (`js/animations.js`, `index.html`); no las cambies:

- Sección 400 vh con escenario sticky de una pantalla, `overflow: hidden`,
  `perspective: 1200px`; anillo a pantalla completa con `transform-style: preserve-3d`.
- Palabra *i*: `translate(-50%,-50%) rotateY(i·35°) translateZ(r) translateY(i·90 − 1575)`,
  r = 380 px (180 si `innerWidth < 768`). 1575 = 35·45, el centrado original.
- Letra 36 px (72 px desde 768 px), peso 800, `letter-spacing: -.05em`; las pares en blanco
  80 %, las nones solo contorno blanco 60 % (`-webkit-text-stroke` 1 px / 2 px).
- `gsap.to(anillo, { rotationY: -720, y: -3000 (−2000 en móvil), ease: 'none' })` con
  ScrollTrigger `top top` → `bottom bottom`, scrub 2.4.
- Viñeta radial `transparent 20%` → color de marca `120%`.
- 12 palabras por idioma, repetidas en orden.

Tres defectos del original y cómo se arreglan **sin cambiar cómo se ve**:

1. **Se vacía a la mitad.** Taylor crea 35 palabras (i = 0…34): las ~12 primeras nunca
   entran a cuadro y la última sale del centro al 50 % del recorrido. La plantilla usa la
   misma fórmula pero recorre *i* desde la primera que toca la pantalla al 0 % hasta la
   última que la toca al 100 %: `desde = ⌈(1575 − alcance) / 90⌉`,
   `hasta = ⌊(1575 + recorrido + alcance) / 90⌋`, con `alcance = alto/2 + 180`. Resultan
   ~47 palabras en escritorio y ~34 en celular, y cada cuadro coincide con el de Taylor
   donde Taylor tiene palabras. (Achicar la separación o el recorrido, como se intentó
   antes, aplasta la espiral y deja de parecerse.)
2. **Palabras en espejo.** Sin `backface-visibility` las que pasan por detrás se leen al
   revés. Cada palabra lleva dos caras con `backface-visibility: hidden`: la de enfrente y
   otra girada 180° (`rotateY(180deg)`), así se lee al derecho desde ambos lados y la
   densidad es la misma.
3. **Palabras detrás de la nav.** `mask-image` en el escenario: transparente hasta el borde
   inferior de la nav (`--nav-clear`: 5.75 rem; 6.5 rem desde 960 px) y opaco 3.5 rem
   después. Va en el escenario (que solo da la perspectiva), no en el anillo: una máscara
   en el elemento `preserve-3d` lo aplana.

Se reconstruye al cambiar de idioma y al cambiar el ancho (o el alto en escritorio).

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
