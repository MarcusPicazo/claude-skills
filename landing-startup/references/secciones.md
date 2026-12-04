# Secciones: qué va en cada una

Fórmula de cada bloque de la plantilla, con longitudes y el ejemplo de Taylor
(apptaylor.com) como referencia de tono. Los ejemplos sirven para entender la forma; no
los copies a otro producto.

Reglas para todos los textos:
- Titulares de sección: 2–6 palabras, terminan en punto. ("El problema." no; "El costo
  oculto de la inseguridad." sí: dice algo.)
- Etiqueta (eyebrow) arriba del titular: 1–3 palabras en MAYÚSCULAS.
- Párrafo de entrada: ≤ 35 palabras.
- Tarjeta: título ≤ 4 palabras + texto ≤ 30 palabras.
- Mismo significado en ES y EN; no traduzcas literal los juegos de palabras.

## Nav

- Logo (SVG en línea o el nombre en texto, 800, `tracking-tighter`, minúsculas).
- 4–6 anclas a las secciones que quedaron. Nombres de 1–2 palabras.
- Cápsula de idioma `EN | ES` (botones reales con `aria-pressed`).
- CTA blanco: "Descargar app" (o "Unirme" si no hay app).
- Al pasar 50 px de scroll la píldora toma vidrio (`.nav--floating`).

## Hero

Tres columnas en escritorio (25 % / 50 % / 25 %); en móvil se apila: mockup, wordmark,
CTA, sellos. La columna izquierda se oculta en móvil, así que **el `<h1>` no puede vivir
solo ahí**: la plantilla pone el claim en el `<h1>` de la columna derecha junto al
wordmark en escritorio y móvil; la izquierda lleva la etiqueta y la frase de valor.

- **Izquierda**: píldora ("Tecnología de punta"), claim en 2 líneas ("MOVILIDAD / SEGURA"),
  frase de valor en itálica ≤ 25 palabras.
- **Centro — mockup del celular** (HTML + SVG, inclinado −5° que se endereza en hover):
  - Fondo: retícula y 2–3 curvas finas al 25 % (un "mapa" abstracto).
  - Una ruta: trazo punteado blanco + tramo recorrido en el color de marca con brillo.
  - Un objeto del producto (en Taylor, el auto visto desde arriba) con un pulso.
  - Una burbuja de dato ("2 min") sobre el destino.
  - Arriba: avatar y escudo en círculos de vidrio.
  - Abajo: *bottom sheet* de vidrio con la pregunta principal de la app ("¿A dónde vamos,
    Taylor?"), un campo de búsqueda con punto del color de marca y 2 accesos rápidos.
  - Cámbialo por la pantalla principal de **tu** app: un dashboard (3 barras + 1 cifra),
    un chat (3 burbujas), una lista (3 pendientes). Siempre dibujado, nunca una captura
    borrosa, y con `aria-hidden="true"` + una descripción en `.sr-only`.
- **Derecha**: wordmark gigante (`clamp(4.5rem, 9vw, 7rem)`), CTA principal ("Descarga la
  app" → `#descarga`) y secundario ("Descubre más" → siguiente sección), y 2 sellos en
  mayúsculas separados por un punto ("C5 Integrado · 100 % Verificado"). Los sellos son
  afirmaciones: deben ser ciertas hoy.

## Frases fijadas (promo)

Sección de 400 vh con escenario sticky. 3–4 frases de 2–4 palabras que narran el uso:
"Pide tu viaje." → "Fácil y rápido." → "Tu Taylor ha llegado." → "Conductoras de confianza."
Cada frase ocupa un tramo igual y entra/sale con un fundido del 18 % del tramo.

Opcional: un video del producto (un solo archivo con los clips unidos, GOP corto `-g 6`,
720p, sin audio) que avanza con el scroll en el `<video data-promo-video>`. Sin video, las
frases van sobre el fondo con un mockup grande o solo tipografía.

## Ecosistema

Titular "El Ecosistema [Producto]." + una frase. Bento de 3 tarjetas: 7 + 5 columnas y una
de 12 horizontal (icono a la izquierda, línea divisoria, texto). Cada tarjeta: icono de
trazo 1.5 en el tono pastel, número fantasma, título y texto. Los 3 pilares responden
"¿por qué esto es distinto?" — en Taylor: Estándar universal, Trazabilidad total,
Impacto social.

## Manifiesto

Una frase de 15–25 palabras que podría ir en una pared. Se parte en letras, se ilumina con
el scroll y luego la cámara la atraviesa (zoom ×60). "No construimos una aplicación más.
Diseñamos un ecosistema de seguridad absoluto, donde cada trayecto es un manifiesto de
libertad."

## El problema

- Etiqueta "EL PROBLEMA", titular con la última palabra en degradado blanco → 40 %.
- Párrafo: a quién le duele y qué les cuesta.
- Bento de cifras: una dominante (8 col, cifra enorme tipo "9 /10"), una secundaria
  (4 col, "58 %") y una horizontal (12 col, "30 %" + texto a la derecha). Cada una:
  etiqueta, cifra, frase de impacto, explicación y **fuente** (`.source`).
- Tarjeta "Por qué el modelo actual falló": argumento a la izquierda + barras a la derecha
  + píldora con punto verde con la tesis en una línea.
- Barras: 3–5 opciones comparadas en **una** métrica con fuente. La de tu producto en
  blanco sólido, las demás en blanco 10–40 %. Si no hay estudio, quita las barras y deja
  el argumento.

## Tecnología

Titular corto ("Tecnología extrema."). 3 filas separadas por líneas: número `01` tenue,
icono, título (≤ 3 palabras), descripción de una línea con el **cómo**, no el adjetivo
("Matching facial en tiempo real ligado a identificaciones oficiales antes de que inicie
cualquier viaje.").

## Organizaciones (B2B)

Centrado. Etiqueta "PARA ORGANIZACIONES", titular que habla al comprador ("Protege a las
personas que dependen de ti."), párrafo con quiénes son (escuelas, empresas, negocios) y
para qué momento. 3 tarjetas de caso de uso. Botón "Asóciate con nosotros" a un
`mailto:` con asunto prellenado (o a un formulario/Calendly).

## Espiral 3D

10–12 palabras de marca en mayúsculas por idioma (SEGURIDAD, CONFIANZA, LIBERTAD…),
repetidas hasta 35 elementos, alternando relleno y contorno. Decorativa: `aria-hidden`.

## Tracción

- Etiqueta "TRACCIÓN TEMPRANA", titular ("La lista de espera."), frase.
- Píldora con punto verde y **la fecha**: "La campaña arrancó el 15 de junio de 2026 —
  para el 17 de julio ya se había conseguido esto."
- 4 contadores: número real en el HTML (`data-count-to="50"`, texto `+50`), etiqueta en
  mayúsculas y una línea que explica qué cuenta exactamente (¿registradas? ¿verificadas?
  ¿con carta de intención?).
- Fondo: red de partículas en 4 cúmulos (uno por contador) del tono pastel.

## Equipo

- Titular ("The Core Three.") + frase.
- Fundadores en 3 tarjetas; la del centro (CEO o quien presenta) más grande (`scale 1.1`),
  con el rol en el color pastel. Foto 4:5, `object-position: top`, radio 1.5rem.
- Resto del equipo debajo, más chico, fotos ligeramente giradas (−2°, 2°, −1°).
- Bio: qué hace en el proyecto + un hecho verificable de su trayectoria. Sin superlativos.

## Descarga

- Etiqueta, titular ("Descarga la app."), frase honesta del estado ("Aún no está en las
  tiendas. Android se instala directo; iOS usa la versión web por ahora.").
- Botones por plataforma (Android blanco sólido; los demás vidrio) que abren un
  `<dialog>` con: letra fantasma de fondo, plataforma en etiqueta, título, explicación,
  **pasos numerados** (incluye el aviso que verá el usuario: Play Protect, SmartScreen),
  nota en recuadro y botón de descarga.
- "Pruébala ahora": 1–2 tarjetas con cuentas demo (correo/contraseña o código en fuente
  mono), una cuadrícula "Qué puedes probar" (4 mosaicos con icono, título y una línea) y
  una nota de permisos y de qué está simulado.

## Pie / Data Room

Titular "Data Room" y botones píldora a: documentos de investigación, repositorios
públicos, pitch deck, caso de estudio. Solo lo que exista. Abajo: © año y razón social.
