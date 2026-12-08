# Variantes por sección: combina, no copies

La plantilla de `assets/` arma **una** combinación (hero de tres columnas, bento 7/5/12,
frases en tarjeta, celular de vidrio, tarjetas de vidrio, botones píldora, Inter, rosa). Es
la base técnica, no el diseño. Cada proyecto elige **una variante por fila** según su
dirección de arte (SKILL.md §1) y le pone su paleta, su tipografía y su tono.

Todo lo de aquí ya funciona con `main.js` sin tocarlo: conserva los ganchos
(`#hero`, `[data-hero-content]`, `[data-promo]` y sus `data-promo-*`, `#ecosistema
[data-assemble]`, `[data-spiral]`) y los atributos `data-variante`, que lee
`scripts/revisar-plantilla.cjs`. Pega el CSS de la variante al final de `styles.css` y
borra el que no uses.

| Fila | Variantes | Dónde |
|---|---|---|
| Paleta | P1 marca a sangre · P2 noche con acento · P3 papel claro | §1 |
| Tipografía | 9 pares (T1–T9) | §2 |
| Tarjetas | vidrio · sólidas · contorno · sombra dura | §3 |
| Botones | píldora · recto · sombra dura · subrayado (secundario) | §3 |
| Hero | H1 tres columnas · H2 dividido · H3 póster · H4 nombre a sangre | §4 |
| Bento | B1 7/5/12 · B2 columnas editoriales · B3 mosaico · B4 stickers | §5 |
| Frases | F1 tarjeta 16:9 · F2 pantalla completa · F3 ventana lateral | §6 |
| Celular | C1 vidrio · C2 app clara · C3 equipo oscuro (+ recto / inclinado) | §7 |
| Ritmo | compacto · estándar · amplio; alineación y separadores | §8 |
| Tono | sobrio · cálido · técnico · juguetón | §9 |

**Reglas de combinación**

- Dos direcciones que propongas al mismo usuario difieren en **al menos 4 filas** entre
  paleta, tipografía, hero, bento, frases, tarjetas y botones.
- La combinación completa de la plantilla (P1 + Inter + H1 + B1 + F1 + C1 + vidrio + píldora)
  no se entrega nunca: es "la de Taylor con otro color". Puedes usar H1 o B1 sueltas si la
  dirección lo pide, pero no todas juntas (`revisar-plantilla.cjs` marca ✗).
- Si el usuario ya tiene otras landings hechas con esta skill, compáralas
  (`revisar-plantilla.cjs mi-landing --contra otra-landing`) y no repitas más de 3 filas.
- La receta "seria" más tentadora es P3 + H2 + B2 + C2 (papel, dividido, columnas, app
  clara). Funciona, pero en la prueba de variedad salió para una fintech y para una app de
  salud y se parecieron demasiado: si la usas, cambia al menos el hero o el bento (H4 o H3 en
  papel, B3 mosaico con tarjetas de contorno…).
- La personalidad manda: no elijas por novedad. Una fintech seria con stickers inclinados está
  mal aunque sea distinta.

---

## 1. Paleta

El efecto (shader de 3 tonos, velos, viñetas) es el mismo; cambia de qué colores está hecho.
Tokens en `:root` (bloque "DIRECCIÓN DE ARTE" de `styles.css`):

| Modo | Para | `--bg` y `--bg-1/2/3` | `--fg` | Botón | Ojo con |
|---|---|---|---|---|---|
| **P1 Marca a sangre** | marcas con un color fuerte y propio (consumo, movilidad, juvenil) | el color de marca y 2 tonos (más oscuro, más claro) | `255 255 255` (o `20 20 20` si la marca es clara: amarillo, lima, naranja) | blanco o el color de texto | el blanco sobre la marca debe pasar AA; colores claros → texto oscuro |
| **P2 Noche con acento** | técnico, industrial, seguridad, dev tools, B2B serio | casi negro con matiz (`#0E1014`, `#0B0F0C`…) y dos grises cercanos | `236 238 242` | el color de marca de fondo; texto oscuro o blanco según contraste | el acento solo en botones, iconos, cifras; no en párrafos |
| **P3 Papel claro** | finanzas, salud, educación, legal, editorial | crema/hueso/gris cálido (`#F3EFE7`, `#F5F5F0`…) y dos tonos cercanos | oscuro (`22 27 34`) | color de marca oscuro, texto blanco | el video del hero va en `multiply` (abajo); `--shade` cálido y suave |

