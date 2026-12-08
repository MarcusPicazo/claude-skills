#!/usr/bin/env node
/* ¿La landing sigue pareciéndose a la plantilla? (SKILL.md §6, paso 7)
   La plantilla de assets/ es una BASE TÉCNICA: cada proyecto debe cambiarle tipografía, color,
   composición y textos según la dirección de arte elegida. Este chequeo lee los archivos del
   proyecto (sin navegador ni dependencias) y avisa de lo que se quedó igual:

     ✗ tipografía de la plantilla (--font-display / --font-body sin cambiar, o solo Inter/sistema);
     ✗ colores de la plantilla (--brand, --bg… con sus valores por defecto, o el rosa #B80D49 / #FF3E81);
     ✗ textos de la plantilla (titulares y botones tal cual: "El ecosistema …", "DESCUBRE MÁS",
       "La lista de espera.", "Asóciate con nosotros"…) y marcadores [ … ] sin llenar;
     ✗ composición idéntica (hero, bento y frases con las variantes por defecto a la vez);
     · avisos: cada decisión que sigue igual a la plantilla (celular, tarjetas, botones, radios).

   Con --contra compara con otras landings hechas con la skill y avisa si se repiten decisiones
   (misma tipografía, mismo fondo, mismas variantes): útil para que dos proyectos no salgan iguales.

   Uso:
     node revisar-plantilla.cjs <carpeta-del-proyecto> [--contra <otra-carpeta> ...]
   Sale con 1 si hay algún ✗. */
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const contra = [];
let dir = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--contra') { contra.push(args[++i]); continue; }
  if (!dir) dir = args[i];
}
if (!dir) { console.error('Falta la carpeta. Ej.: node revisar-plantilla.cjs mi-landing/'); process.exit(2); }

const PLANTILLA = path.join(__dirname, '..', 'assets');

// --- Lectura -----------------------------------------------------------------------------
const leer = (d) => {
  const html = fs.readFileSync(path.join(d, 'index.html'), 'utf8');
  // Todas las hojas locales que enlaza el HTML (o styles.css si no enlaza ninguna).
  const hojas = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]).filter((h) => !/^https?:|^\/\//.test(h));
  const css = (hojas.length ? hojas : ['styles.css'])
    .map((h) => { try { return fs.readFileSync(path.join(d, h), 'utf8'); } catch { return ''; } }).join('\n');
  const fuentes = [...html.matchAll(/fonts\.googleapis\.com\/css2\?([^"']+)/g)].map((m) => decodeURIComponent(m[1]))
    .flatMap((q) => [...q.matchAll(/family=([^:&]+)/g)].map((f) => f[1].replace(/\+/g, ' ')));
  return { d, html, css, fuentes };
};
const sinComentarios = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
const token = (css, name) => {
  const m = sinComentarios(css).match(new RegExp(`${name}\\s*:\\s*([^;]+);`));
  return m ? m[1].trim().replace(/\s+/g, ' ') : null;
};
const norm = (s) => (s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const variante = (html, re) => (html.match(re) || [])[1] || null;
// Modo de paleta según la luminancia de --bg: dos fondos crema distintos siguen siendo "papel claro".
const modoPaleta = (v) => {
  const m = (v || '').trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const [r, g, b] = [0, 2, 4].map((i) => lin(parseInt(m[1].slice(i, i + 2), 16)));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return L > 0.6 ? 'paleta clara' : L < 0.02 ? 'paleta oscura' : 'marca a sangre';
};
// Si el HTML no anota data-variante (landings hechas antes de las variantes), se deduce de las clases.
const deducir = (html, re, siNo) => (re.test(html) ? siNo : null);
const decisiones = (p) => ({
  tipografia: norm(token(p.css, '--font-display') || token(p.css, '--font')),
  cuerpo: norm(token(p.css, '--font-body') || token(p.css, '--font')),
  fondo: norm(token(p.css, '--bg')),
  paleta: modoPaleta(token(p.css, '--bg')),
  marca: norm(token(p.css, '--brand')),
  hero: variante(p.html, /data-variante="(hero-[^"]+)"/) || deducir(p.html, /class="hero__left"[\s\S]*class="hero__right"/, 'hero-tres-columnas'),
  bento: variante(p.html, /data-variante="(bento-[^"]+)"/) || deducir(p.html, /id="ecosistema"[\s\S]*?span-7[\s\S]*?span-5[\s\S]*?span-12/, 'bento-7-5-12'),
  frases: variante(p.html, /data-variante="(frases-[^"]+)"/) || deducir(p.html, /class="promo"[\s>]/, 'frases-tarjeta'),
  celular: variante(p.html, /data-variante="(celular-[^"]+)"/) || deducir(p.html, /class="phone"[\s>]/, 'celular-vidrio'),
  tarjetas: (p.html.match(/<body[^>]*class="[^"]*\b(tarjetas--[a-z-]+)/) || [])[1] || 'tarjetas--vidrio',
  botones: (p.html.match(/<body[^>]*class="[^"]*\b(botones--[a-z-]+)/) || [])[1] || 'botones--pildora',
  radioBoton: norm(token(p.css, '--radius-btn')),
  radioTarjeta: norm(token(p.css, '--radius-card')),
});

