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
        <button class="btn-slide wide-btn" type="button" data-act="link" data-href="https://syukri2003.github.io/Pelayaran-Kata-Nafi-/">Buka permainan</button>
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
      <button class="btn-slide sp-btn" type="button" data-act="link" data-href="https://syukri2003.github.io/paskal-dress-up/">Buka permainan Siapa Saya</button>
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
  return `<h3 class="modal-title">Video kriteria pemilihan PASKAL (petikan 0–60 saat)</h3>
    <iframe title="Video kriteria pemilihan PASKAL" src="https://www.youtube-nocookie.com/embed/n5Jple82NQ4?start=0&end=60&rel=0&modestbranding=1${S.muted ? '&mute=1' : ''}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    <div class="modal-foot">
      <a class="btn ghost sm" href="https://drive.google.com/file/d/1fe_P-Prs1Q2MSzd0UuQ3s7mDVCLNRwsW/view?usp=drive_link" target="_blank" rel="noopener">Buka video di Google Drive ↗</a>
      <span class="tiny muted">Perlu internet. Jika video tidak dimainkan di sini, buka pautan Drive.</span>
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

/* ---------- tindakan ---------- */
document.addEventListener('click', e => {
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
