/* ==========================================================
   OPERASI PANGLIMA HITAM — enjin laman PdP kata nafi
   Bahasa Melayu Tingkatan 2 · RPH Makro 2 (30 minit)
   ========================================================== */
'use strict';

/* ---------- data RPH ---------- */
const PHASES = [
  { id:'induksi',  kicker:'Set Induksi · 2 minit', tone:'sun',  label:'Set Induksi', title:'Misi Penyamaran: Siapa Saya?', min:2 },
  { id:'taklimat', kicker:'Fasa 1 · Memberitahu · 5 minit', tone:'sky', label:'Fasa 1', title:'Taklimat Operasi Panglima Hitam', min:5 },
  { id:'skuadron', kicker:'Transisi · 2 minit', tone:'mint', label:'Transisi', title:'Pembentukan Skuadron Alfa & Bravo', min:2 },
  { id:'tangkap',  kicker:'Fasa 2 · Kerja Kumpulan 1 · 6 minit', tone:'sky', label:'Fasa 2', title:'Operasi Tangkap Pesalah Bahasa', min:6 },
  { id:'lesen',    kicker:'Fasa 3 · Kerja Kumpulan 2 · 7 minit', tone:'lilac', label:'Fasa 3', title:'Operasi Lesen Komando', min:7 },
  { id:'pelayaran',kicker:'Fasa 4 · Penilaian · 6 minit', tone:'mint', label:'Fasa 4', title:'Pelayaran Kata Nafi', min:6 },
  { id:'penutup',  kicker:'Penutup · 3 minit', tone:'sun', label:'Penutup', title:'Misi Tamat — Panglima Hitam', min:3 },
  { id:'simpanan', kicker:'Masa simpanan · 1 minit', tone:'mint', label:'Simpanan', title:'Masa Simpanan', min:1 },
];

const TAB_ICON = {
  home:'<path d="M4 11l8-7 8 7v8a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 19z"/><path d="M9.5 20.5V14h5v6.5"/>',
  induksi:'<path d="M12 3c3 2 4.5 5.5 4.5 9.5L19 16l-3.5-.8L14 20l-2-3.4L10 20l-1.5-4.8L5 16l2.5-3.5C7.5 8.5 9 5 12 3z"/><circle cx="12" cy="9.5" r="1.6"/>',
  taklimat:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  skuadron:'<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>',
  tangkap:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.4"/>',
  lesen:'<path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M3 15a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0"/>',
  pelayaran:'<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2 5.2-5.2 2 2-5.2z"/>',
  penutup:'<path d="M5 21V4M5 4h9v4H5M14 4h5l-2 4 2 4h-5"/>',
  simpanan:'<rect x="3.5" y="8" width="17" height="12" rx="2.5"/><path d="M9 8V6.5A1.5 1.5 0 0110.5 5h3A1.5 1.5 0 0115 6.5V8M3.5 13h17"/>',
};
const tabIcon = (name, size = 19) => `<svg class="ti" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TAB_ICON[name] || ''}</svg>`;

/* kad pratonton di muka hadapan — disusun ikut aliran RPH */
const PCARDS = [
  { to:'induksi',  kicker:'Set Induksi · 2 minit',  title:'Misi Penyamaran',           img:'assets/hero-kadet.jpg',         alt:'Empat kadet PASKAL berberet ungu memberi tabik hormat di dek kapal' },
  { to:'tangkap',  kicker:'Fasa 2 · 6 minit',       title:'Operasi Tangkap Pesalah Bahasa', img:'assets/lembaran-tangkap.jpg', alt:'Lembaran Operasi Tangkap Pesalah Bahasa' },
  { to:'lesen',    kicker:'Fasa 3 · 7 minit',       title:'Lesen Komando',              img:'assets/kad-lesen-komando.jpg',  alt:'Kad Lesen Komando dua muka' },
  { to:'pelayaran',kicker:'Fasa 4 · 6 minit',       title:'Pelayaran Kata Nafi',        img:'assets/pelayaran-kata-nafi.jpg', alt:'Skrin pembuka permainan Pelayaran Kata Nafi' },
];

const CASES = [
  { a:'Anggota itu tidak seorang juruterbang.', b:'Dia tidak bertugas di lapangan terbang.', ok:'A', word:'tidak', why:'“seorang juruterbang” ialah frasa nama, jadi kata nafi yang betul ialah “bukan”.' },
  { a:'Perwira itu bukan seorang pelancong.', b:'Perwira itu bukan gentar.', ok:'B', word:'bukan', why:'“gentar” ialah frasa adjektif, jadi kata nafi yang betul ialah “tidak”.' },
  { a:'Peralatan itu tidak untuk pelancong.', b:'Peralatan itu tidak berat.', ok:'A', word:'tidak', why:'“untuk pelancong” ialah frasa sendi nama, jadi kata nafi yang betul ialah “bukan”.' },
];

const SAIL = [
  { s:'Nakhoda itu <em>tidak</em> seorang jurutera.', fix:'bukan', why:'“seorang jurutera” ialah frasa nama (FN).', x:17, y:44, port:'Pulau Batu' },
  { s:'Kasut keselamatan itu <em>tidak</em> untuk kegunaan pelawat.', fix:'bukan', why:'“untuk kegunaan pelawat” ialah frasa sendi nama (FSN).', x:37, y:70, port:'Selat Kabus' },
  { s:'Juruteknik itu <em>bukan</em> memeriksa enjin kapal.', fix:'tidak', why:'“memeriksa enjin kapal” ialah frasa kerja (FK).', x:64, y:33, port:'Tanjung Karang' },
  { s:'Laluan ke bengkel itu <em>bukan</em> licin.', fix:'tidak', why:'“licin” ialah frasa adjektif (FA).', x:84, y:68, port:'Jeti Lama' },
];

const LICENSE = [
  { s:'Bot peronda itu <em>bukan</em> berlabuh di jeti.', fix:'tidak', why:'“berlabuh di jeti” ialah frasa kerja (FK).' },
  { s:'Encik Amir <em>tidak</em> seorang penyelam.', fix:'bukan', why:'“seorang penyelam” ialah frasa nama (FN).' },
  { s:'Bilik taklimat itu <em>bukan</em> luas.', fix:'tidak', why:'“luas” ialah frasa adjektif (FA).' },
  { s:'Pingat itu <em>tidak</em> untuk orang awam.', fix:'bukan', why:'“untuk orang awam” ialah frasa sendi nama (FSN).' },
];

const DRESS = [
  { k:'seluar',   label:'Seluar',     ref:'d-pants', tf:'translate(130 313)', hint:'Di manakah pakaian ini biasanya digunakan?' },
  { k:'baju',     label:'Baju',       ref:'d-shirt', tf:'translate(130 207)', hint:'Apakah yang menarik tentang corak baju ini?' },
  { k:'vest',     label:'Vest',       ref:'d-vest',  tf:'translate(130 211)', hint:'Apakah fungsi vest ini?' },
  { k:'kasut',    label:'Kasut but',  ref:'d-boots', tf:'translate(130 369)', hint:'Mengapakah watak ini memakai kasut but?' },
  { k:'beret',    label:'Beret',      ref:'d-hat',   tf:'translate(130 54) scale(1.12)', hint:'Apakah pekerjaan yang memakai beret ini?' },
  { k:'teropong', label:'Teropong',   ref:'d-scope', tf:'translate(130 230) scale(.66)', hint:'Apakah kegunaan alat ini?' },
];

const STAGES = {
  tangkap: [
    ['Agih bahan','1:00','60'],
    ['Individu','2:00','120'],
    ['Kumpulan','2:00','120'],
    ['Semak','1:00','60'],
  ],
  lesen: [
    ['Arahan','1:00','60'],
    ['Menjawab','4:00','240'],
    ['Kumpul & semak','2:00','120'],
  ],
};

/* ---------- keadaan ---------- */
const KEY = 'operasi-panglima-hitam-v2';
const blank = () => ({
  phase:'home', teacher:false, names:['Daniel','Alif','Danish','Fatin','Hafizah','Ummarul'],
  dressed:[], guess:null, briefing:0, stage:{ tangkap:0, lesen:0 }, q:0,
  stamp:[false,false,false], scores:{ alfa:0, bravo:0 },
  op1:[null,null,null,null,null,null], op2:[0,1,2,3,4,5].map(()=>[false,false,false,false]),
  scheme:{ q:[false,false,false,false], close:false, lesen:false }, videoBlob:null, pbdOpen:false, muted:false,
});
let S = blank();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(blank(), JSON.parse(raw));
} catch (e) { /* storan tidak tersedia */ }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

