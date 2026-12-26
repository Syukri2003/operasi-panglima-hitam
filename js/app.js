/* ==========================================================
   OPERASI PANGLIMA HITAM — slaid PdP kata nafi
   14 slaid ikut "SLAID PDP RPH MAKRO 2.pptx" (RPH Makro 2)
   ========================================================== */
'use strict';

/* ---------- bahagian & slaid ---------- */
const SECTIONS = [
  { key:'induksi',   label:'Set Induksi',    num:'01' },
  { key:'fasa1',     label:'Fasa 1',         num:'02' },
  { key:'transisi',  label:'Transisi',       num:'03' },
  { key:'fasa2',     label:'Fasa 2',         num:'04' },
  { key:'fasa3',     label:'Fasa 3',         num:'06' },
  { key:'penilaian', label:'Fasa Penilaian', num:'05' },
  { key:'penutup',   label:'Penutup',        num:'07' },
];
const CHIPS = ['01', '02', '03', '04', '05', '06', '07'];

const skema = (src, alt) => S.teacher
  ? `<figure class="frame wide"><img src="${src}" alt="${alt}"></figure>`
  : `<div class="locked" role="img" aria-label="Skema disembunyikan"><img src="${src}" alt="" aria-hidden="true">
       <div class="lock-msg"><b>Skema disembunyikan</b><span>Tekan <span class="kbd">T</span> (Mod guru) untuk membuka skema jawapan.</span></div>
     </div>`;

const SLIDES = [
  { id:'misi-penyamaran', sec:'induksi', splash:true, min:2 },
  { id:'jawapannya-paskal', sec:'induksi', secLabel:'SET INDUKSI', badge:'01', title:'Jawapannya… PASKAL',
    accent:'#04BDE5', page:'02', chip:1, min:2, body:() => `
    <div class="sp split-s2">
      <figure class="frame s2-img"><img src="assets/komando.jpg" alt="Anggota PASKAL berberet ungu memberi tabik hormat di dek kapal"></figure>
      <div class="s2-txt">
        <p class="big-word">PASUKAN KHAS<br>LAUT</p>
        <p class="ask">Kelengkapan mana yang membantu kamu meneka?</p>
        <div class="clues" role="group" aria-label="Pilih kelengkapan untuk lihat petunjuk">
          ${CLUES.map((c, k) => `<button type="button" class="clue-btn${S.clue === k ? ' on' : ''}" data-act="clue" data-k="${k}" aria-pressed="${S.clue === k}">${c.k}</button>`).join('')}
        </div>
        <p class="clue-note" aria-live="polite">${S.clue >= 0 ? CLUES[S.clue].note : 'Tekan satu kelengkapan untuk lihat petunjuknya.'}</p>
      </div>
    </div>` },
  { id:'video-kriteria', sec:'fasa1', secLabel:'FASA 1', badge:'02', title:'Video kriteria pemilihan PASKAL',
    pill:'4 MINIT · FASA 1', accent:'#28B4EB', page:'04', chip:2, min:4, body:() => `
    <div class="sp center-stack">
      <figure class="frame tall"><img src="assets/kriteria-paskal.jpg" alt="Kriteria untuk menjadi anggota PASKAL"></figure>
      <button class="btn-slide" type="button" data-act="video" data-kind="yt">Tonton video kriteria PASKAL</button>
    </div>` },
  { id:'rumusan-video', sec:'fasa1', secLabel:'FASA 1', badge:'02', title:'Rumusan video PASKAL',
    accent:'#28B4EB', page:'05', chip:2, min:4, body:() => `
    <div class="sp center-stack"><figure class="frame wide"><img src="assets/rumusan-video.jpg" alt="Infografik rumusan video — lima kriteria pemilihan anggota PASKAL"></figure></div>` },
  { id:'manual-bahasa-komando', sec:'fasa1', secLabel:'FASA 1', badge:'02', title:'Manual Bahasa Komando',
    accent:'#28B4EB', page:'06', chip:2, min:4, body:() => `
    <div class="sp center-stack"><figure class="frame wide"><img src="assets/manual-bahasa-komando.jpg" alt="Manual Bahasa Komando — nota kata nafi bukan dan tidak"></figure></div>` },
  { id:'dua-sasaran', sec:'fasa1', secLabel:'FASA 1', badge:'02', title:'Dua sasaran misi hari ini',
    accent:'#28B4EB', page:'07', chip:2, min:4, body:() => `
    <div class="sp goals">
      <article class="goal"><p class="goal-num">2/3</p><h3>Kenal pasti kesalahan</h3><p>Pilih ayat yang salah dan kenal pasti kata nafi yang salah.</p></article>
      <article class="goal"><p class="goal-num">3/4</p><h3>Analisis kesalahan</h3><p>Gantikan kata nafi yang salah dan beri justifikasi berdasarkan jenis frasa.</p></article>
    </div>` },
  { id:'pentaksiran', sec:'lampiran', secLabel:'LAMPIRAN GURU', badge:'', title:'Pentaksiran Bilik Darjah',
    accent:'#7DBDE8', page:'19', chip:0, min:0, body:() => `
    <div class="sp split-lampiran">
      <div class="col">
        <article class="crit"><h3><b>OP1</b> &nbsp;Pemerhatian</h3><p>Tandakan kes yang dikenal pasti dengan tepat.<br>Ambang pencapaian 2/3.</p></article>
        <article class="crit"><h3><b>OP2</b> &nbsp;Pemerhatian</h3><p>Semak kata nafi pengganti dan justifikasinya.<br>Ambang pencapaian 3/4.</p></article>
      </div>
      <figure class="frame pbd-img"><img src="assets/borang-pbd.jpg" alt="Borang pentaksiran penguasaan kata nafi (Lampiran H)"></figure>
    </div>` },
  { id:'bentuk-skuadron', sec:'transisi', secLabel:'TRANSISI', badge:'03', title:'Bentuk skuadron',
    pill:'2 MINIT', accent:'#20C9C0', page:'08', chip:3, min:2, body:() => `
    <div class="sp center-stack"><figure class="frame poster"><img src="assets/poster-skuadron.jpg" alt="Poster Pembentukan Skuadron Alfa dan Bravo"></figure></div>` },
  { id:'tangkap-pesalah', sec:'fasa2', secLabel:'FASA 2', badge:'04', title:'Operasi Tangkap Pesalah Bahasa',
    pill:'6 MINIT', accent:'#FFB851', page:'09', chip:4, min:6, body:() => `
    <div class="sp split-s9">
      <div class="col">
        <article class="bullets">
          <p><i></i>Pilih ayat A atau B yang salah bagi setiap kes.</p>
          <p><i></i>Bulatkan kata nafi yang salah.</p>
          <p><i></i>Bincang dan catat jawapan skuadron.</p>
          <p><i></i>Terangkan pilihan apabila ditanya.</p>
        </article>
        <span class="pill-note">Sasaran 2 daripada 3 kes</span>
        <button class="btn-slide act-btn" type="button" data-act="g" data-g="tangkap">Mula Tangkap Pesalah</button>
      </div>
      <figure class="frame doc-s9"><img src="assets/lembaran-tangkap.jpg" alt="Lembaran Operasi Tangkap Pesalah Bahasa"></figure>
    </div>` },
  { id:'skema-op1', sec:'fasa2', secLabel:'FASA 2', badge:'04', title:'Skema Objektif 1',
    accent:'#FFB851', page:'13', chip:4, min:6, body:() => `
    <div class="sp center-stack">${skema('assets/skema-op1.jpg', 'Skema jawapan dan penskoran Objektif 1')}</div>` },
  { id:'lesen-komando', sec:'fasa3', secLabel:'FASA 3', badge:'06', title:'Operasi Lesen Komando',
    pill:'6 MINIT', accent:'#FFBE45', page:'15', chip:6, min:6, body:() => `
    <div class="sp split-s11">
      <div class="col">
        <article class="bullets small">
          <p><i></i>Jawab empat ayat secara individu.</p>
          <p><i></i>Tulis kata nafi pengganti.</p>
          <p><i></i>Beri alasan mengikut jenis frasa.</p>
        </article>
        <p class="minit-row"><span>4 minit menjawab</span><span>Sasaran 3/4</span></p>
        <button class="btn-slide act-btn" type="button" data-act="g" data-g="lesen">Mula Lesen Komando</button>
      </div>
      <figure class="frame lesen"><img src="assets/kad-lesen-komando.jpg" alt="Kad Lesen Komando dua muka"></figure>
    </div>` },
  { id:'skema-op2', sec:'fasa3', secLabel:'FASA 3', badge:'06', title:'Skema Objektif 2',
    accent:'#FFBE45', page:'17', chip:6, min:6, body:() => `
    <div class="sp center-stack">${skema('assets/skema-op2.jpg', 'Skema jawapan dan penskoran Objektif 2')}</div>` },
  { id:'pelayaran', sec:'penilaian', secLabel:'FASA PENILAIAN', badge:'05', title:'Pelayaran Kata Nafi',
    pill:'7 MINIT', accent:'#00C8C5', page:'14', chip:5, min:7, body:() => `
    <div class="sp split-s13">
      <div class="col">
        <article class="bullets small">
          <p><i></i>Bincang empat soalan dalam skuadron.</p>
          <p><i></i>Alfa dan Bravo menjawab secara bergilir.</p>
          <p><i></i>Sebut kata nafi dan jenis frasa.</p>
        </article>
        <button class="btn-slide wide-btn" type="button" data-act="g" data-g="pelayaran">Buka permainan</button>
      </div>
      <figure class="frame splash-img"><img src="assets/pelayaran-kata-nafi.jpg" alt="Skrin pembuka permainan Pelayaran Kata Nafi"></figure>
    </div>` },
  { id:'misi-tamat', sec:'penutup', secLabel:'PENUTUP', badge:'07', title:'Misi Tamat',
    pill:'3 MINIT', accent:'#62C4FA', page:'18', chip:7, min:3, body:() => `
    <div class="sp center-stack">
      <figure class="frame tamat-img"><img src="assets/syabas-skuadron.jpg" alt="Kadet PASKAL memberi tabik hormat — Syabas, Skuadron Alfa dan Bravo!"></figure>
      <div class="tamat-row">
        <button class="btn-slide" type="button" data-act="video" data-kind="mp4">Tonton video penutup</button>
        <img class="slide-mascot" src="assets/maskot-paskal.png" alt="">
      </div>
    </div>` },
];