const base = leer(PLANTILLA);
const proj = leer(dir);
const B = decisiones(base);
const P = decisiones(proj);
// El token de la plantilla para comparar: --font-display (o --font en plantillas viejas).
const errores = [], avisos = [];

// --- 1. Tipografía -----------------------------------------------------------------------
const SISTEMA = /^(-apple-system|blinkmacsystemfont|"?sf pro[^"]*"?|"?inter"?|system-ui|sans-serif|ui-sans-serif|helvetica|arial)$/;
const familias = (v) => (v || '').split(',').map((f) => norm(f).replace(/^["']|["']$/g, '')).filter(Boolean);
const soloSistema = (v) => familias(v).every((f) => SISTEMA.test(f) || SISTEMA.test(`"${f}"`));
if (!P.tipografia) {
  // Proyecto que no usa los tokens: revisa todas las font-family declaradas.
  const todas = [...sinComentarios(proj.css).matchAll(/font-family\s*:\s*([^;}]+)/g)].map((m) => m[1]).filter((v) => !/var\(|monospace/.test(v));
  if (!todas.length || todas.every(soloSistema)) errores.push('tipografía de la plantilla: solo Inter / fuentes del sistema (elige el par de la dirección de arte, references/variantes.md §Tipografía)');
} else {
  if (P.tipografia === B.tipografia) errores.push(`tipografía de la plantilla: sigue en ${token(proj.css, '--font-display') || token(proj.css, '--font')}`);
  else if (soloSistema(P.tipografia)) errores.push(`tipografía de la plantilla: --font-display es solo Inter / sistema (${token(proj.css, '--font-display')})`);
  if (P.cuerpo === B.cuerpo && P.tipografia === B.tipografia) { /* ya contado */ }
  else if (P.cuerpo === B.cuerpo) avisos.push('el cuerpo de texto sigue con la pila de la plantilla (--font-body): ¿es a propósito?');
  // Que las fuentes elegidas se carguen.
  const cargadas = proj.fuentes.map(norm);
  const tieneFontFace = /@font-face/.test(proj.css);
  for (const f of new Set([...familias(P.tipografia).slice(0, 1), ...familias(P.cuerpo).slice(0, 1)])) {
    if (SISTEMA.test(f) || /serif|mono|georgia|times|courier/.test(f) && !/[a-z]+ [a-z]+/.test(f) && f.length < 10) continue;
    if (!cargadas.includes(f) && !tieneFontFace) avisos.push(`la fuente "${f}" no se carga en el <head> (Google Fonts) ni con @font-face`);
  }
  if (cargadas.length === 1 && cargadas[0] === 'inter' && !soloSistema(P.tipografia)) avisos.push('el <head> solo carga Inter (el enlace de la plantilla): cámbialo por las fuentes elegidas');
}

// --- 2. Color ----------------------------------------------------------------------------
const colores = ['--brand', '--brand-deep', '--brand-soft', '--brand-pastel', '--bg', '--accent'];
const iguales = colores.filter((c) => token(proj.css, c) && norm(token(proj.css, c)) === norm(token(base.css, c)) && !/var\(/.test(token(base.css, c)));
if (iguales.length) errores.push(`colores de la plantilla sin cambiar: ${iguales.map((c) => `${c} ${token(proj.css, c)}`).join(', ')}`);
const rosas = ['#b80d49', '#ff3e81', '#8a0a37', '#e0306f', '#ffd3e6'].filter((h) => (proj.css + proj.html).toLowerCase().includes(h));
if (rosas.length && !iguales.length) errores.push(`quedan colores de la plantilla en el código: ${rosas.join(', ')}`);
if (/name="theme-color" content="#B80D49"/i.test(proj.html)) errores.push('meta theme-color sigue en el color de la plantilla');

// --- 3. Textos ---------------------------------------------------------------------------
// Titulares, botones y fórmulas de la plantilla (y de Taylor) que delatan la copia.
const FIRMAS = [
  'el ecosistema', 'the ecosystem', 'descubre más', 'discover more', 'descarga la app', 'get the app',
  'la lista de espera.', 'the waitlist.', 'tracción temprana', 'early traction', 'asóciate con nosotros',
  'partner with us', 'para organizaciones', 'for organizations', 'tecnología extrema', 'extreme technology',
  'el costo oculto de', 'the hidden cost of', 'pruébala ahora', 'try it now', 'qué puedes probar', 'what you can try',
  // Ejemplos de Taylor en references/secciones.md: nunca deben llegar a otro producto.
  'pide tu viaje', 'fácil y rápido', 'tu taylor ha llegado', 'conductoras de confianza', 'movilidad segura',
  'c5 integrado', 'prevención absoluta', '¿a dónde vamos?',
];
const texto = (html) => {
  const attrs = [...html.matchAll(/data-(?:es|en)="([^"]*)"/g)].map((m) => m[1]);
  const visible = sinComentarios(html).replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '\n');
  return norm([...attrs, visible].join('\n').replace(/&nbsp;/g, ' '));
};
const t = texto(proj.html);
const firmas = FIRMAS.filter((f) => t.includes(f));
if (firmas.length) errores.push(`textos de la plantilla sin reescribir (adáptalos al tono elegido): ${firmas.map((f) => `«${f}»`).join(', ')}`);
const marcadores = [...new Set((t.match(/\[[^\]\n]{2,60}\]/g) || []).filter((m) => !/pendiente|pending/.test(m)))];
if (marcadores.length) errores.push(`marcadores de la plantilla sin llenar: ${marcadores.slice(0, 6).join(', ')}${marcadores.length > 6 ? ` y ${marcadores.length - 6} más` : ''}`);

// --- 4. Composición ----------------------------------------------------------------------
const NOMBRES = { hero: 'hero', bento: 'bento', frases: 'frases', celular: 'celular', tarjetas: 'tarjetas', botones: 'botones', radioBoton: 'radio de botón', radioTarjeta: 'radio de tarjeta' };
const igualPlantilla = Object.keys(NOMBRES).filter((k) => P[k] && P[k] === B[k]);
if (['hero', 'bento', 'frases'].every((k) => igualPlantilla.includes(k)))
  errores.push(`composición idéntica a la plantilla: hero, bento y frases con las variantes por defecto (${B.hero}, ${B.bento}, ${B.frases}). Combina variantes de references/variantes.md`);
else if (igualPlantilla.length) avisos.push(`igual que la plantilla (válido si la dirección lo pide): ${igualPlantilla.map((k) => `${NOMBRES[k]} = ${P[k]}`).join(', ')}`);
if (!P.hero || !P.bento || !P.frases) avisos.push('faltan atributos data-variante en hero, bento o frases: anótalos para que este chequeo y --contra sirvan');

// --- 5. Contra otras landings ------------------------------------------------------------
for (const c of contra) {
  if (path.resolve(c) === path.resolve(dir)) continue;
  let o;
  try { o = decisiones(leer(c)); } catch (e) { avisos.push(`no pude leer ${c}: ${e.message}`); continue; }
  const rep = ['tipografia', 'paleta', 'hero', 'bento', 'frases', 'celular', 'tarjetas', 'botones'].filter((k) => P[k] && P[k] === o[k]);
  if (rep.length >= 4) errores.push(`se parece demasiado a ${c}: repite ${rep.map((k) => (k === 'paleta' ? P.paleta : k)).join(', ')}`);
  else if (rep.length) avisos.push(`comparte con ${c}: ${rep.map((k) => (k === 'paleta' ? P.paleta : k)).join(', ')}`);
}

// --- Reporte -----------------------------------------------------------------------------
console.log(`\n== ${path.resolve(dir)} contra la plantilla`);
console.log(`  · decisiones: tipografía ${token(proj.css, '--font-display') || '(sin token)'} · fondo ${token(proj.css, '--bg') || '?'} · ${P.hero || '?'} · ${P.bento || '?'} · ${P.frases || '?'} · ${P.celular || '?'} · ${P.tarjetas} · ${P.botones}`);
avisos.forEach((a) => console.log(`  · ${a}`));
console.log(errores.length ? errores.map((e) => `  ✗ ${e}`).join('\n') : '  ✓ tipografía, color, textos y composición propios: no es la plantilla con otro color');
process.exit(errores.length ? 1 : 0);