/* ---------- utiliti ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const mmss = t => `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
const phaseIndex = () => PHASES.findIndex(p => p.id === S.phase);
const studentName = i => (S.names[i] || '').trim() || `Murid ${i + 1}`;
const squadOf = i => i < 3 ? 'Alfa' : 'Bravo';

let toastTimer;
function burst(target) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = target && target.getBoundingClientRect ? target.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const host = document.createElement('div');
  host.className = 'burst';
  host.setAttribute('aria-hidden', 'true');
  const cols = ['#ffd21e', '#22a3e6', '#10b489', '#7c4dff', '#ff6fa5', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const sp = document.createElement('i');
    const ang = (Math.PI * 2 * i) / 26 + Math.random() * 0.4;
    const d = 70 + Math.random() * 110;
    sp.style.cssText = `left:${cx}px;top:${cy}px;background:${cols[i % cols.length]};--dx:${(Math.cos(ang) * d).toFixed(0)}px;--dy:${(Math.sin(ang) * d - 30).toFixed(0)}px;--rot:${Math.round(Math.random() * 720 - 360)}deg`;
    host.appendChild(sp);
  }
  document.body.appendChild(host);
  setTimeout(() => host.remove(), 1100);
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
}

/* ---------- ikon ---------- */
const ICON = {
  shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
  swim:'<path d="M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M7 8a2 2 0 104 0 2 2 0 10-4 0M13 10l5 3"/>',
  brain:'<path d="M9 4a3 3 0 00-3 3v1a3 3 0 000 6v1a3 3 0 003 3h1V4zM15 4a3 3 0 013 3v1a3 3 0 010 6v1a3 3 0 01-3 3h-1V4z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  medal:'<circle cx="12" cy="14" r="5"/><path d="M9 3l3 5 3-5"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v13M6 11H4a8 8 0 0016 0h-2M8 20h8"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
  ship:'<path d="M4 15h16l-2 4H6zM6 15V9h12v6M12 3v6"/>',
  map:'<path d="M9 3L3 5v16l6-2 6 2 6-2V3l-6 2z"/><path d="M9 3v16M15 5v16"/>',
  video:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3"/>',
  book:'<path d="M4 5a2 2 0 012-2h13v18H6a2 2 0 01-2-2z"/><path d="M8 7h8"/>',
  flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
};
const ico = (name, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ''}</svg>`;

/* ---------- kepala & kaki skrin ---------- */
function head(p, opts = {}) {
  const tone = p.tone ? ` ${p.tone}` : '';
  return `<header class="screen-head">
    <div>
      <span class="kicker${tone}">${p.kicker}</span>
      <h1 class="screen-title">${p.title}</h1>
      ${opts.sub ? `<p class="screen-sub">${opts.sub}</p>` : ''}
    </div>
    <div class="head-meta">${opts.meta || `<span class="tagpill">${p.min} minit</span>`}</div>
  </header>`;
}

function nav() {
  const i = phaseIndex();
  const total = PHASES.length;
  const prev = i <= 0 ? 'home' : PHASES[i - 1].id;
  const cur = PHASES[i];
  const penutup = cur && cur.id === 'penutup';
  const next = (i >= total - 1 || penutup) ? 'tamat' : PHASES[i + 1].id;
  const nextLabel = (i >= total - 1 || penutup) ? 'Tamat misi' : `Seterusnya · ${PHASES[i + 1].label}`;
  const pct = Math.round(((i + 1) / total) * 100);
  return `<nav class="pager" aria-label="Navigasi fasa">
    <button class="pg-btn prev" data-act="go" data-to="${prev}">◀ Sebelumnya</button>
    <div class="prog">
      <div class="prog-top"><span>Kemajuan</span><b>${i + 1}/${total}</b></div>
      <div class="prog-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${i + 1}" aria-label="Kemajuan fasa"><i style="width:${pct}%"></i></div>
      <div class="dots" aria-hidden="true">${PHASES.map((x, k) => `<i class="${k === i ? 'on' : (k < i ? 'done' : '')}"></i>`).join('')}</div>
    </div>
    <div class="pg-right">
      <button class="timer-chip" id="timer" type="button" data-act="drawer" title="Pemasa fasa — klik untuk panel guru">◷ <span>00:00</span></button>
      <button class="pg-btn next" data-act="go" data-to="${next}">${nextLabel} ▶</button>
    </div>
  </nav>`;
}

/* ---------- gambar asal (infografik RPH) ---------- */
const orig = (title, src, alt) => `<details class="orig"><summary>${title}</summary><figure class="plate"><img src="${src}" alt="${alt}"></figure></details>`;

/* ---------- muka hadapan ---------- */
function viewHome() {
  const total = PHASES.length;
  const cards = PCARDS.map(c => {
    const idx = PHASES.findIndex(p => p.id === c.to);
    const prev = idx <= 0 ? 'home' : PHASES[idx - 1].id;
    const n = idx + 1;
    const min = PHASES[idx].min;
    return `<article class="pcard">
      <header class="pcard-head">
        <span class="pcard-brand"><span class="mini-emblem" aria-hidden="true">⚓</span><span><strong>Operasi Panglima Hitam</strong><small>Bahasa Melayu · Tingkatan 2</small></span></span>
        <span class="pcard-prog"><small>Kemajuan: ${n}/${total}</small><span class="bar"><i style="width:${Math.round(n / total * 100)}%"></i></span></span>
        <span class="pcard-timer">◷ ${pad(min)}:00</span>
      </header>
      <button class="pcard-art" data-act="go" data-to="${c.to}" aria-label="Buka ${c.title}">
        <img src="${c.img}" alt="${c.alt}">
        <span class="pcard-cap"><b>${c.kicker}</b>${c.title}</span>
      </button>
      <footer class="pcard-foot">
        <button class="mini-btn" data-act="go" data-to="${prev}">◀ Sebelumnya</button>
        <span class="mini-dots" aria-hidden="true"><i class="${n === 1 ? 'on' : ''}"></i><i class="${n > 1 && n < total ? 'on' : ''}"></i><i class="${n >= total ? 'on' : ''}"></i></span>
        <button class="mini-btn next" data-act="go" data-to="${c.to}">Seterusnya ▶</button>
      </footer>
    </article>`;
  }).join('');

  return `<div class="screen home-screen">
    <section class="hero">
      <img class="hero-art" src="assets/komando.jpg" alt="Watak kartun komando PASKAL berberet ungu memberi tabik hormat di dek kapal, laut biru dan pulau di belakang">
      <div class="hero-veil" aria-hidden="true"></div>
      <div class="hero-copy">
        <span class="kicker sun">Misi pengajaran · Bahasa Melayu</span>
        <h1 class="hero-title"><span class="hero-word">Operasi</span><span class="hero-big">Panglima<br>Hitam</span></h1>
        <p class="hero-sub">Bahasa Melayu · Tingkatan 2</p>
        <button class="btn hero-cta" data-act="go" data-to="induksi">Mulakan misi <span aria-hidden="true">»</span></button>
      </div>
    </section>
    <section class="pcards" aria-label="Misi utama">${cards}</section>
    <div class="home-facts">
      <span><b>Tingkatan 2</b> 2 Bakawali</span>
      <span><b>6 murid</b> Skuadron Alfa &amp; Bravo</span>
      <span><b>30 minit</b> 8 fasa · RPH Makro 2</span>
      <span><b>Pintasan</b> <span class="kbd">←</span> <span class="kbd">→</span> fasa · <span class="kbd">T</span> mod guru · <span class="kbd">F</span> skrin penuh · <span class="kbd">Space</span> pemasa</span>
    </div>
    <p class="footer-note"><span>Operasi Panglima Hitam · laman PdP Bahasa Melayu</span><span>Hanya untuk kegunaan bilik darjah</span></p>
  </div>`;
}

/* ---------- set induksi: dress-up ---------- */
const CHAR = `<svg viewBox="0 0 260 420" role="img" aria-label="Watak komando PASKAL">
  <defs>
    <pattern id="camo" width="48" height="36" patternUnits="userSpaceOnUse">
      <rect width="48" height="36" fill="#536d88"/>
      <path d="M0 0H18L25 12 12 20 0 14M32 20L48 10V36H23Z" fill="#243d56"/>
      <path d="M27 0H48V8L35 13M0 27L12 22 20 36H0" fill="#91a9b9"/>
    </pattern>
    <g id="d-hat"><path d="M-57 10Q-66-34-8-42Q49-48 65-13L56 11Q0-1-57 10Z" fill="#263c56" stroke="#172b42" stroke-width="3"/><path d="M-55 10Q0-1 56 11" fill="none" stroke="#14283b" stroke-width="8"/><circle cx="35" cy="-15" r="10" fill="#e8c66a"/><path d="M35-22V-8M29-13Q35-4 41-13" stroke="#263c56" fill="none" stroke-width="2"/></g>
    <g id="d-shirt"><path d="M-30-45L-63-33-84 25-59 36-45 6-43 64H43L45 6 59 36 84 25 63-33 30-45 0-25Z" fill="url(#camo)" stroke="#263c56" stroke-width="3"/><path d="M0-25V64M-30-45L-15-20 0-25 15-20 30-45" stroke="#243b53" stroke-width="3" fill="none"/></g>
    <g id="d-pants"><path d="M-43-45H43L49 64H8L0-8-8 64H-49Z" fill="url(#camo)" stroke="#263c56" stroke-width="3"/><path d="M-43-34H43" stroke="#20374e" stroke-width="7"/></g>
    <g id="d-vest"><path d="M-42-46L-20-49-12-27H12L20-49 42-46 49 52H-49Z" fill="#273b4d" stroke="#162b3b" stroke-width="3"/><path d="M-30-40V-12M30-40V-12" stroke="#9ba9ad" stroke-width="6"/><rect x="-28" y="-17" width="56" height="20" rx="5" fill="#526878"/><g fill="#526878" stroke="#182c3c" stroke-width="2"><rect x="-40" y="14" width="24" height="29" rx="4"/><rect x="-12" y="14" width="24" height="29" rx="4"/><rect x="16" y="14" width="24" height="29" rx="4"/></g></g>
    <g id="d-boots" fill="#28333d" stroke="#17232d" stroke-width="3"><path d="M-46-36H-9V27H-63Q-69 13-46 7ZM9-36H46V7Q69 13 63 27H9Z"/><path d="M-40-25H-15M-40-15H-15M15-25H40M15-15H40" stroke="#8a9ba7"/></g>
    <g id="d-scope"><g stroke="#fff" stroke-width="8" fill="#fff" paint-order="stroke"><rect x="-38" y="-25" width="28" height="60" rx="9"/><rect x="10" y="-25" width="28" height="60" rx="9"/><rect x="-17" y="-10" width="34" height="20" rx="4"/></g><path d="M-30-35Q0-65 30-35" fill="none" stroke="#5b6265" stroke-width="4"/><rect x="-17" y="-10" width="34" height="20" rx="4" fill="#283d4d"/><g fill="#354e60" stroke="#172c3b" stroke-width="3"><rect x="-38" y="-25" width="28" height="60" rx="9"/><rect x="10" y="-25" width="28" height="60" rx="9"/></g><ellipse cx="-24" cy="33" rx="13" ry="6" fill="#83c5df"/><ellipse cx="24" cy="33" rx="13" ry="6" fill="#83c5df"/></g>
  </defs>
  <ellipse cx="130" cy="400" rx="62" ry="9" fill="#0E2A47" opacity=".13"/>
  <g stroke="#fff" stroke-width="12" stroke-linejoin="round" paint-order="stroke">
    <path d="M87 268H173L178 378H139L130 303 121 378H82Z" fill="#758fa2"/>
    <path d="M82 365H121V395H68Q62 383 82 378ZM139 365H178V378Q198 383 192 395H139Z" fill="#fafafa"/>
    <path d="M89 169Q68 176 61 201L43 263Q39 277 51 281Q62 284 67 270L91 220M171 169Q192 176 199 201L217 263Q221 277 209 281Q198 284 193 270L169 220" fill="#eab28c"/>
    <path d="M88 169L109 158H151L172 169 193 205 172 220 173 270H87L88 220 67 205Z" fill="#f5f0e6"/>
    <rect x="114" y="139" width="32" height="34" rx="10" fill="#d99b76"/>
    <ellipse cx="65" cy="105" rx="13" ry="20" fill="#eab28c"/>
    <ellipse cx="195" cy="105" rx="13" ry="20" fill="#eab28c"/>
    <path d="M65 86Q60 31 130 28Q200 31 195 86L190 123Q183 158 130 164Q77 158 70 123Z" fill="#f3c6a5"/>
    <path d="M66 100Q45 43 88 25Q135 1 178 29Q207 46 195 100L181 68Q144 78 108 51Q99 76 77 79Z" fill="#3b302e"/>
  </g>
  <g fill="#49322e">
    <path d="M85 86Q101 76 114 85L113 90Q100 85 86 91Z"/>
    <path d="M146 85Q159 76 175 86L174 91Q160 85 147 90Z"/>
    <ellipse cx="101" cy="105" rx="14" ry="12"/>
    <ellipse cx="159" cy="105" rx="14" ry="12"/>
  </g>
  <g fill="white"><circle cx="105" cy="101" r="5"/><circle cx="163" cy="101" r="5"/></g>
  <g fill="#e79b87" opacity=".6"><ellipse cx="84" cy="126" rx="11" ry="6"/><ellipse cx="176" cy="126" rx="11" ry="6"/></g>
  <path d="M125 119Q130 124 135 119M117 137Q130 147 143 137" fill="none" stroke="#a65c50" stroke-width="3" stroke-linecap="round"/>
  <g class="gear" data-gear="seluar"><use href="#d-pants" transform="translate(130 313)"/></g>
  <g class="gear" data-gear="baju"><use href="#d-shirt" transform="translate(130 207)"/></g>
  <g class="gear" data-gear="vest"><use href="#d-vest" transform="translate(130 211)"/></g>
  <g class="gear" data-gear="kasut"><use href="#d-boots" transform="translate(130 369)"/></g>
  <g class="gear" data-gear="beret"><use href="#d-hat" transform="translate(130 54) scale(1.12)"/></g>
  <g class="gear" data-gear="teropong"><use href="#d-scope" transform="translate(130 230) scale(.66)"/></g>