Reglas que no cambian: `--fg` en R G B sin comas; ningún texto pequeño por debajo de 4.5:1
(el verificador mide contra `--bg`); `--accent` es el color de iconos y etiquetas destacadas,
y si se usa como texto también pasa AA sobre `--bg`. `--fg-on-accent` (R G B) es el texto
encima de `--accent` (tarjetas de acento y stickers).

Ejemplo P2 (noche con ámbar):

```css
:root {
  --brand: #F59E0B; --brand-deep: #B45309; --brand-soft: #FBBF24; --brand-pastel: #FDE68A;
  --bg: #0E1014; --bg-1: #08090B; --bg-2: #12151B; --bg-3: #1D222B;
  --fg: 236 238 242; --accent: #F59E0B; --fg-on-accent: 17 17 17;
  --btn-bg: #F59E0B; --btn-fg: #111; --shade: 0 0 0; --ok: #4ADE80;
  /* + tipografía y forma (§2, §3) */
}
```

Ejemplo P3 (papel con azul tinta):

```css
:root {
  --brand: #1F3A5F; --brand-deep: #14263F; --brand-soft: #3D5F8C; --brand-pastel: #C9D6E8;
  --bg: #F3EFE7; --bg-1: #E6DFD2; --bg-2: #F3EFE7; --bg-3: #FBF9F4;
  --fg: 22 27 34; --accent: #1F3A5F; --fg-on-accent: 255 255 255;
  --btn-bg: #1F3A5F; --btn-fg: #fff; --shade: 90 80 60; --ok: #15803D;
}
/* P3: el video del hero oscurece en vez de aclarar */
.bgvideo--hero .bgvideo__media { mix-blend-mode: multiply; filter: grayscale(1) contrast(1.1); opacity: .14; }
/* P3: la nav flotante pasa por encima de las frases (video oscuro): fondo casi opaco para que
   su texto oscuro se siga leyendo */
.nav--floating .nav__pill { background: color-mix(in srgb, var(--bg) 88%, transparent); }
```

Las frases fijadas siempre llevan texto claro sobre el video oscurecido (la plantilla ya fuerza
`--fg: 255 255 255` dentro de `.promo`), en cualquier paleta. Los diálogos y el menú móvil son
paneles oscuros con texto claro en cualquier paleta.

## 2. Tipografía

Un par por proyecto: display (titulares, wordmark, cifras, frases, espiral) + cuerpo. Carga
solo los pesos que uses. Los valores van en `--font-display`, `--font-body`, `--w-display`,
`--tracking-display` y `--case-display`.

| # | Par (Google Fonts) | Personalidad | `--w-display` · tracking · caja |
|---|---|---|---|
| T1 | **Newsreader** + Public Sans | sobria, institucional, confiable | 500 · -.02em · normal |
| T2 | **Instrument Serif** + Inter Tight | editorial, elegante, premium | 400 · -.01em · normal |
| T3 | **Space Grotesk** + IBM Plex Sans | técnica, ingeniería, datos | 700 · -.03em · MAYÚSCULAS |
| T4 | **Archivo** (ancho 125) + Archivo | industrial, robusta, directa | 800 · -.02em · MAYÚSCULAS |
| T5 | **Fraunces** (suave) + DM Sans | cálida, humana, cercana | 600 · -.02em · normal |
| T6 | **Bricolage Grotesque** + DM Sans | juguetona, con carácter | 800 · -.035em · normal |
| T7 | **Sora** + Manrope | moderna, limpia, producto digital | 700 · -.03em · normal |
| T8 | **Nunito** + Nunito Sans | amable, redondeada, juvenil | 800 · -.02em · normal |
| T9 | **JetBrains Mono** + Inter | herramientas para desarrolladores | 700 · -.02em · normal |

Inter con la pila del sistema es la tipografía de la plantilla: no la uses como display (el
chequeo la marca). Como cuerpo está bien si el display es otro.

