// e-Portfolio d'Alexandre Lacouture (CAM L3 FISA) — une descente dans un royaume souterrain.
// Six zones = les six onglets de la grille CAM. Tout le contenu vient de data/portfolio.json.
// Un texte qui commence par « TODO: » s'affiche comme une inscription « Unwritten », comptée en bas de page et sur la carte.

const ZONES = [
  { id: 'welcome', name: 'Welcome', area: 'The Pale Gate', fr: ['Accueil', 'La Porte Pâle'], z1: '#1d2738', z2: '#0e131d', glow: '#d6e6ff', ceil: 'stal', floor: 'ruins', lz1: '#f1eee6', lz2: '#f7f5ef', lglow: '#45577a' },
  { id: 'projects', name: 'Projects', area: 'Verdant Depths', fr: ['Projets', 'Les Profondeurs Verdoyantes'], z1: '#152a20', z2: '#08130e', glow: '#b9eea6', ceil: 'vines', floor: 'mites', lz1: '#ecf0e4', lz2: '#f6f7f0', lglow: '#3d6a37' },
  { id: 'career', name: 'Career', area: 'The Spire Archives', fr: ['Carrière', 'Les Archives de la Flèche'], z1: '#171d3a', z2: '#090c1d', glow: '#a9c2ff', ceil: 'lanterns', floor: 'spires', lz1: '#eceef6', lz2: '#f6f6fa', lglow: '#3a4d8c' },
  { id: 'mobility', name: 'Mobility', area: 'Crystal Reach', fr: ['Mobilité', 'Les Confins de Cristal'], z1: '#2b1731', z2: '#120914', glow: '#ffb6e6', ceil: 'stal', floor: 'crystals', lz1: '#f3eaf0', lz2: '#f8f4f6', lglow: '#8b3a73' },
  { id: 'passions', name: 'Passions', area: 'Lantern Gardens', fr: ['Passions', 'Les Jardins aux Lanternes'], z1: '#2c2115', z2: '#120c06', glow: '#ffd59c', ceil: 'lanterns', floor: 'ruins', lz1: '#f5eddc', lz2: '#faf6ec', lglow: '#7a5e1f' },
  { id: 'civic', name: 'Civic Engagement', area: 'The Still Waters', fr: ['Engagement citoyen', 'Les Eaux Dormantes'], z1: '#0f2b2d', z2: '#061415', glow: '#a3f2ea', ceil: 'vines', floor: 'water', lz1: '#e7f0ef', lz2: '#f4f8f7', lglow: '#2a6b66' }
];