</svg>`;

function viewInduksi() {
  const p = PHASES[0];
  const done = S.dressed.length;
  const all = done === DRESS.length;
  const guessed = S.guess;
  const last = S.dressed[S.dressed.length - 1];
  const hint = last ? DRESS.find(d => d.k === last).hint : 'Pilih satu kelengkapan untuk dipasang pada watak.';
  const charHtml = S.dressed.reduce((h, k) => h.replace(`class="gear" data-gear="${k}"`, `class="gear on" data-gear="${k}"`), CHAR);
  return `<div class="screen">
    ${head(p, { sub:'Guru memakai kelengkapan busana PASKAL satu demi satu. Murid memerhati dan meneka kerjaya hanya selepas busana lengkap.', meta:`<span class="tagpill turq">${done}/6 kelengkapan</span>` })}
    <div class="dress">
      <div class="dress-stage" id="dress-stage">${charHtml}</div>
      <div class="dress-side">
        <div class="panel" style="padding:14px">
          <p class="eyebrow">Kelengkapan busana</p>
          <div class="gear-list">
            ${DRESS.map(d => {
              const on = S.dressed.includes(d.k);
              return `<button class="gear-btn${on ? ' done' : ''}" data-act="gear" data-gear="${d.k}" draggable="${!on}" ${on ? 'disabled' : ''} aria-pressed="${on}">
                <span class="g-ico"><svg viewBox="-95 -75 190 155" aria-hidden="true"><use href="#${d.ref}"/></svg></span>
                <span class="g-label">${d.label}${on ? '<span class="tick"> ✓</span>' : ''}</span>
              </button>`;
            }).join('')}
          </div>
          <p class="tiny muted" id="dress-hint" style="margin:10px 0 0" aria-live="polite">${all ? 'Semua kelengkapan sudah dipasang.' : hint}</p>
        </div>
        <div class="panel mint" style="padding:14px" id="guess-panel">
          ${all
            ? `<p class="eyebrow">Semua kelengkapan lengkap</p>
               <h3 style="font-size:18px">Siapa saya?</h3>
               <div class="guess" style="margin-top:10px">
                 ${['Jurutera','PASKAL','Nakhoda kapal'].map(g => `<button data-act="guess" data-guess="${g}" class="${guessed === g ? (g === 'PASKAL' ? 'ok' : 'no') : ''}">${g}</button>`).join('')}
               </div>
               ${guessed === 'PASKAL'
                 ? `<div class="panel lilac" style="margin-top:12px;padding:12px;display:flex;gap:12px;align-items:center">
                      <img src="assets/komando.jpg" alt="Komando PASKAL" style="width:70px;height:70px;object-fit:cover;border-radius:14px">
                      <div><p class="eyebrow" style="margin:0">Identiti disahkan</p><h4 style="font-size:17px;margin:2px 0">Pasukan Khas Laut</h4><p class="small muted" style="margin:0">PASKAL · Tentera Laut Diraja Malaysia</p></div>
                    </div>`
                 : guessed ? `<p class="note" style="margin-top:12px">Belum tepat. Cuba lagi — perhatikan beret dan corak pakaian.</p>`
                 : `<p class="tiny muted" style="margin:10px 0 0">Teka identiti watak selepas semua kelengkapan dipasang.</p>`}
            `
            : `<p class="eyebrow">Misi penyamaran</p>
               <h3 style="font-size:18px">Siapa saya?</h3>
               <p class="small muted" style="margin-top:6px">Pasang semua enam kelengkapan dahulu. Guru memakai busana sebenar di hadapan kelas.</p>
               <p class="note turq" style="margin-top:10px">Jangan sebut kerjaya sebelum busana lengkap.</p>
               <p class="tiny muted" style="margin:10px 0 0"><a class="link" href="https://syukri2003.github.io/paskal-dress-up/" target="_blank" rel="noopener">Buka permainan Siapa Saya (Dress Up PASKAL) ↗</a></p>`}
        </div>
        <p class="tiny muted" style="margin:0">Versi penuh permainan: <a class="link" href="https://syukri2003.github.io/paskal-dress-up/" target="_blank" rel="noopener">paskal-dress-up ↗</a></p>
      </div>
    </div>
    ${nav()}
  </div>`;
}

/* ---------- Fasa 1: taklimat ---------- */
function viewBriefing() {
  const p = PHASES[1];
  const tabs = ['Video', 'Rumusan', 'Nota kata nafi', 'Objektif'];
  const panels = [
    // A — video
    `<div class="split">
      <div class="video-frame" id="video-slot">
        ${S.videoBlob ? `<video id="career-video" controls playsinline preload="metadata" src="${S.videoBlob}" aria-label="Video kerjaya PASKAL"></video>`
          : `<div class="fallback poster">
               <div class="poster-inner">
                 <button class="play-big" data-act="video" aria-label="Mainkan video kerjaya PASKAL">▶</button>
                 <p class="eyebrow" style="color:#FFE873;margin-top:16px">Video kerjaya PASKAL</p>
                 <h3 style="color:#fff;margin-bottom:6px">Petikan 0–60 saat</h3>
                 <p class="small" style="opacity:.85;max-width:34ch;margin:0 auto">Tonton tugas anggota PASKAL. Video memerlukan internet.</p>
               </div>
             </div>`}
      </div>
      <div class="stack">
        <div class="panel">
          <p class="eyebrow">Arahan murid</p>
          <ul class="small" style="margin:0;padding-left:1.1em">
            <li>Tonton petikan selama 60 saat sahaja.</li>
            <li>Perhatikan tugas anggota PASKAL.</li>
            <li>Sebut satu tugas selepas video tamat.</li>
          </ul>
        </div>
        <div class="note">Jika video tidak dapat dimainkan, teruskan ke tab <b>Rumusan</b> dan sampaikan rumusan secara lisan.</div>
        <div class="teacher-only">
          <label class="btn ghost sm" style="cursor:pointer">Muat klip tempatan
            <input type="file" id="local-clip" accept="video/*" hidden>
          </label>
          <p class="tiny muted" style="margin:6px 0 0">Sumber asal: video kerjaya PASKAL Air Times News Network (YouTube). Klip dipotong pada 1:00.</p>
        </div>
      </div>
    </div>`,
    // B — rumusan
    `<div class="split">
      <figure class="plate">
        <img src="assets/rumusan-video.jpg" alt="Infografik rumusan video — lima kriteria pemilihan anggota PASKAL">
        <figcaption>Infografik asal · Rumusan video PASKAL</figcaption>
      </figure>
      <div class="stack">
        <div class="panel tint">
          <p class="eyebrow">Rumusan video</p>
          <h3 style="margin-bottom:8px">Kriteria pemilihan anggota PASKAL</h3>
          <ul class="small" style="margin:0;padding-left:1.1em">
            <li>Kecergasan fizikal</li>
            <li>Kemahiran berenang</li>
            <li>Ketahanan mental</li>
            <li>Kemahiran ikhtiar hidup</li>
            <li>Disiplin &amp; semangat juang</li>
          </ul>
        </div>
        <div class="note turq"><strong>Soal jawab:</strong> Murid menyatakan satu tugas PASKAL yang dilihat dalam video.</div>
      </div>
    </div>`,
    // C — nota kata nafi
    `<div class="split">
      <figure class="plate">
        <img src="assets/manual-bahasa-komando.jpg" alt="Manual Bahasa Komando — nota kata nafi bukan dan tidak">
        <figcaption>Manual Bahasa Komando · nota asal</figcaption>
      </figure>
      <div class="stack">
        <div class="note-split">
          <section class="rule-card bukan">
            <p class="eyebrow" style="color:#6B3FD4">Kata nafi</p>
            <div class="word">bukan</div>
            <p class="small muted" style="margin:0">Hadir sebelum frasa nama dan frasa sendi nama.</p>
            <div class="ex-list">
              <div class="ex"><b>FN</b> · Perwira itu <u>bukan</u> seorang pelancong.</div>
              <div class="ex"><b>FSN</b> · Pingat itu <u>bukan</u> untuk orang awam.</div>
            </div>
          </section>
          <section class="rule-card tidak">
            <p class="eyebrow" style="color:#00866F">Kata nafi</p>
            <div class="word">tidak</div>
            <p class="small muted" style="margin:0">Hadir sebelum frasa kerja dan frasa adjektif.</p>
            <div class="ex-list">
              <div class="ex"><b>FK</b> · Bot itu <u>tidak</u> berlabuh di jeti.</div>
              <div class="ex"><b>FA</b> · Bilik taklimat itu <u>tidak</u> luas.</div>
            </div>
          </section>
        </div>
        <div class="note"><strong>Pengecualian:</strong> bagi maksud pertentangan, <em>bukan</em> boleh mendahului frasa nama yang dipertentangkan — contoh: <em>Bukan Alfa yang menang, tetapi Bravo.</em></div>
      </div>
    </div>`,
    // D — objektif
    `<div class="split">
      <div class="mission-cards">
        <div class="mission-card m1">
          <p class="num">MISI 01 · KBAR</p>
          <h4>Kenal pasti kesalahan kata nafi</h4>
          <p class="small" style="opacity:.92;margin:0">Tentukan ayat yang salah dalam tiga kes.</p>
          <p class="target">2 / 3<span>sasaran minimum</span></p>
        </div>
        <div class="mission-card m2">
          <p class="num">MISI 02 · KBAT</p>
          <h4>Berikan justifikasi</h4>
          <p class="small" style="opacity:.92;margin:0">Nyatakan kata nafi pengganti dan jenis frasa.</p>
          <p class="target">3 / 4<span>sasaran minimum</span></p>
        </div>
      </div>
      <div class="panel mint">
        <p class="eyebrow">Kriteria kejayaan</p>
        <h3>Capai kedua-dua misi</h3>
        <ul class="small" style="margin:8px 0 0">
          <li><b>OP1:</b> sekurang-kurangnya 2 daripada 3 kesalahan dikenal pasti.</li>
          <li><b>OP2:</b> sekurang-kurangnya 3 daripada 4 justifikasi tepat.</li>
        </ul>
        <p class="note turq" style="margin-top:12px">Markah individu direkod dalam borang PBD. Markah permainan skuadron tidak menggantikan pentaksiran individu.</p>
      </div>
    </div>`,
  ];
  return `<div class="screen">
    ${head(p, { sub:'Empat subpaparan: video kerjaya, rumusan, nota kata nafi dan objektif pembelajaran.', meta:`<span class="tagpill">${p.min} minit</span>` })}
    <div class="tabs" role="tablist">
      ${tabs.map((t, i) => `<button role="tab" aria-selected="${S.briefing === i}" data-act="tab" data-i="${i}">${i + 1}. ${t}</button>`).join('')}
    </div>
    ${panels[S.briefing]}
    ${nav()}
  </div>`;
}

/* ---------- Transisi: skuadron ---------- */
function viewSquadron() {
  const p = PHASES[2];
  const card = (team, from, colour) => `<section class="squad-card ${team.toLowerCase()}">
    <h3><span class="squad-flag">${team === 'Alfa' ? 'A' : 'B'}</span> Skuadron ${team}</h3>
    <p class="small muted" style="margin:4px 0 12px">3 murid · ${team === 'Alfa' ? 'meja kiri' : 'meja kanan'}</p>
    ${[0, 1, 2].map(k => {
      const i = from + k;
      return `<label class="name-field"><span>${k + 1}</span>
        <input type="text" data-name="${i}" value="${esc(S.names[i])}" placeholder="Tulis nama murid" autocomplete="off" spellcheck="false"></label>`;
    }).join('')}
  </section>`;
  return `<div class="screen">
    ${head(p, { sub:'Guru menamakan dua skuadron dan menetapkan tempat. Nama disimpan dalam peranti ini supaya tidak hilang apabila halaman dimuat semula.' })}
    <div class="split">
      <div class="squad">
        ${card('Alfa', 0, 'sky')}
        ${card('Bravo', 3, 'purple')}
      </div>
      <div class="stack">
        <div class="panel">
          <p class="eyebrow">Arahan transisi</p>
          <ol class="small" style="margin:0;padding-left:1.2em">
            <li>Tiga murid bergerak ke Skuadron Alfa.</li>
            <li>Tiga murid bergerak ke Skuadron Bravo.</li>
            <li>Kekal dalam skuadron sepanjang aktiviti koperatif.</li>
          </ol>
        </div>
        <div class="panel mint">
          <p class="eyebrow">Senarai semak guru</p>
          <ul class="small" style="margin:0;padding-left:1.1em">
            <li>Enam nama dimasukkan.</li>
            <li>Fail sulit dan lembaran dibahagikan.</li>
            <li>Cop DITANGKAP dan kad Lesen Komando disediakan.</li>
          </ul>
        </div>
        ${orig('Lihat poster pembentukan skuadron (Lampiran C)', 'assets/poster-skuadron.jpg', 'Poster Pembentukan Skuadron Alfa dan Bravo')}
      </div>
    </div>
    ${nav()}
  </div>`;
}

/* ---------- Fasa 2: tangkap pesalah ---------- */
function viewTangkap() {
  const p = PHASES[3];
  const s = S.stage.tangkap;
  const steps = STAGES.tangkap;
  const tabs = `<div class="stage-tabs">${steps.map(([t, len], i) =>
    `<button data-act="stage" data-i="${i}" aria-selected="${s === i}"><span class="n">${i + 1}</span>${t}<b class="tiny muted" style="font-weight:600">${len}</b></button>`).join('')}</div>`;

  const instructions = [
    ['Agih bahan', ['1 fail sulit, 1 lembaran dan 1 cop DITANGKAP bagi setiap skuadron.','1 lembaran individu bagi setiap murid.','Terangkan tugasan: pilih A atau B yang salah, tulis kata nafi yang salah.']],
    ['Kerja individu', ['Baca ketiga-tiga kes.','Pilih ayat A atau B yang salah.','Tulis kata nafi yang salah pada lembaran.','Jangan bincang dahulu — jawapan diasingkan.']],
    ['Bincang dalam skuadron', ['Bandingkan pilihan dalam skuadron.','Sepakat pada satu ayat bagi setiap kes.','Cop DITANGKAP pada ayat yang dipersetujui.']],
    ['Semak bersama', ['Guru mengesahkan kes 1, 2 dan 3.','Satu markah bagi setiap kesalahan yang tepat.','Sasaran OP1: sekurang-kurangnya 2/3.']],
  ][s];

  const body = `<div class="split wide-left">
    <div class="stack">
      <div class="case-grid">
        ${CASES.map((c, i) => `<article class="case${S.stamp[i] ? ' stamped' : ''}">
          <span class="stamp">DITANGKAP</span>
          <h4>Kes 0${i + 1}</h4>
          <div class="opt"><b>A.</b><span>${c.a}</span></div>
          <div class="opt"><b>B.</b><span>${c.b}</span></div>
          ${s === 2 ? `<button class="btn ghost sm teacher-only" data-act="stamp" data-i="${i}" style="margin-top:6px;width:100%">Cop DITANGKAP</button>` : ''}
        </article>`).join('')}
      </div>
      ${s === 2 ? (S.teacher
        ? `<p class="tiny muted">Klik butang cop pada kad untuk menandakan ayat yang dipersetujui skuadron.</p>`
        : `<p class="tiny muted">Butang cop DITANGKAP tersembunyi. Tekan <b>Mod guru</b> (T) untuk menandakan pilihan skuadron.</p>`) : ''}
    </div>
    <div class="stack">
      <div class="panel">
        <p class="eyebrow">${steps[s][0]} · ${steps[s][1]}</p>
        <ol class="small" style="margin:0;padding-left:1.2em">${instructions.map(t => `<li>${t}</li>`).join('')}</ol>
      </div>
      <div class="panel tint">
        <p class="eyebrow">Lembaran individu</p>
        <p class="small" style="margin:0">Ayat: <b>____</b><br>Kata nafi yang salah: <b>____________</b></p>
        <p class="tiny muted" style="margin-top:8px">Murid menulis tiga pasang jawapan sebelum perbincangan skuadron.</p>
      </div>
      ${orig('Lihat lembaran asal (Lampiran D)', 'assets/lembaran-tangkap.jpg', 'Lembaran Operasi Tangkap Pesalah Bahasa')}
      ${s === 2 ? `<p class="note">Guru mengesahkan jawapan skuadron sebelum beralih ke Semak.</p>` : ''}
      ${s === 3
        ? (S.teacher
          ? `<div class="scheme"><h4>Skema OP1 · guru sahaja</h4><ol>${CASES.map((c, i) => `<li>Kes 0${i + 1}: <b>${c.ok}</b> — kata nafi salah “${c.word}”. ${c.why}</li>`).join('')}</ol></div>
             ${orig('Lihat skema OP1 asal (Lampiran D)', 'assets/skema-op1.jpg', 'Skema jawapan dan penskoran Objektif 1 — Operasi Tangkap Pesalah Bahasa')}`
          : `<div class="note lilac"><strong>Skema disembunyikan.</strong> Tekan <b>Mod guru</b> (T) untuk membuka skema jawapan.</div>`)
        : ''}
    </div>
  </div>`;

  return `<div class="screen">
    ${head(p, { sub:'Kerja Kumpulan 1 · aktiviti menggunakan fail sulit dan lembaran fizikal. Laman ini memandu urutan dan masa guru.', meta:`<span class="tagpill">Langkah ${s + 1}/4</span>` })}
    ${tabs}
    ${body}
    ${nav()}
  </div>`;
}

/* ---------- Fasa 3: pelayaran ---------- */
function mapHtml() {
  const done = S.q >= SAIL.length;
  const pos = done ? SAIL[SAIL.length - 1] : SAIL[S.q];
  return `<div class="map-wrap">
    <img src="assets/peta-pelayaran.jpg" alt="Peta pelayaran Kepulauan Panglima Hitam">
    <svg class="map-route" viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M${SAIL.map(s => `${s.x} ${(s.y * .56).toFixed(1)}`).join(' L')}"/>
    </svg>
    ${SAIL.map((s, i) => `<span class="port-wrap" style="left:${s.x}%;top:${s.y}%">
      <span class="port${i < S.q ? ' done' : ''}${i === S.q && !done ? ' active' : ''}">${i + 1}</span>
      <span class="port-name">${s.port}</span>
    </span>`).join('')}
    <img class="ship" src="data:image/svg+xml;utf8,${encodeURIComponent(shipSvg)}" alt="" style="left:${pos.x}%;top:${pos.y}%">
  </div>`;
}

function viewPelayaran() {
  const p = PHASES[5];
  const q = S.q;
  const item = SAIL[q];
  const team = q % 2 === 0 ? 'Alfa' : 'Bravo';
  const turn = `Wakil ${q < 2 ? 'pertama' : 'kedua'}`;
  const done = q >= SAIL.length;

  const scoreboard = `<div class="scoreboard">
    <div class="score alfa"><span class="who">Alfa</span><span class="val">${S.scores.alfa}</span><span class="pts">markah</span></div>
    <div class="score bravo"><span class="who">Bravo</span><span class="val">${S.scores.bravo}</span><span class="pts">markah</span></div>
  </div>`;

  if (done) {
    return `<div class="screen">
      ${head(p, { sub:'Empat soalan telah selesai. Semak pencapaian setiap skuadron dan beri maklum balas sebelum Penutup.', meta:scoreboard })}
      <div class="split">
        <div class="panel mint">
          <p class="eyebrow">Latihan selesai</p>
          <h3>Semua pos dilawati</h3>
          <p class="small muted">Rumuskan: kata nafi mesti sepadan dengan jenis frasa selepasnya.</p>
          <ul class="small" style="margin:0;padding-left:1.1em">
            <li><b>bukan</b> + frasa nama / frasa sendi nama</li>
            <li><b>tidak</b> + frasa kerja / frasa adjektif</li>
          </ul>
          <div class="btn-row" style="margin-top:14px">
            <button class="btn sm" data-act="go" data-to="penutup">Terus ke Penutup →</button>
            <button class="btn ghost sm" data-act="reset-sail">Ulang pelayaran</button>
          </div>
          <p class="tiny muted" style="margin:10px 0 0">Kriteria kejayaan OP2: sekurang-kurangnya 3/4 jawapan tepat (Lampiran H).</p>
        </div>
        <div class="stack">
          ${mapHtml()}
          <div class="btn-row">
            <a class="btn ghost sm" href="https://syukri2003.github.io/Pelayaran-Kata-Nafi-/" target="_blank" rel="noopener">Buka permainan asal ↗</a>
          </div>
        </div>
      </div>
      ${nav()}
    </div>`;
  }

  return `<div class="screen">
    ${head(p, { sub:'Guru membuka permainan digital “Pelayaran Kata Nafi” di papan layar dan menerangkan cara penilaian (1 minit), kemudian memilih empat soalan untuk dibincang kedua-dua skuadron.', meta:`<span class="tagpill turq">Soalan ${q + 1}/4</span>` })}
    <div class="split">
      <div class="stack">
        ${mapHtml()}
        ${scoreboard}
        <div class="btn-row">
          <a class="btn ghost sm" href="https://syukri2003.github.io/Pelayaran-Kata-Nafi-/" target="_blank" rel="noopener">Buka permainan Pelayaran Kata Nafi ↗</a>
        </div>
      </div>
      <div class="stack">
        <div class="panel">
          <div class="btn-row" style="justify-content:space-between">
            <span class="turn">${ico('anchor', 14)} ${team} · ${turn}</span>
            <span class="tiny muted">${item.port}</span>
          </div>
          <p class="quote" style="margin:14px 0 12px">${item.s}</p>
          <ul class="small" style="margin:0;padding-left:1.1em">
            <li>Bincang dalam skuadron.</li>
            <li>Sebut kata nafi pengganti dan jenis frasa.</li>
            <li>Wakil Alfa dan Bravo menjawab secara bergilir.</li>
          </ul>
          <div class="judge teacher-only" style="margin-top:14px">
            <button class="yes" data-act="judge" data-ok="1">TEPAT ✓</button>
            <button class="no" data-act="judge" data-ok="0">TIDAK TEPAT ✕</button>
          </div>
          ${S.teacher ? `
            <div class="divider" style="margin-top:16px">Skema guru</div>
            ${S.scheme.q[q]
              ? `<div class="scheme"><h4>Jawapan ${q + 1}</h4><p class="small" style="margin:0 0 8px">Kata nafi: <b>${item.fix}</b><br>${item.why}</p></div>`
              : `<button class="btn ghost sm" data-act="scheme-q">Buka skema jawapan ${q + 1}</button>`}
          ` : `<p class="tiny muted" style="margin-top:12px">Butang penilaian guru tersembunyi. Tekan <b>Mod guru</b>.</p>`}
        </div>
      </div>
    </div>
    ${nav()}
  </div>`;
}

const shipSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M8 42h48l-6 10H14z" fill="#0E2A47"/>
  <path d="M10 42h44l-4 6H14z" fill="#FFD600"/>
  <rect x="26" y="24" width="12" height="16" rx="3" fill="#FFFFFF"/>
  <rect x="28" y="27" width="8" height="5" rx="1.6" fill="#00B9F1"/>
  <path d="M32 8v14" stroke="#0E2A47" stroke-width="3" stroke-linecap="round"/>
  <path d="M32 10l14 6-14 6z" fill="#8B5CF6"/>
</svg>`;

