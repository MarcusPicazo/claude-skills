# Secciones: qué va en cada una

Fórmula de cada bloque: **qué información lleva y cuánto mide**. Eso es fijo. Cómo se ve
(layout, tipografía, color, forma) sale de la dirección de arte y de `references/variantes.md`,
y cómo suena, del tono elegido (`variantes.md` §9).

Los ejemplos entre comillas son de Taylor (apptaylor.com) o de la plantilla y sirven para
entender la forma. **No los copies**: "El ecosistema [Producto].", "La lista de espera.",
"Tecnología extrema.", "DESCUBRE MÁS", "Asóciate con nosotros" se reescriben siempre en el
tono del proyecto (`scripts/revisar-plantilla.cjs` marca ✗ si quedan).

Reglas para todos los textos:
- Titulares de sección: 2–6 palabras que dicen algo ("El problema." no; "El costo oculto de
  la inseguridad." sí). Terminar en punto es un recurso del tono sobrio y del de Taylor, no
  una regla: el tono juguetón puede preguntar o exclamar.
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

Contenido fijo: etiqueta, `<h1>` con el claim, frase de valor, 2 botones, 2 sellos, el
celular con la pantalla del producto y el video de fondo. La composición cambia por proyecto
(`variantes.md` §4: tres columnas, dividido, póster o nombre a sangre). Lo que sigue describe
la de tres columnas (H1), que es la de la plantilla.

Tres columnas en escritorio (25 % / 50 % / 25 %); en móvil se apila: mockup, wordmark,
CTA, sellos. La columna izquierda se oculta en móvil, así que **el `<h1>` no puede vivir
solo ahí**: la plantilla pone el claim en el `<h1>` de la columna derecha junto al
wordmark en escritorio y móvil; la izquierda lleva la etiqueta y la frase de valor.

- **Izquierda**: píldora ("Tecnología de punta"), claim en 2 líneas ("MOVILIDAD / SEGURA"),
  frase de valor en itálica ≤ 25 palabras.
- **Fondo**: video propio a sangre completa (`video/hero.mp4` + poster), tenue y en gris
  como en Taylor (SKILL.md §3.4).
- **Centro — mockup del celular** (HTML + SVG, inclinado −5° que se endereza en hover;
  su ancho también se limita por el alto de la pantalla para que quepa entero en laptops de 720 px).
  Muestra **la pantalla principal del producto del usuario**: lo que ve al abrir la app
  (pregúntaselo). La plantilla trae una estructura genérica que se adapta:
  - Arriba: saludo con contexto ("Hola, depto. 4B") y un icono en círculo de vidrio
    (avisos, perfil).
  - Chip **"DATOS DE DEMO"**: todo lo del celular es ilustrativo y así se marca.
  - Tarjeta de estado: un visual dibujado (anillo, cubeta, barra, gráfica pequeña) + la
    etiqueta y el valor que más le importan al usuario.
  - Hoja de vidrio abajo: "lo que sigue" (fecha, hora, detalle), **el botón principal** y
    un renglón de contexto (a dónde va, quién lo atiende).
  - Siempre dibujado, nunca una captura borrosa; `aria-hidden="true"` + descripción en
    `.sr-only` que diga que son datos de demostración.

  **Qué poner según el tipo de producto** (los valores son estados de demo, no cifras del
  negocio):

  | Tipo | Dato que manda (tarjeta) | Lo que sigue (hoja) | Botón principal |
  |---|---|---|---|
  | **Movilidad** (transporte, viajes) | El mapa de Taylor: retícula y curvas al 25 %, ruta punteada con el tramo recorrido, el vehículo con un pulso, burbuja "2 min" | "¿A dónde vamos?" + buscador + 2 accesos (Casa, Trabajo) | Pedir viaje |
  | **Logística** (envíos, paquetería) | Envío en curso: barra de 4 etapas (recibido → en ruta → en reparto → entregado) y guía `#DEMO-0042` | Llega hoy entre 14:00 y 16:00 · repartidor asignado | Rastrear envío |
  | **Salud** (citas, medicamentos) | Anillo de tomas de la semana (5/7) | Próxima toma: 20:00 · nombre genérico del medicamento · o próxima cita con especialidad | Confirmar toma |
  | **Educación** | Progreso del curso (anillo 40 %) + racha de días | Lección del día: título y duración (12 min) | Continuar |
  | **Finanzas** | Saldo disponible (demo) + barra de gasto del mes contra presupuesto | Últimos 3 movimientos o próximo pago | Transferir / Pagar |
  | **Sustentabilidad** (reciclaje, composta, energía) | Nivel de la cubeta o del contenedor, o consumo de hoy | Próxima recolección (día, hora, cómo llega) + a dónde va lo recolectado | Pedir recolección |
  | **Comida** (pedidos, restaurantes) | Pedido en preparación: etapas (recibido → cocinando → en camino) + tiempo estimado | Platillo y restaurante, repartidor | Ver pedido |
  | **B2B / SaaS** (tableros) | 1 cifra grande + 3 barras de la semana | 3 pendientes o alertas | Abrir reporte |

  El mapa con ruta **solo** va en productos de movilidad. En cualquier otro, delata que la
  página se copió de Taylor.
- **Derecha**: wordmark gigante (`clamp(4.5rem, 9vw, 7rem)`), CTA principal ("Descarga la
  app" → `#descarga`) y secundario ("Descubre más" → siguiente sección), y 2 sellos en
  mayúsculas separados por un punto ("C5 Integrado · 100 % Verificado"). Los sellos son
  afirmaciones: deben ser ciertas hoy.

## Frases fijadas (promo)

Sección de 400 vh con escenario sticky. 3–4 frases de 2–4 palabras que narran el uso:
"Pide tu viaje." → "Fácil y rápido." → "Tu Taylor ha llegado." → "Conductoras de confianza."
Cada frase ocupa un tramo igual y entra/sale con un fundido del 18 % del tramo.

Detrás, **siempre**, un video propio (`video/promo.mp4` + `video/promo-poster.jpg`;
opcional `video/promo-movil.mp4` para menos de 768 px). Va como en Taylor: una tarjeta 16:9
al centro con el video nítido y, llenando la sección, el mismo cuadro difuminado y
oscurecido, con un degradado del color de marca arriba y abajo. Una imagen lenta y emocional
de lo que hace el producto, sin texto ni logos. Las frases van encima, en blanco, y deben
pasar 4.5:1 sobre el peor cuadro (la tarjeta lleva un velo radial). Si no hay video, el
prompt para generarlo está en SKILL.md §3.4.

## Ecosistema

Titular propio (no "El ecosistema [Producto].": eso es de Taylor) + una frase. Tres pilares,
cada uno con icono, número, título y texto. La composición sale de `variantes.md` §5: 7/5/12
con números fantasma (la de la plantilla), columnas editoriales, mosaico o stickers. Los 3 pilares responden
"¿por qué esto es distinto?" — en Taylor: Estándar universal, Trazabilidad total,
Impacto social.

## Manifiesto

Una frase de 15–25 palabras que podría ir en una pared. Se parte en letras, se ilumina con
el scroll y luego la cámara la atraviesa (zoom ×60). "No construimos una aplicación más.
Diseñamos un ecosistema de seguridad absoluto, donde cada trayecto es un manifiesto de
libertad."

Va sobre el fondo vivo (el shader de la marca), **sin video**, como en Taylor. El video va
en las frases fijadas.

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

12 palabras en mayúsculas por idioma, del mundo del producto (en Taylor: SEGURIDAD,
CONFIANZA, LIBERTAD… porque es movilidad segura; en una app de composta: COMPOSTA, HUERTO,
SEMILLA…), con el nombre del producto entre ellas. Se repiten en orden, alternando relleno
y contorno. Decorativa: `aria-hidden`. Palabras cortas (≤ 12 letras) para que no se corten
a 375 px.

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
