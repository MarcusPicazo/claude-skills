# The inner solar system — example of `experiencia-3d-educativa`

**English** · [Español](#español)

A 3D explorer of the **Sun, Mercury, Venus, Earth and Mars** for 6th-grade students (ages 11–12),
in English, built with the [`experiencia-3d-educativa`](../../experiencia-3d-educativa/) skill.

![The inner solar system example: the model is dragged to turn it, Earth is tapped and its info panel opens with data and source, then a quiz question is answered by tapping Mercury on the model.](../../docs/demos/experiencia-3d-educativa.gif)

**Open it:** double-click `index.html` (no build, no server needed). Three.js 0.160.0 loads from a
pinned CDN, so the 3D part needs internet; without it the buttons, panels, time control and quiz
keep working.

**Learning goals** — the student will be able to:
1. Name the inner planets in order from the Sun (quiz: *tap the planet closest to the Sun*).
2. Explain why Venus is the hottest planet even though Mercury is closer (quiz: multiple choice).
3. Explain that a year is one lap around the Sun and that farther planets take longer (time
   slider; quiz: *move the slider until Earth has gone around once*).

**Sources:** NASA Planetary Fact Sheet and Sun Fact Sheet (NSSDCA), NASA Science “Facts” pages and
USGS Water Science School; each body cites its own page in its panel. Values are stable reference
data rounded for primary school. **The sources are cited but were not checked online while building
this example** (the build environment could not reach those sites).

**Decisions made by default:** grade 6 and English (from the request); 3 review questions (tap,
multiple choice, slider); planet sizes and orbit distances to scale with each other, but the bodies
drawn much bigger and the Sun not to scale (said on screen); circular orbits and example positions;
light comes from the Sun, so the lit side of each planet faces it; procedural textures with no
invented geography (Earth shows ocean and clouds only); US number format.

---

## Español

[English](#the-inner-solar-system--example-of-experiencia-3d-educativa) · **Español**

Explorador 3D del **Sol, Mercurio, Venus, la Tierra y Marte** para 6.º de primaria (11–12 años),
en inglés, hecho con la skill [`experiencia-3d-educativa`](../../experiencia-3d-educativa/).

**Cómo abrirlo:** doble clic en `index.html` (sin build ni servidor). Three.js 0.160.0 viene de un
CDN con versión fija, así que la parte 3D necesita internet; sin él siguen funcionando los
botones, los paneles, el control de tiempo y el quiz.

**Objetivos** — el alumno podrá:
1. Nombrar los planetas interiores en orden desde el Sol (quiz: *toca el planeta más cercano al Sol*).
2. Explicar por qué Venus es el planeta más caliente aunque Mercurio esté más cerca (opción múltiple).
3. Explicar que un año es una vuelta al Sol y que los planetas más lejanos tardan más (control de
   tiempo; quiz: *mueve el control hasta que la Tierra dé una vuelta*).

**Fuentes:** NASA Planetary Fact Sheet y Sun Fact Sheet (NSSDCA), páginas “Facts” de NASA Science y
USGS Water Science School; cada cuerpo cita su página en su panel. Son datos de referencia estables,
redondeados para primaria. **Las fuentes están citadas, pero no se comprobaron en línea al construir
el ejemplo** (el entorno no tenía acceso a esos sitios).

**Decisiones por defecto:** 6.º grado e inglés (del pedido); 3 preguntas de repaso (tocar, opción
múltiple y control); tamaños de los planetas y distancias de las órbitas a escala entre sí, pero los
cuerpos dibujados mucho más grandes y el Sol fuera de escala (se dice en pantalla); órbitas
circulares y posiciones de ejemplo; la luz sale del Sol, así que el lado iluminado de cada planeta lo
mira; texturas procedurales sin geografía inventada (la Tierra solo muestra océano y nubes); formato
de números de EE. UU.
