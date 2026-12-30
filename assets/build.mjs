// Draws the README graphics in a light and a dark version.
// Run: node assets/build.mjs
import { writeFileSync } from 'node:fs';

const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono','DejaVu Sans Mono',monospace";
const INK = '#11130f';
const BONE = '#f1f2e9';

// Colours follow the portfolio at mnasirayub.vercel.app.
const themes = {
  dark: {
    bg: INK, panel: '#1c1e19', line: '#36392f', text: BONE, muted: '#a5a99d',
    accent: '#c6fa5f', fill: '#c6fa5f', warn: '#ee8259', dot: '#2b2e25', off: '#6b7060',
    mLine: '#c6fa5f', mStroke: 'none',
  },
  light: {
    bg: '#f4f5ec', panel: '#ffffff', line: '#d3d7c4', text: '#17200f', muted: '#5f6554',
    accent: '#4d6a14', fill: '#c6fa5f', warn: '#c2502a', dot: '#dde1cd', off: '#9aa08a',
    mLine: '#17200f', mStroke: '#17200f',
  },
};

const base = `text{font-family:${SANS}}.m{font-family:${MONO}}
.blink{animation:blink 5s infinite}
@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}`;
const still = (extra = '') => `@media (prefers-reduced-motion:reduce){*{animation:none!important}${extra}}`;

const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>${title}</title>
<style>${base}${css}</style>
${body}
</svg>
`;

// The mascot is drawn around 0,0 so a parent <g> can place and scale it.
const tv = (t) => `<g stroke-linecap="round">
<path d="M-14 -44L-30 -70M10 -44L30 -72" stroke="${t.mLine}" stroke-width="3.5" fill="none"/>
<circle cx="-30" cy="-70" r="4.5" fill="${t.mLine}"/><circle cx="30" cy="-72" r="4.5" fill="${t.mLine}"/>
<rect x="-36" y="44" width="20" height="12" rx="4" fill="${t.mLine}"/><rect x="16" y="44" width="20" height="12" rx="4" fill="${t.mLine}"/>
<rect x="-58" y="-44" width="116" height="92" rx="20" fill="${t.fill}" stroke="${t.mStroke}" stroke-width="2.5"/>
<rect x="-46" y="-32" width="74" height="68" rx="12" fill="${INK}"/>
<circle cx="43" cy="-18" r="6" fill="${INK}"/><circle cx="43" cy="2" r="6" fill="${INK}"/>
<path d="M37 20h12M37 28h12" stroke="${INK}" stroke-width="3"/>
<g class="eyes">
<g transform="translate(-23 2)"><rect class="blink" x="-5.5" y="-11" width="11" height="22" rx="5.5" fill="${BONE}"/></g>
<g transform="translate(5 2)"><rect class="blink" x="-5.5" y="-11" width="11" height="22" rx="5.5" fill="${BONE}"/></g>
</g>
</g>`;

const thumb = (t, title, css, caption, body) => svg(640, 320, title, css, `
<rect x=".75" y=".75" width="638.5" height="318.5" rx="16" fill="${t.panel}" stroke="${t.line}" stroke-width="1.5"/>
${body}
<text class="m" x="36" y="292" font-size="17" fill="${t.muted}">${caption}</text>`);

// ---------- hero ----------

const hero = (t) => {
  const CW = 10.8, TY = 400, TX = 64, CYCLE = 12, STEP = 3;
  const words = ['watch', 'phone', 'web', 'smart-board'];
  const wx = TX + 12 * CW; // after "$ ship --to "
  const pct = (s) => ((s / CYCLE) * 100).toFixed(3);

  const cursorFrames = words.map((w, k) => `@keyframes c${k}{0%{transform:translateX(0)}${
    [...w].map((_, i) => `${pct(0.3 + i * 0.07)}%{transform:translateX(${((i + 1) * CW).toFixed(1)}px)}`).join('')
  }100%{transform:translateX(${(w.length * CW).toFixed(1)}px)}}`).join('\n');

  const typed = words.map((w, k) => `<g class="wd w${k}" style="animation-delay:${k * STEP}s">${
    [...w].map((c, i) => `<text class="m ch" x="${(wx + i * CW).toFixed(1)}" y="${TY}" font-size="18" fill="${t.text}" style="animation-delay:${(k * STEP + 0.3 + i * 0.07).toFixed(2)}s">${c}</text>`).join('')
  }<g transform="translate(${wx + 1} ${TY - 15})"><g class="cur" style="animation:c${k} ${CYCLE}s step-end ${k * STEP}s infinite"><rect class="bl" width="9.5" height="19" fill="${t.accent}"/></g></g></g>`).join('\n');

  const css = `
