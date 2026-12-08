# landing-startup

**English** · [Español](#español)

Builds the complete launch page of a startup or app with the structure and effects of
[apptaylor.com](https://apptaylor.com): one page where the scroll tells the story — what it
is, the problem, how it works, who pays, who is already waiting, who builds it and how to
try it. **The look is not Taylor's**: before writing any code, Claude proposes 2–3 distinct
art directions for your brief (palette, type pairing, hero layout, bento, pinned phrases,
phone mockup, card and button shape, copy tone) and builds the one you pick, so two
landings made with this skill don't look like the same page in another color.

What stays fixed in every project: the sections and their order, the effects, the mandatory
videos, sourced data, AA contrast and the checkers. What changes every time: everything you
see (see `references/variantes.md`).

- **Live animated background** (WebGL noise shader from three tones of the chosen palette:
  brand-saturated, dark with an accent, or light paper).
- **Floating navbar** with an EN/ES toggle that switches without reloading.
- **Hero** over a looping background video (four layouts: three columns, split, poster, or
  full-width name), with a phone mockup drawn in HTML/SVG showing **your** product's main
  screen (never Taylor's map unless it's a mobility app).
- **Pinned scroll phrases** over a video (card, full-screen or side window), **pillar bento**
  (four compositions), **manifesto that you fly through**.
- **Problem figures with sources**, comparison bars, **technology rows**, **B2B section**.
- **3D word spiral**, **traction counters over a particle network**, **team**.
- **Downloads per platform** (Android APK, iOS web app, Windows .zip) with install steps,
  demo accounts and a **Data Room**.

No build step (static HTML, CSS and JS with GSAP, ScrollTrigger and Lenis from a CDN).

## What Claude will ask you

1. Product: name, what it does, for whom, current stage.
2. Brand color if any, logo, and three adjectives for how it should feel. Then it shows you
   2–3 art directions to choose from.
3. Problem figures **with sources**.
4. Real traction numbers and the date they were measured.
5. Team: names, roles, photos.
6. What can be downloaded today, and demo accounts.
7. Languages and hosting.
8. What your user sees on the app's main screen (that's what the phone mockup shows).
9. The two videos (hero and pinned phrases). They're required: if you don't have them,
   Claude gives you ready-to-paste Gemini (Veo) prompts plus the compression commands.

It never invents figures, traction, testimonials or credentials: anything missing is
shown as `[PENDIENTE]`, and download buttons without a destination are disabled with
"(coming soon)".

## Example requests

- *"Make me a landing like Taylor's for my app, it's a bilingual AI receptionist for Latino businesses."*
- *"Launch page for my startup for the accelerator application: problem, traction, team and APK download."*

## What's in the folder

| Path | Contents |
|---|---|
| `SKILL.md` | Instructions: what's fixed vs. what changes, questions, art direction step, sections, common mistakes, workflow. |
| `references/variantes.md` | Real, tested variants per section to combine: palettes, type pairs, cards, buttons, 4 heroes, 4 bentos, 3 pinned-phrase layouts, 3 phone finishes, rhythm, copy tone. |
| `references/secciones.md` | Formula and copy length for every section. |
| `references/efectos.md` | Recipes and parameters for every effect. |
| `references/datos-reales.md` | Rules for figures, traction, team and demo accounts. |
| `assets/` | Technical base (not a design to copy): `index.html`, `styles.css` (art-direction tokens at the top), `main.js`. |
| `scripts/verificar.cjs` | Playwright checker: console, overflow, **contrast on the page background**, counters, sources, videos. |
| `scripts/revisar-plantilla.cjs` | Flags a landing that kept the template's typeface, colors, copy or layout (and, with `--contra`, one that repeats another landing). |

---

## Español

Construye la página de lanzamiento completa de una startup o app con la estructura y los
efectos de [apptaylor.com](https://apptaylor.com): una sola página donde el scroll cuenta la
historia — qué es, el problema, cómo funciona, quién paga, quién ya está esperando, quién la
hace y cómo probarla. **El diseño no es el de Taylor**: antes de escribir código, Claude te
propone 2 o 3 direcciones de arte distintas para tu brief (paleta, tipografía, layout del
hero, bento, frases, celular, forma de botones y tarjetas, tono) y construye la que elijas.
La plantilla de `assets/` es una base técnica; `references/variantes.md` tiene las variantes
por sección y `scripts/revisar-plantilla.cjs` avisa si la landing se quedó con la
tipografía, los colores, los textos o la composición de la plantilla.

Sin build (HTML, CSS y JS estáticos; GSAP, ScrollTrigger y Lenis por CDN).

**Qué te va a preguntar:** producto, color de marca y tres adjetivos de personalidad (con eso
te propone las direcciones de arte), cifras del problema con fuente,
tracción real con fecha, equipo, qué se puede descargar hoy y cuentas demo, idiomas y
hosting, **qué ve tu usuario en la pantalla principal de la app** (eso dibuja en el celular
del hero; el mapa de Taylor solo para apps de movilidad) y **los dos videos**
(hero y frases fijadas). Los videos son obligatorios: si no los tienes, te da los prompts en
inglés listos para pegar en Gemini (Veo) y cómo comprimirlos. Nunca inventa cifras,
tracción ni credenciales: lo que falte sale como `[PENDIENTE]`.

**Ejemplos de pedido:**
- *"Hazme una landing como la de Taylor para mi app de recepcionista bilingüe con IA."*
- *"Página de lanzamiento de mi startup para la aceleradora: problema, tracción, equipo y descarga del APK."*

**Cómo probar la plantilla:**

```bash
cd landing-startup/assets
python3 -m http.server 8000
node ../scripts/verificar.cjs http://localhost:8000/ --out capturas
node ../scripts/revisar-plantilla.cjs .   # en la plantilla sale todo en ✗: es lo esperado
```