/* ---------- keadaan ---------- */
const KEY = 'operasi-panglima-hitam-slaid-v1';
const blank = () => ({
  i:0, teacher:false, muted:false,
  names:['Daniel','Alif','Danish','Fatin','Hafizah','Ummarul'],
  op1:[null,null,null,null,null,null],
  op2:[0,1,2,3,4,5].map(() => [false,false,false,false]),
  clue:-1, game:null,
  act:{
    dress:{ done:[], guess:null },
    tangkap:{ pick:[null,null,null] },
    lesen:{ pick:[null,null,null,null] },
    sail:{ q:0, pick:null, ans:[], alfa:0, bravo:0 },
  },
});
let S = blank();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(blank(), JSON.parse(raw));
} catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------- utiliti ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const mmss = t => `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
const squadOf = i => i < 3 ? 'Alfa' : 'Bravo';
const studentName = i => (S.names[i] || '').trim() || `Murid ${i + 1}`;
const clampI = i => Math.max(0, Math.min(SLIDES.length - 1, i));

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}

/* ---------- paparan slaid ---------- */
function viewSplash(sl) {
  return `<div class="slide-wrap"><section class="slide splash" style="--accent:${sl.accent || '#FFE247'}">
    <span class="sp-pill">01&nbsp;&nbsp;&nbsp;MISI PENYAMARAN</span>
    <div class="sp-left">
      <h1 class="sp-title">Siapa<br>Saya?</h1>
      <p class="sp-sub">Sedia untuk meneka?<br>Lihat petunjuk satu demi satu.</p>
      <button class="btn-slide sp-btn" type="button" data-act="g" data-g="dress">Buka permainan Siapa Saya</button>
    </div>
    <figure class="sp-frame">
      <img src="assets/misi-penyamaran.jpg" alt="Siluet anggota komando di laut pada waktu senja — siapa saya?">
      <span class="sp-q" aria-hidden="true">?</span>
    </figure>
    <footer class="s-foot splash-foot">
      <span class="s-foot-brand">BAHASA MELAYU TINGKATAN 2</span>
      <span class="sp-min">SET INDUKSI&nbsp;&nbsp;&nbsp;2 MINIT</span>
    </footer>
  </section></div>`;
}

function viewSlide(sl) {
  const chips = sl.chip === undefined ? '' : `<span class="s-chips">${CHIPS.map((n, k) => `<i class="${k + 1 === sl.chip ? 'on' : ''}">${n}</i>`).join('')}</span>`;
  return `<div class="slide-wrap"><section class="slide" style="--accent:${sl.accent}">
    <header class="s-top">
      <div class="s-labels"><span class="s-sec">${sl.secLabel}</span><span class="s-brand">OPERASI PANGLIMA HITAM</span></div>
      <div class="s-bar">
        ${sl.badge ? `<span class="s-badge">${sl.badge}</span>` : ''}
        <h1 class="s-title">${sl.title}</h1>
      </div>
      ${sl.pill ? `<span class="s-pill">${sl.pill}</span>` : ''}
    </header>
    <div class="s-body">${sl.body ? sl.body() : ''}</div>
    <footer class="s-foot">
      ${chips}
      <span class="s-foot-brand">BAHASA MELAYU TINGKATAN 2</span>
      <span class="s-page">${sl.page || ''}</span>
    </footer>
  </section></div>`;
}

/* ---------- bar atas & pager ---------- */
function tabsHtml() {
  const cur = SLIDES[S.i].sec;
  return SECTIONS.map(s => `<button class="sec-tab${s.key === cur ? ' on' : ''}" type="button" data-act="sec" data-sec="${s.key}"><span>${s.label}</span></button>`).join('');
}
function pagerState() {
  $('#cnt').textContent = `${S.i + 1}/${SLIDES.length}`;
  $('#dots').innerHTML = SLIDES.map((x, k) => `<i class="${k === S.i ? 'on' : (k < S.i ? 'done' : '')}" data-act="go" data-i="${k}" title="Slaid ${k + 1}"></i>`).join('');
  $('#prev').disabled = S.i === 0;
  $('#next').textContent = S.i >= SLIDES.length - 1 ? 'Tamat ▶' : 'Seterusnya ▶';
  $('#next').dataset.act = S.i >= SLIDES.length - 1 ? 'go' : 'next';
  $('#next').dataset.i = S.i >= SLIDES.length - 1 ? 0 : '';
}

/* ---------- pemasa ---------- */
const timer = { left: 0, ends: 0, running: false };
function slideDur() { return SLIDES[S.i].min * 60; }
function timerSet(sec) { timer.left = sec; timer.running = false; timer.ends = 0; paintTimer(); }
function timerStart() { if (timer.running || timer.left <= 0) return; timer.ends = Date.now() + timer.left * 1000; timer.running = true; paintTimer(); }
function timerPause() { if (!timer.running) return; timer.left = Math.max(0, Math.ceil((timer.ends - Date.now()) / 1000)); timer.running = false; paintTimer(); }
function timerAdd(sec) { if (timer.running) timer.ends += sec * 1000; else timer.left += sec; paintTimer(); }
setInterval(() => {
  if (!timer.running) return;
  timer.left = Math.max(0, Math.ceil((timer.ends - Date.now()) / 1000));
  if (timer.left === 0) { timer.running = false; toast('Masa slaid tamat'); }
  paintTimer();
}, 250);
function paintTimer() {
  const chip = $('#timer');
  if (!chip) return;
  const lab = chip.querySelector('span') || chip;
  lab.textContent = timer.left > 0 ? mmss(timer.left) : '—';
  chip.classList.toggle('run', timer.running);
  chip.classList.toggle('warn', !timer.running && timer.left > 0 && timer.left <= 30);
  const d = $('#drawer-timer');
  if (d) d.textContent = mmss(timer.left);
}

/* ---------- panel guru ---------- */
function drawer() {
  const sl = SLIDES[S.i];
  return `<div class="drawer-head"><h2>Panel guru</h2><button class="chip" type="button" data-act="close-drawer" aria-label="Tutup panel">✕</button></div>
  <section>
    <h3>Slaid (${SLIDES.length})</h3>
    <div class="drawer-grid">
      ${SLIDES.map((x, k) => `<button type="button" data-act="go" data-i="${k}" class="${k === S.i ? 'on' : ''}">${k + 1}. ${x.title || 'Misi Penyamaran'}</button>`).join('')}
    </div>
  </section>
  <section>
    <h3>Pemasa slaid ini</h3>
    <div class="timer-row">
      <output id="drawer-timer">${mmss(timer.left)}</output>
      <button class="chip" type="button" data-act="timer">${timer.running ? 'Jeda' : 'Mula'}</button>
      <button class="chip" type="button" data-act="timer-add">+1 min</button>
      <button class="chip" type="button" data-act="timer-reset">Set semula</button>
    </div>
  </section>
  <section>
    <h3>Aktiviti web</h3>
    <div class="drawer-grid">
      ${GAMES.map(g => `<button type="button" data-act="g" data-g="${g.id}">${g.label}</button>`).join('')}
    </div>
  </section>
  <section>
    <h3>Paparan</h3>
    <div class="drawer-grid">
      <button type="button" data-act="full">Skrin penuh</button>
      <button type="button" data-act="teacher">Mod guru: ${S.teacher ? 'Hidup' : 'Mati'}</button>
      <button type="button" data-act="mute">Audio: ${S.muted ? 'Senyap' : 'Hidup'}</button>
      <button type="button" data-act="pbd">Borang PBD</button>
      <button type="button" data-act="reset-session" class="danger">Set semula sesi</button>
    </div>
  </section>
  <section>
    <h3>Nota</h3>
    <p class="tiny muted">Slaid 10 dan 12 (skema OP1/OP2) tersembunyi sehingga Mod guru dihidupkan. Nama murid dan rekod PBD disimpan dalam pelayar ini sahaja.</p>
  </section>`;
}

/* ---------- rekod PBD ---------- */
function pbdTable() {
  return `<div class="pbd-head"><div><p class="eyebrow">Pentaksiran Bilik Darjah · 2 Bakawali</p><h3>Rekod OP1 &amp; OP2</h3></div>
    <button class="btn ghost sm" type="button" data-act="print">Cetak</button></div>
  <div style="overflow:auto"><table class="pbd-table">
    <thead><tr><th>Skuadron</th><th>Nama murid</th><th>OP1 /3</th><th>1</th><th>2</th><th>3</th><th>4</th><th>OP2 /4</th><th>Status</th></tr></thead>
    <tbody id="pbd-body">${pbdRows()}</tbody>
  </table></div>
  <div class="pbd-legend"><span>OP1: capai ≥ 2/3</span><span>OP2: capai ≥ 3/4</span><span>Tanda ✓ jika kata nafi pengganti dan alasan tepat.</span></div>
  <div class="summary" id="pbd-summary">${pbdSummary()}</div>`;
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
      <td><select data-op1="${i}" aria-label="Skor OP1 ${studentName(i)}"><option value="">—</option>${[0,1,2,3].map(v => `<option value="${v}"${score === v ? ' selected' : ''}>${v}</option>`).join('')}</select></td>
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
function refreshPbd() {
  const body = $('#pbd-body');
  if (body) { body.innerHTML = pbdRows(); const s = $('#pbd-summary'); if (s) s.innerHTML = pbdSummary(); }
}

/* ---------- render ---------- */
function render() {
  const sl = SLIDES[S.i];
  document.body.classList.toggle('teacher', S.teacher);
  document.body.dataset.sec = sl.sec;
  stage.innerHTML = sl.splash ? viewSplash(sl) : viewSlide(sl);
  $$('.slide figure img', stage).forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Paparan penuh: ' + (img.alt || 'gambar slaid'));
  });
  $('#secTabs').innerHTML = tabsHtml();
  $('#teacher').setAttribute('aria-pressed', String(S.teacher));
  pagerState();
  $('#drawer').innerHTML = drawer();
  fit();
  paintTimer();
}

function fit() {
  const wrap = $('.slide-wrap');
  if (!wrap) return;
  const slide = $('.slide', wrap);
  const availW = stage.clientWidth - 8;
  const availH = stage.clientHeight - 4;
  const k = Math.max(0.2, Math.min(availW / 1280, availH / 720));
  wrap.style.width = `${Math.round(1280 * k)}px`;
  wrap.style.height = `${Math.round(720 * k)}px`;
  slide.style.transform = `scale(${k})`;
}
window.addEventListener('resize', fit);

function go(i, keepTimer) {
  S.i = clampI(i); save();
  render();
  if (!keepTimer) timerSet(slideDur());
  const h = stage.querySelector('.s-title, .sp-title');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
function toggleTeacher(force) {
  S.teacher = force == null ? !S.teacher : force;
  save(); render();
  toast(S.teacher ? 'Mod guru dihidupkan' : 'Mod guru dimatikan');
}

/* ---------- modal (video / PBD) ---------- */
function openModal(html) {
  $('#modalBody').innerHTML = html;
  $('#modal').classList.add('on');
  $('#modal').setAttribute('aria-hidden', 'false');
  const v = $('#modalBody video'); if (v) v.muted = S.muted;
}
function closeModal() {
  S.game = null;
  $('#modal').classList.remove('on');
  $('#modal').setAttribute('aria-hidden', 'true');
  const b = $('#modalBody'); if (b) b.innerHTML = '';
}
function videoHtml(kind) {
  if (kind === 'mp4') {
    return `<h3 class="modal-title">Video penutup — Syabas, Skuadron Alfa dan Bravo!</h3>
      <video controls playsinline preload="metadata" poster="assets/syabas-skuadron.jpg" src="assets/video-penutup.mp4" ${S.muted ? 'muted' : ''}></video>
      <p class="tiny muted" style="margin:10px 0 0">Jika video tidak dapat dimainkan, sampaikan penghargaan secara lisan.</p>`;
  }
  return `<h3 class="modal-title">Video kriteria kerjaya PASKAL (2 minit)</h3>
    <video class="clip-portrait" controls playsinline preload="metadata" poster="assets/kriteria-paskal.jpg" src="assets/video-kriteria.mp4" aria-label="Video kriteria kerjaya PASKAL" ${S.muted ? 'muted' : ''}></video>
    <div class="modal-foot">
      <a class="btn ghost sm" href="https://drive.google.com/file/d/1fe_P-Prs1Q2MSzd0UuQ3s7mDVCLNRwsW/view?usp=drive_link" target="_blank" rel="noopener">Buka versi asal di Google Drive ↗</a>
      <span class="tiny muted">Video dimainkan terus dari laman (tidak perlu internet).</span>
    </div>`;
}

/* ---------- panel guru / skrin penuh ---------- */
function openDrawer() {
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
  $('#scrim').classList.add('on');
}
function closeDrawer() {
  $('#drawer').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('on');
}
async function toggleFull() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) { toast('Skrin penuh tidak tersedia dalam pelayar ini'); }
}

/* =========================================================
   PERMAINAN WEB (modal): Siapa Saya (Dress-Up), Tangkap Pesalah,
   Lesen Komando, Pelayaran Kata Nafi
   ========================================================= */
const GAMES = [
  { id: 'dress',     label: 'Siapa Saya? (Dress-Up)' },
  { id: 'tangkap',   label: 'Tangkap Pesalah (3 kes)' },
  { id: 'lesen',     label: 'Lesen Komando (4 item)' },
  { id: 'pelayaran', label: 'Pelayaran Kata Nafi (permainan penuh)' },
  { id: 'sail',      label: 'Pelayaran — versi ringkas' },
];
const PELAYARAN_URL = 'https://syukri2003.github.io/Pelayaran-Kata-Nafi-/';

const CLUES = [
  { k: 'Beret',    note: 'Beret berlencana — dikenakan oleh anggota pasukan khas.' },
  { k: 'Vest',     note: 'Vest berpoket peralatan — dipakai semasa operasi.' },
  { k: 'Teropong', note: 'Teropong — membantu melihat dan memantau dari jauh.' },
];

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

const shipSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M8 42h48l-6 10H14z" fill="#0E2A47"/>
  <path d="M10 42h44l-4 6H14z" fill="#FFD600"/>
  <rect x="26" y="24" width="12" height="16" rx="3" fill="#FFFFFF"/>
  <rect x="28" y="27" width="8" height="5" rx="1.6" fill="#00B9F1"/>
  <path d="M32 8v14" stroke="#0E2A47" stroke-width="3" stroke-linecap="round"/>
  <path d="M32 10l14 6-14 6z" fill="#8B5CF6"/>
</svg>`;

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

