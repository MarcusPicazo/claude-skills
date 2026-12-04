# Brizna — example of `landing-startup`

**English** · [Español](#español)

A startup landing page in the style of apptaylor.com for **Brizna**, a *fictional* app that
picks up a building's food scraps by cargo bike and turns them into compost for neighborhood
gardens. Built with the [`landing-startup`](../../landing-startup/) skill, following its
"fictional project or demo" rules. Every section of the template is kept: hero with a drawn
phone mockup, pinned phrases, ecosystem bento, mission statement, the problem, technology,
B2B, 3D word spiral, traction, team, downloads and Data Room. Texts in Spanish and English,
switchable without reloading.

![Scrolling through the landing page of Brizna, a fictional neighborhood compost app, over a deep green animated background: a three-column hero with “Composta sin vueltas”, a drawn phone mockup tracing a cargo bike’s route and the giant “brizna” wordmark; pinned phrases about the four steps of the service; the ecosystem bento; a mission sentence that lights up and zooms past; problem cards whose figures stay as “[PENDIENTE: cifra + fuente]”; the B2B section; a 3D spiral of words; generic team cards with an initial instead of a photo; and the download section with demo accounts still pending, ending on the Data Room.](../../docs/demos/landing-startup.gif)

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

**Checker:** `landing-startup/scripts/verificar.cjs` passes with no ✗ in the three modes (normal,
`--reduced`, `--nojs`) at 1440 px and 375 px.

**Decisions made by default:** brand green `#17694A` (white text 6.6:1, and 5.1:1 at 82 % white),
because the brighter `#2FA36B` gives only 3.2:1; shader tones `#0C4430` / `#17694A` / `#2E8F63` and
pastel `#C8F1DA`; Inter / system stack as in the template; Spanish as the default language; no
hero or promo video; the phone mockup shows the pickup screen (route, 8 min ETA, “¿Cuándo pasamos
por tu composta?”); the comparison bar chart was removed because there is no study to back it;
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

**Verificador:** `landing-startup/scripts/verificar.cjs` pasa sin ✗ en los tres modos (normal,
`--reduced`, `--nojs`) a 1440 px y 375 px.

**Decisiones por defecto:** verde de marca `#17694A` (texto blanco 6.6:1, y 5.1:1 con el blanco al
82 %), porque el verde más brillante `#2FA36B` solo da 3.2:1; tonos del shader `#0C4430` /
`#17694A` / `#2E8F63` y pastel `#C8F1DA`; Inter / pila del sistema como en la plantilla; español como
idioma por defecto; sin video en el hero ni en las frases; el mockup del celular muestra la
pantalla de recolección (ruta, llegada en 8 min, "¿Cuándo pasamos por tu composta?"); se quitó la
gráfica de barras comparativa porque no hay un estudio que la respalde; se conservan las tres
plataformas (Android, iOS por web y el panel de rutas para Windows) para mostrar los diálogos.