Enlaces (cópialos al `<head>` en lugar del de Inter):

```html
<!-- T1 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Public+Sans:wght@300;400;600;700&display=swap">
<!-- T2 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;600;700&display=swap">
<!-- T3 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans:wght@300;400;600&display=swap">
<!-- T4 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,300..900&display=swap">
<!-- T5 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,400..700,100&family=DM+Sans:wght@300;400;700&display=swap">
<!-- T6 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=DM+Sans:wght@300;400;700&display=swap">
<!-- T7 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Manrope:wght@300;400;600;700&display=swap">
<!-- T8 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&family=Nunito+Sans:wght@300;400;700&display=swap">
<!-- T9 --><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Inter:wght@300;400;600&display=swap">
```

T4 necesita además `h1, h2, .wordmark, .hero__giant, .promo__text, .num { font-stretch: 125%; }`.
Las serifas (T1, T2, T5) se ven mejor con `--w-display` de 400–600: con 800 se empastan.

## 3. Forma: tarjetas y botones

Se activan con una clase en `<body>` (la lee el chequeo): `<body class="tarjetas--solidas botones--recto">`.
Los diálogos (`.dlg__card`) quedan fuera a propósito: son paneles oscuros en cualquier estilo.
Los radios van en `--radius-card` y `--radius-btn`.

| Tarjetas | Para | Radio típico |
|---|---|---|
| vidrio (la de la plantilla, sin clase) | fondos vivos saturados (P1) | 2–2.5rem |
| `tarjetas--solidas` | P2 y P3; serio, limpio | .25–1rem |
| `tarjetas--contorno` | editorial, sobrio, mucho aire | 0–.5rem |
| `tarjetas--dura` (borde + sombra desplazada) | juguetón, gráfico | 1–1.75rem |

| Botones | Para | `--radius-btn` |
|---|---|---|
| píldora (sin clase) | consumo, app móvil | 999px |
| `botones--recto` (mayúsculas espaciadas) | finanzas, industrial, técnico | 0–.375rem |
| `botones--duro` (borde + sombra desplazada) | juguetón | 999px o .75rem |
| `botones--subrayado` (solo el secundario) | editorial | — |

```css
.tarjetas--solidas .glass:not(.dlg__card) { background: var(--card, rgb(var(--fg) / .07)); border-color: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
.tarjetas--contorno .glass:not(.dlg__card) { background: transparent; border: 1px solid rgb(var(--fg) / .28); box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
.tarjetas--dura .glass:not(.dlg__card) { background: var(--card, rgb(var(--fg) / .06)); border: 2px solid rgb(var(--fg)); box-shadow: 6px 6px 0 rgb(var(--fg)); -webkit-backdrop-filter: none; backdrop-filter: none; }
@media (hover: hover) {
  .tarjetas--solidas .glass.card:hover, .tarjetas--contorno .glass.card:hover { background: var(--card-hover, rgb(var(--fg) / .1)); box-shadow: none; }
  .tarjetas--dura .glass.card:hover { box-shadow: 10px 10px 0 rgb(var(--fg)); }
}
.tarjetas--solidas .ghost-num, .tarjetas--contorno .ghost-num { display: none; }
.botones--recto .btn { text-transform: uppercase; letter-spacing: .12em; font-size: .78rem; }
.botones--recto .btn--light { box-shadow: none; }
.botones--duro .btn { border: 2px solid rgb(var(--fg)); }
.botones--duro .btn--light { border-color: var(--btn-fg); box-shadow: 4px 4px 0 var(--btn-fg); }
.botones--duro .btn--light:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 var(--btn-fg); }
.botones--subrayado .btn--ghost { border: 0; border-bottom: 1px solid currentColor; border-radius: 0; padding-inline: 0; }
```

## 4. Hero

El `<h1>` siempre existe y dice el claim completo; el `data-hero-content` sigue envolviendo
todo (main.js lo agranda y desvanece al bajar). El video de fondo (`.bgvideo--hero`) y el velo
(`.hero__veil`) van igual en todas: no los quites. Lo de abajo reemplaza solo el contenido de
`<div class="hero__content" data-hero-content>…</div>`.