/* ---------- watak dress-up ---------- */
function charHtml() {
  return S.act.dress.done.reduce((h, k) =>
    h.replace(`class="gear" data-gear="${k}"`, `class="gear on" data-gear="${k}"`), CHAR);
}

/* ---------- paparan permainan ---------- */
function gameHtml(id) {
  if (id === 'dress') return gameDress();
  if (id === 'tangkap') return gameTangkap();
  if (id === 'lesen') return gameLesen();
  if (id === 'sail') return gameSail();
  if (id === 'pelayaran') return pelayaranHtml();
  return '';
}
function sbHtml(alfa, bravo) {
  return `<span class="scoreboard"><span class="sb alfa">Alfa <b>${alfa}</b></span><span class="sb bravo">Bravo <b>${bravo}</b></span></span>`;
}
function pelayaranHtml() {
  return `<div class="game game-embed">
    <header class="game-head">
      <div><p class="eyebrow">Pelayaran Kata Nafi · Fasa Penilaian</p><h3>Permainan penuh — Misi Pembetulan Ayat</h3></div>
      <span class="tag">Pilih skuadron dalam permainan</span>
    </header>
    <iframe class="game-frame" title="Permainan Pelayaran Kata Nafi" src="${PELAYARAN_URL}" allow="autoplay; fullscreen" allowfullscreen></iframe>
    <footer class="game-foot">
      <a class="gbtn ghost" href="${PELAYARAN_URL}" target="_blank" rel="noopener">Buka tab baharu ↗</a>
      <button class="gbtn ghost" type="button" data-act="g" data-g="sail">Versi ringkas (luar talian)</button>
      <button class="gbtn" type="button" data-act="close-modal">Tutup</button>
    </footer>
  </div>`;
}
function refreshGame() {
  const box = $('.modal-box'), b = $('#modalBody');
  if (!b || !b.querySelector('.game') || !gameHtml(S.game)) return;
  const st = box ? box.scrollTop : 0;
  b.innerHTML = gameHtml(S.game);
  if (box) box.scrollTop = st;
}
function openGame(id) {
  S.game = id;
  closeDrawer();
  openModal(gameHtml(id));
}

