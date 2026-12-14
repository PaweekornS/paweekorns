// Builds assets/ocean/stack.svg. Edit STACK below, then run: node scripts/build-stack.js
// Icons in scripts/icons come from Simple Icons (CC0): https://simpleicons.org
const fs = require('fs');
const path = require('path');

const STACK = [
  ['LANGUAGES', [['Python', 'python', '#FFD43B'], ['SQL', null, '#7FDBFF'], ['TypeScript', 'typescript', '#3178C6'], ['JavaScript', 'javascript', '#F7DF1E']]],
  ['ML & LLM', [['PyTorch', 'pytorch', '#EE4C2C'], ['scikit-learn', 'scikitlearn', '#F7931E'], ['OpenCV', 'opencv', '#7B68F0'], ['LangChain', 'langchain', '#3BC9DB'], ['vLLM', 'vllm', '#FDB515'], ['MS-Swift', 'modelscope', '#8E7DFF']]],
  ['WEB', [['React', 'react', '#61DAFB'], ['Next.js', 'nextdotjs', '#FFFFFF'], ['Node.js', 'nodedotjs', '#5FA04E'], ['FastAPI', 'fastapi', '#009688'], ['Streamlit', 'streamlit', '#FF4B4B']]],
  ['DATABASES', [['PostgreSQL', 'postgresql', '#6B93F0'], ['MySQL', 'mysql', '#5DA9DD'], ['MariaDB', 'mariadb', '#C0765A'], ['Redis', 'redis', '#FF4438'], ['Qdrant', 'qdrant', '#DC244C'], ['Neo4j', 'neo4j', '#5E9BE0']]],
  ['HPC', [['Slurm', null, '#3BC9DB'], ['Apptainer', null, '#7FDBFF'], ['Linux', 'linux', '#FCC624']]],
];

const W = 840, PAD = 32, ROW0 = 84, ROW_H = 40, PILL_H = 28, PILLS_X = 150, GAP = 8;
const CHAR_W = 7.3; // mono 12px, with room for fallback fonts
const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'Fira Code', Consolas, monospace";
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const iconPath = slug => {
  const svg = fs.readFileSync(path.join(__dirname, 'icons', `${slug}.svg`), 'utf8');
  return svg.match(/<path d="([^"]+)"/)[1];
};

const pill = ([name, slug, color], x, y) => {
  const w = Math.round(name.length * CHAR_W + 46);
  const icon = slug
    ? `<path transform="translate(12 7) scale(0.5833)" d="${iconPath(slug)}" fill="${color}"/>`
    : `<text x="19" y="18.5" text-anchor="middle" font-weight="700" font-size="11" fill="${color}">&gt;_</text>`;
  return [w, `<g transform="translate(${x} ${y})"><rect x="0.5" y="0.5" width="${w - 1}" height="${PILL_H - 1}" rx="${PILL_H / 2}" fill="#0B2A44" stroke="#123E5C"/>${icon}<text x="34" y="18.5" fill="#D6EEF8">${esc(name)}</text></g>`];
};

const rows = STACK.map(([label, items], r) => {
  const y = ROW0 + r * ROW_H;
  let x = PILLS_X;
  const pills = items.map(item => {
    const [w, svg] = pill(item, x, y);
    x += w + GAP;
    return svg;
  });
  if (x - GAP > W - PAD) throw new Error(`Row "${label}" is too wide (${x - GAP}px); split it or shorten names`);
  return `<text x="${PAD}" y="${y + 18.5}" font-size="11" letter-spacing="1" fill="#6F97B0">${esc(label)}</text>\n    ${pills.join('\n    ')}`;
});

const H = ROW0 + STACK.length * ROW_H + 16;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech stack">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="#071C30" stroke="#123E5C"/>
  <text x="${PAD}" y="44" font-family="${SANS}" font-size="20" font-weight="700" fill="#E6F7FF">Tech stack</text>
  <rect x="${PAD}" y="56" width="56" height="3" rx="1.5" fill="#3BC9DB"/>
  <g font-family="${MONO}" font-size="12">
    ${rows.join('\n    ')}
  </g>
</svg>
`;
const out = path.join(__dirname, '..', 'assets', 'ocean', 'stack.svg');
fs.writeFileSync(out, svg);
console.log(`wrote ${path.relative(process.cwd(), out)} (${W}x${H})`);
console.log('alt: ' + STACK.map(([l, items]) => `${l}: ${items.map(i => i[0]).join(', ')}.`).join(' '));