### H1 · Tres columnas (la de la plantilla)

Claim a la izquierda, celular al centro, nombre gigante + botones a la derecha. Úsala cuando el
nombre de la marca es corto y fuerte. `data-variante="hero-tres-columnas"`. No necesita CSS extra.

### H2 · Dividido

Texto grande a la izquierda (etiqueta, `<h1>`, valor, 2 botones en fila, sellos) y el celular a
la derecha, inclinado al revés. El nombre vive solo en la nav. Clásico, claro, serio: finanzas,
B2B, salud. `class="hero hero--dividido" data-variante="hero-dividido"`.

```html
<div class="hero__content" data-hero-content>
  <div class="hero__text">
    <p class="pill" data-es="…" data-en="…">…</p>
    <h1 class="hero__title--big" data-es="Claim completo en una frase." data-en="…">Claim completo en una frase.</h1>
    <p class="hero__value" data-es="…" data-en="…">…</p>
    <div class="hero__ctas hero__ctas--row">
      <a href="#descarga" class="btn btn--light" data-es="…" data-en="…">…</a>
      <a href="#ecosistema" class="btn btn--ghost" data-es="…" data-en="…">…</a>
    </div>
    <p class="seals"><span data-es="…" data-en="…">…</span><i aria-hidden="true"></i><span data-es="…" data-en="…">…</span></p>
  </div>
  <div class="hero__center">
    <p class="sr-only" data-es="…" data-en="…">…</p>
    <div class="phone …" aria-hidden="true" data-variante="celular-…">…</div>
  </div>
</div>
```

```css
.hero__title--big {
  font-family: var(--font-display); font-weight: var(--w-display); text-transform: var(--case-display);
  letter-spacing: var(--tracking-display); line-height: .98; font-size: clamp(2.6rem, 6vw, 5.4rem);
}
.hero__ctas--row { flex-direction: row; flex-wrap: wrap; width: auto; max-width: none; }
.hero--dividido .hero__content { align-items: flex-start; text-align: left; }
.hero--dividido .hero__text { display: flex; flex-direction: column; align-items: flex-start; gap: 1.5rem; }
.hero--dividido .hero__value { font-style: normal; max-width: 34rem; font-size: clamp(1.05rem, 1.5vw, 1.25rem); }
.hero--dividido .pill { margin-bottom: 0; }
@media (min-width: 960px) {
  .hero--dividido .hero__content { flex-direction: row; align-items: center; gap: 4rem; padding: 0 4rem; }
  .hero--dividido .hero__text { width: 54%; }
  .hero--dividido .hero__center { width: 40%; }
  .hero--dividido .phone { transform: rotate(4deg); }
}
```

### H3 · Póster

Un titular enorme centrado arriba, valor y botones debajo, y el celular que **sale por abajo**
del hero (se ve la mitad de arriba: pon ahí lo que manda en la pantalla). Sellos en las
esquinas inferiores. Expresivo, de consumo, juguetón o emocional. Mismo HTML que H2 con
`class="hero hero--poster" data-variante="hero-poster"`.

```css
.hero--poster { align-items: flex-start; padding-bottom: 0; }
.hero--poster .hero__content { gap: 1.75rem; padding-top: 2rem; }
.hero--poster .hero__title--big { font-size: clamp(3rem, 8.5vw, 8rem); line-height: .95; margin-bottom: .25em; max-width: 15ch; margin: 0 auto; }
.hero--poster .hero__value { font-style: normal; max-width: 36rem; margin: 0 auto; font-size: clamp(1.05rem, 1.5vw, 1.25rem); }
.hero--poster .hero__ctas--row { justify-content: center; }
.hero--poster .hero__center {
  height: clamp(15rem, 40svh, 28rem); overflow: hidden; align-items: flex-start;
  -webkit-mask-image: linear-gradient(#000 75%, transparent); mask-image: linear-gradient(#000 75%, transparent);
}
.hero--poster .phone { --w: min(24rem, 72vw); transform: none; }
@media (min-width: 960px) {
  .hero--poster .hero__content { flex-direction: column; justify-content: flex-start; text-align: center; min-height: 0; }
  .hero--poster .hero__center { width: 100%; }
  .hero--poster .seals { position: absolute; bottom: 2.5rem; left: 3rem; right: 3rem; justify-content: space-between; }
  .hero--poster .seals i { display: none; }
}
```