function gameDress() {
  const done = S.act.dress.done, all = done.length === DRESS.length, guessed = S.act.dress.guess;
  const last = done[done.length - 1];
  const hint = all ? 'Semua kelengkapan sudah dipasang — teka identiti watak sekarang.'
    : last ? DRESS.find(d => d.k === last).hint
    : 'Pilih satu kelengkapan untuk dipasang pada watak.';
  const guessPanel = all
    ? guessed === 'PASKAL'
      ? `<div class="reveal"><img src="assets/komando.jpg" alt="Komando PASKAL"><div><p class="eyebrow" style="margin:0">Identiti disahkan</p><h4>Pasukan Khas Laut</h4><p class="tiny muted" style="margin:0">PASKAL · Tentera Laut Diraja Malaysia</p></div></div>`
      : `<p class="eyebrow">Semua kelengkapan lengkap</p><h4>Siapa saya?</h4>
         <div class="guess">${['Jurutera', 'PASKAL', 'Nakhoda kapal'].map(g => `<button type="button" class="${guessed === g ? (g === 'PASKAL' ? 'ok' : 'no') : ''}" data-act="g-guess" data-g="${g}">${g}</button>`).join('')}</div>
         ${guessed ? `<p class="feedback bad">Belum tepat. Cuba lagi — perhatikan beret dan corak pakaian.</p>` : `<p class="tiny muted" style="margin:8px 0 0">Teka identiti watak selepas semua kelengkapan dipasang.</p>`}`
    : `<p class="tiny muted" style="margin:0">Pasang semua enam kelengkapan dahulu. Guru memakai busana sebenar di hadapan kelas.</p>
       <p class="note-inline">Jangan sebut kerjaya sebelum busana lengkap.</p>`;
  return `<div class="game game-dress">
    <header class="game-head">
      <div><p class="eyebrow">Permainan Siapa Saya · Set Induksi</p><h3>Lengkapkan busana — siapa saya?</h3></div>
      <span class="tag">${done.length}/6 kelengkapan</span>
    </header>
    <div class="dress-grid">
      <div class="dress-stage">${charHtml()}</div>
      <div class="dress-side">
        <div class="gear-list">
          ${DRESS.map(d => {
            const on = done.includes(d.k);
            return `<button class="gear-btn${on ? ' done' : ''}" type="button" data-act="g-dress" data-k="${d.k}"${on ? ' disabled' : ''} aria-pressed="${on}">
              <span class="g-ico"><svg viewBox="-95 -75 190 155" aria-hidden="true"><use href="#${d.ref}"/></svg></span>
              <span class="g-label">${d.label}${on ? ' ✓' : ''}</span></button>`;
          }).join('')}
        </div>
        <p class="hint" aria-live="polite">${hint}</p>
        <div class="guess-panel">${guessPanel}</div>
      </div>
    </div>
    <footer class="game-foot">
      <button class="gbtn ghost" type="button" data-act="g-reset" data-g="dress">Ulang</button>
      <a class="gbtn ghost" href="https://syukri2003.github.io/paskal-dress-up/" target="_blank" rel="noopener">Versi penuh ↗</a>
      <button class="gbtn" type="button" data-act="close-modal">Tutup</button>
    </footer>
  </div>`;
}