.in{animation:in .8s cubic-bezier(.2,.7,.2,1) both}
@keyframes in{from{opacity:0;transform:translateY(12px)}}
.spin{animation:spin 30s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.dev{color:${t.off};animation:hl ${CYCLE}s infinite}
@keyframes hl{0%{color:${t.off}}2%,23%{color:${t.accent}}25%,100%{color:${t.off}}}
.lit{opacity:.3;animation:lit ${CYCLE}s infinite}
@keyframes lit{0%{opacity:.3}2%,23%{opacity:1}25%,100%{opacity:.3}}
.d1,.d1 .lit{animation-delay:3s}.d2,.d2 .lit{animation-delay:6s}.d3,.d3 .lit{animation-delay:9s}
.sync{transform:translateX(666px);animation:sync ${CYCLE}s ease-in-out infinite}
@keyframes sync{0%,21%{transform:translateX(666px)}25%,46%{transform:translateX(746px)}50%,71%{transform:translateX(895px)}75%,96%{transform:translateX(1113px)}100%{transform:translateX(666px)}}
.td{animation:td 1.2s infinite}
@keyframes td{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-3px)}}
.rip{animation:rip 2s ease-out infinite}
@keyframes rip{0%{transform:scale(.2);opacity:.9}100%{transform:scale(1);opacity:0}}
.wd{opacity:0;animation:wd ${CYCLE}s step-end infinite}
@keyframes wd{0%{opacity:1}24.6%,100%{opacity:0}}
.ch{opacity:0;animation:ch ${CYCLE}s step-end infinite}
@keyframes ch{0%{opacity:1}24%,100%{opacity:0}}
.bl{animation:bl 1s step-end infinite}
@keyframes bl{50%{opacity:0}}
${cursorFrames}
${still(`.w0,.w0 .ch{opacity:1}.cur{display:none}.d0{color:${t.accent}}.d0 .lit{opacity:1}`)}`;

  const dev = (k, body) => `<g class="dev d${k}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const label = (k, x, s) => `<text class="m dev d${k}" x="${x}" y="401" font-size="12.5" letter-spacing="1.5" text-anchor="middle" fill="currentColor">${s}</text>`;
  const bars = [18, 28, 24, 38, 32, 46, 36, 52]
    .map((h, i) => `<rect x="${860 + i * 15}" y="${340 - h}" width="9" height="${h}" rx="2"/>`).join('');

  return svg(1280, 440, 'Muhammad Nasir Ayub, Senior Software Engineer. I build software for every screen: watch, phone, web and smart board.', css, `
<defs>
<pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="${t.dot}"/></pattern>
<radialGradient id="fade" cx="74%" cy="60%" r="62%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
<mask id="glow"><rect width="1280" height="440" fill="url(#fade)"/></mask>
<clipPath id="card"><rect width="1280" height="440" rx="20"/></clipPath>
</defs>
<rect x=".75" y=".75" width="1278.5" height="438.5" rx="20" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>
<g clip-path="url(#card)"><rect y="77" width="1280" height="363" fill="url(#dots)" mask="url(#glow)"/></g>
<path d="M1 76.5H1279" stroke="${t.line}" stroke-width="1.5"/>

<text x="64" y="50" font-size="27" font-weight="700" textLength="50" lengthAdjust="spacingAndGlyphs" fill="${t.text}">mna</text>
<g transform="translate(130 40)"><g class="spin"><path d="M0 -9V9M-9 0H9M-6.4 -6.4L6.4 6.4M-6.4 6.4L6.4 -6.4" stroke="${t.accent}" stroke-width="2.6" stroke-linecap="round"/></g></g>
<text class="m" x="1216" y="46" font-size="12.5" letter-spacing="1.3" text-anchor="end" fill="${t.muted}">31.5204° N  74.3587° E  ·  LAHORE, PK</text>

<text class="m in" x="64" y="136" font-size="14" letter-spacing="2.6" fill="${t.accent}">+ SENIOR SOFTWARE ENGINEER</text>
<text class="in" style="animation-delay:.08s" x="61" y="210" font-size="70" font-weight="700" letter-spacing="-3" fill="${t.text}">Muhammad</text>
<text class="in" style="animation-delay:.16s" x="61" y="282" font-size="70" font-weight="700" letter-spacing="-3" fill="${t.text}">Nasir Ayub<tspan fill="${t.accent}">.</tspan></text>
<text class="in" style="animation-delay:.24s" x="64" y="330" font-size="22" fill="${t.muted}">I build software for every screen.</text>

<text class="m" x="${TX}" y="${TY}" font-size="18" textLength="${(11 * CW).toFixed(1)}" fill="${t.muted}"><tspan fill="${t.accent}">$</tspan> ship --to</text>
${typed}

${dev(0, `
<path d="M651 276l3-14h24l3 14M651 338l3 14h24l3-14" opacity=".6"/>
<rect x="640" y="276" width="52" height="62" rx="16" fill="${t.bg}"/>
<path d="M695 298v10" opacity=".6"/>
<text class="m" x="666" y="307" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10:09</text>
<path d="M653 320h26" opacity=".35"/>
<path class="lit" d="M653 320h17" stroke="${t.accent}"/>`)}
${dev(1, `
<rect x="712" y="222" width="68" height="130" rx="12" fill="${t.bg}"/>
<path d="M739 233h14" opacity=".6"/>
<rect x="720" y="246" width="36" height="14" rx="7"/>
<rect class="lit" x="740" y="266" width="32" height="14" rx="7" fill="${t.accent}" stroke="none"/>
<rect x="720" y="286" width="28" height="14" rx="7"/>
<rect class="lit" x="742" y="306" width="30" height="14" rx="7" stroke="${t.accent}"/>
<g fill="${t.accent}" stroke="none" class="lit"><circle class="td" cx="751" cy="313" r="1.8"/><circle class="td" style="animation-delay:.15s" cx="757" cy="313" r="1.8"/><circle class="td" style="animation-delay:.3s" cx="763" cy="313" r="1.8"/></g>
<rect x="720" y="330" width="52" height="12" rx="6" opacity=".45"/>`)}
${dev(2, `
<rect x="800" y="216" width="190" height="136" rx="10" fill="${t.bg}"/>
<path d="M800 238h190M846 238v114"/>
<g fill="currentColor" stroke="none"><circle cx="814" cy="227" r="2.5"/><circle cx="823" cy="227" r="2.5"/><circle cx="832" cy="227" r="2.5"/></g>
<rect x="852" y="222" width="92" height="10" rx="5" opacity=".45"/>
<path class="lit" d="M812 254h22" stroke="${t.accent}"/>
<path d="M812 268h18M812 282h22M812 296h14" opacity=".6"/>
<rect x="858" y="250" width="34" height="24" rx="4"/><rect x="900" y="250" width="34" height="24" rx="4"/><rect x="942" y="250" width="34" height="24" rx="4"/>
<g class="lit" fill="${t.accent}" stroke="none">${bars}</g>`)}
${dev(3, `
<path d="M1062 334l-12 18M1164 334l12 18"/>
<rect x="1010" y="190" width="206" height="144" rx="8" fill="${t.bg}"/>
<rect x="1018" y="198" width="190" height="128" rx="3" opacity=".45"/>
<path d="M1030 213h24M1092 213h24M1154 213h24" opacity=".6"/>
<rect x="1030" y="224" width="48" height="22" rx="4"/><rect x="1030" y="252" width="48" height="22" rx="4"/><rect x="1030" y="280" width="48" height="22" rx="4"/>
<rect x="1092" y="224" width="48" height="22" rx="4"/>
<rect class="lit" x="1092" y="252" width="48" height="22" rx="4" fill="${t.accent}" stroke="none"/>
<rect x="1154" y="224" width="48" height="22" rx="4"/>
<g transform="translate(1128 268)" class="lit" stroke="${t.accent}"><circle class="rip" r="17" vector-effect="non-scaling-stroke"/><circle class="rip" style="animation-delay:1s" r="17" vector-effect="non-scaling-stroke"/><circle r="3.5" fill="${t.text}" stroke="none"/></g>`)}

<path d="M640 372H1216" stroke="${t.line}" stroke-width="1.5"/>
<path d="M666 368v8M746 368v8M895 368v8M1113 368v8" stroke="${t.off}" stroke-width="1.5"/>
<g transform="translate(0 372)"><circle class="sync" r="4.5" fill="${t.accent}"/></g>
${label(0, 666, 'WATCH')}${label(1, 746, 'PHONE')}${label(2, 895, 'WEB')}${label(3, 1113, 'SMART BOARD')}`);
};