### H4 · Nombre a sangre

El nombre de la marca ocupa todo el ancho al pie del hero, como un letrero; el texto queda
arriba a la izquierda y el celular arriba del nombre, a la derecha, encimado. Industrial,
deportivo, de marca fuerte. Mismo HTML que H2, más el nombre al final de `hero__content`
(`--letras` = número de letras del nombre, para que quepa en una línea; `--ancho-letra` es el
ancho medio de una letra en `em`: .62 sirve para grotescas normales, sube a .8–.95 con fuentes
anchas o en mayúsculas, como T4 a 125 %, y revisa a 1440 y 375 px que no se corte):

```html
  <p class="hero__giant" aria-hidden="true" style="--letras: 6">ferrum</p>
```

`class="hero hero--sangre" data-variante="hero-sangre"`.

```css
.hero--sangre { align-items: stretch; padding: 8rem 0 0; }
.hero--sangre .hero__content { display: grid; justify-items: start; text-align: left; gap: 2rem; max-width: none; }
.hero--sangre .hero__text { display: flex; flex-direction: column; align-items: flex-start; gap: 1.25rem; }
.hero--sangre .hero__value { font-style: normal; max-width: 30rem; }
.hero--sangre .pill { margin-bottom: 0; }
.hero--sangre .hero__center { justify-content: flex-start; }
.hero--sangre .hero__giant {
  font-family: var(--font-display); font-weight: var(--w-display); text-transform: var(--case-display);
  letter-spacing: -.05em; line-height: .78; white-space: nowrap;
  font-size: calc(94vw / (var(--letras, 6) * var(--ancho-letra, .62))); margin: 0 0 -.04em -.05em;
}
@media (min-width: 960px) {
  .hero--sangre .hero__content { grid-template-columns: 1fr auto; grid-template-rows: 1fr auto; min-height: calc(100svh - 7rem); padding: 0 3rem; }
  .hero--sangre .hero__text { grid-area: 1 / 1; align-self: center; max-width: 36rem; }
  .hero--sangre .hero__center { grid-area: 1 / 2 / 3 / 3; align-self: end; width: auto; position: relative; z-index: 2; margin-bottom: 2.5vw; }
  .hero--sangre .phone { --w: min(22rem, 26vw, calc((100svh - 9rem) * 9 / 16)); transform: rotate(-3deg); }
  .hero--sangre .hero__giant { grid-area: 2 / 1 / 3 / 3; align-self: end; }
}
```

## 5. Bento del ecosistema

Los 3 pilares. `main.js` anima `#ecosistema [data-assemble] > *` (cada pieza llega desde un
lado distinto), así que cualquier variante se anima igual. El `data-variante` va en el mismo
`div` que `data-assemble`.

### B1 · 7/5/12 con números fantasma (la de la plantilla)

`<div class="bento" data-assemble data-variante="bento-7-5-12">`. Sin CSS extra.

### B2 · Columnas editoriales

Tres columnas iguales sin caja: una línea arriba, el número grande del color de acento,
título y texto. Mucho aire. Sobrio, editorial, finanzas, salud, legal.

```html
<div class="bento bento--columnas" data-assemble data-variante="bento-columnas">
  <article class="card">
    <span class="col__num" aria-hidden="true">01</span>
    <h3 class="h3" data-es="…" data-en="…">…</h3>
    <p class="muted" data-es="…" data-en="…">…</p>
  </article>
  <!-- 02, 03 igual -->
</div>
```

```css
.bento--columnas { gap: 3rem; }
@media (min-width: 768px) { .bento--columnas { grid-template-columns: repeat(3, 1fr); gap: 3rem; } }
.bento--columnas .card { padding: 1.75rem 0 0; border-radius: 0; border-top: 2px solid rgb(var(--fg)); }
.bento--columnas .col__num {
  display: block; margin-bottom: 2.5rem; font-family: var(--font-display); font-weight: var(--w-display);
  font-size: clamp(3rem, 5vw, 4.5rem); line-height: 1; letter-spacing: var(--tracking-display); color: var(--accent);
}
.bento--columnas .icon { margin-bottom: 1.25rem; }
```