function gameTangkap() {
  const t = S.act.tangkap;
  const team = i => (i % 2 === 0 ? 'Alfa' : 'Bravo');
  const sc = { alfa: 0, bravo: 0 };
  CASES.forEach((c, i) => { if (t.pick[i] === c.ok) sc[i % 2 ? 'bravo' : 'alfa']++; });
  const score = sc.alfa + sc.bravo;
  const answered = t.pick.filter(Boolean).length;
  return `<div class="game game-tangkap">
    <header class="game-head">
      <div><p class="eyebrow">Operasi Tangkap Pesalah Bahasa · Fasa 2 · Kerja Kumpulan 1</p><h3>Bincang dalam skuadron — pilih ayat yang salah</h3></div>
      ${sbHtml(sc.alfa, sc.bravo)}
    </header>
    <div class="case-grid">
      ${CASES.map((c, i) => {
        const p = t.pick[i], settled = p === c.ok;
        return `<article class="gcase${settled ? ' good' : (p ? ' bad' : '')}">
          <h4>Kes 0${i + 1} <span class="turn-tag ${i % 2 ? 'bravo' : 'alfa'}">Giliran ${team(i)}</span></h4>
          ${['a', 'b'].map(k => {
            const v = k.toUpperCase(), cls = p === v ? (settled ? ' ok' : ' no') : '';
            return `<button type="button" class="opt${cls}" data-act="g-case" data-i="${i}" data-v="${v}"${settled ? ' disabled' : ''}><b>${v}</b> ${c[k]}</button>`;
          }).join('')}
          ${p ? (settled
            ? `<p class="feedback good">Tepat! Ayat ${c.ok} salah — kata nafi salah <b>“${c.word}”</b>.${S.teacher ? ' ' + c.why : ''}</p>`
            : `<p class="feedback bad">Belum tepat — cuba ayat satu lagi.</p>`) : ''}
        </article>`;
      }).join('')}
    </div>
    ${answered === 3 ? `<p class="game-done">Selesai: <b>${score}/3</b> — Alfa ${sc.alfa}/2 · Bravo ${sc.bravo}/1 — ${score >= 2 ? 'sasaran 2/3 tercapai ✓' : 'sasaran 2/3 belum tercapai'}</p>` : ''}
    <footer class="game-foot">
      <button class="gbtn ghost" type="button" data-act="g-reset" data-g="tangkap">Ulang</button>
      <button class="gbtn" type="button" data-act="close-modal">Tutup</button>
    </footer>
  </div>`;
}