/* ---------- Fasa 3: lesen komando ---------- */
function viewLesen() {
  const p = PHASES[4];
  const s = S.stage.lesen;
  const steps = STAGES.lesen;
  const tabs = `<div class="stage-tabs">${steps.map(([t, len], i) =>
    `<button data-act="stage" data-i="${i}" aria-selected="${s === i}"><span class="n">${i + 1}</span>${t}<b class="tiny muted" style="font-weight:600">${len}</b></button>`).join('')}</div>`;

  const card = `<div class="license">
    <header>
      <span class="seal">★</span>
      <div><small>Kad Lesen Komando · OP2</small><h4>Operasi Panglima Hitam</h4></div>
      <span class="tagpill" style="margin-left:auto;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.25);color:#fff">${s === 1 ? 'Menjawab' : '4 item'}</span>
    </header>
    <p class="small" style="opacity:.95;margin:12px 0 0;color:#d6e8ff">Tulis kata nafi pengganti dan satu alasan bagi setiap ayat.</p>
    <ol>
      ${LICENSE.map((l, i) => `<li><b>${i + 1}.</b><span>${l.s}<br><span style="opacity:.88;font-size:11.5px;color:#d6e8ff">Kata nafi: ____________ · Alasan: ______________________</span></span></li>`).join('')}
    </ol>
  </div>`;

  return `<div class="screen">
    ${head(p, { sub:'Kerja Kumpulan 2 · pentaksiran individu OP2. Empat justifikasi ditulis pada kad dua muka dan diserahkan kepada guru.', meta:`<span class="tagpill turq">Langkah ${s + 1}/3</span>` })}
    ${tabs}
    <div class="split wide-left">
      <div class="stack">
        ${card}
        ${orig('Lihat kad Lesen Komando asal (Lampiran F)', 'assets/kad-lesen-komando.jpg', 'Kad Lesen Komando dua muka — depan dan belakang')}
        ${s === 2 ? `<p class="note" style="margin:0">Kumpul keenam-enam kad. Semakan dan cop LULUS dilakukan selepas PdP.</p>` : ''}
        ${S.teacher ? '' : `<div class="note lilac" style="margin:0"><strong>Skema disembunyikan semasa murid menjawab.</strong> Buka melalui Mod guru selepas kad dikutip.</div>`}
      </div>
      <div class="stack">
        <div class="panel">
          <p class="eyebrow">Langkah murid · ${steps[s][0]} ${steps[s][1]}</p>
          <ol class="small" style="margin:0 0 10px;padding-left:1.2em">
            <li>Terima Kad Lesen Komando.</li>
            <li>Baca empat ayat.</li>
            <li>Tulis kata nafi pengganti dan alasan.</li>
            <li>Serahkan kad kepada guru.</li>
          </ol>
          <div class="hairline"></div>
          <p class="small" style="margin:0"><b>Pemasa:</b> arahan 1 minit · menjawab 4 minit · kumpul &amp; semak 2 minit.</p>
          <p class="tiny" style="margin:6px 0 0;color:#8A5B00">Jangan paparkan skema semasa murid menjawab.</p>
        </div>
        <div class="panel tint teacher-only">
          <div class="btn-row" style="justify-content:space-between">
            <div><p class="eyebrow" style="margin:0">Rekod PBD</p><p class="small muted" style="margin:0">6 murid · OP1 /3 · OP2 /4</p></div>
            <button class="btn ghost sm" data-act="pbd-scroll">Buka borang</button>
          </div>
          <div class="hairline"></div>
          ${S.scheme.lesen
            ? `<div class="scheme"><h4>Skema OP2 · guru sahaja</h4><ol>${LICENSE.map((l, i) => `<li><b>${i + 1}.</b> ${l.fix} — ${l.why}</li>`).join('')}</ol><p class="tiny" style="margin:8px 0 0;opacity:.7">1 markah jika kata nafi pengganti dan alasan tepat. Capai ≥ 3/4 untuk LULUS.</p></div>
               ${orig('Lihat skema OP2 asal (Lampiran F)', 'assets/skema-op2.jpg', 'Skema jawapan dan penskoran Objektif 2 — Operasi Lesen Komando')}`
            : `<button class="btn ghost sm" data-act="scheme-lesen">Buka skema OP2</button>`}
        </div>
      </div>
    </div>
    ${S.pbdOpen ? `<section class="panel teacher-only" style="margin-top:14px">
      <div class="btn-row" style="justify-content:space-between">
        <div><p class="eyebrow" style="margin:0">Pentaksiran Bilik Darjah · 2 Bakawali</p><h3 style="margin:2px 0 0">Rekod OP1 &amp; OP2</h3></div>
        <div class="btn-row">
          <button class="btn ghost sm" data-act="pbd-toggle">Sorok borang</button>
          <button class="btn ghost sm" data-act="print">Cetak</button>
        </div>
      </div>
      <div id="pbd" style="margin-top:12px">${pbdTable()}</div>
    </section>` : ''}
    ${nav()}
  </div>`;
}

