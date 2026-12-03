# Faro Azul — example of `landing-cinematica`

**English** · [Español](#español)

A cinematic walkthrough landing page for **Faro Azul**, a *fictional* boutique hotel by the sea,
built with the [`landing-cinematica`](../../landing-cinematica/) skill (style: cinematic
walkthrough). Five stops: arrival, rooms, pool, restaurant and booking.

![Scrolling through the Faro Azul example: background frames crossfade and zoom while the text stops pass by, ending on a pinned booking stop with a form.](../../docs/demos/landing-cinematica.gif)

**Open it:** double-click `index.html` (no build, no server needed). GSAP, ScrollTrigger, Lenis and
the fonts load from pinned CDN versions, so it needs internet; without it the page still reads
complete with still images.

**Pending (marked on the page):** address, check-in time and a booking endpoint (the form runs in
demo mode: it validates and shows a message, but sends nothing). The images are code-generated
placeholders (`scripts/placeholders.py`); real material would be 5 frames
`parada-N-{1920,960}.{webp,jpg}` and, optionally, 4 chained clips `clip-N-{1920,960}.mp4`.

**Decisions made by default:** walkthrough style, short tour (stops only, the last one pinned for
booking); sand / graphite palette with a warm accent (`#e3a26f`, button text 6.8:1) and sea blue for
the placeholders; Fraunces + Manrope; no video (frames crossfade and zoom); `noindex` and no
canonical URL or OG image because it is a demo.

---

## Español

[English](#faro-azul--example-of-landing-cinematica) · **Español**

Landing de recorrido cinematográfico para **Faro Azul**, un hotel boutique *ficticio* frente al
mar, hecha con la skill [`landing-cinematica`](../../landing-cinematica/) (estilo recorrido). Cinco
paradas: llegada, habitaciones, alberca, restaurante y reserva. Textos en inglés.

**Cómo abrirla:** doble clic en `index.html` (sin build ni servidor). GSAP, ScrollTrigger, Lenis y
las fuentes vienen de CDN con versión fija, así que necesita internet; sin él la página se lee
completa con imágenes fijas.

**Pendientes (marcados en la página):** dirección, hora de check-in y el destino del formulario de
reserva (modo demo: valida y muestra un mensaje, pero no envía nada). Las imágenes son
placeholders generados por código (`scripts/placeholders.py`); el material real serían 5
fotogramas `parada-N-{1920,960}.{webp,jpg}` y, opcionalmente, 4 clips encadenados
`clip-N-{1920,960}.mp4`.

**Decisiones por defecto:** estilo recorrido, recorrido corto (solo paradas, la última fijada para
reservar); paleta arena / grafito con acento cálido (`#e3a26f`, texto del botón 6.8:1) y azul mar
en los placeholders; Fraunces + Manrope; sin video (los fotogramas se funden y se acercan);
`noindex` y sin URL canónica ni imagen OG por ser demo.