function gameLesen() {
  const l = S.act.lesen;
  const team = i => (i % 2 === 0 ? 'Alfa' : 'Bravo');
  const sc = { alfa: 0, bravo: 0 };
  LICENSE.forEach((it, i) => { if (l.pick[i] === it.fix) sc[i % 2 ? 'bravo' : 'alfa']++; });
  const score = sc.alfa + sc.bravo;
  const answered = l.pick.filter(Boolean).length;
  return `<div class="game game-lesen">
    <header class="game-head">
      <div><p class="eyebrow">Operasi Lesen Komando · Fasa 3 · Kerja Kumpulan 2</p><h3>Bincang dalam skuadron — gantikan kata nafi</h3></div>
      ${sbHtml(sc.alfa, sc.bravo)}
    </header>
    <div class="lens-grid">
      ${LICENSE.map((it, i) => {
        const p = l.pick[i], settled = p === it.fix;
        return `<article class="litem${settled ? ' good' : (p ? ' bad' : '')}">
          <p class="lturn"><span class="turn-tag ${i % 2 ? 'bravo' : 'alfa'}">Giliran ${team(i)}</span></p>
          <p class="lq"><b>${i + 1}.</b> ${it.s}</p>
          <div class="lbtns">
            ${['bukan', 'tidak'].map(v => `<button type="button" class="lbtn${p === v ? (settled ? ' ok' : ' no') : ''}" data-act="g-lesen" data-i="${i}" data-v="${v}"${settled ? ' disabled' : ''}>${v}</button>`).join('')}
          </div>
          ${p ? (settled
            ? `<p class="feedback good">Tepat! ${S.teacher ? it.why : 'Kata nafi sepadan dengan jenis frasa.'}</p>`
            : `<p class="feedback bad">Belum tepat — cuba satu lagi.</p>`) : ''}
        </article>`;
      }).join('')}
    </div>
    ${answered === 4 ? `<p class="game-done">Selesai: <b>${score}/4</b> — Alfa ${sc.alfa}/2 · Bravo ${sc.bravo}/2 — ${score >= 3 ? 'sasaran 3/4 tercapai ✓' : 'sasaran 3/4 belum tercapai'}</p>` : ''}
    <footer class="game-foot">
      <button class="gbtn ghost" type="button" data-act="g-reset" data-g="lesen">Ulang</button>
      <button class="gbtn" type="button" data-act="close-modal">Tutup</button>
    </footer>
  </div>`;
}