function pbdTable() {
  return `<div style="overflow:auto">
    <table class="pbd-table">
      <thead><tr><th>Skuadron</th><th>Nama murid</th><th>OP1 /3</th><th>1</th><th>2</th><th>3</th><th>4</th><th>OP2 /4</th><th>Status</th></tr></thead>
      <tbody id="pbd-body">${pbdRows()}</tbody>
    </table>
  </div>
  <div class="pbd-legend"><span>OP1: capai ≥ 2/3</span><span>OP2: capai ≥ 3/4</span><span>Tanda ✓ jika kata nafi pengganti dan alasan tepat.</span></div>
  <div class="summary" id="pbd-summary">${pbdSummary()}</div>
  ${orig('Lihat borang PBD asal (Lampiran H)', 'assets/borang-pbd.jpg', 'Borang pentaksiran penguasaan kata nafi — Lampiran H')}`;
}

function pbdRows() {
  return S.op1.map((score, i) => {
    const checks = S.op2[i];
    const total = checks.filter(Boolean).length;
    const pass1 = score != null && score >= 2;
    const pass2 = total >= 3;
    return `<tr class="${pass1 && pass2 ? 'pass' : ''}">
      <td class="tiny">${squadOf(i)}</td>
      <td><input type="text" data-name="${i}" value="${esc(S.names[i])}" placeholder="${studentName(i)}" autocomplete="off"></td>
      <td><select data-op1="${i}" aria-label="Skor OP1 ${studentName(i)}">
        <option value="">—</option>${[0,1,2,3].map(v => `<option value="${v}"${score === v ? ' selected' : ''}>${v}</option>`).join('')}
      </select></td>
      ${checks.map((on, k) => `<td><input type="checkbox" data-op2="${i}" data-k="${k}"${on ? ' checked' : ''} aria-label="OP2 ${studentName(i)} item ${k + 1}"></td>`).join('')}
      <td class="tot">${total}</td>
      <td class="tiny">${pass1 && pass2 ? '✓ Capai' : pass1 ? 'OP1 sahaja' : pass2 ? 'OP2 sahaja' : '—'}</td>
    </tr>`;
  }).join('');
}