/* ---------- langues : l'anglais est la version notée, le français une traduction ---------- */
const I18N = {
  en: {
    skip: 'Skip to content', map: 'Map', mapTitle: 'Map of the depths', mapClose: 'Close the map', here: 'you are here',
    unwritten: (n) => `${n} unwritten`, sections: 'Portfolio sections', langGroup: 'Language', themeGroup: 'Colour theme', dark: 'Dark', light: 'Light',
    descend: 'DESCEND ↓', abyss: 'End of the portfolio', abyssText: 'The bottom of the depths. Nothing left to read here… or is there?',
    wall: 'A wall with a strange crack. Strike it.', draft: (n) => `Draft: ${n} item${n > 1 ? 's' : ''} to complete`, addFile: (f) => `add the file ${f}`,
    missing: 'missing', toFill: 'to fill in', videoTitle: 'Elevator pitch video', videoOpen: 'Open the video in a new tab ↗', videoTodo: 'TODO: add the pitch video link',
    basedIn: 'Based in', languages: 'Languages', email: 'Email', linkedinProfile: 'LinkedIn profile ↗', portraitOf: 'Portrait of',
    whoIAm: 'Who I am', now: 'Now', past: 'Past', future: 'Future', pitch: 'Elevator pitch',
    steps: 'How it works, step by step', problem: 'The problem', built: 'What I built', role: 'My role', stack: 'Stack', code: 'Code', repo: 'Repository ↗',
    stands: 'Where it stands', next: 'Next steps', learnt: 'What I learnt', result: 'Result', pictures: 'In pictures', screenshot: 'Project screenshot', others: 'Other projects',
    nowAt: (c) => `Now: apprentice at ${c}`, missions: 'My missions', atWork: 'At work',
    jobAd: '1 · The job ad I am aiming for', readAd: 'Read the original ad ↗', asks: 'What the ad asks for', bring: 'What I bring', tailored: 'My CV and cover letters, tailored to this ad',
    myLinkedin: 'My LinkedIn profile ↗', checked: 'Checked before upload:', interview: (i) => `3 · My Job Glasses interview ${i}`, whyPerson: 'Why this person', guide: 'My interview guide (20 minutes)',
    path: (i) => `Path ${i}`, type: 'Type', when: 'When', where: 'Where', why: 'Why', employer: 'With my employer', passion: 'Passion',
    civicH: 'My civic engagement', civicSub: 'CAM Semester 5 Module 2 and my civic engagement hours.', hours: 'Hours', hoursN: (n) => `${n} hours`, hoursTodo: 'Hours to complete', hoursField: 'TODO: number of hours',
    did: 'What I did', activity: 'Activity', taught: 'What it taught me', civicAlt: 'Civic engagement',
    chamber: 'A hidden chamber', chamberText: 'You broke through. Few visitors read this far: thank you.', explored: 'Areas explored', written: 'Portfolio written', depthReached: 'Depth reached', broke: 'You broke through the wall',
    loadErr: (m) => `Could not load data/portfolio.json (${m}). Open the site through a web server.`,
    kick: {
      welcome: 'Who I am, how I got here, and where I am heading.',
      projects: 'One project told in full, and the specialty I am aiming for.',
      career: 'The job I am aiming for, the documents tailored for it, and the people I asked about it.',
      mobility: 'Three paths abroad: where, why, and how each one fits with my employer.',
      passions: 'What I do when I am not working, and what it says about me.',
      civic: 'Time given to others, and what it taught me.'
    }
  },
  fr: {
    skip: 'Aller au contenu', map: 'Carte', mapTitle: 'Carte des profondeurs', mapClose: 'Fermer la carte', here: 'vous êtes ici',
    unwritten: (n) => `${n} à écrire`, sections: 'Sections du portfolio', langGroup: 'Langue', themeGroup: 'Thème de couleur', dark: 'Sombre', light: 'Clair',
    descend: 'DESCENDRE ↓', abyss: 'Fin du portfolio', abyssText: 'Le fond des profondeurs. Plus rien à lire ici… vraiment ?',
    wall: 'Un mur avec une étrange fissure. Frappez-le.', draft: (n) => `Brouillon : ${n} élément${n > 1 ? 's' : ''} à compléter`, addFile: (f) => `ajouter le fichier ${f}`,
    missing: 'manquant', toFill: 'à compléter', videoTitle: 'Vidéo du pitch', videoOpen: 'Ouvrir la vidéo dans un nouvel onglet ↗', videoTodo: 'TODO: add the pitch video link',
    basedIn: 'Basé à', languages: 'Langues', email: 'E-mail', linkedinProfile: 'Profil LinkedIn ↗', portraitOf: 'Portrait de',
    whoIAm: 'Qui je suis', now: 'Aujourd’hui', past: 'Mon parcours', future: 'Mon avenir', pitch: 'Mon pitch',
    steps: 'Comment ça marche, étape par étape', problem: 'Le problème', built: 'Ce que j’ai construit', role: 'Mon rôle', stack: 'Technologies', code: 'Code', repo: 'Dépôt ↗',
    stands: 'Où en est le projet', next: 'Prochaines étapes', learnt: 'Ce que j’ai appris', result: 'Résultat', pictures: 'En images', screenshot: 'Capture du projet', others: 'Autres projets',
    nowAt: (c) => `Aujourd’hui : apprenti chez ${c}`, missions: 'Mes missions', atWork: 'Au travail',
    jobAd: '1 · L’offre que je vise', readAd: 'Lire l’offre originale ↗', asks: 'Ce que demande l’offre', bring: 'Ce que j’apporte', tailored: 'Mon CV et mes lettres, adaptés à cette offre',
    myLinkedin: 'Mon profil LinkedIn ↗', checked: 'Vérifié avant le rendu :', interview: (i) => `3 · Entretien My Job Glasses ${i}`, whyPerson: 'Pourquoi cette personne', guide: 'Mon guide d’entretien (20 minutes)',
    path: (i) => `Piste ${i}`, type: 'Type', when: 'Quand', where: 'Où', why: 'Pourquoi', employer: 'Avec mon employeur', passion: 'Passion',
    civicH: 'Mon engagement citoyen', civicSub: 'CAM Semestre 5 Module 2 et mes heures d’engagement citoyen.', hours: 'Heures', hoursN: (n) => `${n} heures`, hoursTodo: 'Heures à compléter', hoursField: 'TODO: number of hours',
    did: 'Ce que j’ai fait', activity: 'Activité', taught: 'Ce que j’en retiens', civicAlt: 'Engagement citoyen',
    chamber: 'Une salle cachée', chamberText: 'Vous êtes passé. Peu de visiteurs lisent jusqu’ici : merci.', explored: 'Zones explorées', written: 'Portfolio rédigé', depthReached: 'Profondeur atteinte', broke: 'Vous avez brisé le mur',
    loadErr: (m) => `Impossible de charger data/portfolio.json (${m}). Ouvrez le site via un serveur web.`,
    kick: {
      welcome: 'Qui je suis, d’où je viens et où je vais.',
      projects: 'Un projet raconté en détail, et la spécialité que je vise.',
      career: 'Le poste que je vise, les documents adaptés à cette offre, et les personnes que j’ai interrogées.',
      mobility: 'Trois pistes de mobilité : où, pourquoi, et le lien de chacune avec mon employeur.',
      passions: 'Ce que je fais en dehors du travail, et ce que ça dit de moi.',
      civic: 'Du temps donné aux autres, et ce que j’en retiens.'
    }
  }
};
let LANG = 'en';
let THEME = 'dark';
const zz = (z) => (THEME === 'light' ? { z1: z.lz1, z2: z.lz2, glow: z.lglow } : z);
const T = () => I18N[LANG];
const zName = (z) => (LANG === 'fr' ? z.fr[0] : z.name);
const zArea = (z) => (LANG === 'fr' ? z.fr[1] : z.area);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- inscriptions « TODO » ---------- */
const todos = [];
let cur = 'welcome';
const isTodo = (s) => typeof s === 'string' && s.trim().startsWith('TODO');
const todoBox = (s, inline = false) => {
  const t = s.replace(/^TODO:?\s*/, '') || T().toFill;
  todos.push({ zone: cur, text: t });
  return `<span class="todo${inline ? ' inline' : ''}">${esc(t)}</span>`;
};
function txt(s, inline = false) {
  if (s == null || s === '') return '';
  if (isTodo(s)) return todoBox(s, inline);
  const i = s.indexOf('TODO');
  if (i > 0) return esc(s.slice(0, i)) + todoBox(s.slice(i), true);
  return esc(s);
}
const link = (url, label) => (isTodo(url) ? todoBox(url, true) : `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`);
const photo = (src, todo, alt, cls = 'ph-frame', cap = '') => (src
  ? `<figure class="ph ${cls}">${cap ? `<a class="ph-zoom" href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></a>` : `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`
  : todo ? `<figure class="ph ph-empty ${cls}">${todoBox(todo)}</figure>` : '');
const tab = (html, cls = '') => `<article class="t ${cls}"><div class="stone"><div class="stone-in">${html}</div></div></article>`;
const marks = (arr) => `<ul class="marks">${arr.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>`;

/* ---------- silhouettes (générées, graine fixe : le décor est toujours le même) ---------- */
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const W = 1440, H = 300;
const flip = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${(H - y).toFixed(1)}`);
const n1 = (v) => v.toFixed(1);

const SHAPES = {
  // stalactites : pointes organiques qui pendent du plafond
  stal(r, k) {
    let d = 'M-20 0 ', x = -20;
    while (x < W + 20) {
      const w = 26 + r() * 80, h = (40 + r() * 190) * k;
      d += `L${n1(x)} 16 Q${n1(x + w * .36)} ${n1(16 + h * .55)} ${n1(x + w * .5)} ${n1(16 + h)} Q${n1(x + w * .64)} ${n1(16 + h * .55)} ${n1(x + w)} 16 `;
      x += w + r() * 30;
    }
    return `<path d="${d}L${W + 20} 0Z"/>`;
  },
  mites(r, k) { return `<path d="${flip(SHAPES.stal(r, k).match(/d="([^"]+)"/)[1])}"/>`; },
  // ruines : colonnes brisées, chapiteaux, une arche
  ruins(r, k) {
    let s = `<rect x="-10" y="${H - 26}" width="${W + 20}" height="40"/>`;
    for (let x = 10; x < W; x += 70 + r() * 130) {
      const w = 22 + r() * 26, h = (70 + r() * 200) * k, top = H - 26 - h;
      const j = () => n1(top + r() * 16);
      s += `<path d="M${n1(x)} ${H - 20}V${j()}L${n1(x + w * .3)} ${n1(top)}L${n1(x + w * .55)} ${j()}L${n1(x + w)} ${n1(top + 6)}V${H - 20}Z"/>`;
      if (r() > .5) s += `<rect x="${n1(x - 6)}" y="${n1(top + 26)}" width="${n1(w + 12)}" height="9"/>`;
      if (r() > .8) { const span = 90 + r() * 60; s += `<path d="M${n1(x)} ${n1(top + 40)}a${n1(span / 2)} ${n1(span / 2)} 0 0 1 ${n1(span)} 0h-14a${n1(span / 2 - 14)} ${n1(span / 2 - 14)} 0 0 0 ${n1(-span + 28)} 0z"/>`; }
    }
    return s;
  },
  // lianes : tiges qui tombent en ondulant, avec feuilles
  vines(r, k, glow) {
    let s = `<path d="M-10 0H${W + 10}V14Q${W * .5} 30 -10 14Z"/>`;
    for (let x = 0; x < W; x += 30 + r() * 70) {
      const L = (60 + r() * 230) * k, sw = 10 + r() * 22;
      s += `<path d="M${n1(x)} 10C${n1(x + sw)} ${n1(L * .3)} ${n1(x - sw)} ${n1(L * .6)} ${n1(x + sw * .3)} ${n1(L)}" fill="none" stroke="currentColor" stroke-width="${n1(1.5 + r() * 2)}"/>`;
      for (let y = 30; y < L; y += 24 + r() * 26) s += `<ellipse cx="${n1(x + (r() - .5) * sw)}" cy="${n1(y)}" rx="${n1(3 + r() * 4)}" ry="${n1(7 + r() * 6)}" transform="rotate(${n1((r() - .5) * 80)} ${n1(x)} ${n1(y)})"/>`;
      if (glow && r() > .7) s += `<circle cx="${n1(x + sw * .3)}" cy="${n1(L + 4)}" r="3" fill="${glow}"/>`;
    }
    return s;
  },
  // flèches gothiques avec fenêtres éclairées
  spires(r, k, glow) {
    let s = `<rect x="-10" y="${H - 20}" width="${W + 20}" height="30"/>`;
    for (let x = -20; x < W; x += 50 + r() * 110) {
      const w = 30 + r() * 50, h = (110 + r() * 170) * k, top = H - 20 - h, roof = w * (1 + r());
      s += `<path d="M${n1(x)} ${H - 18}V${n1(top + roof * .4)}L${n1(x + w / 2)} ${n1(top - roof * .6)}L${n1(x + w)} ${n1(top + roof * .4)}V${H - 18}Z"/>`;
      s += `<path d="M${n1(x + w / 2 - 1)} ${n1(top - roof * .6)}V${n1(top - roof * .6 - 30 * r())}h2V${n1(top - roof * .6)}Z"/>`;
      if (glow) for (let i = 0; i < 3; i++) if (r() > .55) s += `<rect x="${n1(x + w * (.25 + r() * .4))}" y="${n1(top + roof * .5 + r() * h * .6)}" width="4" height="8" rx="2" fill="${glow}" opacity=".8"/>`;
    }
    return s;
  },
  // lanternes suspendues
  lanterns(r, k, glow) {
    let s = `<path d="M-10 0H${W + 10}V10Q${W * .5} 24 -10 10Z"/>`;
    for (let x = 40; x < W; x += 110 + r() * 190) {
      const y = (50 + r() * 170) * k;
      s += `<path d="M${n1(x)} 0V${n1(y)}" stroke="currentColor" stroke-width="1.5"/><path d="M${n1(x - 8)} ${n1(y)}h16l-3 22h-10z"/>`;
      if (glow) s += `<circle cx="${n1(x)}" cy="${n1(y + 12)}" r="16" fill="${glow}" opacity=".35" filter="url(#glow)"/><circle cx="${n1(x)}" cy="${n1(y + 12)}" r="4" fill="${glow}"/>`;
    }
    return s;
  },
  // cristaux : éclats allongés en grappes
  crystals(r, k, glow) {
    let s = `<rect x="-10" y="${H - 18}" width="${W + 20}" height="30"/>`;
    for (let x = 0; x < W; x += 80 + r() * 140) {
      for (let i = 0, m = 2 + Math.floor(r() * 4); i < m; i++) {
        const L = (60 + r() * 200) * k, w = 12 + r() * 22, a = (r() - .5) * 70, cx = x + (r() - .5) * 50;
        const pts = `${n1(cx - w / 2)},${H - 14} ${n1(cx - w / 2)},${n1(H - 14 - L * .8)} ${n1(cx)},${n1(H - 14 - L)} ${n1(cx + w / 2)},${n1(H - 14 - L * .8)} ${n1(cx + w / 2)},${H - 14}`;
        s += `<g transform="rotate(${n1(a)} ${n1(cx)} ${H - 14})"><polygon points="${pts}"/>${glow ? `<polygon points="${n1(cx)},${n1(H - 14 - L)} ${n1(cx + w / 2)},${n1(H - 14 - L * .8)} ${n1(cx + w / 2)},${H - 14} ${n1(cx)},${H - 14}" fill="${glow}" opacity=".18"/>` : ''}</g>`;
      }
    }
    return s;
  },
  // lac immobile : une rive et des reflets qui scintillent
  water(r, k, glow) {
    let s = `<path d="M-10 ${H - 70}Q${W * .25} ${H - 86} ${W * .5} ${H - 72}T${W + 10} ${H - 74}V${H + 10}H-10Z"/>`;
    if (glow) for (let i = 0; i < 26; i++) s += `<rect class="shim" style="animation-delay:${n1(r() * 4)}s" x="${n1(r() * W)}" y="${n1(H - 60 + r() * 52)}" width="${n1(30 + r() * 160)}" height="2" rx="1" fill="${glow}" opacity=".35"/>`;
    return s;
  }
};

/** Trois plans (lointain, moyen, proche) pour le plafond ou le sol d'une zone. */
function scenery(kind, where, seed, glow) {
  const planes = [
    { fill: glow, op: .1, k: .55, depth: .32, g: null },
    { fill: THEME === 'light' ? '#b9ad90' : '#000', op: THEME === 'light' ? .35 : .5, k: .78, depth: .16, g: null },
    { fill: THEME === 'light' ? '#d6cbb1' : '#04060a', op: 1, k: 1, depth: 0, g: THEME === 'light' ? (glow && '#c9a24a') : glow }
  ];
  return planes.map((p, i) => {
    const r = rng(seed * 7 + i * 13);
    const body = SHAPES[kind](r, p.k, p.g);
    return `<div class="layer ${where}" data-depth="${p.depth}" aria-hidden="true">
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidY${where === 'ceil' ? 'Min' : 'Max'} slice" style="color:${p.fill}"><g fill="${p.fill}" opacity="${p.op}">${body}</g></svg></div>`;
  }).join('');
}

const FLOURISH = `<svg viewBox="0 0 420 40" aria-hidden="true"%s>
  <path class="fl" d="M40 20H176M244 20H380"/>
  <path class="fl" d="M40 20c-10 0-16-7-11-13 4-5 12-2 10 4-1 4-6 4-7 1M380 20c10 0 16 7 11 13-4 5-12 2-10-4 1-4 6-4 7-1"/>
  <path class="fl" d="M176 20c6-6 12-6 16-2M244 20c-6 6-12 6-16 2M176 20c6 6 12 6 16 2M244 20c-6-6-12-6-16-2"/>
  <path class="fl fill" d="M210 6l9 14-9 14-9-14z"/><path class="fl" d="M210 0v4M210 36v4"/></svg>`;
const flourish = (extra = '') => FLOURISH.replace('%s', extra);

/* ---------- contenu des zones ---------- */
function doc(x) {
  return `<a class="doc" href="${esc(x.file)}" target="_blank" rel="noopener" data-doc="${esc(x.file)}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/></svg>
    <span>${esc(x.label)}</span><small class="doc-state">PDF</small></a>`;
}
function video(url) {
  if (!url || isTodo(url)) return `<div class="mirror">${todoBox(url || T().videoTodo)}</div>`;
  const m = url.match(/\/d\/([\w-]+)/) || url.match(/[?&]id=([\w-]+)/);
  const src = m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
  return `<div class="mirror"><iframe src="${esc(src)}" title="${T().videoTitle}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>
    <p class="small" style="margin-top:10px"><a href="${esc(url)}" target="_blank" rel="noopener">${T().videoOpen}</a></p>`;
}

const BUILD = {
  welcome(d) {
    const p = d.person, w = d.welcome;
    return [
      tab(`<div class="profile">
        <div class="oval">${p.photo ? `<figure><img src="${esc(p.photo)}" alt="${T().portraitOf} ${esc(p.name)}"></figure>` : `<div>${todoBox(p.photoTodo)}</div>`}</div>
        <div>
          <p class="big-name">${esc(p.name)}</p>
          <p class="muted">${txt(p.headline)}</p>
          <p class="uvp">${txt(p.uvp)}</p>
          <dl class="facts">
            <dt>${T().basedIn}</dt><dd>${esc(p.location)}</dd>
            <dt>${T().languages}</dt><dd>${txt(p.languages, true)}</dd>
            <dt>${T().email}</dt><dd>${isTodo(p.email) ? txt(p.email, true) : `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`}</dd>
            <dt>LinkedIn</dt><dd>${link(p.linkedin, T().linkedinProfile)}</dd>
          </dl>
          <div class="docs">${d.career.documents.filter((x) => x.file.endsWith(`cv-${LANG}.pdf`)).map(doc).join('')}</div>
        </div></div>`, 'wide'),
      tab(`<h3>${T().whoIAm}</h3><p class="lead">${txt(w.intro)}</p>`),
      tab(`<h3>${T().now}</h3><p>${txt(w.now)}</p>`),
      tab(`<h3>${T().past}</h3><p>${txt(w.past)}</p>`),
      tab(`<h3>${T().future}</h3><dl class="future">${w.future.map((f) => `<dt>${esc(f.term)}</dt><dd>${txt(f.text)}</dd>`).join('')}</dl>`),
      tab(`<h3>${T().pitch}</h3><p class="muted">${esc(w.pitch.note)}</p>${video(w.pitch.video)}`, 'wide')
    ];
  },
  projects(d) {
    const f = d.projects.featured;
    return [
      tab(`<p class="big-name">${txt(f.name, true)}</p><p class="lead">${txt(f.tagline)}</p><p class="muted"><i>${txt(f.context)}</i></p>
        <ul class="runes" aria-label="${T().steps}">${f.pipeline.map((s) => `<li><span>${txt(s, true)}</span></li>`).join('')}</ul>`, 'wide'),
      tab(`<h3>${T().problem}</h3><p>${txt(f.problem)}</p>`),
      tab(`<h3>${T().built}</h3>${marks(f.what)}`),
      tab(`<h3>${T().role}</h3><p>${txt(f.role)}</p><h4>${T().stack}</h4><ul class="chips">${f.stack.map((s) => `<li>${txt(s, true)}</li>`).join('')}</ul><h4>${T().code}</h4><p>${/^https?:/.test(f.repo) ? link(f.repo, T().repo) : txt(f.repo)}</p>`),
      tab(`<h3>${T().stands}</h3><p>${txt(f.status)}</p><h4>${T().next}</h4>${marks(f.next)}`),
      tab(`<h3>${T().learnt}</h3><p>${txt(f.learnt)}</p><h4>${T().result}</h4><p>${txt(f.results)}</p>`),
      tab(`<h3>${T().pictures}</h3><div class="gallery">${f.images.map((im) => photo(im.src, im.todo, im.alt || T().screenshot, 'ph-frame', im.caption || '')).join('')}</div>`, 'wide'),
      tab(`<h3>${esc(d.projects.specialty.title)}</h3><p>${txt(d.projects.specialty.text)}</p>`),
      ...(d.projects.others?.length ? [tab(`<h3>${T().others}</h3><ul class="marks">${d.projects.others.map((o) => `<li><b>${txt(o.name, true)}</b>: ${txt(o.text, true)}</li>`).join('')}</ul>`)] : [])
    ];
  },
  career(d) {
    const c = d.career, a = c.apprenticeship, j = c.jobAd;
    return [
      tab(`<h3>${T().nowAt(txt(a.company, true))}</h3><p class="muted">${esc(a.period)}</p>
        <p><b>${txt(a.role, true)}</b> ${txt(a.about)}</p><h4>${T().missions}</h4>${marks(a.missions)}
        <p class="small muted" style="margin-top:12px">${txt(a.missionsNote)}</p>${photo(a.photo, a.photoTodo, T().atWork)}`, 'wide'),
      tab(`<h3>${T().jobAd}</h3>
        <p class="big-name">${txt(j.title)}</p><p class="muted">${txt(j.company, true)} · ${txt(j.location, true)} · ${txt(j.date, true)}</p>
        <p>${isTodo(j.url) ? txt(j.url) : `<a class="btn" href="${esc(j.url)}" target="_blank" rel="noopener">${T().readAd}</a>`}</p>
        <p>${txt(j.why)}</p>
        <div class="scroll"><table class="stack"><thead><tr><th scope="col">${T().asks}</th><th scope="col">${T().bring}</th></tr></thead>
        <tbody>${j.match.map((m) => `<tr><td>${txt(m.need)}</td><td>${txt(m.me)}</td></tr>`).join('')}</tbody></table></div>
        <h4>${T().tailored}</h4><div class="docs">${c.documents.map(doc).join('')}</div>`, 'wide'),
      tab(`<h3>2 · LinkedIn</h3><p>${isTodo(c.linkedin.url) ? txt(c.linkedin.url) : `<a class="btn" href="${esc(c.linkedin.url)}" target="_blank" rel="noopener">${T().myLinkedin}</a>`}</p>${c.linkedin.check ? `<p class="small muted">${T().checked} ${esc(c.linkedin.check)}</p>` : ''}`),
      ...c.interviews.map((it, i) => tab(`<h3>${T().interview(i + 1)}</h3><p class="big-name" style="font-size:21px">${txt(it.who)}</p>
        <p class="small muted">${txt(it.company, true)} · ${txt(it.date, true)}</p><h4>${T().whyPerson}</h4><p>${txt(it.why)}</p><h4>${T().learnt}</h4><p>${txt(it.learnt)}</p>`)),
      ...(c.interviewGuide?.length ? [tab(`<details class="guide"><summary>${T().guide}</summary><ol>${c.interviewGuide.map((q) => `<li>${esc(q)}</li>`).join('')}</ol></details>`)] : [])
    ];
  },
  mobility(d) {
    return [
      ...d.mobility.map((x, i) => tab(`<div class="crys"><svg viewBox="0 0 42 54" aria-hidden="true"><polygon class="c1" points="21,0 34,14 30,54 12,54 8,14"/><polygon class="c2" points="21,0 34,14 30,54 21,54"/></svg>
        <div><p class="muted" style="margin:0">${T().path(i + 1)}</p><p class="code">${isTodo(x.destination) ? '?' : esc(x.code || x.destination)}</p></div></div>
        <h3>${txt(x.destination, true)}</h3>
        <dl class="mob"><dt>${T().type}</dt><dd>${txt(x.type)}</dd><dt>${T().when}</dt><dd>${txt(x.period)}</dd><dt>${T().where}</dt><dd>${txt(x.where)}</dd>
        <dt>${T().why}</dt><dd>${txt(x.why)}</dd><dt>${T().employer}</dt><dd>${txt(x.employer)}</dd></dl>`)),
      ...(d.mobilityNote ? [tab(`<p class="muted"><i>${txt(d.mobilityNote)}</i></p>`, 'wide')] : [])
    ];
  },
  passions(d) {
    return d.passions.map((p) => {
      const body = `<h3>${txt(p.title, true)}</h3><p>${txt(p.text)}</p>${p.says ? `<p class="says">${txt(p.says)}</p>` : ''}`;
      const alt = isTodo(p.title) ? T().passion : p.title;
      // avec une photo : texte à gauche, photo à droite (empilés sur téléphone)
      return p.photo
        ? tab(`<div class="split"><div>${body}</div>${photo(p.photo, '', alt, 'ph-side')}</div>`, 'wide')
        : tab(body + photo(p.photo, p.photoTodo, alt));
    });
  },
  civic(d) {
    const c = d.civic, done = Number(c.hoursDone), req = Number(c.hoursRequired);
    const known = !isTodo(c.hoursDone) && Number.isFinite(done) && c.hoursDone !== '';
    const lvl = known ? (req > 0 ? Math.min(1, done / req) : 1) : .15;
    const flameH = 14 + lvl * 46;
    return [
      tab(`<h3>${T().civicH}</h3><p class="lead">${txt(c.intro)}</p>`),
      tab(`<h3>${T().hours}</h3><div class="lantern"><svg viewBox="0 0 84 130" role="img" aria-label="${known ? T().hoursN(done) : T().hoursTodo}">
          <path class="frame" d="M42 2v12M24 20h36l-6 10H30zM28 30h28v80H28zM22 110h40l-6 14H28z"/>
          <ellipse class="flame" cx="42" cy="${n1(108 - flameH / 2)}" rx="11" ry="${n1(flameH / 2)}" opacity=".7"/>
          <ellipse class="core" cx="42" cy="${n1(108 - flameH / 3)}" rx="4" ry="${n1(flameH / 3)}"/></svg>
        <div>${known ? `<p>${done}${req ? ` / ${req}` : ''} h</p>` : txt(c.hoursDone === 'TODO' ? T().hoursField : c.hoursDone || T().hoursField, true)}</div></div>`),
      tab(`<h3>${T().did}</h3><div class="scroll"><table class="stack"><thead><tr><th scope="col">${T().activity}</th><th scope="col">${T().when}</th><th scope="col">${T().hours}</th><th scope="col">${T().role}</th></tr></thead>
        <tbody>${c.activities.map((a) => `<tr><td>${txt(a.what)}</td><td>${txt(a.when, true)}</td><td>${txt(a.hours, true)}</td><td>${txt(a.role)}</td></tr>`).join('')}</tbody></table></div>`, 'wide'),
      tab(`<h3>${T().taught}</h3><p>${txt(c.learnt)}</p>`),
      (c.photo || c.photoTodo) ? tab(`<h3>${T().pictures}</h3>${photo(c.photo, c.photoTodo, T().civicAlt)}`) : ''
    ].filter(Boolean);
  }
};


/* ---------- montage ---------- */
let fill = { total: 0, todo: 0 };
function countFields(o, k = '') {
  if (k === '_readme' || k === 'interviewGuide') return;
  if (typeof o === 'string') { if (o.trim()) { fill.total++; if (o.includes('TODO')) fill.todo++; } return; }
  if (o && typeof o === 'object') for (const [kk, v] of Object.entries(o)) countFields(v, kk);
}

// Version française : chaque texte traduit remplace l'anglais ; un texte non traduit reste en anglais.
// Un texte encore « TODO » en anglais reste « TODO » : seul l'anglais compte dans le brouillon.
const REPLACE = ['documents'];
function overlay(en, fr, k = '') {
  if (fr == null) return en;
  if (typeof en === 'string') return (typeof fr === 'string' && fr.trim() && !isTodo(en) && !isTodo(fr)) ? fr : en;
  if (Array.isArray(en)) {
    if (REPLACE.includes(k) && Array.isArray(fr) && fr.length) return fr;
    return en.map((v, n) => overlay(v, Array.isArray(fr) ? fr[n] : undefined));
  }
  if (en && typeof en === 'object') return Object.fromEntries(Object.entries(en).map(([kk, v]) => [kk, overlay(v, fr[kk], kk)]));
  return en;
}

let DATA = { en: null, fr: null };
const store = { get(k = 'lang') { try { return localStorage.getItem(k); } catch { return null; } }, set(v, k = 'lang') { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } } };

async function start() {
  try { DATA.en = await (await fetch('data/portfolio.json', { cache: 'no-cache' })).json(); }
  catch (e) { $('#world').innerHTML = `<p style="padding:40px">${esc(T().loadErr(e.message))}</p>`; return; }
  try { DATA.fr = await (await fetch('data/portfolio.fr.json', { cache: 'no-cache' })).json(); } catch { DATA.fr = {}; }
  const asked = new URLSearchParams(location.search).get('lang');
  LANG = asked === 'fr' || asked === 'en' ? asked : (store.get() === 'fr' ? 'fr' : 'en');
  THEME = store.get('theme') === 'light' ? 'light' : 'dark';
  bindLang();
  bindMap();
  render();
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView({ behavior: 'auto' });
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  addEventListener('resize', () => { onScroll(); fitBar(); });
  if (document.fonts) document.fonts.ready.then(fitBar);
  spores();
}

function bindLang() {
  $('#langSelect').onchange = (e) => setLang(e.target.value);
  $$('[data-theme-set]').forEach((b) => (b.onclick = () => setTheme(b.dataset.themeSet)));
}
function setTheme(t) {
  if (t === THEME) return;
  keepPlace(() => { THEME = t; store.set(t, 'theme'); });
}
function setLang(l) {
  if (l === LANG) return;
  keepPlace(() => {
    LANG = l; store.set(l);
    const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u);
  });
}
function keepPlace(change) {
  // garder la place du lecteur : même zone, même proportion dans la zone
  const zones = $$('.zone, .title-screen');
  const here = zones.find((z) => z.getBoundingClientRect().bottom > innerHeight * .3) || zones[0];
  const r = here ? here.getBoundingClientRect() : null;
  const ratio = r && r.height ? Math.max(0, -r.top) / r.height : 0;
  change();
  render();
  const again = here && $('#' + here.id);
  if (again) scrollTo({ top: again.offsetTop + ratio * again.offsetHeight, behavior: 'instant' });
}

