// Génère les panneaux animés du profil : node scripts/generer.mjs
// Modifie les textes et les technologies ci-dessous, puis relance la commande.
import { readFileSync, writeFileSync } from 'node:fs';

const NOM = 'Beluchy Gracia';
const METIER = 'Développeur full stack';
const PHRASE = "Je crée des applications web et mobiles. J'apprends la cybersécurité.";
const DISPO = 'Disponible pour emploi, stage et freelance';
const TECHNOS = [
  ['React', 'react', '#61dafb'], ['React Native', 'natif', '#9aa8ff'],
  ['TypeScript', 'typescript', '#4f9cf0'], ['JavaScript', 'javascript', '#f7df1e'],
  ['Node.js', 'nodedotjs', '#7cc566'], ['Express', 'express', '#dce6f2'],
  ['MongoDB', 'mongodb', '#4fc26a'], ['Git', 'git', '#ff6a4d'],
];

const FOND = '#0d1321', OR = '#ffb454', CYAN = '#5ccfe6';
const dir = new URL('.', import.meta.url);
const lire = f => readFileSync(new URL(`icons/${f}.svg`, dir), 'utf8');
const trace = f => lire(f).match(/<path d="([^"]+)"/)[1];
const n = x => +x.toFixed(2);

// Projection orthographique d'un pavé qui tourne sur son axe vertical.
const T = Math.PI / 6, SIN = Math.sin(T), COS = Math.cos(T);
function images(nom, s) {
  let k = '';
  for (let a = -87; a <= 87; a += 6) {
    const r = a * Math.PI / 180;
    const biais = -Math.atan(Math.tan(r) * SIN) * 180 / Math.PI;
    k += `${n((a + 90) / 3.6)}%{opacity:1;transform:translate(${n(s * Math.sin(r))}px,${n(s * Math.cos(r) * SIN)}px) skewY(${n(biais)}deg) scale(${n(Math.cos(r) * 100) / 100},${n(COS)})}`;
  }
  return `@keyframes ${nom}{0%{opacity:0}${k}49.2%,100%{opacity:0}}`;
}
function pave({ anim, s, h, duree, decalage = 0, couleur, dessus, face, fondFace = '#14203a' }) {
  const cotes = [0, 1, 2, 3].map(i => {
    const d = `animation-duration:${duree}s;animation-delay:${n(-duree * (i / 4 + decalage))}s`;
    return `<g class="f" style="animation-name:${anim};${d}"><rect x="${-s}" y="${-h / 2}" width="${2 * s}" height="${h}" fill="${fondFace}" stroke="${couleur}" stroke-width="2"/>${face}<rect class="o" x="${-s}" y="${-h / 2}" width="${2 * s}" height="${h}" style="${d}"/></g>`;
  }).join('');
  return `${cotes}<g transform="translate(0 ${n(-h / 2 * COS)}) scale(1 ${SIN})"><g class="r" style="animation-duration:${duree}s;animation-delay:${n(-duree * decalage)}s"><rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" fill="#1d2f50" stroke="${couleur}" stroke-width="2"/>${dessus}</g></g>`;
}
const base = `
text{font-family:'Segoe UI',-apple-system,Roboto,Helvetica,Arial,sans-serif}
.f{opacity:0;animation-timing-function:linear;animation-iteration-count:infinite}
.o{fill:#050912;animation:ombre linear infinite}
.r{animation:tour linear infinite}
.v{animation:flotte 5s ease-in-out infinite alternate}
@keyframes ombre{0%{opacity:0}50%,100%{opacity:.62}}
@keyframes tour{to{transform:rotate(-360deg)}}
@keyframes flotte{from{transform:translateY(5px)}to{transform:translateY(-7px)}}
@media (prefers-reduced-motion:reduce){*{animation-play-state:paused!important}}`;
const svg = (h, titre, css, corps, l = 900) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}" role="img" aria-label="${titre}" style="background:${FOND}"><style>${base}${css}</style><rect width="${l}" height="${h}" fill="${FOND}"/>${corps}</svg>\n`;
const ecrire = (f, s) => { writeFileSync(new URL(`../assets/${f}.svg`, dir), s); console.log(f, Math.round(s.length / 1024) + ' Ko'); };