// ---------- project thumbnails ----------

const peekMascot = (t) => thumb(t, 'A small TV-shaped mascot whose eyes follow a moving cursor. It jumps when the cursor pokes it.', `
.ptr{transform:translate(140px,96px);animation:ptr 8s ease-in-out infinite}
@keyframes ptr{0%,100%{transform:translate(140px,96px)}20%{transform:translate(500px,84px)}40%{transform:translate(540px,232px)}52%{transform:translate(402px,176px)}55%{transform:translate(388px,176px)}58%{transform:translate(402px,176px)}80%{transform:translate(150px,236px)}}
.eyes{transform:translate(-6px,-4px);animation:look 8s ease-in-out infinite}
@keyframes look{0%,100%{transform:translate(-6px,-4px)}20%{transform:translate(7px,-4px)}40%{transform:translate(7px,4px)}52%,58%{transform:translate(7px,0)}80%{transform:translate(-6px,4px)}}
.hop{animation:hop 8s infinite}
@keyframes hop{0%,55%,62%,66%,100%{transform:translateY(0)}58%{transform:translateY(-18px)}64%{transform:translateY(-6px)}}
.bang{opacity:0;animation:bang 8s infinite}
@keyframes bang{0%,55%,72%,100%{opacity:0}57%,67%{opacity:1}}
${still()}`, '&lt;peek-mascot character="tv"&gt;', `
<g transform="translate(320 168) scale(1.2)"><g class="hop">${tv(t)}</g></g>
<text class="bang" x="408" y="92" font-size="40" font-weight="700" fill="${t.accent}">!</text>
<g class="ptr"><path d="M0 0v22l6-5.5 4.5 10 4-1.8-4.5-10H18z" fill="${t.text}" stroke="${t.panel}" stroke-width="2" stroke-linejoin="round"/></g>`);

