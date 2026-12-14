// Builds the contact buttons and the footer card in assets/ocean/.
// Run: node scripts/build-contact.js
// Each button is its own SVG so README can wrap it in a clickable <a>.
const fs = require('fs');
const path = require('path');

const CONTACTS = [
  ['LinkedIn', 'linkedin', '#4A9EE8'],
  ['Kaggle', 'kaggle', '#20BEFF', 'k'], // Simple Icons' Kaggle mark is a wordmark, unreadable at 18px
  ['Hugging Face', 'huggingface', '#FFD21E'],
];

const MONO = "'JetBrains Mono', 'Fira Code', Consolas, monospace";
const OUT = path.join(__dirname, '..', 'assets', 'ocean');
const H = 40, CHAR_W = 7.9; // mono 13px, with room for fallback fonts

const iconPath = slug =>
  fs.readFileSync(path.join(__dirname, 'icons', `${slug}.svg`), 'utf8').match(/<path d="([^"]+)"/)[1];

for (const [label, slug, color, glyph] of CONTACTS) {
  const w = Math.round(label.length * CHAR_W + 72);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" role="img" aria-label="${label}">
  <rect x="0.5" y="0.5" width="${w - 1}" height="${H - 1}" rx="${H / 2}" fill="#0B2A44" stroke="#1F5A7C"/>
  ${glyph
    ? `<text x="25" y="27" text-anchor="middle" font-family="${MONO}" font-size="20" font-weight="700" fill="${color}">${glyph}</text>`
    : `<path transform="translate(16 11) scale(0.75)" d="${iconPath(slug)}" fill="${color}"/>`}
  <text x="44" y="25" font-family="${MONO}" font-size="13" fill="#E6F7FF">${label.replace(/ /g, ' ')}</text>
  <text x="${w - 18}" y="25" text-anchor="end" font-family="${MONO}" font-size="13" fill="#3BC9DB">↗</text>
</svg>
`;
  fs.writeFileSync(path.join(OUT, `contact-${slug}.svg`), svg);
}

const footer = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="130" viewBox="0 0 840 130" role="img" aria-label="exit. logout. Thanks for stopping by">
  <defs><clipPath id="c"><rect width="840" height="130" rx="18"/></clipPath></defs>
  <g clip-path="url(#c)">
    <rect width="840" height="130" fill="#06182B"/>
    <path d="M0 0 H1260 V40 Q 1207 56 1155 40 T 1050 40 T 945 40 T 840 40 T 735 40 T 630 40 T 525 40 T 420 40 T 315 40 T 210 40 T 105 40 T 0 40 Z" fill="#0E4A6E" opacity="0.8">
      <animateTransform attributeName="transform" type="translate" from="-420 0" to="0 0" dur="10s" repeatCount="indefinite"/>
    </path>
    <path d="M0 0 H1260 V26 Q 1225 38 1190 26 T 1120 26 T 1050 26 T 980 26 T 910 26 T 840 26 T 770 26 T 700 26 T 630 26 T 560 26 T 490 26 T 420 26 T 350 26 T 280 26 T 210 26 T 140 26 T 70 26 T 0 26 Z" fill="#127C9C" opacity="0.55">
      <animateTransform attributeName="transform" type="translate" from="0 0" to="-280 0" dur="7s" repeatCount="indefinite"/>
    </path>
    <text x="420" y="86" text-anchor="middle" font-family="${MONO}" font-size="14"><tspan fill="#3BC9DB">~ $</tspan><tspan fill="#E6F7FF"> exit</tspan></text>
    <text x="420" y="110" text-anchor="middle" font-family="${MONO}" font-size="13" fill="#6F97B0">logout · thanks for stopping by<tspan fill="#E6F7FF"> _<animate attributeName="opacity" values="1;1;0;0" dur="1.1s" repeatCount="indefinite"/></tspan></text>
  </g>
</svg>
`;
fs.writeFileSync(path.join(OUT, 'footer.svg'), footer);
console.log('wrote', CONTACTS.map(c => `contact-${c[1]}.svg`).join(', '), '+ footer.svg');