### B3 · Mosaico

Una tarjeta alta a la izquierda (el pilar principal, con su número enorme de fondo) y dos a la
derecha, una de ellas llena del color de acento. Jerarquía clara: técnico, B2B, producto.

```html
<div class="bento bento--mosaico" data-assemble data-variante="bento-mosaico">
  <article class="glass card mosaico__alto">
    <span class="mosaico__big" aria-hidden="true">01</span>
    <svg class="icon" …></svg>
    <h3 class="h3 h3--xl" data-es="…" data-en="…">…</h3>
    <p class="muted" data-es="…" data-en="…">…</p>
  </article>
  <article class="glass card mosaico__acento">…</article>
  <article class="glass card">…</article>
</div>
```

```css
.bento--mosaico { gap: 1.25rem; }
@media (min-width: 1024px) {
  .bento--mosaico { grid-template-columns: 1.2fr 1fr; }
  .mosaico__alto { grid-row: span 2; min-height: 34rem; display: flex; flex-direction: column; justify-content: flex-end; }
}
.mosaico__big {
  position: absolute; top: 1.5rem; left: 2rem; z-index: -1; font-family: var(--font-display); font-weight: var(--w-display);
  font-size: clamp(8rem, 18vw, 15rem); line-height: .8; color: rgb(var(--fg) / .1); pointer-events: none;
}
.bento .card.mosaico__acento { --fg: var(--fg-on-accent, 20 20 20); background: var(--accent); color: rgb(var(--fg)); border-color: transparent; -webkit-backdrop-filter: none; backdrop-filter: none; }
.bento .mosaico__acento .icon { color: rgb(var(--fg)); }
```

### B4 · Stickers

Tres tarjetas de colores, ligeramente giradas, con borde y sombra dura, y un icono o dibujo
grande arriba. Solo para marcas juguetonas (comida, juegos, niños, creadores). El texto encima
de cada color debe pasar AA (`--fg-on-accent`).

```html
<div class="bento bento--stickers" data-assemble data-variante="bento-stickers">
  <article class="card">
    <span class="sticker__emoji" aria-hidden="true">🥗</span>  <!-- o un SVG propio -->
    <h3 class="h3" data-es="…" data-en="…">…</h3>
    <p class="muted" data-es="…" data-en="…">…</p>
  </article>
  <!-- 2 más -->
</div>
```

```css
.bento--stickers { gap: 2rem; padding: 1rem 0 2rem; }
@media (min-width: 900px) { .bento--stickers { grid-template-columns: repeat(3, 1fr); } }
.bento--stickers > * { rotate: -2deg; }
.bento--stickers > :nth-child(2) { rotate: 1.5deg; translate: 0 1.5rem; }
.bento--stickers > :nth-child(3) { rotate: -1deg; }
.bento--stickers > :nth-child(3n+1) { --sticker: var(--accent); }
.bento--stickers > :nth-child(3n+2) { --sticker: var(--brand-soft); }
.bento--stickers > :nth-child(3n) { --sticker: var(--brand-pastel); }
.bento--stickers > .card.card { --fg: var(--fg-on-accent, 20 20 20); background: var(--sticker); color: rgb(var(--fg)); border: 2px solid rgb(var(--fg)); box-shadow: 6px 6px 0 rgb(var(--fg)); -webkit-backdrop-filter: none; backdrop-filter: none; }
.bento--stickers .icon { color: rgb(var(--fg)); }
.sticker__emoji { display: block; font-size: 3rem; line-height: 1; margin-bottom: 1.5rem; }
```

## 6. Frases fijadas (con video, siempre)

El video es obligatorio en las tres (SKILL.md §3.4) y el marcado de la plantilla no cambia:
`promo__backdrop`, `promo__frame` con el `<video data-promo-video>`, los dos canvas y
`promo__shade`. Solo cambian la clase de la sección y el CSS. `main.js` dibuja el video
recortado tipo *cover*, así que la tarjeta puede tener cualquier proporción.

### F1 · Tarjeta 16:9 (la de la plantilla)