// la barre du haut réserve exactement la place des sélecteurs (langue, thème), quelle que soit la police
function fitBar() {
  const sw = $('.switches');
  if (sw) document.documentElement.style.setProperty('--sw', `${Math.ceil(sw.getBoundingClientRect().width)}px`);
}

let mapCounts = {};
function render() {
  const d = LANG === 'fr' ? overlay(DATA.en, DATA.fr) : DATA.en;
  todos.length = 0; fill = { total: 0, todo: 0 }; zoneNow = null;
  countFields(DATA.en);
  document.documentElement.lang = LANG;
  document.documentElement.dataset.theme = THEME;
  $('meta[name="theme-color"]').setAttribute('content', THEME === 'light' ? '#f7f4ec' : '#06080d');
  $$('[data-theme-set]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.themeSet === THEME)); b.querySelector('.tl').textContent = T()[b.dataset.themeSet]; });
  $('#themeGroup').setAttribute('aria-label', T().themeGroup);
  $('#langSelect').value = LANG;
  $('#langLabel').textContent = T().langGroup;
  $('.skip').textContent = T().skip;
  $('#mapBtn').textContent = T().map;
  $('#map-h').textContent = T().mapTitle;
  $('#mapClose').setAttribute('aria-label', T().mapClose);
  $('#gauge').setAttribute('aria-label', T().sections);

  const zonesHTML = ZONES.map((z, i) => {
    cur = z.id;
    const body = BUILD[z.id](d).join('');
    const c = zz(z);
    return `<section class="zone" id="${z.id}" data-i="${i}" aria-labelledby="${z.id}-h" style="--z1:${c.z1};--z2:${c.z2};--glow:${c.glow}">
      ${scenery(z.ceil, 'ceil', i + 3, c.glow)}
      <header class="area">${flourish()}
        <p class="zone-name">${esc(zArea(z))}</p><h2 id="${z.id}-h">${esc(zName(z))}</h2><p class="kicker">${T().kick[z.id]}</p>
        ${flourish(' style="transform:scaleY(-1)"')}</header>
      <div class="chain">${body}</div>
      ${scenery(z.floor, 'floor', i + 11, c.glow)}
    </section>`;
  }).join('');

  const gate = THEME === 'light' ? '#8a6d2a' : '#d6e6ff', halo = THEME === 'light' ? '#e8d6a6' : '#d6e6ff';
  const counts = todos.reduce((a, t) => ((a[t.zone] = (a[t.zone] || 0) + 1), a), {});
  mapCounts = counts;
  const title = `<section class="title-screen" id="top">
    ${scenery('stal', 'ceil', 99, gate)}<svg class="gate-arch" viewBox="0 0 760 820" aria-hidden="true"><defs><radialGradient id="halo" cx="50%" cy="58%" r="50%"><stop offset="0" stop-color="${halo}" stop-opacity=".22"/><stop offset="1" stop-color="${halo}" stop-opacity="0"/></radialGradient></defs>
      <ellipse class="halo" cx="380" cy="470" rx="360" ry="360"/>
      <path class="a" d="M150 820V330C150 170 260 70 380 20 500 70 610 170 610 330V820"/>
      <path class="a2" d="M120 820V320C120 150 245 45 380-6 515 45 640 150 640 320V820M180 820V340C180 190 280 100 380 56 480 100 580 190 580 340V820"/>
      <path class="a" d="M380 20v-14M372 12h16M150 420h-22M610 420h22M150 600h-22M610 600h22"/></svg>${scenery('spires', 'floor', 98, gate)}
    <div class="ts-in">
      <p class="ts-sub">E-PORTFOLIO · ENSEEIHT</p>
      <h1 class="ts-name">Alexandre Lacouture</h1>
      ${flourish(' class="ts-flo"')}
      <p class="ts-line">${txt(d.person.headline)}</p>
      <ul class="menu">${ZONES.map((z) => `<li><a href="#${z.id}">${esc(zName(z))}<small>— ${esc(zArea(z))}</small>${counts[z.id] ? `<span class="m-todo">${T().unwritten(counts[z.id])}</span>` : ''}</a></li>`).join('')}</ul>
      <a class="descend" href="#welcome">${T().descend}</a>
    </div></section>`;

  const abyss = `<section class="abyss" id="abyss" aria-label="${T().abyss}">
    <p class="muted"><i>${T().abyssText}</i></p>
    <button type="button" class="wall" id="wall" data-hits="0" aria-label="${T().wall}">
      <svg viewBox="0 0 360 150" aria-hidden="true">${Array.from({ length: 5 }, (_, row) => Array.from({ length: 7 }, (_, c) => `<rect class="brick" x="${c * 54 - (row % 2) * 27}" y="${row * 30}" width="52" height="28"/>`).join('')).join('')}
        <path class="crack k1" d="M180 0l-8 26 14 18-10 22"/><path class="crack k2" d="M176 66l12 20-16 22 10 20-6 22M186 44l24 10 8 20"/></svg></button>
    <div id="hidden"></div>
    <div class="foot"><span>Alexandre Lacouture · Toulouse</span><button type="button" class="draft-btn" id="draftBtn" hidden aria-expanded="false" aria-controls="draftList"></button></div>
    <div id="draftList" class="draft-list" hidden></div>
  </section>`;

  $('#world').innerHTML = title + zonesHTML + abyss;
  $$('table.stack').forEach((t) => { const h = [...t.rows[0].cells].map((c) => c.textContent); [...t.tBodies[0].rows].forEach((r) => [...r.cells].forEach((c, i) => (c.dataset.l = h[i] || ''))); });
  $('#gauge').innerHTML = ZONES.map((z) => `<a href="#${z.id}" data-z="${z.id}"><i></i><span>${esc(zName(z))}</span></a>`).join('');
  document.documentElement.style.setProperty('--glow', THEME === 'light' ? '#45577a' : '#cfe3ff');

  fitBar();
  observe();
  renderDrafts();
  bindWall();
  checkDocs();
  onScroll();
}

/* ---------- apparition des titres de zone et des tablettes, zone courante ---------- */
let zoneNow = null;
let observers = [];
function observe() {
  observers.forEach((o) => o.disconnect());
  const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); reveal.unobserve(e.target); } }), { threshold: .2 });
  $$('.area, .t').forEach((el) => reveal.observe(el));
  const where = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setZone(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.zone').forEach((z) => where.observe(z));
  observers = [reveal, where];
}
function setZone(id) {
  if (id === zoneNow) return;
  zoneNow = id;
  const z = ZONES.find((x) => x.id === id);
  document.documentElement.style.setProperty('--glow', zz(z).glow);
  $$('#gauge a').forEach((a) => (a.dataset.z === id ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
  document.title = `${zName(z)} - Alexandre Lacouture`;
}

/* ---------- parallaxe, profondeur, barre ---------- */
function onScroll() {
  const y = scrollY, vh = innerHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  $('#depth').textContent = `${Math.round(y / max * 1300)} m`;
  const past = y > vh * .6;
  $('#bar').classList.toggle('on', past);
  $('#gauge').classList.toggle('on', past);
  if (reduced()) return;
  $$('.zone, .title-screen').forEach((s) => {
    const r = s.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    $$('.layer', s).forEach((l) => { const dpt = +l.dataset.depth; l.style.transform = `translate3d(0,${Math.max(-140, Math.min(140, -r.top * dpt * .5)).toFixed(1)}px,0)`; });
  });
}

/* ---------- carte ---------- */
function bindMap() {
  const map = $('#map'), btn = $('#mapBtn');
  const open = () => {
    const counts = mapCounts;
    $('#mapBody').innerHTML = `<ul class="map-list">${ZONES.map((z) => `<li><a href="#${z.id}" class="${z.id === zoneNow ? 'here' : ''}" style="--c:${zz(z).glow}"><i></i><span><b>${esc(zName(z))}</b><small>${esc(zArea(z))}${z.id === zoneNow ? ` · ${T().here}` : ''}</small></span>${counts[z.id] ? `<em>${T().unwritten(counts[z.id])}</em>` : '<em></em>'}</a></li>`).join('')}</ul>`;
    map.hidden = false; $('#mapClose').focus();
  };
  const close = () => { map.hidden = true; btn.focus(); };
  btn.onclick = open;
  $('#mapClose').onclick = close;
  map.addEventListener('click', (e) => { if (e.target === map) close(); if (e.target.closest('.map-list a')) map.hidden = true; });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !map.hidden) close();
    if ((e.key === 'm' || e.key === 'M') && !e.target.closest('input,textarea') && map.hidden && !e.ctrlKey && !e.metaKey) open();
  });
}

