{
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* Arte estático */
all('[data-cover]').forEach(c => COVERS[c.dataset.cover](pen(c.getContext('2d'))));
all('[data-icon]').forEach(c => { c.width = c.height = 12; c.setAttribute('aria-hidden', 'true'); sprite(pen(c.getContext('2d')), ICONS[c.dataset.icon], PAL, 0, 0); });

/* Escenas: tamaño lógico = ancho / escala entera */
const hab = $('#habana'), mad = $('#madrid'), hero_ = $('.hero');
const me = { x: null, f: 0, flip: false, to: null, dir: 0 };
let S = 4, t = 9, visible = true;
const draw = () => { const g = hab.getContext('2d'); g.clearRect(0, 0, hab.width, hab.height); habana(pen(g), hab.width, hab.height, t, me); };
const fit = (c, h) => { c.width = Math.ceil(document.documentElement.clientWidth / S); c.height = h; c.style.width = c.width * S + 'px'; c.style.height = h * S + 'px'; };
function size() {
  const w = document.documentElement.clientWidth;
  S = w >= 1100 ? 4 : w >= 600 ? 3 : 2;
  hero_.style.setProperty('--scene', (w < 600 ? 112 : 98) * S + 'px');
  fit(hab, Math.ceil(hero_.offsetHeight / S)); fit(mad, 122);
  if (!me.moved) me.x = Math.round(hab.width * .58);
  me.x = Math.min(me.x, hab.width - 14);
  draw(); madrid(pen(mad.getContext('2d')), mad.width, mad.height);
}
let lastW = 0, lastH = 0;
const ro = new ResizeObserver(() => { const w = hero_.offsetWidth, h = hero_.offsetHeight; if (w !== lastW || h !== lastH) { lastW = w; lastH = h; size(); lastH = hero_.offsetHeight; } });
ro.observe(hero_);
new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(hero_);

/* Paseo por el Malecón: flechas, botones o un toque en la escena */
const hold = (b, d) => {
  b.addEventListener('pointerdown', () => { me.dir = d; me.to = null; });
  b.addEventListener('click', e => { if (e.detail === 0) me.to = me.x + d * 24; });
};
hold($('#left'), -1); hold($('#right'), 1);
for (const e of ['pointerup', 'pointercancel', 'blur']) addEventListener(e, () => { me.dir = 0; });
const keys = { ArrowLeft: -1, ArrowRight: 1 };
addEventListener('keydown', e => { if (keys[e.key] && visible && !e.altKey && !e.ctrlKey && !e.metaKey) { me.dir = keys[e.key]; me.to = null; } });
addEventListener('keyup', e => { if (keys[e.key] === me.dir) me.dir = 0; });
hab.addEventListener('click', e => { me.to = e.offsetX / S - 6; });

let prev = 0, step = 0;
function tick(now) {
  requestAnimationFrame(tick);
  if (now - prev < 60) return;
  const dt = Math.min((now - prev) / 1000, .1); prev = now;
  if (!visible) return;
  let d = me.dir;
  if (!d && me.to !== null) { d = Math.sign(me.to - me.x); if (Math.abs(me.to - me.x) < 3) { d = 0; me.to = null; } }
  const x = Math.max(2, Math.min(hab.width - 14, me.x + d * 44 * dt));
  if (d && x === me.x) { me.to = null; d = 0; }
  const moved = d || me.f;
  me.x = x; if (d) { me.flip = d < 0; me.moved = true; }
  step += dt; me.f = d ? 1 + Math.floor(step * 7) % 2 : 0;
  if (still.matches) { if (moved) draw(); return; }
  t += dt; draw();
}
requestAnimationFrame(tick);

/* Español / inglés: el HTML es español y data-en* lleva la traducción */
const props = [['en', 'textContent'], ['enHref', 'href'], ['enAlt', 'alt'], ['enLabel', 'ariaLabel']];
const texts = props.flatMap(([k, p]) => all('*').filter(e => k in e.dataset).map(e => [e, p, e[p], e.dataset[k]]));
const lang = $('#lang'), esTitle = document.title;
function setLang(en) {
  for (const [e, p, es, tr] of texts) e[p] = en ? tr : es;
  document.documentElement.lang = en ? 'en' : 'es';
  document.title = en ? 'Josué Naranjo · Software Engineer' : esTitle;
  lang.textContent = en ? 'ES' : 'EN'; lang.ariaLabel = en ? 'Cambiar a español' : 'Switch to English';
}
let saved; try { saved = localStorage.lang; } catch {}
setLang(saved ? saved === 'en' : !/^(es|ca|gl|eu)/.test(navigator.language));
lang.addEventListener('click', () => { const en = document.documentElement.lang !== 'en'; setLang(en); try { localStorage.lang = en ? 'en' : 'es'; } catch {} });
}