Tarjeta centrada con el video nítido y el mismo video difuminado detrás; frases centradas
encima. `data-variante="frases-tarjeta"`.

### F2 · Pantalla completa

El video llena la sección (sin tarjeta), con un velo que oscurece la izquierda; frases grandes
alineadas a la izquierda con su número ("01 / 04"). Cinemático, emocional.
`class="promo promo--completa" data-promo data-variante="frases-completa"`. El número va
**dentro** de `data-es` / `data-en` (el cambio de idioma reescribe el `innerHTML`):

```html
<h2 class="promo__text" data-promo-step data-es='<span class="promo__num">01 / 04</span>Elige tu semana.' data-en='<span class="promo__num">01 / 04</span>Pick your week.'><span class="promo__num">01 / 04</span>Elige tu semana.</h2>
```

```css
.promo--completa .promo__backdrop { display: none; }
.anim .promo--completa .promo__stage { grid-template-columns: 100%; }
.promo--completa .promo__frame {
  inset: 0; width: 100%; height: 100%; aspect-ratio: auto; border-radius: 0; box-shadow: none;
  -webkit-mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent);
}
.promo--completa .promo__shade { background: linear-gradient(90deg, rgb(0 0 0 / .72), rgb(0 0 0 / .45) 55%, rgb(0 0 0 / .2)); }
.promo--completa .promo__text { justify-self: start; text-align: left; max-width: 13ch; padding: 0 0 0 clamp(1.5rem, 8vw, 9rem); font-size: clamp(2.6rem, 7.5vw, 6.5rem); line-height: .98; }
.promo__num { display: block; margin-bottom: 1.25rem; font-family: var(--font-body); font-size: .85rem; font-weight: 700; letter-spacing: .2em; text-transform: none; opacity: .85; }
```

### F3 · Ventana lateral

Desde 960 px, el video va en una ventana vertical 4:5 a la derecha y las frases a la
izquierda, sobre el fondo difuminado y un degradado oscuro. En celular vuelve a F1. Ordenado,
de producto, B2B. `class="promo promo--lateral" data-promo data-variante="frases-lateral"`.

```css
@media (min-width: 960px) {
  .anim .promo--lateral .promo__stage { grid-template-columns: 100%; }
  .promo--lateral .promo__frame { left: auto; right: 7vw; width: min(38vw, 32rem); aspect-ratio: 4 / 5; border-radius: var(--radius-card); }
  .promo--lateral .promo__shade { background: rgb(0 0 0 / .12); }
  .promo--lateral .promo__glow { background: linear-gradient(90deg, rgb(0 0 0 / .62) 0 42%, rgb(0 0 0 / .2) 70%, transparent); }
  .promo--lateral .promo__text { justify-self: start; text-align: left; max-width: 11ch; padding: 0 0 0 7vw; font-size: clamp(3rem, 5.5vw, 5.5rem); line-height: 1; }
}
```

Contraste: en F2 y F3 mide la frase contra el cuadro más claro del video con su velo (≥ 4.5:1),
igual que en F1.

## 7. Celular del hero

La pantalla siempre es la del producto del usuario (SKILL.md §2.2) y lleva "DATOS DE DEMO". Lo
que cambia es el aparato y su acabado. Clase en `.phone` + `data-variante`:

| Variante | Se ve como | Para |
|---|---|---|
| C1 `celular-vidrio` (plantilla) | vidrio translúcido sobre el fondo | P1 marca a sangre |
| C2 `phone--claro` · `celular-claro` | una app real en modo claro: pantalla blanca, marco negro, botón del color de marca | P3 papel, finanzas, salud, comida |
| C3 `phone--marco` · `celular-marco` | equipo oscuro con marco y cámara, botón del color de acento | P2 noche, técnico, industrial |

Orientación: la plantilla lo inclina −5°; H2 lo inclina +4°; H3 lo deja recto. Para forzarlo
recto en cualquier hero agrega `phone--recto`.