const peekboard = (t) => {
  const glyph = [
    (x, y) => `<text class="m" x="${x + 14}" y="${y + 19.5}" font-size="15" font-weight="700" text-anchor="middle" fill="${t.muted}">T</text>`,
    (x, y) => `<path d="M${x + 6} ${y + 21}l6-8 4 5 3-3 4 6z" fill="${t.muted}"/><circle cx="${x + 20}" cy="${y + 9}" r="2.4" fill="${t.muted}"/>`,
    (x, y) => `<path d="M${x + 9} ${y + 6}h7l4 4v12h-11z" fill="none" stroke="${t.muted}" stroke-width="1.8" stroke-linejoin="round"/>`,
  ];
  const long = [170, 120, 200], short = [90, 70, 120];
  const rows = [-3, -2, -1, 0, 1, 2, 3].map((i) => {
    const k = ((i % 3) + 3) % 3, x = 264, y = 48 + i * 52;
    return `<rect x="${x}" y="${y}" width="332" height="44" rx="10" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>
<rect x="${x + 10}" y="${y + 8}" width="28" height="28" rx="7" fill="${t.panel}" stroke="${t.line}" stroke-width="1.5"/>${glyph[k](x + 10, y + 8)}
<path d="M${x + 52} ${y + 17}h${long[k]}" stroke="${t.muted}" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<path d="M${x + 52} ${y + 29}h${short[k]}" stroke="${t.muted}" stroke-width="5" stroke-linecap="round" opacity=".3"/>`;
  }).join('\n');
  return thumb(t, 'A mascot beside a short list of copied items. New copies arrive at the top and the oldest fade out at the bottom.', `
.feed{animation:feed 9s cubic-bezier(.3,.8,.3,1) infinite}
@keyframes feed{0%{transform:translateY(0)}7%,33.3%{transform:translateY(52px)}40.3%,66.6%{transform:translateY(104px)}73.6%,100%{transform:translateY(156px)}}
.eyes{transform:translate(7px,-2px);animation:look 9s infinite}
@keyframes look{0%,7%,33.3%,40.3%,66.6%,73.6%,100%{transform:translate(7px,-2px)}3%,36.6%,70%{transform:translate(7px,-6px)}}
${still()}`, '15 copies · 0 on disk', `
<defs>
<clipPath id="win"><rect x="258" y="44" width="344" height="216"/></clipPath>
<linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.panel}" stop-opacity="0"/><stop offset="1" stop-color="${t.panel}"/></linearGradient>
</defs>
<g transform="translate(138 158)">${tv(t)}</g>
<g clip-path="url(#win)"><g class="feed">${rows}</g></g>
<rect x="258" y="196" width="344" height="66" fill="url(#fd)"/>
<rect x="264" y="48" width="332" height="44" rx="10" fill="none" stroke="${t.accent}" stroke-width="2"/>`);
};