function pbdSummary() {
  const o1 = S.op1.filter(v => v != null && v >= 2).length;
  const o2 = S.op2.filter(a => a.filter(Boolean).length >= 3).length;
  return `<div><b>${o1}/6</b>capai Objektif 1</div><div><b>${o2}/6</b>capai Objektif 2</div>`;
}

/* ---------- Penutup ---------- */
function viewPenutup() {
  const p = PHASES[6];
  const show = S.scheme.close;
  return `<div class="screen">
    ${head(p, { sub:'Refleksi kognitif 2 minit, kemudian video penutup 1 minit.', meta:'<span class="tagpill">Refleksi 2m · Video 1m</span>' })}
    <div class="split wide-right">
      <div class="stack">
        <div class="panel">
          <p class="eyebrow">Penutup kognitif · 2 minit</p>
          <div class="reflect">
            ${['Bilakah kita menggunakan <em>bukan</em>?','Bilakah kita menggunakan <em>tidak</em>?','Mengapakah penggunaan kata nafi yang tepat penting?']
              .map((q, i) => `<div class="q"><span class="n">${i + 1}</span><p>${q}</p></div>`).join('')}
          </div>
          <div class="btn-row teacher-only" style="margin-top:14px">
            <button class="btn sm ${show ? 'ghost' : ''}" data-act="scheme-close">${show ? 'Sorok rumusan' : 'Buka rumusan selepas murid menjawab'}</button>
          </div>
          ${show ? `<div class="scheme" style="margin-top:14px"><h4>Rumusan</h4>
            <ul class="small" style="margin:0;padding-left:1.1em">
              <li><b>bukan</b> → frasa nama (FN) dan frasa sendi nama (FSN).</li>
              <li><b>tidak</b> → frasa kerja (FK) dan frasa adjektif (FA).</li>
              <li>Kata nafi yang tepat menjadikan maksud ayat jelas dan gramatis.</li>
            </ul></div>` : `<p class="tiny muted" style="margin-top:12px">Murid menjawab secara lisan. Rumusan hanya dibuka selepas murid menjawab.</p>`}
        </div>
        <div class="panel mint has-mascot">
          <p class="eyebrow">Penghargaan · 1 minit</p>
          <p class="small" style="margin:0">Hargai kerjasama Skuadron Alfa dan Bravo, kemudian tayangkan video penutup.</p>
          <img class="mascot-sticker" src="assets/maskot-paskal.png" alt="Maskot kadet PASKAL memberi tabik hormat">
        </div>
      </div>
      <div class="stack">
        <div class="video-frame closing-video">
          <video id="closing" controls playsinline preload="metadata" ${S.muted ? "muted" : ""} poster="assets/syabas-skuadron.jpg" src="assets/video-penutup.mp4" aria-label="Video penutup Operasi Panglima Hitam"></video>
        </div>
        <div class="btn-row">
          <button class="btn ghost sm" data-act="replay">Ulang video</button>
        </div>
        <p class="tiny muted">Jika video gagal dimainkan, sampaikan penghargaan secara lisan.</p>
      </div>
    </div>
    ${nav()}
  </div>`;
}

/* ---------- Simpanan ---------- */
function viewSimpanan() {
  const p = PHASES[7];
  return `<div class="screen">
    ${head(p, { sub:'Gunakan masa ini jika berlaku kelewatan peralihan atau pengurusan bahan.' })}
    <div class="split">
      <div class="panel tint">
        <p class="eyebrow">Cadangan penggunaan</p>
        <ul class="small" style="margin:0;padding-left:1.1em">
          <li>Uji cepat lisan: guru sebut satu ayat, murid sebut kata nafi pengganti.</li>
          <li>Murid menyatakan satu contoh ayat dengan <em>bukan</em> dan satu dengan <em>tidak</em>.</li>
          <li>Semak semula kad yang belum lengkap.</li>
        </ul>
      </div>
      <div class="panel mint">
        <p class="eyebrow">Peringatan</p>
        <p class="small" style="margin:0">Jangan lanjut ke fasa baharu selepas masa tamat 30 minit. Simpan kad dan borang PBD untuk semakan selepas PdP.</p>
      </div>
    </div>
    ${nav()}
  </div>`;
}