```css
.phone--claro {
  --fg: 24 24 28; color: rgb(var(--fg)); background: #fff; border: 9px solid #111; box-shadow: 0 30px 60px rgb(0 0 0 / .35);
  -webkit-backdrop-filter: none; backdrop-filter: none;
}
.phone--claro .phone__status { background: color-mix(in srgb, var(--brand) 9%, #fff); border-color: transparent; }
.phone--claro .phone__sheet { background: #F3F3F5; border-color: transparent; -webkit-backdrop-filter: none; backdrop-filter: none; }
.phone--claro .phone__dest { background: #fff; border-color: rgb(0 0 0 / .08); }
.phone--claro .phone__icon { background: #F3F3F5; border-color: transparent; }
.phone--claro .phone__btn { background: var(--brand); color: #fff; box-shadow: none; }
.phone--claro .phone__demo { background: #FFF1B8; border-color: rgb(0 0 0 / .35); }
.phone--claro .phone__ring, .phone--claro .phone__dest svg { stroke: var(--brand); color: var(--brand); }
.phone--claro .phone__level { fill: var(--brand); }
.phone--claro .phone__bar { background: rgb(0 0 0 / .25); }
.phone--marco {
  --fg: 255 255 255; color: #fff; background: #0C0D10; border: 10px solid #1E1F24; outline: 1px solid rgb(255 255 255 / .18);
  box-shadow: 0 40px 80px rgb(0 0 0 / .45); -webkit-backdrop-filter: none; backdrop-filter: none;
}
.phone--marco::before { content: ""; position: absolute; top: .55rem; left: 50%; translate: -50% 0; width: 32%; height: 1.15rem; border-radius: 1rem; background: #000; }
.phone--marco .phone__btn { background: var(--accent); color: #111; }
.phone--recto { transform: none !important; }
```

En C2 el texto del botón (blanco) va sobre `--brand`: comprueba 4.5:1.

## 8. Ritmo de secciones

| Ritmo | `--section-y` | Va con |
|---|---|---|
| compacto | 6–7rem | técnico, mucho contenido, P2 |
| estándar | 8–9rem | casi todo |
| amplio | 10–12rem | editorial, salud, lujo, P3 |

Además, elige **una** manera de encabezar secciones y úsala en toda la página:

- Etiqueta en mayúsculas arriba del titular (la de la plantilla).
- Número de sección: `<p class="eyebrow">02 — El problema</p>`.
- Sin etiqueta, titular más grande y alineado a la izquierda.
- Línea divisoria arriba de cada sección: `.section + .section::before { content: ""; position: absolute; top: 0; left: 1.25rem; right: 1.25rem; border-top: 1px solid rgb(var(--fg) / .15); }`.

Y una alineación: todo a la izquierda (sobrio, editorial), alternar izquierda/centro (la
plantilla), o todo centrado (consumo, emocional).

## 9. Tono del copy

Los textos de la plantilla ("El ecosistema …", "DESCUBRE MÁS", "La lista de espera.",
"Asóciate con nosotros") son marcadores de estructura, no copy: se reescriben siempre en el
tono de la dirección. El chequeo marca ✗ si quedan.

| Tono | Cómo suena | Hero (ejemplo) | Botones | Titular del bento | Tracción / lista |
|---|---|---|---|---|---|
| **Sobrio** | frases declarativas, cifras, cero exclamaciones, usted o impersonal | "Tu caja, conciliada cada mañana." | "Solicitar acceso" · "Ver cómo funciona" | "Tres procesos, un solo cierre." | "Acceso anticipado." |
| **Cálido** | segunda persona, verbos suaves, frases cortas, sin tecnicismos | "Un lugar para contar cómo estás." | "Quiero probarla" · "Conócela" | "Lo que Nido hace por ti." | "Guarda tu lugar." |
| **Técnico** | sustantivos concretos, especificaciones, imperativo | "Detecta la falla antes del paro." | "Agendar piloto" · "Ver especificaciones" | "Sensor, modelo y orden de trabajo." | "Plantas en piloto." |
| **Juguetón** | humor, juegos de palabras, exageración amable, emojis con medida | "Comer bien sin prender la estufa." | "Quiero mi bowl" · "¿Qué hay de comer?" | "Así de fácil se come rico." | "La fila para comer rico." |

El tono también decide las 12 palabras de la espiral y los sellos del hero. En ES y EN se
adapta (no se traduce literal).