// 1. Accueil : les trois couches d'une application full stack
const S = 104;
const trait = `fill="none" stroke="${CYAN}" stroke-width="4"`;
const interfaceUI = `<path d="M-84-60H84" ${trait}/><rect x="-84" y="-84" width="168" height="168" rx="8" ${trait}/><rect x="-70" y="-44" width="40" height="112" rx="4" fill="${CYAN}" opacity=".35"/><rect x="-16" y="-44" width="86" height="48" rx="4" fill="${OR}"/><rect x="-16" y="18" width="38" height="50" rx="4" fill="${CYAN}" opacity=".6"/><rect x="32" y="18" width="38" height="50" rx="4" fill="${CYAN}" opacity=".6"/>`;
const api = `<text y="38" font-size="120" font-weight="700" text-anchor="middle" fill="${OR}">{ }</text>`;
const donnees = [-64, -22, 20, 62].map((y, i) => `<rect x="-80" y="${y - 14}" width="160" height="28" rx="4" fill="#a6e08a" opacity="${i ? .35 : .9}"/>`).join('');
const couche = (nom, dessus, couleur, decalage) => pave({ anim: 'dalle', s: S, h: 32, duree: 24, decalage, couleur, dessus, face: `<text y="8" font-size="21" font-weight="700" letter-spacing="2" text-anchor="middle" fill="${couleur}">${nom}</text>` });
const paquets = y => [-46, 0, 46].map((x, i) => `<circle class="q" cx="${x}" cy="${y}" r="5" fill="${i === 1 ? OR : CYAN}" style="animation-delay:${-i * .8}s"/>`).join('');
ecrire('accueil', svg(240, `${NOM}, ${METIER}`, `
${images('dalle', S)}
.q{animation:monte 2.4s linear infinite}
.d{animation:pouls 1.8s ease-out infinite;transform-origin:center;transform-box:fill-box}
@keyframes monte{0%{opacity:0;transform:translateY(20px)}25%,75%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}
@keyframes pouls{from{opacity:.7;transform:scale(1)}to{opacity:0;transform:scale(3)}}`,
`<text x="48" y="92" font-size="34" font-weight="700" fill="#fff">${NOM}</text>
<text x="48" y="122" font-size="19" fill="${OR}">${METIER}</text>
<text x="48" y="164" font-size="16" fill="#b8c7d9">${PHRASE}</text>
<circle class="d" cx="53" cy="185" r="4" fill="#a6e08a"/><circle cx="53" cy="185" r="4" fill="#a6e08a"/>
<text x="66" y="190" font-size="16" fill="#b8c7d9">${DISPO}</text>
<g transform="translate(740 -2) scale(.52)"><g transform="translate(0 338)">${couche('DONNÉES', donnees, '#a6e08a', .06)}</g>${paquets(290)}
<g transform="translate(0 232)">${couche('API', api, OR, .12)}</g>${paquets(184)}
<g transform="translate(0 126)">${couche('INTERFACE', interfaceUI, CYAN, .18)}</g></g>`));

// 2. Technologies : une rangée de petits cubes 3D
const C = 46;
const logo = (id, c) => id === 'natif'
  ? `<rect x="-19" y="-33" width="38" height="66" rx="7" fill="none" stroke="${c}" stroke-width="4"/><g transform="translate(-13 -13) scale(1.08)"><path d="${trace('react')}" fill="${c}"/></g>`
  : `<g transform="translate(-29 -29) scale(2.42)"><path d="${trace(id)}" fill="${c}"/></g>`;
const pas = 804 / TECHNOS.length;
ecrire('technologies', svg(165, `Technologies : ${TECHNOS.map(t => t[0]).join(', ')}`, images('cube', C),
`<text x="48" y="28" font-size="18" font-weight="600" fill="#fff">Technologies</text>
${TECHNOS.map(([nom, id, c], i) => `<g transform="translate(${n(48 + pas * (i + .5))} 86)"><g transform="scale(.48)"><g class="v" style="animation-delay:${-i * 1.3}s"><g>${pave({ anim: 'cube', s: C, h: 2 * C, duree: 11 + i % 3 * 2, decalage: .08 + i * .035, couleur: c, dessus: '', face: logo(id, c) })}</g></g></g><text y="58" font-size="14" text-anchor="middle" fill="#b8c7d9">${nom}</text></g>`).join('')}`));

// 3. Projet à la une
const m = lire('meridian').replace(/<\/?svg[^>]*>/g, '').trim();
const embleme = m.match(/<g transform="translate\(4 4\)"[\s\S]*?<\/g>/)[0];
const bougies = [60, 90, 50, 80, 55, 100, 70, 110].map((h, i) => {
  const x = 520 + i * 48, y = 250 - i * 17 - (i % 3) * 14, c = i === 1 || i === 4 ? '#ff7b72' : '#a6e08a';
  return `<g class="b" style="animation-delay:${-i * .5}s"><path d="M${x} ${y - h / 2 - 20}V${y + h / 2 + 20}" stroke="${c}" stroke-width="3"/><rect x="${x - 11}" y="${y - h / 2}" width="22" height="${h}" rx="3" fill="${c}"/></g>`;
}).join('');
ecrire('projet', svg(175, 'Projet : Meridian, un journal de trading complet et privé', `
${images('cube', C)}.b{opacity:.3;transform-box:fill-box;transform-origin:center;animation:bougie 3s ease-in-out infinite alternate}
@keyframes bougie{from{transform:scaleY(.72)}to{transform:scaleY(1.08)}}`,
`<text x="48" y="34" font-size="18" font-weight="600" fill="#fff">Projet</text>
<g transform="translate(395 -14) scale(.5)">${bougies}</g>
<g transform="translate(740 88) scale(.8)"><g class="v"><g>${pave({ anim: 'cube', s: C, h: 2 * C, duree: 14, decalage: .09, couleur: '#e2a63b', dessus: '', face: `<g transform="translate(-36 -36)">${embleme}</g>` })}</g></g></g>
<g transform="translate(46 52) scale(.5)">${m}</g>
<text x="48" y="118" font-size="16" fill="#b8c7d9">Un journal de trading complet, privé et utilisable hors ligne.</text>
<text x="48" y="144" font-size="14" fill="#e2a63b">React, TypeScript, Vite, Three.js</text>`));