/* ---------- Tamat ---------- */
function viewTamat() {
  const confetti = Array.from({ length: 44 }, (_, i) => {
    const cols = ['#FFD600', '#00D4AE', '#00B9F1', '#8B5CF6', '#FF6FA5', '#FFFFFF'];
    const dur = 6 + (i % 5);
    return `<i style="left:${(i * 2.3 + 1) % 100}%;background:${cols[i % cols.length]};animation-duration:${dur}s;animation-delay:-${((i % 11) * dur / 11).toFixed(2)}s;top:${-10 + (i % 7) * 6}%"></i>`;
  }).join('');
  const best = S.scores.alfa === S.scores.bravo ? 'Seri!' : (S.scores.alfa > S.scores.bravo ? 'Skuadron Alfa' : 'Skuadron Bravo');
  return `<div class="screen">
    <div class="finale">
      <div class="finale-bg" aria-hidden="true"></div>
      <div class="confetti" aria-hidden="true">${confetti}</div>
      <div class="finale-in">
        <img class="finale-mascot" src="assets/maskot-paskal.png" alt="Maskot kadet PASKAL">
        <span class="badge">${ico('flag', 14)} Misi selesai</span>
        <h1>OPERASI SELESAI</h1>
        <p style="margin:10px 0 4px">Syabas, Skuadron Alfa dan Bravo!</p>
        <p style="font-family:var(--head);color:var(--sun);margin:0 0 18px">Bahasa Tepat, Misi Hebat!</p>
        <p class="small" style="opacity:.94">Markah pelayaran · Alfa ${S.scores.alfa} · Bravo ${S.scores.bravo} (${best})</p>
        <div class="btn-row" style="justify-content:center;margin-top:22px">
          <button class="btn" data-act="replay">Ulang video penutup</button>
          <button class="btn ghost" data-act="go" data-to="home" style="background:rgba(255,255,255,.92)">Muka hadapan</button>
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- pemasa ---------- */
const timer = { left: 0, ends: 0, running: false };
function stageDur() {
  if (S.phase === 'tangkap') return +STAGES.tangkap[S.stage.tangkap][2];
  if (S.phase === 'lesen') return +STAGES.lesen[S.stage.lesen][2];
  const p = PHASES[phaseIndex()];
  return p ? p.min * 60 : 0;
}
function timerSet(sec) {
  timer.left = sec; timer.running = false; timer.ends = 0;
  paintTimer();
}
function timerStart() {
  if (timer.running || timer.left <= 0) return;
  timer.ends = Date.now() + timer.left * 1000;
  timer.running = true;
  paintTimer();
}
function timerPause() {
  if (!timer.running) return;
  timer.left = Math.max(0, Math.ceil((timer.ends - Date.now()) / 1000));
  timer.running = false;
  paintTimer();
}
function timerAdd(sec) {
  if (timer.running) timer.ends += sec * 1000;
  else timer.left += sec;
  paintTimer();
}
function timerTick() {
  if (!timer.running) return;
  const left = Math.max(0, Math.ceil((timer.ends - Date.now()) / 1000));
  timer.left = left;
  if (left === 0) {
    timer.running = false;
    toast('Masa fasa tamat');
  }
  paintTimer();
}
function paintTimer() {
  const chip = $('#timer');
  if (!chip) return;
  const lab = chip.querySelector('span') || chip;
  lab.textContent = mmss(timer.left);
  chip.classList.toggle('run', timer.running);
  chip.classList.toggle('warn', !timer.running && timer.left > 0 && timer.left <= 30);
  const d = $('#drawer-timer');
  if (d) d.value = mmss(timer.left);
}
setInterval(timerTick, 250);

/* ---------- panel guru ---------- */
function drawer() {
  const i = phaseIndex();
  return `<div class="drawer-head"><h2>Panel guru</h2><button class="chip" data-act="close-drawer" aria-label="Tutup panel">✕</button></div>
  <section>
    <h3>Navigasi fasa</h3>
    <div class="drawer-grid">
      <button data-act="go" data-to="home" class="${S.phase === 'home' ? 'on' : ''}">Muka hadapan</button>
      ${PHASES.map((p, k) => `<button data-act="go" data-to="${p.id}" class="${k === i ? 'on' : ''}">${k + 1}. ${p.label} · ${p.min}m</button>`).join('')}
    </div>
  </section>
  <section>
    <h3>Pemasa</h3>
    <div class="timer-row">
      <output id="drawer-timer">${mmss(timer.left)}</output>
      <button class="chip" data-act="timer">${timer.running ? 'Jeda' : 'Mula'}</button>
      <button class="chip" data-act="timer-add">+1 min</button>
      <button class="chip" data-act="timer-reset">Set semula</button>
    </div>
  </section>
  <section>
    <h3>Paparan</h3>
    <div class="drawer-grid">
      <button data-act="full">Skrin penuh</button>
      <button data-act="teacher">Mod guru: ${S.teacher ? 'Hidup' : 'Mati'}</button>
      <button data-act="mute">Audio: ${S.muted ? 'Senyap' : 'Hidup'}</button>
      <button data-act="print">Cetak borang PBD</button>
      <button data-act="reset-session" style="border-color:#FFC7C7;color:#A81E1E">Set semula sesi</button>
    </div>
  </section>
  <section>
    <h3>Markah skuadron</h3>
    <div class="scoreboard">
      <div class="score alfa"><span class="who">Alfa</span><span class="val">${S.scores.alfa}</span></div>
      <div class="score bravo"><span class="who">Bravo</span><span class="val">${S.scores.bravo}</span></div>
    </div>
    <button class="chip" data-act="reset-score" style="margin-top:8px">Set semula markah</button>
  </section>
  <section>
    <h3>Nota</h3>
    <p class="tiny muted">Infografik asal RPH (rumusan video, Manual Bahasa Komando, poster skuadron, lembaran, skema OP1/OP2, kad Lesen Komando, borang PBD) boleh dibuka dalam setiap fasa. Nama murid dan rekod PBD disimpan dalam pelayar ini sahaja.</p>
  </section>`;
}

/* ---------- bar navigasi atas ---------- */
function tabsHtml() {
  const active = S.phase;
  const item = (id, label, cls = '') => `<button class="tab ${cls}${active === id ? ' on' : ''}" type="button" data-act="go" data-to="${id}">${id === 'home' ? '' : tabIcon(id)}<span>${label}</span></button>`;
  return `<button class="tab home${active === 'home' ? ' on' : ''}" type="button" data-act="go" data-to="home" aria-label="Muka hadapan" title="Muka hadapan">${tabIcon('home')}</button>
    <span class="tab-sep" aria-hidden="true"></span>
    ${PHASES.map(p => item(p.id, p.label)).join('')}`;
}
function paintTabs() {
  const t = $('#tabs');
  if (t) t.innerHTML = tabsHtml();
}

/* ---------- render ---------- */
function render() {
  const p = PHASES[phaseIndex()];
  const finale = S.phase === 'tamat';
  document.body.classList.toggle('teacher', S.teacher);
  document.body.classList.toggle('is-home', !p && !finale);

  if (!p && !finale) {
    stage.innerHTML = viewHome();
  } else if (finale) {
    stage.innerHTML = viewTamat();
  } else {
    const views = {
      induksi: viewInduksi, taklimat: viewBriefing, skuadron: viewSquadron,
      tangkap: viewTangkap, pelayaran: viewPelayaran, lesen: viewLesen,
      penutup: viewPenutup, simpanan: viewSimpanan, tamat: viewTamat,
    };
    stage.innerHTML = (views[S.phase] || viewHome)();
  }

  paintTabs();
  $('#teacher').setAttribute('aria-pressed', String(S.teacher));
  $('#drawer').innerHTML = drawer();
  paintTimer();
  window.scrollTo(0, 0);
}

function go(id) {
  S.phase = id;
  if (id === 'home') S.phase = 'home';
  save();
  if (PHASES.some(p => p.id === id)) timerSet(stageDur());
  render();
  const h = stage.querySelector('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

function toggleTeacher(force) {
  S.teacher = force == null ? !S.teacher : force;
  save();
  render();
  toast(S.teacher ? 'Mod guru dihidupkan' : 'Mod guru dimatikan');
}

/* ---------- tindakan ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const i = el.dataset.i != null ? +el.dataset.i : null;

  if (act === 'go') { closeDrawer(); go(el.dataset.to); return; }
  if (act === 'next') { const k = phaseIndex(); go(k >= PHASES.length - 1 ? 'tamat' : PHASES[k + 1].id); return; }
  if (act === 'prev') { const k = phaseIndex(); go(k <= 0 ? 'home' : PHASES[k - 1].id); return; }
  if (act === 'teacher') { toggleTeacher(); return; }
  if (act === 'full') { toggleFull(); return; }
  if (act === 'close-drawer') { closeDrawer(); return; }
  if (act === 'timer') { timer.running ? timerPause() : timerStart(); $('#drawer').innerHTML = drawer(); return; }
  if (act === 'timer-add') { timerAdd(60); $('#drawer').innerHTML = drawer(); return; }
  if (act === 'timer-reset') { timerSet(stageDur()); $('#drawer').innerHTML = drawer(); return; }

  if (act === 'gear') {
    const k = el.dataset.gear;
    if (!S.dressed.includes(k)) {
      S.dressed.push(k);
      save();
      const g = stage.querySelector(`[data-gear="${k}"].gear`);
      if (g) { g.classList.add('on', 'pop'); setTimeout(() => g.classList.remove('pop'), 500); }
      const btn = stage.querySelector(`.gear-btn[data-gear="${k}"]`);
      if (btn) { btn.classList.add('done'); btn.disabled = true; btn.insertAdjacentHTML('beforeend', '<span class="tick">✓</span>'); }
      const badge = stage.querySelector('.tagpill');
      if (badge) badge.textContent = `${S.dressed.length}/6 kelengkapan`;
      const hint = stage.querySelector('#dress-hint');
      const item = DRESS.find(d => d.k === k);
      if (hint && S.dressed.length < DRESS.length) hint.textContent = item.hint;
      if (S.dressed.length === DRESS.length) setTimeout(render, 480);
    }
    return;
  }
  if (act === 'guess') {
    S.guess = el.dataset.guess;
    if (S.guess === 'PASKAL') { burst(el); save(); render(); toast('Betul! Pasukan Khas Laut (PASKAL).'); }
    else { render(); toast('Belum tepat. Cuba lagi.'); }
    return;
  }
  if (act === 'tab') { S.briefing = i; save(); render(); return; }
  if (act === 'video') { openVideo(); return; }
  if (act === 'stage') {
    const key = S.phase === 'tangkap' ? 'tangkap' : 'lesen';
    S.stage[key] = i; save(); timerSet(stageDur()); render(); return;
  }
  if (act === 'stamp') { S.stamp[i] = !S.stamp[i]; save(); render(); return; }
  if (act === 'judge') {
    const ok = el.dataset.ok === '1';
    const team = S.q % 2 === 0 ? 'alfa' : 'bravo';
    if (ok) { S.scores[team]++; burst(el); }
    toast(ok ? `TEPAT · +1 markah ${team === 'alfa' ? 'Alfa' : 'Bravo'}` : 'TIDAK TEPAT · tiada markah');
    S.q = Math.min(SAIL.length, S.q + 1);
    save(); render();
    return;
  }
  if (act === 'scheme-q') { S.scheme.q[S.q] = true; render(); return; }
  if (act === 'scheme-close') { S.scheme.close = !S.scheme.close; render(); return; }
  if (act === 'scheme-lesen') { S.scheme.lesen = true; render(); return; }
  if (act === 'reset-sail') { S.q = 0; S.scores = { alfa:0, bravo:0 }; S.scheme.q = [false,false,false,false]; save(); render(); timerSet(stageDur()); return; }
  if (act === 'replay') { const v = stage.querySelector('#closing'); if (v) { v.currentTime = 0; v.play(); } else go('penutup'); return; }
  if (act === 'mute') {
    S.muted = !S.muted; save();
    document.querySelectorAll('video').forEach(v => { v.muted = S.muted; });
    render(); toast(S.muted ? 'Audio disenyapkan' : 'Audio dihidupkan');
    return;
  }
  if (act === 'print') {
    if (!S.pbdOpen || S.phase !== 'lesen') {
      S.pbdOpen = true; S.phase = 'lesen'; save(); render();
      setTimeout(() => window.print(), 300);
    } else window.print();
    return;
  }
  if (act === 'pbd-toggle' || act === 'pbd-scroll') {
    S.pbdOpen = act === 'pbd-scroll' ? true : !S.pbdOpen;
    save(); render();
    if (S.pbdOpen) setTimeout(() => $('#pbd')?.scrollIntoView({ behavior:'smooth', block:'start' }), 80);
    return;
  }
  if (act === 'drawer') { openDrawer(); return; }
  if (act === 'reset-score') { S.scores = { alfa:0, bravo:0 }; save(); render(); toast('Markah skuadron diset semula'); return; }
  if (act === 'reset-session') {
    if (!confirm('Set semula seluruh sesi? Nama murid, markah dan rekod PBD akan dipadam.')) return;
    S = blank(); save(); timerSet(0); render(); toast('Sesi baharu sedia'); return;
  }
});

/* butang bar atas */
$('#teacher').addEventListener('click', () => toggleTeacher());
$('#panel').addEventListener('click', () => openDrawer());

/* ---------- seret kelengkapan ke watak ---------- */
document.addEventListener('dragstart', e => {
  const b = e.target.closest('.gear-btn[data-gear]');
  if (!b || b.disabled) return;
  e.dataTransfer.setData('text/plain', b.dataset.gear);
  e.dataTransfer.effectAllowed = 'copy';
});
document.addEventListener('dragover', e => {
  if (e.target.closest('#dress-stage')) e.preventDefault();
});
document.addEventListener('drop', e => {
  const zone = e.target.closest('#dress-stage');
  if (!zone) return;
  e.preventDefault();
  const k = e.dataTransfer.getData('text/plain');
  const btn = stage.querySelector(`.gear-btn[data-gear="${k}"]`);
  if (btn && !btn.disabled) btn.click();
});

/* ---------- borang nama & PBD ---------- */
document.addEventListener('input', e => {
  const n = e.target.dataset.name;
  if (n != null) {
    S.names[+n] = e.target.value;
    save();
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.op1 != null) {
    S.op1[+t.dataset.op1] = t.value === '' ? null : +t.value;
    save(); refreshPbd();
  }
  if (t.dataset.op2 != null) {
    S.op2[+t.dataset.op2][+t.dataset.k] = t.checked;
    save(); refreshPbd();
  }
  if (t.id === 'local-clip' && t.files[0]) {
    const url = URL.createObjectURL(t.files[0]);
    S.videoBlob = null;
    const slot = $('#video-slot');
    if (slot) slot.innerHTML = `<video id="career-video" controls playsinline preload="metadata" src="${url}" aria-label="Video kerjaya PASKAL"></video>`;
    const v = $('#career-video');
    v.addEventListener('timeupdate', () => { if (v.currentTime >= 60) v.pause(); });
    toast('Klip tempatan dimuatkan · had 60 saat');
  }
});

function refreshPbd() {
  const body = $('#pbd-body');
  if (body) { body.innerHTML = pbdRows(); const s = $('#pbd-summary'); if (s) s.innerHTML = pbdSummary(); }
}

/* ---------- video kerjaya ---------- */
function openVideo() {
  const slot = $('#video-slot');
  if (!slot) return;
  const online = navigator.onLine;
  slot.innerHTML = online
    ? `<iframe title="Video kerjaya PASKAL" src="https://www.youtube-nocookie.com/embed/n5Jple82NQ4?start=0&end=60&rel=0&modestbranding=1${S.muted ? '&mute=1' : ''}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
    : `<div class="fallback"><div><p class="eyebrow" style="color:#9FE6FF">Tiada sambungan internet</p><h3 style="color:#fff">Gunakan tab Rumusan</h3><p class="small" style="opacity:.8">Rumusan video tersedia tanpa internet.</p><button class="btn sm" data-act="tab" data-i="1">Buka rumusan</button></div></div>`;
  timerSet(60);
}