function sailMap() {
  const s = S.act.sail;
  const cur = Math.min(s.q, SAIL.length - 1);
  return `<div class="sail-map" style="background-image:url(assets/peta-pelayaran.jpg)" role="img" aria-label="Peta pelayaran empat pos">
    <svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${SAIL.map(p => `${p.x} ${p.y}`).join(' L')}"/></svg>
    ${SAIL.map((p, i) => `<span class="port${i < s.q ? ' done' : ''}${i === s.q && s.q < SAIL.length ? ' cur' : ''}" style="left:${p.x}%;top:${p.y}%"><i>${i + 1}</i><b>${p.port}</b></span>`).join('')}
    ${s.q < SAIL.length ? `<span class="ship" style="left:${SAIL[cur].x}%;top:${SAIL[cur].y}%" aria-hidden="true">${shipSvg}</span>` : ''}
  </div>`;
}
function scoreboard() {
  const s = S.act.sail;
  return `<span class="scoreboard"><span class="sb alfa">Alfa <b>${s.alfa}</b></span><span class="sb bravo">Bravo <b>${s.bravo}</b></span></span>`;
}
function gameSail() {
  const s = S.act.sail;
  if (s.q >= SAIL.length) {
    const total = s.alfa + s.bravo;
    return `<div class="game game-sail">
      <header class="game-head">
        <div><p class="eyebrow">Pelayaran Kata Nafi · Fasa Penilaian</p><h3>Semua pos dilawati</h3></div>
        ${scoreboard()}
      </header>
      <div class="sail-done">
        ${sailMap()}
        <div class="sail-sum">
          <p class="eyebrow">Keputusan</p>
          <p class="bigscore"><b>${total}</b>/4 jawapan tepat</p>
          <ul class="recap">${SAIL.map((it, i) => `<li class="${s.ans[i] ? 'ok' : 'no'}"><b>Pos ${i + 1} · ${it.port}</b>“${it.fix}” — ${it.why}</li>`).join('')}</ul>
          <p class="feedback ${total >= 3 ? 'good' : 'bad'}">${total >= 3 ? 'Sasaran 3/4 tercapai ✓' : 'Sasaran 3/4 belum tercapai — ulang pelayaran.'}</p>
        </div>
      </div>
      <footer class="game-foot">
        <button class="gbtn ghost" type="button" data-act="g-reset" data-g="sail">Ulang pelayaran</button>
        <a class="gbtn ghost" href="https://syukri2003.github.io/Pelayaran-Kata-Nafi-/" target="_blank" rel="noopener">Versi penuh ↗</a>
        <button class="gbtn" type="button" data-act="close-modal">Tutup</button>
      </footer>
    </div>`;
  }
  const it = SAIL[s.q], team = s.q % 2 === 0 ? 'Alfa' : 'Bravo';
  return `<div class="game game-sail">
    <header class="game-head">
      <div><p class="eyebrow">Pelayaran Kata Nafi · Fasa Penilaian</p><h3>Pos ${s.q + 1} / 4 — ${it.port}</h3></div>
      <div class="game-meta"><span class="tag">Giliran ${team}</span>${scoreboard()}</div>
    </header>
    <div class="sail-grid">
      ${sailMap()}
      <div class="sail-q">
        <p class="eyebrow">Kata nafi salah — gantikan</p>
        <p class="quote">${it.s}</p>
        <div class="opts2">
          ${['bukan', 'tidak'].map(v => `<button type="button" class="obtn${s.pick === v ? (v === it.fix ? ' ok' : ' no') : ''}" data-act="g-sail" data-v="${v}"${s.pick ? ' disabled' : ''}>${v}</button>`).join('')}
        </div>
        ${s.pick
          ? `<p class="feedback ${s.pick === it.fix ? 'good' : 'bad'}">${s.pick === it.fix ? `Tepat! “${it.fix}” — ${it.why}` : `Jawapan betul: “${it.fix}” — ${it.why}`}</p>
             <button class="gbtn" type="button" data-act="g-sail-next">${s.q === SAIL.length - 1 ? 'Lihat keputusan →' : 'Pos seterusnya →'}</button>`
          : `<p class="tiny muted" style="margin:0">Bincang dalam skuadron, sebut kata nafi pengganti dan jenis frasa sebelum menjawab.</p>`}
      </div>
    </div>
    <footer class="game-foot">
      <button class="gbtn ghost" type="button" data-act="g-reset" data-g="sail">Ulang pelayaran</button>
      <a class="gbtn ghost" href="https://syukri2003.github.io/Pelayaran-Kata-Nafi-/" target="_blank" rel="noopener">Versi penuh ↗</a>
      <button class="gbtn" type="button" data-act="close-modal">Tutup</button>
    </footer>
  </div>`;
}

/* ---------- konfeti ---------- */
function burst(target) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = target && target.getBoundingClientRect ? target.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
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

/* ---------- paparan penuh gambar (lightbox) ---------- */
let lbPrev = null;
function openLightbox(img) {
  const lb = $('#lightbox'), big = $('#lbImg');
  lbPrev = document.activeElement;
  big.src = img.currentSrc || img.src;
  big.alt = img.alt || '';
  $('#lbCap').textContent = img.alt || '';
  big.style.width = '';
  lb.classList.remove('zoom');
  lb.classList.add('on');
  lb.setAttribute('aria-hidden', 'false');
  $('#lbClose').focus();
}
function closeLightbox() {
  const lb = $('#lightbox');
  if (!lb.classList.contains('on')) return;
  lb.classList.remove('on', 'zoom');
  $('#lbImg').style.width = '';
  $('#lbImg').removeAttribute('src');
  lb.setAttribute('aria-hidden', 'true');
  if (lbPrev && lbPrev.focus) lbPrev.focus({ preventScroll: true });
  lbPrev = null;
}
function lbZoomToggle() {
  const lb = $('#lightbox'), big = $('#lbImg');
  if (!lb.classList.contains('on')) return;
  const z = lb.classList.toggle('zoom');
  big.style.width = z ? `${Math.round((big.naturalWidth || 1400) * 1.8)}px` : '';
  const st = $('#lbStage'); if (st) st.scrollTo(0, 0);
}
$('#lightbox').addEventListener('click', e => {
  if (e.target.closest('.lb-close')) { closeLightbox(); return; }
  if (e.target.closest('#lbImg')) { lbZoomToggle(); return; }
  if (e.target.id === 'lightbox' || e.target.id === 'lbStage') closeLightbox();
});