const powerGlance = (t) => {
  const levels = [18, 46, 71, 94], names = [70, 56, 78, 48];
  const rows = levels.map((p, i) => {
    const cy = 68 + i * 46, c = i === 0 ? t.warn : t.accent;
    return `<circle cx="198" cy="${cy}" r="12" fill="none" stroke="${t.off}" stroke-width="1.8"/><circle cx="198" cy="${cy}" r="3" fill="${t.off}"/>
<path d="M222 ${cy}h${names[i]}" stroke="${t.muted}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
<rect x="318" y="${cy - 8}" width="84" height="16" rx="5" fill="none" stroke="${t.off}" stroke-width="1.5"/><rect x="404" y="${cy - 3}" width="3" height="6" rx="1" fill="${t.off}"/>
<g transform="translate(321 ${cy - 5})"${i === 0 ? ' class="low"' : ''}><rect class="grow" style="animation-delay:${(0.2 + i * 0.12).toFixed(2)}s" width="${(78 * p / 100).toFixed(1)}" height="10" rx="3" fill="${c}"/></g>
<text class="m" x="452" y="${cy + 5}" font-size="14" text-anchor="end" fill="${i === 0 ? t.warn : t.text}">${p}%</text>`;
  }).join('\n');
  return thumb(t, 'A tray panel listing four wireless devices with battery bars, lowest first. The lowest, at 18 percent, pulses as a warning.', `
.grow{animation:grow 1s cubic-bezier(.2,.7,.2,1) both}
@keyframes grow{from{transform:scaleX(0)}}
.low{animation:low 1.6s ease-in-out infinite}
@keyframes low{50%{opacity:.35}}
${still()}`, 'lowest battery first', `
<rect x="170" y="34" width="300" height="212" rx="14" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>
<path d="M308 245.5l12 12 12-12" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5" stroke-linejoin="round"/>
${rows}
<g class="low"><rect x="306" y="270" width="24" height="13" rx="3.5" fill="none" stroke="${t.warn}" stroke-width="1.8"/><rect x="332" y="274" width="2.5" height="5" rx="1" fill="${t.warn}"/><rect x="309" y="273" width="5" height="7" rx="1.5" fill="${t.warn}"/></g>`);
};

const caliber = (t) => {
  const handles = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${t.accent}" stroke-width="1.5" stroke-dasharray="4 3"/>${
    [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => `<rect x="${a - 3.5}" y="${b - 3.5}" width="7" height="7" fill="${t.accent}"/>`).join('')}`;
  const layers = ['Time', 'Date', 'Steps'], knobs = [520, 478, 548];
  const rows = layers.map((name, i) => {
    const y = 74 + i * 56;
    return `<rect x="330" y="${y}" width="270" height="46" rx="10" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>
