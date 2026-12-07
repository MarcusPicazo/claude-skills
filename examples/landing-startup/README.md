# Brizna — example of `landing-startup`

**English** · [Español](#español)

A startup landing page in the style of apptaylor.com for **Brizna**, a *fictional* app that
picks up a building's food scraps by cargo bike and turns them into compost for neighborhood
gardens. Built with the [`landing-startup`](../../landing-startup/) skill, following its
"fictional project or demo" rules. Every section of the template is kept: hero with a drawn
phone mockup, pinned phrases, ecosystem bento, mission statement, the problem, technology,
B2B, 3D word spiral, traction, team, downloads and Data Room. Texts in Spanish and English,
switchable without reloading.

![Scrolling through the landing page of Brizna, a fictional neighborhood compost app, over a deep green animated background: a three-column hero with “Composta sin vueltas”, a drawn phone showing the app’s main screen with demo data (“Tu cubeta” 70 % full, next bike pickup Thursday 8:00–9:00, a “Pedir recolección” button and the garden the compost goes to) and the giant “brizna” wordmark; pinned phrases about the four steps of the service over a video of sprouts growing out of compost, shown in a rounded card with the same video blurred behind it; the ecosystem bento; a mission sentence that lights up and zooms past; problem cards whose figures stay as “[PENDIENTE: cifra + fuente]”; the B2B section; a 3D spiral of compost words that stays full from start to end; generic team cards with an initial instead of a photo; and the download section with demo accounts still pending, ending on the Data Room.](../../docs/demos/landing-startup.gif)

**Open it:** double-click `index.html` (no build, no server needed). GSAP, ScrollTrigger, Lenis and
the Inter font load from pinned CDN versions, so it needs internet; without them the page still
reads complete, and the menu, language switch and download dialogs keep working.

**Fictional on purpose:** `noindex`, no canonical URL or OG image, “Proyecto ficticio de
demostración” in the footer, a generic team (roles and an initial, no names or photos of real
people). No figures, traction, testimonials or credentials were invented: the problem figures,
their sources, the traction counters with their cut-off date and the demo accounts stay as
`[PENDIENTE]`, and every download and the partner button show “(próximamente)” because nothing
exists to link to. The only live link is the Data Room’s “Código de este ejemplo”, which points to
this folder.

**Background videos:** both are in place, generated in Gemini (Veo) and kept as prompted below.
Hero: a 1920×1080, 8 s clip of a cargo bike carrying compost crates down a tree-lined street,
compressed to `video/hero.mp4` (H.264, 1920 px, no audio, 3.3 MB) and `video/hero-movil.mp4`
(1080 px, 2.0 MB, served below 768 px), with `video/hero-poster.jpg` taken at 4.5 s. Pinned
phrases (the section right below the hero, as in Taylor): a 1280×720, 10 s clip of sprouts growing
out of compost, compressed to `video/promo.mp4` (H.264, 1920 px, no audio, 2.2 MB) and
`video/promo-movil.mp4` (1080 px, 0.9 MB, served below 768 px), with `video/promo-poster.jpg` taken
at 7.5 s. The manifesto has no video, as in Taylor. White text on the phrases measures at least
6.1:1 on the brightest frame of the video. Both were compressed as in [`SKILL.md` §2.4](../../landing-startup/SKILL.md).

<details><summary>Gemini prompts for Brizna</summary>

```text
Hero background (8 s): Cinematic 8-second background video, 16:9 landscape, 1080p. A quiet
tree-lined residential street at dawn in a Latin American city, a cargo bicycle carrying green
buckets rolling slowly past, seen from far away. Camera: very slow, steady lateral tracking shot,
no cuts, no handheld shake. Lighting: soft and low-key, with gentle but clear contrast so it still
reads at 20% opacity in black and white. Color palette: deep forest green #0C4430, emerald #17694A,
muted sage and warm earthy browns. Motion is continuous and subtle; the last frame matches the first
so the clip loops seamlessly. No text, no letters, no logos, no watermarks, no UI, no recognizable
faces. Photorealistic, shallow depth of field, light film grain. No audio.
```

```text
Promo phrases video (8 s): Cinematic 8-second video, 16:9 landscape, 1080p, shown in a rounded card
behind short white phrases. Extreme close-up of dark, rich compost soil with tiny green sprouts pushing through, drops of morning dew,
a few leaves slowly settling. Camera: extremely slow push-in (dolly forward), no cuts, no shake.
Lighting: moody and dark, deep shadows and a soft glow in the center, so large white text on top
stays easy to read. Color palette: deep forest green #0C4430 and emerald #17694A with
warm brown accents, low saturation. Motion is gentle and continuous (drifting particles, slight
breeze); the last frame matches the first so it loops seamlessly. No text, no letters, no logos,
no watermarks, no UI, no people. Photorealistic, macro lens, light film grain. No audio.
```
</details>

**Checker:** `landing-startup/scripts/verificar.cjs` runs in the three modes (normal, `--reduced`,
`--nojs`) at 1440 px and 375 px, with no ✗.

**Decisions made by default:** brand green `#17694A` (white text 6.6:1, and 5.1:1 at 82 % white),
because the brighter `#2FA36B` gives only 3.2:1; shader tones `#0C4430` / `#17694A` / `#2E8F63` and
pastel `#C8F1DA`; Inter / system stack as in the template; Spanish as the default language; the
phone
mockup shows the app's main screen with demo data, marked “DATOS DE DEMO”: “Tu cubeta” 70 % full, the
next bike pickup on Thursday 8:00–9:00, a “Pedir recolección” button and the neighborhood garden the
compost goes to (“Huerto Los Fresnos (demo)”, a made-up name); the spiral uses 12 compost words
(COMPOSTA, TIERRA VIVA, COSECHA, CÁSCARA, BRIZNA, HUERTO, RAÍZ, SEMILLA, COLONIA, ABONO, BROTE,
CICLO) and the icons inherited from Taylor (shield, hexagons, globe, server, briefcase) became a
calendar, QR code, sprout, bell and bike; the comparison bar chart was removed because there is no study to back it;
the three platforms (Android, iOS web, Windows route panel) are kept to show the dialogs.

---

## Español

[English](#brizna--example-of-landing-startup) · **Español**

Landing de startup al estilo de apptaylor.com para **Brizna**, una app *ficticia* que recoge en
bicicleta de carga los residuos orgánicos de un edificio y los convierte en composta para los
huertos de la colonia. Hecha con la skill [`landing-startup`](../../landing-startup/), siguiendo
sus reglas de "proyecto ficticio o demo". Conserva todas las secciones de la plantilla: hero con
mockup de celular dibujado, frases fijadas, bento del ecosistema, manifiesto, el problema,
tecnología, B2B, espiral 3D de palabras, tracción, equipo, descargas y Data Room. Textos en
español e inglés, con cambio sin recargar.

**Cómo abrirla:** doble clic en `index.html` (sin build ni servidor). GSAP, ScrollTrigger, Lenis y la
fuente Inter vienen de CDN con versión fija, así que necesita internet; sin ellos la página se lee
completa, y el menú, el cambio de idioma y los diálogos de descarga siguen funcionando.

**Ficticia a propósito:** `noindex`, sin URL canónica ni imagen OG, "Proyecto ficticio de
demostración" en el pie y equipo genérico (roles y una inicial, sin nombres ni fotos de personas
reales). No se inventaron cifras, tracción, testimonios ni credenciales: las cifras del problema,
sus fuentes, los contadores de tracción con su fecha de corte y las cuentas demo quedan como
`[PENDIENTE]`, y todas las descargas y el botón de alianzas dicen "(próximamente)" porque no
existe nada a qué enlazar. El único enlace vivo es "Código de este ejemplo" en el Data Room, que
apunta a esta carpeta.

**Videos de fondo:** los dos ya están, generados en Gemini (Veo) con los prompts de la sección en
inglés. Hero: un clip de 1920×1080 y 8 s de una bici de carga con cajas de composta por una calle con
árboles, comprimido en `video/hero.mp4` (H.264, 1920 px, sin audio, 3.3 MB) y `video/hero-movil.mp4`
(1080 px, 2.0 MB, se usa por debajo de 768 px), con el poster `video/hero-poster.jpg` sacado del
segundo 4.5. Frases fijadas (la sección justo debajo del hero, como en Taylor): un clip de
1280×720 y 10 s de plántulas brotando de la composta, comprimido en `video/promo.mp4` (H.264,
1920 px, sin audio, 2.2 MB) y `video/promo-movil.mp4` (1080 px, 0.9 MB, se usa por debajo de
768 px), con el poster `video/promo-poster.jpg` sacado del segundo 7.5. El manifiesto no lleva
video, como en Taylor. El texto blanco de las frases da al menos 6.1:1 en el cuadro más claro. Los dos se comprimieron como dice [`SKILL.md` §2.4](../../landing-startup/SKILL.md).

**Verificador:** `landing-startup/scripts/verificar.cjs` corre en los tres modos (normal,
`--reduced`, `--nojs`) a 1440 px y 375 px, sin ninguna ✗.

**Decisiones por defecto:** verde de marca `#17694A` (texto blanco 6.6:1, y 5.1:1 con el blanco al
82 %), porque el verde más brillante `#2FA36B` solo da 3.2:1; tonos del shader `#0C4430` /
`#17694A` / `#2E8F63` y pastel `#C8F1DA`; Inter / pila del sistema como en la plantilla; español como
idioma por defecto; el celular muestra la pantalla principal de la app con datos de demo,
marcados "DATOS DE DEMO": "Tu cubeta" al 70 %, la próxima recolección en bici el jueves de 8:00 a
9:00, el botón "Pedir recolección" y el huerto de la colonia al que va la composta ("Huerto Los
Fresnos (demo)", nombre inventado); la espiral usa 12 palabras de composta y los iconos heredados
de Taylor (escudo, hexágonos, globo, servidor, maletín) pasaron a calendario, código QR, brote,
campana y bici; se quitó la
gráfica de barras comparativa porque no hay un estudio que la respalde; se conservan las tres
plataformas (Android, iOS por web y el panel de rutas para Windows) para mostrar los diálogos.