/* ---------- tindakan ---------- */
document.addEventListener('click', e => {
  const zoomable = e.target.closest ? e.target.closest('.slide figure img') : null;
  if (zoomable && !zoomable.closest('.locked')) { openLightbox(zoomable); return; }
  const dot = e.target.closest('#dots i');
  if (dot) { closeDrawer(); go(+dot.dataset.i); return; }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (act === 'go') { closeDrawer(); go(+el.dataset.i); return; }
  if (act === 'next') { closeDrawer(); go(S.i + 1); return; }
  if (act === 'prev') { closeDrawer(); go(S.i - 1); return; }
  if (act === 'sec') {
    const k = SLIDES.findIndex(x => x.sec === el.dataset.sec);
    if (k >= 0) { closeDrawer(); go(k); }
    return;
  }
  if (act === 'g') { openGame(el.dataset.g); return; }
  if (act === 'g-dress') {
    if (!S.act.dress.done.includes(el.dataset.k)) {
      S.act.dress.done.push(el.dataset.k); save();
      if (S.act.dress.done.length === DRESS.length) toast('Semua kelengkapan lengkap — teka identiti sekarang!');
      refreshGame();
    }
    return;
  }
  if (act === 'g-guess') {
    S.act.dress.guess = el.dataset.g; save();
    if (el.dataset.g === 'PASKAL') { burst(el); toast('Betul! Pasukan Khas Laut (PASKAL).'); }
    refreshGame(); return;
  }
  if (act === 'g-case') {
    const i = +el.dataset.i, v = el.dataset.v, c = CASES[i];
    if (S.act.tangkap.pick[i] === c.ok) return;
    S.act.tangkap.pick[i] = v; save();
    if (v === c.ok) { burst(el); toast(`Kes ${i + 1}: tepat — ayat ${c.ok} salah.`); }
    refreshGame(); return;
  }
  if (act === 'g-lesen') {
    const i = +el.dataset.i, v = el.dataset.v, it = LICENSE[i];
    if (S.act.lesen.pick[i] === it.fix) return;
    S.act.lesen.pick[i] = v; save();
    if (v === it.fix) { burst(el); toast(`Item ${i + 1}: tepat — “${it.fix}”.`); }
    refreshGame(); return;
  }
  if (act === 'g-sail') {
    const sail = S.act.sail;
    if (sail.pick) return;
    const it = SAIL[sail.q], v = el.dataset.v, ok = v === it.fix;
    sail.pick = v; sail.ans.push(ok);
    if (ok) { if (sail.q % 2 === 0) sail.alfa++; else sail.bravo++; burst(el); toast(`Tepat — “${it.fix}”.`); }
    else toast(`Belum tepat — jawapan: “${it.fix}”.`);
    save(); refreshGame(); return;
  }
  if (act === 'g-sail-next') {
    const sail = S.act.sail;
    if (sail.q < SAIL.length) { sail.q++; sail.pick = null; save(); refreshGame(); }
    return;
  }
  if (act === 'g-reset') {
    const g = el.dataset.g;
    if (g === 'dress') S.act.dress = { done: [], guess: null };
    if (g === 'tangkap') S.act.tangkap = { pick: [null, null, null] };
    if (g === 'lesen') S.act.lesen = { pick: [null, null, null, null] };
    if (g === 'sail') S.act.sail = { q: 0, pick: null, ans: [], alfa: 0, bravo: 0 };
    save(); refreshGame(); toast('Permainan diset semula'); return;
  }
  if (act === 'clue') {
    const k = +el.dataset.k;
    S.clue = S.clue === k ? -1 : k; save(); render(); return;
  }
  if (act === 'teacher') { toggleTeacher(); return; }
  if (act === 'full') { toggleFull(); return; }
  if (act === 'close-drawer') { closeDrawer(); return; }
  if (act === 'drawer') { openDrawer(); return; }
  if (act === 'close-modal') { closeModal(); return; }
  if (act === 'video') { openModal(videoHtml(el.dataset.kind || 'yt')); return; }
  if (act === 'pbd') { closeDrawer(); openModal(pbdTable()); return; }
  if (act === 'link') {
    const href = el.dataset.href;
    if (href) window.open(href, '_blank', 'noopener');
    return;
  }
  if (act === 'timer') { timer.running ? timerPause() : timerStart(); $('#drawer').innerHTML = drawer(); return; }
  if (act === 'timer-add') { timerAdd(60); $('#drawer').innerHTML = drawer(); return; }
  if (act === 'timer-reset') { timerSet(slideDur()); $('#drawer').innerHTML = drawer(); return; }
  if (act === 'mute') {
    S.muted = !S.muted; save(); render();
    const v = $('#modalBody video'); if (v) v.muted = S.muted;
    toast(S.muted ? 'Audio disenyapkan' : 'Audio dihidupkan');
    return;
  }
  if (act === 'reset-session') {
    if (!confirm('Set semula seluruh sesi? Nama murid, markah dan rekod PBD akan dipadam.')) return;
    S = blank(); save(); closeModal(); closeDrawer(); timerSet(slideDur()); render(); toast('Sesi baharu sedia');
    return;
  }
  if (act === 'print') { window.print(); return; }
});
$('#teacher').addEventListener('click', () => toggleTeacher());
$('#panel').addEventListener('click', () => openDrawer());
$('#modalClose').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
$('#scrim').addEventListener('click', closeDrawer);

/* input nama & PBD dalam modal */
document.addEventListener('input', e => {
  const n = e.target.dataset.name;
  if (n != null && e.target.closest('#modalBody')) { S.names[+n] = e.target.value; save(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.op1 != null) { S.op1[+t.dataset.op1] = t.value === '' ? null : +t.value; save(); refreshPbd(); }
  if (t.dataset.op2 != null) { S.op2[+t.dataset.op2][+t.dataset.k] = t.checked; save(); refreshPbd(); }
});

/* ---------- papan kekunci ---------- */
document.addEventListener('keydown', e => {
  if (e.target instanceof Element && e.target.matches('input, textarea, select')) return;
  if ($('#lightbox').classList.contains('on')) {
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (['+', '=', '-', '_', '0'].includes(e.key)) { e.preventDefault(); lbZoomToggle(); }
    return;
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element && e.target.matches('.slide figure img')) {
    e.preventDefault(); openLightbox(e.target); return;
  }
  const k = e.key.toLowerCase();
  if (e.key === 'ArrowRight') { e.preventDefault(); go(S.i + 1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(S.i - 1); }
  else if (k === 't') toggleTeacher();
  else if (k === 'p') openDrawer();
  else if (k === 'f') toggleFull();
  else if (e.key === ' ') { if (!e.target.closest('.drawer')) { e.preventDefault(); timer.running ? timerPause() : timerStart(); } }
  else if (e.key === 'Escape') { closeModal(); closeDrawer(); }
  else if (k === 'home') { e.preventDefault(); go(0); }
  else if (k === 'end') { e.preventDefault(); go(SLIDES.length - 1); }
});

/* ---------- mula ---------- */
S.teacher = false;            // keselamatan: skema sentiasa mula tertutup
S.i = clampI(+S.i || 0);
save();
render();
timerSet(slideDur());
