// Latar bergerak tiap cerita. Kanvas gambarnya 1600 x 900, lalu dibesarkan memenuhi layar.
// Yang bergerak dibuat jadi elemen terpisah supaya tetap ringan di HP.

const ulang = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const acak = (n) => { const s = Math.sin(n * 91.7 + 13.3) * 43758.5; return s - Math.floor(s); };
const diam = (isi) => `<svg class="alas" viewBox="0 0 1600 900" aria-hidden="true">${isi}</svg>`;
// x, y, lebar, tinggi, gambar, nama gerak, pengaturan gerak
const gerak = (x, y, w, h, isi, nama, atur = '') => `<svg class="g ${nama}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${atur}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${isi}</svg>`;
const huruf = (teks, x, y, besar, warna, lain = '') => `<text x="${x}" y="${y}" font-size="${besar}" fill="${warna}" text-anchor="middle" ${lain}>${teks}</text>`;
const tegak = (teks, x, y, besar, warna) => [...teks].map((h, i) => (h === 'ー' ? `<rect x="${x - besar * .08}" y="${y + (i - .78) * besar * 1.06}" width="${besar * .16}" height="${besar * .8}" rx="3" fill="${warna}"/>` : huruf(h, x, y + i * besar * 1.06, besar, warna))).join('');
const turun = (id, warna) => `<linearGradient id="${id}" x2="0" y2="1">${warna.map((w, i) => `<stop offset="${i / (warna.length - 1)}" stop-color="${w}"/>`).join('')}</linearGradient>`;

const awan = (x, y, w, warna, lama, tunda, bayang = '#0000001a') => gerak(x, y, 300, 110,
  `<path fill="${warna}" d="M40 100a34 34 0 0 1 0-68 40 40 0 0 1 58-14 52 52 0 0 1 92 8 38 38 0 0 1 60 18 28 28 0 0 1 8 56z"/><path fill="${bayang}" d="M12 84q130 18 270-8-8 24-24 24H40q-20 0-28-16z"/>`, 'lewat', `--d:${lama}s;--j:${tunda}s;scale:${w}`);
const kelopak = (n, warna = ['#ffc2d6', '#ff94b8', '#ffe3ec']) => ulang(n, (i) => gerak(acak(i) * 1700, -40, 26, 26, `<path fill="${warna[i % 3]}" d="M13 1c9 6 11 16 0 24C2 17 4 7 13 1z"/>`, 'gugur', `--d:${6 + acak(i + 9) * 6}s;--j:${-acak(i + 4) * 12}s;scale:${.7 + acak(i + 2) * .9}`));
const lampion = (x, y, merah, i) => gerak(x, y, 80, 150,
  `<path d="M40 0v34" stroke="#160d1c" stroke-width="3"/><rect x="22" y="32" width="36" height="9" rx="3" fill="#2a1420"/><ellipse cx="40" cy="80" rx="36" ry="42" fill="${merah ? '#e8382c' : '#ffe9c2'}"/><ellipse cx="30" cy="76" rx="14" ry="34" fill="#fff" opacity=".28"/><path d="M6 66q34 12 68 0M4 82q36 14 72 0M8 98q32 12 64 0" fill="none" stroke="${merah ? '#a81d1a' : '#dcb274'}" stroke-width="2.5"/><rect x="22" y="119" width="36" height="9" rx="3" fill="#2a1420"/><path d="M40 128v18" stroke="#ffc42e" stroke-width="5" stroke-linecap="round"/>`,
  'ayun', `--d:${2.4 + acak(i) * 1.2}s;--j:${-acak(i + 3) * 3}s;--a:9deg`);