<text class="m" x="348" y="${y + 28}" font-size="15" fill="${t.text}">${name}</text>
<path d="M440 ${y + 23}h140" stroke="${t.line}" stroke-width="4" stroke-linecap="round"/><circle cx="${knobs[i]}" cy="${y + 23}" r="7" fill="${t.muted}"/>
<g class="p p${i}"><rect x="330" y="${y}" width="270" height="46" rx="10" fill="none" stroke="${t.accent}" stroke-width="2"/><path d="M440 ${y + 23}H${knobs[i]}" stroke="${t.accent}" stroke-width="4" stroke-linecap="round"/><circle cx="${knobs[i]}" cy="${y + 23}" r="7" fill="${t.accent}"/></g>`;
  }).join('\n');
  return thumb(t, 'A watch showing 10:09 beside a list of layers: time, date and steps. A selection box moves from one layer to the next.', `
.p{opacity:0;animation:p 9s step-end infinite}
@keyframes p{0%{opacity:1}33.3%,100%{opacity:0}}
.p1{animation-delay:3s}.p2{animation-delay:6s}
${still('.p0{opacity:1}')}`, '240 × 240 px', `
<path d="M130 70l5-30h82l5 30M130 230l5 30h82l5-30" fill="none" stroke="${t.off}" stroke-width="2" stroke-linejoin="round"/>
<rect x="96" y="70" width="160" height="160" rx="42" fill="${t.bg}" stroke="${t.off}" stroke-width="2.5"/>
<circle cx="176" cy="150" r="64" fill="none" stroke="${t.line}" stroke-width="5"/>
<circle cx="176" cy="150" r="64" fill="none" stroke="${t.accent}" stroke-width="5" stroke-linecap="round" stroke-dasharray="273 999" transform="rotate(-90 176 150)"/>
<text x="176" y="160" font-size="36" font-weight="700" textLength="92" lengthAdjust="spacingAndGlyphs" text-anchor="middle" fill="${t.text}">10:09</text>
<text class="m" x="176" y="183" font-size="12" letter-spacing="2" text-anchor="middle" fill="${t.muted}">WED 30</text>
<g class="p p0">${handles(122, 128, 108, 38)}</g>
<g class="p p1">${handles(140, 170, 72, 18)}</g>
<g class="p p2">${handles(104, 78, 144, 144)}</g>
${rows}`);
};

// ---------- footer ----------

const footer = (t) => svg(1280, 170, 'Always building. A mascot peeks over the line.', `
.peek{animation:peek 10s ease-in-out infinite}
@keyframes peek{0%,6%,96%,100%{transform:translateY(72px)}14%,88%{transform:translateY(0)}}
.eyes{animation:look 10s ease-in-out infinite}
@keyframes look{0%,22%,82%,100%{transform:translate(0,0)}30%,58%{transform:translate(-7px,0)}66%,76%{transform:translate(6px,-3px)}}
${still()}`, `
<defs><clipPath id="above"><rect width="1280" height="127"/></clipPath></defs>
<text x="0" y="100" font-size="46" font-weight="700" letter-spacing="-1.2" fill="${t.text}">Always building<tspan fill="${t.accent}">.</tspan></text>
<g clip-path="url(#above)"><g transform="translate(1150 106)"><g class="peek">${tv(t)}</g></g></g>
<path d="M0 128H1280" stroke="${t.line}" stroke-width="2"/>
<text class="m" x="1" y="156" font-size="12" letter-spacing="1.5" fill="${t.muted}">MNA  ·  LAHORE, PK  ·  31.5204° N  74.3587° E</text>`);

const graphics = { hero, 'peek-mascot': peekMascot, peekboard, powerglance: powerGlance, caliber, footer };
for (const [name, draw] of Object.entries(graphics))
  for (const [mode, t] of Object.entries(themes))
    writeFileSync(new URL(`${name}-${mode}.svg`, import.meta.url), draw(t));