/* ---------- mur cassable et salle cachée ---------- */
function bindWall() {
  const w = $('#wall');
  w.onclick = () => {
    const hits = +w.dataset.hits + 1;
    w.dataset.hits = hits;
    w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake');
    if (hits < 3) return;
    w.classList.add('broken');
    const pct = fill.total ? Math.round((1 - fill.todo / fill.total) * 100) : 0;
    const seen = $$('.area.seen').length;
    $('#hidden').innerHTML = tab(`<h3>${T().chamber}</h3><p>${T().chamberText}</p>
      <div class="stats"><div><span class="muted">${T().explored}</span><b>${seen} / 6</b></div>
      <div><span class="muted">${T().written}</span><b>${pct} %</b><div class="meter"><i style="width:${pct}%"></i></div></div>
      <div><span class="muted">${T().depthReached}</span><b>1300 m</b></div></div>`, 'wide seen').replace('class="t', 'class="hidden-room t');
    toast(T().chamber, T().broke);
    $('#hidden .t').setAttribute('tabindex', '-1'); $('#hidden .t').focus();
  };
}

let toastT;
function toast(big, small) {
  const t = $('#toast');
  t.innerHTML = `<b>${esc(big)}</b><small>${esc(small)}</small>`;
  t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

async function checkDocs() {
  const files = [...new Set($$('[data-doc]').map((a) => a.dataset.doc))];
  await Promise.all(files.map(async (f) => {
    let ok = false;
    try { ok = (await fetch(f, { method: 'HEAD', cache: 'no-cache' })).ok; } catch { ok = false; }
    if (ok) return;
    $$(`[data-doc="${CSS.escape(f)}"]`).forEach((a) => { a.classList.add('missing'); a.querySelector('.doc-state').textContent = T().missing; });
    todos.push({ zone: 'career', text: T().addFile(f) });
  }));
  renderDrafts();
}

function renderDrafts() {
  const btn = $('#draftBtn'), list = $('#draftList');
  const n = todos.length;
  btn.hidden = n === 0;
  btn.textContent = T().draft(n);
  const names = Object.fromEntries(ZONES.map((z) => [z.id, zName(z)]));
  list.innerHTML = `<ol>${todos.map((t) => `<li><a href="#${t.zone}">${esc(names[t.zone])}</a> — ${esc(t.text)}</li>`).join('')}</ol>`;
  btn.onclick = () => { list.hidden = !list.hidden; btn.setAttribute('aria-expanded', String(!list.hidden)); };
}

/* ---------- spores lumineuses, de la couleur de la zone ---------- */
function spores() {
  if (reduced()) return;
  const c = $('#spores'), x = c.getContext('2d');
  let w, h, dots, dpr;
  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    dots = Array.from({ length: Math.round(innerWidth / 22) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.8 + .4) * dpr, v: (Math.random() * .3 + .06) * dpr, p: Math.random() * 6.28 }));
  };
  size(); addEventListener('resize', size);
  let lastY = scrollY;
  const tick = (t) => {
    if (!document.hidden) {
      const col = THEME === 'light' ? '#c9a24a' : (getComputedStyle(document.documentElement).getPropertyValue('--glow').trim() || '#d6e6ff');
      const dy = (scrollY - lastY) * .15 * dpr; lastY = scrollY;
      x.clearRect(0, 0, w, h); x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 10;
      for (const d of dots) {
        d.y -= d.v + dy; d.x += Math.sin(t / 2600 + d.p) * .3;
        if (d.y < -6) { d.y = h + 6; d.x = Math.random() * w; } else if (d.y > h + 6) { d.y = -6; d.x = Math.random() * w; }
        x.globalAlpha = .2 + .5 * Math.sin(t / 1100 + d.p) ** 2;
        x.beginPath(); x.arc(d.x, d.y, d.r, 0, 6.28); x.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

start();