const ADEGAN = {
  // Jalanan senja dengan warung, kereta, dan lampion
  mesin: () => diam(`<defs>${turun('l0', ['#0f1f44', '#1c3563', '#8a4560', '#f0754a', '#ffbe6b'])}${turun('t0', ['#38304f', '#1b1830'])}${turun('j0', ['#ffd98a', '#ff9d3c'])}</defs>
    <rect width="1600" height="900" fill="url(#l0)"/>
    ${ulang(46, (i) => `<circle cx="${acak(i) * 1600}" cy="${acak(i + 50) * 330}" r="${1.4 + acak(i + 7) * 1.8}" fill="#fff" opacity="${.35 + acak(i + 2) * .5}"/>`)}
    <g transform="translate(64)"><path fill="#5a3f6b" d="M390 690Q600 600 700 440q14-14 34-6 20-10 38 0 20-8 34 8Q910 610 1110 690z"/><path fill="#fff3ea" d="M656 508Q690 462 702 440q12-14 32-6 20-10 38 0 20-8 34 8 14 26 46 68l-32-14-26 34-30-34-30 40-30-42-26 26z"/></g>
    ${ulang(23, (i) => { const h = 70 + Math.floor(acak(i) * 7) * 22, x = i * 72 - 20; return `<path fill="#2c2549" d="M${x} 760V${760 - h}h68V760z"/>${ulang(Math.floor(h / 26), (j) => ulang(3, (k) => (acak(i * 31 + j * 7 + k) > .5 ? `<rect x="${x + 9 + k * 18}" y="${760 - h + 10 + j * 26}" width="11" height="14" rx="1.5" fill="#ffc766"/>` : '')))}`; })}
    <path fill="#191430" d="M0 668h1600v12H0z"/>${ulang(9, (i) => `<path fill="#191430" d="M${60 + i * 190} 678h16v100h-16z"/>`)}
    <path fill="url(#t0)" d="M0 772h1600v128H0z"/><path fill="#6a5a86" d="M0 768h1600v7H0z"/><path stroke="#ffe3a8" stroke-width="7" stroke-dasharray="70 46" opacity=".5" d="M0 862h1600"/>
    <path fill="none" stroke="#0c0a1c" stroke-width="4" d="M-10 330q240 74 470 6t480 10 680-12M-10 366q240 74 470 6t480 10 680-12"/>`)
    + ulang(16, (i) => gerak(acak(i + 60) * 1500, acak(i + 20) * 280, 22, 22, '<path fill="#fff7d6" d="M11 0l2.6 8.4L22 11l-8.4 2.6L11 22l-2.6-8.4L0 11l8.4-2.6z"/>', 'kelip', `--d:${1.2 + acak(i) * 1.8}s;--j:${-acak(i + 1) * 3}s`))
    + gerak(800, 200, 170, 170, '<circle cx="85" cy="85" r="84" fill="#fff0c4"/><circle cx="60" cy="60" r="15" fill="#f3d796"/><circle cx="112" cy="108" r="22" fill="#f3d796"/>', 'bulan')
    + awan(0, 250, 1.1, '#c8687a', 46, -8) + awan(0, 340, .8, '#f29a6a', 34, -22)
    + gerak(-900, 588, 860, 82, `${ulang(3, (v) => `<g transform="translate(${v * 286})"><rect y="4" width="278" height="70" rx="12" fill="#f7f1e4"/><path fill="#2f9a62" d="M0 50h278v12H0z"/>${ulang(6, (k) => `<rect x="${16 + k * 43}" y="16" width="34" height="26" rx="4" fill="#ffd36b"/><circle cx="${28 + k * 43 + acak(v * 7 + k) * 10}" cy="35" r="6" fill="#6b3a2a"/>`)}<rect x="24" y="72" width="60" height="9" rx="4" fill="#120e22"/><rect x="194" y="72" width="60" height="9" rx="4" fill="#120e22"/></g>`)}`, 'kereta', '--d:9s')
    // Warung ramen
    + gerak(50, 626, 460, 226, `<path fill="#5b2c22" d="M24 60h412v158H24z"/><path fill="url(#j0)" d="M44 92h372v72H44z"/><path stroke="#5b2c22" stroke-width="6" d="M136 92v72M230 92v72M324 92v72"/><path fill="#7d4030" d="M24 164h412v54H24z"/><path fill="#9b5540" d="M24 164h412v9H24z"/><path fill="#2a1a33" d="M0 60L34 14h392l34 46z"/><path fill="#46305a" d="M34 14h392l6 8H28z"/>
        <circle cx="180" cy="126" r="19" fill="#5b2c22"/><path fill="#fff4e0" d="M160 112q20-22 40 0z"/><path fill="#c9372b" d="M152 164q0-24 28-24t28 24z"/><path fill="#fff4e0" d="M252 146h54q-4 20-27 20t-27-20z"/>${ulang(4, (i) => `<rect x="${70 + i * 92}" y="186" width="44" height="9" rx="4" fill="#d8a05a"/><path stroke="#d8a05a" stroke-width="5" d="M${78 + i * 92} 194v32M${106 + i * 92} 194v32"/>`)}`, 'tenang', 'scale:.8;transform-origin:0 0')
    + ulang(4, (i) => gerak(77 + i * 78.4, 672, 98, 58, `<path fill="#d6332a" d="M2 0h94v46q-24 14-47 4T2 48z"/>${huruf('ラーメン'[i], 49, 40, 38, '#fff4e0')}`, 'kibar', `--d:1.9s;--j:${-i * .28}s;scale:.8;transform-origin:0 0`))
    + ulang(3, (i) => gerak(258 + i * 10, 652, 40, 70, '<path d="M20 68q-16-18 0-34t0-32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>', 'uap', `--d:2.4s;--j:${-i * .8}s`))
    // Papan neon
    + gerak(876, 520, 74, 250, `<path stroke="#120e22" stroke-width="9" d="M37 190v60"/><rect x="3" y="3" width="68" height="196" rx="12" fill="#170f2a" stroke="#35e6cf" stroke-width="5"/>${tegak('ゲーム', 37, 62, 50, '#35e6cf')}`, 'neon', '--d:3.7s')
    + gerak(1486, 470, 82, 300, `<path stroke="#120e22" stroke-width="9" d="M41 230v70"/><rect x="3" y="3" width="76" height="232" rx="12" fill="#2a0f24" stroke="#ff6aa2" stroke-width="5"/>${tegak('ラーメン', 41, 58, 50, '#ff8db8')}`, 'neon', '--d:5.1s;--j:-2s')
    // Kucing jalan
    + gerak(-160, 786, 130, 84, `<g fill="#120d1e"><path d="M24 40q30-14 62 0l4 22H22z"/><circle cx="94" cy="34" r="19"/><path d="M80 24l2-22 14 14zM96 16L112 4l0 24z"/><path d="M26 46Q2 40 10 14" fill="none" stroke="#120d1e" stroke-width="8" stroke-linecap="round" class="ekor"/><path class="kaki" d="M28 56h9v26h-9zM70 56h9v26h-9z"/><path class="kaki dua" d="M40 56h9v26h-9zM80 56h9v26h-9z"/></g><circle cx="90" cy="32" r="3.4" fill="#ffd23c"/><circle cx="103" cy="32" r="3.4" fill="#ffd23c"/>`, 'kucing', '--d:24s;--j:-6s')
    + ulang(11, (i) => lampion(20 + i * 152, 58 + Math.sin(((i % 5) / 4) * Math.PI) * 22, i % 2 === 0, i))
    + kelopak(20),

  belok: () => diam(`<defs>${turun('l1', ['#49b6e8', '#a7e0f2', '#fff0c9'])}</defs><rect width="1600" height="900" fill="url(#l1)"/>
    <path fill="#8fd0a8" d="M0 560Q200 400 430 520T900 470t700 70v360H0z"/><path fill="#4fae74" d="M0 640Q260 520 560 620t1040-30v310H0z"/><path fill="#2f8a57" d="M0 730q400-90 820-10t780-20v200H0z"/>
    <path fill="none" stroke="#fff6de" stroke-width="86" stroke-linecap="round" d="M120 960C160 800 640 830 660 750S420 680 470 630 640 600 610 560"/><path fill="none" stroke="#e0a63a" stroke-width="6" stroke-dasharray="30 26" d="M120 960C160 800 640 830 660 750S420 680 470 630 640 600 610 560"/>
    ${ulang(26, (i) => `<path fill="#1f6b42" d="M${i * 66 - 20 + acak(i) * 30} ${728 + acak(i + 3) * 14}q6-34 14 0 8-26 14 2z"/>`)}
    <g transform="translate(1040 500)"><path fill="#fff4e0" d="M0 40h330v150H0z"/><path fill="#c9372b" d="M-22 40L22-8h286l44 48z"/>${ulang(6, (i) => `<rect x="${18 + i * 52}" y="66" width="34" height="40" rx="4" fill="#3f86b8"/>`)}<path fill="#7d4030" d="M142 124h46v66h-46z"/></g>`)
    + gerak(560, 60, 220, 220, `<g>${ulang(12, (i) => `<rect x="104" y="0" width="12" height="34" rx="6" fill="#ffcf3d" transform="rotate(${i * 30} 110 110)"/>`)}</g><circle cx="110" cy="110" r="62" fill="#ffcf3d"/>`, 'putar', '--d:18s')
    + awan(0, 110, 1.1, '#fff', 30, -6) + awan(0, 240, .8, '#fff', 22, -14) + awan(0, 40, .7, '#fff', 38, -30)
    + ulang(4, (i) => gerak(-80, 150 + i * 46, 60, 36, '<path class="sayap" d="M4 8q16-8 26 14Q40 0 56 8" fill="none" stroke="#1c3563" stroke-width="6" stroke-linecap="round"/>', 'terbang', `--d:${11 + i * 2}s;--j:${-i * 3.4}s`))
    + gerak(-260, 612, 220, 116, `<rect x="4" y="6" width="208" height="86" rx="18" fill="#ffc42e"/><path fill="#e8382c" d="M4 60h208v14H4z"/>${ulang(4, (i) => `<rect x="${18 + i * 47}" y="20" width="38" height="30" rx="6" fill="#d8f2ff"/>`)}<circle cx="54" cy="94" r="20" fill="#1c1526"/><circle cx="164" cy="94" r="20" fill="#1c1526"/><circle cx="54" cy="94" r="8" fill="#cfd4de"/><circle cx="164" cy="94" r="8" fill="#cfd4de"/>`, 'bus', '--d:10s')
    // Papan arah yang berputar bingung
    + gerak(66, 420, 22, 360, '<rect x="4" width="14" height="360" rx="6" fill="#7a4a2a"/>', 'tenang')
    + gerak(-28, 440, 210, 74, `<path fill="#fff" stroke="#3a2430" stroke-width="6" d="M34 5h170v64H34L5 37z"/>${huruf('SMA', 116, 53, 42, '#8f8792')}<path stroke="#e8382c" stroke-width="8" stroke-linecap="round" d="M62 58L172 18"/>`, 'bingung', '--d:3.2s')
    + gerak(-26, 536, 210, 74, `<path fill="#ffc42e" stroke="#3a2430" stroke-width="6" d="M6 5h170l29 32-29 32H6z"/>${huruf('SMK', 92, 53, 42, '#3a2430')}`, 'mantap', '--d:1.6s'),

  sendirian: (o) => diam(`<defs>${turun('l2', ['#2a0d1c', '#4d1226'])}${turun('g2', ['#ffb35a', '#ffe0a0'])}<clipPath id="k2"><rect x="${o - 40}" y="96" width="840" height="450" rx="18"/></clipPath></defs><rect width="1600" height="900" fill="url(#l2)"/>
    <rect x="${o - 62}" y="74" width="884" height="494" rx="26" fill="#12060d"/><rect x="${o - 40}" y="96" width="840" height="450" rx="18" fill="url(#g2)"/><g clip-path="url(#k2)"><circle cx="${o + 640}" cy="200" r="46" fill="#fff6dc"/><circle cx="${o + 722}" cy="168" r="22" fill="#f58a4b"/></g>
    ${ulang(12, (i) => `<path fill="${i % 2 ? '#8e1a30' : '#a92239'}" d="M${i * 68 - 30} 0h70v900h-70z" ${o + i * 0 && i > 10 ? 'opacity=".9"' : ''}/>`)}`)
    + `<div class="bingkai" style="left:${o - 40}px;top:96px;width:840px;height:450px">`
    + gerak(-420, 190, 1680, 260, '<path fill="#e8873a" d="M0 260V120Q210-40 420 120T840 120 1260 120 1680 120V260z"/>', 'pasir', '--d:11s;--x:420px')
    + gerak(-420, 270, 1680, 180, '<path fill="#b9501f" d="M0 180V80Q105 0 210 80T420 80 630 80 840 80 1050 80 1260 80 1470 80 1680 80V180z"/>', 'pasir', '--d:6s;--x:420px')
    + ulang(16, (i) => gerak(-60, 170 + acak(i) * 220, 60, 6, '<rect width="60" height="4" rx="2" fill="#fff3d0"/>', 'angin', `--d:${1.6 + acak(i + 5) * 2}s;--j:${-acak(i) * 4}s`)) + '</div>'
    + gerak(o + 60, -30, 640, 600, '<path fill="#fff3c9" opacity=".16" d="M300 0h40l300 600H0z"/>', 'sorot', '--d:5s')
    + `<svg class="alas" viewBox="0 0 1600 900" aria-hidden="true">${ulang(12, (i) => { const x = i * 142 - 30; return `<path fill="#6b1226" d="M${x} 900V676q0-34 34-34h62q34 0 34 34v224z"/><path fill="#d8324a" d="M${x + 10} 900V682q0-28 28-28h54q28 0 28 28v218z"/><path fill="#f25a6a" d="M${x + 22} 700q0-34 24-34h38q24 0 24 34z" opacity=".6"/>`; })}<path fill="#3a0a18" d="M0 838h1600v62H0z"/></svg>`
    + gerak(o + 610, 700, 130, 170, `<path fill="#fff" d="M10 54h110l-14 116H24z"/><path fill="#e8382c" d="M30 54h20l4 116H40zM76 54h20l-8 116H74z"/>${ulang(9, (i) => `<circle cx="${20 + (i % 5) * 23}" cy="${i > 4 ? 32 : 50}" r="16" fill="${i % 2 ? '#ffe9a8' : '#ffd257'}"/>`)}`, 'goyang', '--d:.9s')
    + ulang(7, (i) => gerak(o + 620 + i * 14, 690, 30, 30, '<circle cx="15" cy="15" r="12" fill="#ffe08a"/><circle cx="10" cy="10" r="6" fill="#fff6d8"/>', 'letup', `--d:${1.1 + acak(i) * .7}s;--j:${-acak(i + 3) * 2}s;--x:${(acak(i + 8) - .5) * 190}px`)),

  bengong: () => diam(`<defs>${turun('l3', ['#5b3fb0', '#b26ad6', '#ff9fc6', '#ffd9c4'])}</defs><rect width="1600" height="900" fill="url(#l3)"/><path fill="#fff4d8" d="M640 116a96 96 0 1 0 74 126 82 82 0 0 1-74-126z"/>`)
    + ulang(22, (i) => gerak(acak(i) * 1560, acak(i + 30) * 520, 30, 30, '<path fill="#fffbe0" d="M15 0l3.6 11.4L30 15l-11.4 3.6L15 30l-3.6-11.4L0 15l11.4-3.6z"/>', 'kelip', `--d:${1.2 + acak(i) * 2}s;--j:${-acak(i + 1) * 3}s`))
    + awan(0, 300, 1.5, '#ffe6f2', 34, -10) + awan(0, 130, 1, '#ffd0e6', 26, -20)
    // Rol film yang lewat, tiap gambar punya adegan sendiri
    + ulang(6, (i) => gerak(-300, 110 + (i % 2) * 340, 270, 190, `<rect width="270" height="190" rx="16" fill="#2c1758"/>${ulang(7, (k) => `<rect x="${14 + k * 36}" y="11" width="22" height="15" rx="4" fill="#fff"/><rect x="${14 + k * 36}" y="164" width="22" height="15" rx="4" fill="#fff"/>`)}<rect x="14" y="37" width="242" height="116" rx="8" fill="${['#ffc42e', '#35d6c2', '#ff7a59', '#6cc4ff', '#ff8db8', '#8fd96b'][i]}"/><g class="orang" stroke="#2c1758" stroke-width="10" stroke-linecap="round" fill="none"><circle cx="135" cy="68" r="12" fill="#2c1758"/><path d="M135 84v28"/><path class="kaki" d="M135 112l-18 28"/><path class="kaki dua" d="M135 112l18 28"/><path class="kaki" d="M135 92l22 10"/><path class="kaki dua" d="M135 92l-22 10"/></g>`, 'rol', `--d:15s;--j:${-i * 2.5}s`))
    + ulang(7, (i) => gerak(120 + acak(i) * 560, 860, 70, 70, '<circle cx="35" cy="35" r="32" fill="#fff" opacity=".85"/><circle cx="24" cy="24" r="8" fill="#fff"/>', 'naik', `--d:${6 + acak(i + 2) * 4}s;--j:${-i * 1.3}s;scale:${.4 + acak(i + 6) * .9}`))
    + ulang(9, (i) => gerak(i * 200 - 90, 700 + (i % 3) * 26, 380, 260, '<path fill="#fff" d="M50 260a70 70 0 0 1 0-130 80 80 0 0 1 110-60 90 90 0 0 1 150 50 60 60 0 0 1 30 140z"/><path fill="#ffd3ea" d="M30 220q150 40 330 0v40H40z"/>', 'apung', `--d:${3 + acak(i) * 2}s;--j:${-acak(i) * 4}s`)),

  rexybraw: (o) => diam(`<defs>${turun('l4', ['#04151f', '#0a3a48', '#1c7a78'])}</defs><rect width="1600" height="900" fill="url(#l4)"/><circle cx="${o + 220}" cy="210" r="130" fill="#f4ffdf"/><circle cx="${o + 180}" cy="180" r="24" fill="#d3e6bd"/><circle cx="${o + 262}" cy="262" r="34" fill="#d3e6bd"/><path fill="#0b3440" d="M0 640Q300 520 640 620t960-40v320H0z"/>
    <g fill="#08161d"><path d="M${o + 560} 740V480l-26 6 86-120 86 120-26-6v80h40l-20-30 80-60 80 60-20 30v160z"/><path d="M${o + 610} 392V320h20v72z"/></g>
    <path fill="#06242c" d="M0 740q420-50 860-10t740-20v190H0z"/><path fill="none" stroke="#061319" stroke-width="20" stroke-linecap="round" d="M${o + 40} 780Q${o + 60} 600 ${o + 30} 470M${o + 46} 620q50-30 66-96M${o + 40} 560q-46-24-62-80M${o + 86} 580q40-6 60-40"/>
    ${ulang(8, (i) => `<g transform="translate(${i * 214 + 30} ${770 + (i % 2) * 26})"><path fill="#4d7476" d="M0 80V26a26 26 0 0 1 52 0v54z"/><path fill="#7ba5a2" d="M0 80V26a26 26 0 0 1 14-23v77z"/><path stroke="#27474a" stroke-width="6" d="M26 20v28M16 30h20"/></g>`)}`)
    + [[590, 500], [650, 500], [590, 590], [668, 600], [742, 590]].map(([x, y], i) => gerak(o + x, y, 40, 54, '<path fill="#ffc42e" d="M0 54V20a20 20 0 0 1 40 0v34z"/><path stroke="#08161d" stroke-width="5" d="M20 0v54M0 30h40"/>', 'neon', `--d:${2 + i * .7}s;--j:${-i}s`)).join('')
    + ulang(7, (i) => gerak(-140, 90 + acak(i) * 300, 120, 60, '<g fill="#030b10"><ellipse cx="60" cy="32" rx="12" ry="16"/><path class="sayap" d="M52 28Q30 0 2 14q14 4 14 18 12-8 20 4 8-8 16 2zM68 28Q90 0 118 14q-14 4-14 18-12-8-20 4-8-8-16 2z"/></g>', 'terbang', `--d:${6 + acak(i + 3) * 5}s;--j:${-acak(i + 6) * 9}s;scale:${.6 + acak(i + 1) * .7}`))
    + gerak(o + 30, 470, 130, 170, '<path fill="#f4ffff" opacity=".94" d="M8 160V66a57 57 0 0 1 114 0v94l-19-16-19 16-19-16-19 16-19-16z"/><circle cx="48" cy="66" r="9" fill="#08161d"/><circle cx="84" cy="66" r="9" fill="#08161d"/><ellipse cx="66" cy="94" rx="10" ry="14" fill="#08161d"/>', 'hantu', '--d:4.4s')
    + gerak(o + 640, 640, 110, 140, '<path fill="#d8f7f0" opacity=".9" d="M6 132V56a49 49 0 0 1 98 0v76l-16-14-16 14-17-14-17 14-16-14z"/><path stroke="#08161d" stroke-width="6" stroke-linecap="round" fill="none" d="M32 56q8-10 16 0M62 56q8-10 16 0M42 78q13 14 26 0"/>', 'hantu', '--d:3.6s;--j:-1.7s')
    + ulang(4, (i) => gerak(-500, 730 + i * 34, 900, 90, '<ellipse cx="450" cy="45" rx="440" ry="36" fill="#bff5e6" opacity=".2"/>', 'kabut', `--d:${13 + i * 4}s;--j:${-i * 5}s`)),

  sekarang: () => diam(`<defs>${turun('l5', ['#7a2342', '#e2563a', '#ffa63f', '#ffe08a'])}</defs><rect width="1600" height="900" fill="url(#l5)"/><circle cx="620" cy="330" r="130" fill="#fff0b0"/>
    ${ulang(20, (i) => { const h = 130 + Math.floor(acak(i + 4) * 8) * 34, x = i * 84 - 20; return `<path fill="#b8403c" d="M${x} 780V${780 - h}h78V780z"/>${ulang(Math.floor(h / 40), (j) => ulang(3, (k) => (acak(i * 17 + j * 5 + k) > .45 ? `<rect x="${x + 11 + k * 21}" y="${794 - h + j * 40}" width="13" height="20" rx="2" fill="#ffc766"/>` : '')))}`; })}
    <path fill="#4a1a30" d="M0 770h1600v130H0z"/><path fill="#7a2d42" d="M0 764h1600v10H0z"/>`)
    + awan(0, 90, 1.2, '#ffb48a', 32, -6) + awan(0, 200, .8, '#ffd0a0', 24, -16)
    // Laptop yang mengetik sendiri
    + gerak(500, 560, 330, 240, `<rect x="26" y="4" width="278" height="190" rx="16" fill="#241826"/><rect x="40" y="18" width="250" height="160" rx="8" fill="#123a4c"/><path fill="#e6e1ea" d="M0 194h330l-16 26H16z"/><path fill="#b8b0c0" d="M130 194h70v8h-70z"/>`, 'tenang')
    + ulang(6, (i) => gerak(556 + (i % 3) * 20, 592 + i * 22, 90 + acak(i) * 90, 12, `<rect width="100%" height="12" rx="6" fill="${['#ffc42e', '#35d6c2', '#ff8db8', '#fff'][i % 4]}"/>`, 'ketik', `--d:4.8s;--j:${i * .4 - 4.8}s`))
    // Angkat beban
    + gerak(-6, 560, 250, 230, '<circle cx="125" cy="92" r="30" fill="#f2b48a"/><path fill="#3a2028" d="M94 88a31 31 0 0 1 62-6q-30 8-62 6z"/><path fill="#ffc42e" d="M88 126h74l8 64H80z"/><path fill="#33406e" d="M82 188h86l6 42h-32l-17-26-17 26H76z"/><path stroke="#3a2028" stroke-width="4" stroke-linecap="round" fill="none" d="M113 92h1M136 92h1M116 106q9 7 18 0"/>', 'tenang')
    + gerak(-20, 480, 280, 170, '<path stroke="#f2b48a" stroke-width="18" stroke-linecap="round" d="M88 164L76 52M192 164l12-112"/><path stroke="#d9dbe4" stroke-width="12" stroke-linecap="round" d="M14 44h252"/><rect x="22" y="2" width="22" height="84" rx="9" fill="#241826"/><rect x="46" y="14" width="16" height="60" rx="7" fill="#e8382c"/><rect x="236" y="2" width="22" height="84" rx="9" fill="#241826"/><rect x="218" y="14" width="16" height="60" rx="7" fill="#e8382c"/>', 'angkat', '--d:1.8s')
    // Robot teman ngulik AI
    + gerak(590, 370, 130, 150, '<path stroke="#241826" stroke-width="6" d="M65 24V8"/><circle cx="65" cy="9" r="9" fill="#e8382c"/><rect x="12" y="24" width="106" height="80" rx="26" fill="#f4f8ff"/><rect x="26" y="40" width="78" height="46" rx="18" fill="#123a4c"/><circle class="mata" cx="50" cy="62" r="8" fill="#35e6cf"/><circle class="mata" cx="80" cy="62" r="8" fill="#35e6cf"/><path fill="#ffc42e" d="M48 108h34l-17 36z"/>', 'apung', '--d:2.2s'),

  jepang: (o) => diam(`<defs>${turun('l6', ['#ff8fa8', '#ffc0c2', '#fff0dc'])}</defs><rect width="1600" height="900" fill="url(#l6)"/>
    <path fill="#5b73b8" d="M${o - 330} 760Q${o + 90} 600 ${o + 250} 300q16-20 40-8 24-14 48 0 26-12 42 10Q${o + 540} 610 ${o + 960} 760z"/><path fill="#fff" d="M${o + 192} 404Q${o + 230} 340 ${o + 250} 300q16-20 40-8 24-14 48 0 26-12 42 10 20 40 60 100l-46-18-32 50-38-48-38 56-40-56-30 34z"/>
    <path fill="#ffd9e2" d="M0 650q240-60 520 0t560-6 520 0v250H0z"/><path fill="#c4556f" d="M0 708h1600v14H0z"/>${ulang(14, (i) => `<path fill="#c4556f" d="M${i * 124 + 20} 718h18v70h-18z"/>`)}<path fill="#f58aa6" d="M0 780h1600v120H0z"/><path fill="#ffb9cb" d="M0 776h1600v12H0z"/>`)
    + gerak(o + 500, 70, 210, 210, '<circle cx="105" cy="105" r="100" fill="#e2263a"/>', 'denyut', '--d:3s')
    + awan(0, 420, 1.2, '#fff', 30, -8) + awan(0, 60, .9, '#fff', 24, -15)
    + gerak(-1100, 622, 1060, 92, `<path fill="#fff" d="M6 84V30Q6 8 28 8h850q90 0 176 76z"/><path fill="#2c6fd0" d="M6 58h1020l18 14H6z"/>${ulang(17, (i) => `<rect x="${30 + i * 49}" y="22" width="34" height="24" rx="6" fill="#33406e"/>`)}<path fill="#33406e" d="M890 24q50 4 90 28h-90z"/>`, 'kereta', '--d:4.6s')
    + gerak(o + 566, 430, 320, 370, '<path fill="#d62f2a" d="M44 70h36v300H40zM240 70h36l4 300h-40z"/><path fill="#ff6a55" d="M44 70h10l-4 300H40zM240 70h10v300h-10z"/><path fill="#d62f2a" d="M14 104h292v28H14z"/><path fill="#d62f2a" d="M0 28q160 34 320 0v34q-160 26-320 0z"/><path fill="#2a1620" d="M-4 10q164 40 328 0v20q-164 36-328 0z"/><path fill="#2a1620" d="M144 60h32v52h-32z"/>', 'tenang')
    // Ikan bendera koinobori
    + gerak(o + 26, 300, 14, 480, '<rect x="2" width="10" height="480" rx="5" fill="#7a4a2a"/>', 'tenang')
    + ['#2c6fd0', '#e8382c', '#ffb02e'].map((w, i) => gerak(o + 40, 306 + i * 74, 210 - i * 26, 62, `<path fill="${w}" d="M0 8Q70-6 ${150 - i * 26} 16l${46} -14-14 28 14 28-46-12Q70 66 0 54z"/><circle cx="24" cy="27" r="11" fill="#fff"/><circle cx="22" cy="27" r="5" fill="#1c1526"/><path fill="none" stroke="#fff" stroke-width="5" d="M56 10q14 20 0 42M86 12q12 18 0 38"/>`, 'ikan', `--d:${1.3 + i * .2}s;--j:${-i * .4}s`)).join('')
    + kelopak(30, ['#fff', '#ff6f9c', '#ffd3e0']),

  kontak: () => diam(`<defs>${turun('l7', ['#ff7a2e', '#ffb02e', '#ffe58a'])}</defs><rect width="1600" height="900" fill="url(#l7)"/>`)
    + gerak(-1000, -950, 2800, 2800, ulang(16, (i) => `<path fill="#fff" opacity=".22" d="M1400 1400L1290 0h220z" transform="rotate(${i * 22.5} 1400 1400)"/>`), 'putar', '--d:40s')
    + ulang(26, (i) => gerak(acak(i) * 1560, -90, 64, 64, '<circle cx="32" cy="32" r="30" fill="#e08a00"/><circle cx="32" cy="29" r="28" fill="#ffd23c"/><path stroke="#a85a00" stroke-width="5" stroke-linecap="round" fill="none" d="M22 24v5M42 24v5M20 38q12 12 24 0"/>', 'koin', `--d:${2.4 + acak(i + 2) * 2.4}s;--j:${-acak(i + 5) * 5}s;scale:${.6 + acak(i + 9) * .8}`))
    + ulang(30, (i) => gerak(acak(i + 40) * 1600, -40, 18, 30, `<rect width="18" height="30" rx="4" fill="${['#e8382c', '#2c6fd0', '#35d6c2', '#fff', '#ff8db8'][i % 5]}"/>`, 'gugur', `--d:${3.6 + acak(i) * 3}s;--j:${-acak(i + 3) * 6}s`)),
};