/* ---------- panel & skrin penuh ---------- */
function openDrawer() {
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
  let scrim = $('#scrim');
  if (!scrim) {
    scrim = document.createElement('div');
    scrim.className = 'scrim';
    scrim.id = 'scrim';
    scrim.addEventListener('click', closeDrawer);
    document.body.appendChild(scrim);
  }
  requestAnimationFrame(() => scrim.classList.add('on'));
}
function closeDrawer() {
  $('#drawer').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
  const scrim = $('#scrim');
  if (scrim) scrim.classList.remove('on');
}
async function toggleFull() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) { toast('Skrin penuh tidak tersedia dalam pelayar ini'); }
}
document.addEventListener('fullscreenchange', () => {
  const b = $('#full');
  if (b) b.textContent = document.fullscreenElement ? '⤢' : '⛶';
});

/* ---------- papan kekunci ---------- */
document.addEventListener('keydown', e => {
  if (e.target instanceof Element && e.target.matches('input, textarea, select')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); const k = phaseIndex(); go(k < 0 ? 'induksi' : k >= PHASES.length - 1 ? 'tamat' : PHASES[k + 1].id); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); const k = phaseIndex(); go(k <= 0 ? 'home' : PHASES[k - 1].id); }
  if (e.key.toLowerCase() === 't') toggleTeacher();
  if (e.key.toLowerCase() === 'p') openDrawer();
  if (e.key.toLowerCase() === 'f') toggleFull();
  if (e.key === ' ' && !e.target.closest('.drawer')) { e.preventDefault(); timer.running ? timerPause() : timerStart(); }
  if (e.key === 'Escape') { closeDrawer(); }
});

/* ---------- mula ---------- */
if (!PHASES.some(p => p.id === S.phase) && !['home', 'tamat'].includes(S.phase)) S.phase = 'home';
if (S.guess === undefined) S.guess = null;
S.stage = Object.assign({ tangkap: 0, lesen: 0 }, S.stage || {});
S.scheme = Object.assign({ q: [false, false, false, false], close: false }, S.scheme || {});
S.scores = Object.assign({ alfa: 0, bravo: 0 }, S.scores || {});
S.op1 = (S.op1 || []).concat([null, null, null, null, null, null]).slice(0, 6);
if (!Array.isArray(S.op2) || S.op2.length !== 6) S.op2 = [0,1,2,3,4,5].map(() => [false, false, false, false]);
// keselamatan paparan: mod guru, skema dan borang PBD sentiasa bermula tertutup
S.teacher = false;
S.pbdOpen = false;
S.scheme = { q: [false, false, false, false], close: false, lesen: false };
S.videoBlob = null; // URL blob tidak kekal selepas muat semula
render();
timerSet(stageDur());

/* klik latar gelap untuk tutup panel */
document.addEventListener('click', e => { if (e.target.id === 'scrim') closeDrawer(); });
