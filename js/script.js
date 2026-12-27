// Erizo Awards — Script Compartido
function normalizeText(str) {
  return String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function getInitials(name) {
  const clean = String(name).trim().toUpperCase();
  if (clean === 'JRR' || clean.includes('JRR10')) return 'H';
  if (clean === 'KEV') return 'K';
  const parts = clean.split(/\s+/).filter(Boolean);
  if (!parts.length) return 'EA';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return parts[0][0] + parts[1][0];
}

function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicBtn');
  const icon = document.getElementById('musicIcon');
  if (!audio || !btn) return;
  if (audio.paused) {
    audio.play().then(() => {
      btn.classList.add('music-playing');
      if (icon) { icon.setAttribute('data-lucide', 'pause'); lucide.createIcons(); }
    }).catch(() => {});
  } else {
    audio.pause();
    btn.classList.remove('music-playing');
    if (icon) { icon.setAttribute('data-lucide', 'music'); lucide.createIcons(); }
  }
}

function openPersonModal(name) {
  const modal = document.getElementById('personModal');
  if (!modal || typeof awardsDB === 'undefined') return;
  const target = String(name).trim().toUpperCase();
  const all = awardsDB
    .filter(a => a.name.trim().toUpperCase() === target || (target === 'RAMÓN JRR10 (H)' && a.name.trim().toUpperCase() === 'JRR' && a.cat.toLowerCase() === 'mejor integrante'))
    .map(a => ({ year: a.year, cat: a.cat }))
    .sort((a, b) => b.year - a.year);

  document.getElementById('pmInitials').textContent = getInitials(target);
  document.getElementById('pmName').textContent = target;
  document.getElementById('pmSubtitle').textContent = `${all.length} ${all.length === 1 ? 'premio registrado' : 'premios registrados'}`;
  document.getElementById('pmAwardsList').innerHTML = all.length
    ? all.map(a => `
        <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-neutral-900 border border-white/10">
          <span class="text-sm font-medium text-white">${escapeHtml(a.cat)}</span>
          <span class="text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 shrink-0">${a.year}</span>
        </div>
      `).join('')
    : '<p class="text-sm text-zinc-400">Sin otros premios en el registro.</p>';

  modal.classList.add('open');
}

function initParticles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const pts = Array.from({ length: 44 }, () => ({
    x: Math.random(), y: Math.random(), r: Math.random() * 2 + 0.5,
    vy: -(Math.random() * 0.00045 + 0.00018), vx: (Math.random() - 0.5) * 0.00018,
    a: Math.random() * 0.6 + 0.2
  }));
  function resize() {
    w = canvas.width = canvas.offsetWidth || window.innerWidth;
    h = canvas.height = canvas.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);
  function tick() {
    ctx.clearRect(0, 0, w, h);
    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
      if (p.x < -0.02) p.x = 1.02;
      if (p.x > 1.02) p.x = -0.02;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 239, 187, ${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  tick();
}

window.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('navbar');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 24) {
        nav.classList.add('glass', 'border-amber-500/20');
        nav.classList.remove('border-transparent');
      } else {
        nav.classList.remove('glass', 'border-amber-500/20');
        nav.classList.add('border-transparent');
      }
    });
  }

  const mobBtn = document.getElementById('mobileMenuBtn');
  const mobMenu = document.getElementById('mobileMenu');
  if (mobBtn && mobMenu) {
    mobBtn.addEventListener('click', () => mobMenu.classList.toggle('hidden'));
  }

  const musicBtn = document.getElementById('musicBtn');
  if (musicBtn) musicBtn.addEventListener('click', toggleMusic);

  const closePm = document.getElementById('closePersonModalBtn');
  const pm = document.getElementById('personModal');
  if (closePm && pm) {
    closePm.addEventListener('click', () => pm.classList.remove('open'));
    pm.addEventListener('click', e => { if (e.target === pm) pm.classList.remove('open'); });
  }


  // Dropdown "Ganadores de años anteriores"
  const ddBtn = document.getElementById('yearsDropdownBtn');
  const ddMenu = document.getElementById('yearsDropdownMenu');
  const ddWrap = document.getElementById('yearsDropdown');
  const ddChev = document.getElementById('yearsChevron');
  if (ddBtn && ddMenu && ddWrap) {
    const setOpen = (open) => {
      ddMenu.classList.toggle('hidden', !open);
      ddBtn.setAttribute('aria-expanded', String(open));
      if (ddChev) ddChev.classList.toggle('rotate-180', open);
    };
    ddBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(ddMenu.classList.contains('hidden'));
    });
    document.addEventListener('click', (e) => {
      if (!ddWrap.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // Dynamic renderer for archive year pages (2018-2023)
  const archiveGrid = document.getElementById('archiveYearGrid');
  if (archiveGrid && typeof awardsDB !== 'undefined') {
    const targetYear = Number(archiveGrid.dataset.year);
    const items = awardsDB.filter(a => a.year === targetYear);
    const mvpGrid = document.getElementById('archiveMvpGrid');
    const mvps = items.filter(a => a.cat.toLowerCase().includes('mejor integrante') && !a.cat.toLowerCase().includes('nuevo'));
    if (mvpGrid && mvps.length) {
      mvpGrid.innerHTML = mvps.map(m => `
        <div class="gold-card rounded-3xl p-7 text-center">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-[11px] font-bold uppercase tracking-widest text-amber-200 mb-3"><i data-lucide="crown" class="w-3.5 h-3.5"></i> ${escapeHtml(m.cat)} ${targetYear}</span>
          <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-amber-100 via-amber-400 to-amber-700 text-neutral-950 font-display font-black text-3xl flex items-center justify-center mb-3">${escapeHtml(getInitials(m.name))}</div>
          <h2 class="font-display text-2xl sm:text-3xl font-extrabold gold-text mb-2">${escapeHtml(m.name)}</h2>
          <button type="button" data-person="${escapeHtml(m.name)}" class="view-person-btn text-xs font-bold uppercase tracking-wider text-amber-300 hover:text-amber-100">Ver palmarés completo →</button>
        </div>
      `).join('');
    }
    const renderArchive = (q = '') => {
      const nq = normalizeText(q);
      const filtered = items.filter(a => !nq || normalizeText(a.cat).includes(nq) || normalizeText(a.name).includes(nq));
      archiveGrid.innerHTML = filtered.length
        ? filtered.map(a => `
            <article class="gold-card rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div>
                <div class="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 mb-3"><i data-lucide="trophy" class="w-4 h-4"></i></div>
                <h3 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 leading-snug mb-1">${escapeHtml(a.cat)}</h3>
                <p class="font-display text-base font-bold text-amber-100">${escapeHtml(a.name)}</p>
              </div>
              <button type="button" data-person="${escapeHtml(a.name)}" class="view-person-btn self-start text-[11px] font-bold uppercase tracking-wider text-amber-300 hover:text-amber-100">Ver palmarés →</button>
            </article>
          `).join('')
        : `<div class="col-span-full p-10 text-center rounded-3xl bg-neutral-900 border border-white/10"><p class="text-zinc-300 font-semibold">No hay coincidencias para "${escapeHtml(q)}"</p></div>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      document.querySelectorAll('.view-person-btn').forEach(btn => btn.addEventListener('click', () => openPersonModal(btn.dataset.person)));
    };
    const searchEl = document.getElementById('winnerSearch');
    if (searchEl) searchEl.addEventListener('input', e => renderArchive(e.target.value));
    renderArchive();
  }

  initParticles();
  if (typeof lucide !== 'undefined') lucide.createIcons();
});
