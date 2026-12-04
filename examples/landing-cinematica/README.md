# Faro Azul — example of `landing-cinematica`

**English** · [Español](#español)

A cinematic walkthrough landing page for **Faro Azul**, a *fictional* boutique hotel by the sea,
built with the [`landing-cinematica`](../../landing-cinematica/) skill (style: cinematic
walkthrough). Five stops: arrival, rooms, pool, restaurant and booking.

![Scrolling through the cinematic landing page of Faro Azul, a fictional seaside boutique hotel: full-screen photos crossfade with a slow zoom while short serif headlines pass by (Where the coast slows down, Wake to the tide, Water to the horizon, Dinner by candlelight), and it closes on a darkened aerial view at dusk where “Stay for the light” lights up word by word above the booking form.](../../docs/demos/landing-cinematica.gif)

**Open it:** double-click `index.html` (no build, no server needed). GSAP, ScrollTrigger, Lenis and
the fonts load from pinned CDN versions, so it needs internet; without it the page still reads
complete with still images.

**Images:** five photographs of the fictional hotel (sources in
[`docs/fuentes/faro-azul/`](../../docs/fuentes/faro-azul/)), cropped to 16:9 and exported as
`assets/img/parada-N-{1920,960}.{webp,jpg}` (webp ≤ 214 KB at 1920 px and ≤ 78 KB at 960 px). The first
frame is preloaded; the rest load lazily with low priority.

**Not included:** the booking form runs in demo mode (it validates and answers, but sends nothing);
connect `data-endpoint` to a real backend. No address, prices or check-in times are shown, because
the hotel is fictional.

**Decisions made by default:** walkthrough style, short tour (stops only, the last one pinned for
booking); dark cinematic treatment over the photos (night-ink veils, ivory text, brass accent
`#d6a46a`, button text 8.4:1); Fraunces Light + Manrope; no video: each frame crossfades in and zooms
slowly with the scroll, and the booking stop darkens the scene and lights its headline word by word;
`noindex` and no canonical URL or OG image because it is a demo.

---

## Español

[English](#faro-azul--example-of-landing-cinematica) · **Español**

Landing de recorrido cinematográfico para **Faro Azul**, un hotel boutique *ficticio* frente al
mar, hecha con la skill [`landing-cinematica`](../../landing-cinematica/) (estilo recorrido). Cinco
paradas: llegada, habitaciones, alberca, restaurante y reserva. Textos en inglés.

**Cómo abrirla:** doble clic en `index.html` (sin build ni servidor). GSAP, ScrollTrigger, Lenis y
las fuentes vienen de CDN con versión fija, así que necesita internet; sin él la página se lee
completa con imágenes fijas.

**Imágenes:** cinco fotografías del hotel ficticio (fuentes en
[`docs/fuentes/faro-azul/`](../../docs/fuentes/faro-azul/)), recortadas a 16:9 y exportadas como
`assets/img/parada-N-{1920,960}.{webp,jpg}` (webp ≤ 214 KB a 1920 px y ≤ 78 KB a 960 px). El primer
fotograma se precarga; el resto carga en diferido y con prioridad baja.

**No incluido:** el formulario de reserva funciona en modo demo (valida y responde, pero no envía
nada); conecta `data-endpoint` a un backend real. No se muestran dirección, precios ni horarios
porque el hotel es ficticio.

**Decisiones por defecto:** estilo recorrido, recorrido corto (solo paradas, la última fijada para
reservar); tratamiento oscuro cinematográfico sobre las fotos (velos color tinta, texto marfil, acento
latón `#d6a46a`, texto del botón 8.4:1); Fraunces Light + Manrope; sin video: cada fotograma entra con
un fundido y un acercamiento lento ligado al scroll, y la parada de reserva oscurece la escena y
enciende su titular palabra por palabra; `noindex` y sin URL canónica ni imagen OG por ser demo.
