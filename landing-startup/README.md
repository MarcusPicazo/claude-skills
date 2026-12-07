# landing-startup

**English** · [Español](#español)

Builds the complete launch page of a startup or app in the style of
[apptaylor.com](https://apptaylor.com): one page where the scroll tells the story — what it
is, the problem, how it works, who pays, who is already waiting, who builds it and how to
try it.

- **Live brand-colored background** (WebGL noise shader from three tones of your color).
- **Floating pill navbar** that turns into glass, with an EN/ES toggle that switches without reloading.
- **Three-column hero** over a looping background video: claim, a phone mockup drawn in HTML/SVG
  showing **your** product's main screen (never Taylor's map unless it's a mobility app), giant wordmark.
- **Pinned scroll phrases** over a video (a rounded 16:9 card with the same video blurred behind
  it, as in Taylor), **bento cards with ghost numbers**, **manifesto that you fly through**.
- **Problem figures with sources**, comparison bars, **technology rows**, **B2B section**.
- **3D word spiral**, **traction counters over a particle network**, **team**.
- **Downloads per platform** (Android APK, iOS web app, Windows .zip) with install steps,
  demo accounts and a **Data Room**.

No build step (static HTML, CSS and JS with GSAP, ScrollTrigger and Lenis from a CDN).

## What Claude will ask you

1. Product: name, what it does, for whom, current stage.
2. Brand color (hex) and logo.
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
| `SKILL.md` | Instructions: questions, sections, visual identity, common mistakes, workflow. |
| `references/secciones.md` | Formula and copy length for every section. |
| `references/efectos.md` | Recipes and parameters for every effect. |
| `references/datos-reales.md` | Rules for figures, traction, team and demo accounts. |
| `assets/` | Template: `index.html`, `styles.css`, `main.js`. |
| `scripts/verificar.cjs` | Playwright checker: console, overflow, **contrast on the brand color**, counters, sources. |

---

## Español

Construye la página de lanzamiento completa de una startup o app al estilo de
[apptaylor.com](https://apptaylor.com): una sola página donde el scroll cuenta la historia
— qué es, el problema, cómo funciona, quién paga, quién ya está esperando, quién la hace y
cómo probarla.

Sin build (HTML, CSS y JS estáticos; GSAP, ScrollTrigger y Lenis por CDN).

**Qué te va a preguntar:** producto, color de marca, cifras del problema con fuente,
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
```