const URUT = ['mesin', 'belok', 'sendirian', 'bengong', 'rexybraw', 'sekarang', 'jepang', 'kontak'];
const KANAN = new Set(['sendirian', 'rexybraw', 'jepang']); // kaleng ada di kanan pada layar lebar

export function pasangAdegan(wadah) {
  const kotak = {};
  for (const id of URUT) {
    const d = document.createElement('div');
    d.className = 'adegan ' + id;
    d.innerHTML = `<div class="papan">${ADEGAN[id](KANAN.has(id) ? 820 : 0)}</div>`;
    wadah.append(d); kotak[id] = d;
  }
  let kini = null, lapis = 1, jam = 0;
  const jalan = kotak.mesin;
  return {
    ukur(awal) {
      for (const id of URUT) {
        const d = kotak[id], w = d.clientWidth || wadah.clientWidth, h = id === 'mesin' ? awal.offsetHeight : innerWidth >= 900 ? innerHeight : Math.ceil(innerHeight * .6);
        const s = Math.max(w / 1600, h / 900), sisa = 1600 * s - w;
        d.style.height = h + 'px';
        const geser = id === 'mesin' ? (innerWidth >= 900 ? 0 : .5) : KANAN.has(id) ? 1 : 0;
        d.firstElementChild.style.transform = `translate(${-sisa * geser}px,${h - 900 * s}px) scale(${s})`;
      }
    },
    gulir(atas, tinggi) { jalan.style.transform = `translateY(${atas}px)`; jalan.classList.toggle('mati', atas < -tinggi);
      if (atas < 0 && !URUT.some((n) => kotak[n].classList.contains('ada'))) kotak.belok.classList.add('ada'); },
    tampil(id, x, y) {
      if (kini === id) return;
      const lama = kini; kini = id;
      if (id === 'mesin') return;
      const d = kotak[id];
      d.style.zIndex = ++lapis; d.style.setProperty('--px', x + 'px'); d.style.setProperty('--py', y + 'px');
      d.classList.remove('masuk'); void d.offsetWidth; d.classList.add('ada', 'masuk');
      clearTimeout(jam);
      jam = setTimeout(() => URUT.forEach((n) => { if (n !== kini && n !== 'mesin' && !(kini === 'mesin' && n === lama)) kotak[n].classList.remove('ada', 'masuk'); }), 1000);
    },
  };
}
