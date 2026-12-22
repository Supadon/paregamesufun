/* ==========================================================================
   แปลเกมสู่ฝัน — SLEEK OBSIDIAN STARLIGHT UI RENDERERS
   Compact proportions · Borderless elegance · Zero bulky containers
   ========================================================================== */

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function imgTag(src, rawSrc, alt, cls = '', extra = '') {
  const safeSrc = esc(src || '');
  const safeRaw = esc(rawSrc || src || '');
  return `<img src="${safeSrc}" alt="${esc(alt || '')}" class="${cls}" loading="lazy" decoding="async" onerror="window.__imgFallback(this,'${safeRaw}')" ${extra} />`;
}

const ICONS = {
  star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  sparkle: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
  download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  arrowLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  external: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  heart: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  facebook: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>`,
  windows: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.949-1.801"/></svg>`,
  apple: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 1.01-2.85-.9.04-2 .6-2.65 1.35-.58.66-.99 1.72-.94 2.76.99.08 1.96-.51 2.58-1.26"/></svg>`,
  zoom: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
};

function initStarfallCanvas() {
  const canvas = document.getElementById('starfallCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, stars = [], meteors = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(60, Math.floor((w * h) / 26000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.15 + 0.3,
      alpha: Math.random() * 0.55 + 0.12,
      speed: Math.random() * 0.12 + 0.02,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.2,
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  let lastMeteor = performance.now();
  function tick(now) {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.y -= s.speed;
        if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
        const tw = 0.55 + 0.45 * Math.sin(now * 0.0016 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(253, 224, 138, ${(s.alpha * tw).toFixed(3)})`
          : `rgba(186, 230, 253, ${(s.alpha * tw).toFixed(3)})`;
        ctx.fill();
      }
      if (now - lastMeteor > 5500 && meteors.length < 1) {
        lastMeteor = now + Math.random() * 3000;
        meteors.push({ x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.3, vx: -6, vy: 3.2, life: 0, maxLife: 48 });
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx; m.y += m.vy; m.life++;
        const op = Math.sin((m.life / m.maxLife) * Math.PI) * 0.65;
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
        grad.addColorStop(0, `rgba(253, 230, 138, ${op})`);
        grad.addColorStop(0.45, `rgba(56, 189, 248, ${op * 0.6})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
        ctx.stroke();
        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function renderOverviewHtml(raw) {
  if (!raw) return '';
  const paras = String(raw).replace(/\r\n/g, '\n').split(/\n\s*\n+/).map((p) => p.trim()).filter(Boolean);
  return `<div class="thai-prose">${paras.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;
}

function renderDetailBlocksHtml(raw) {
  if (!raw) return '';
  const lines = String(raw).replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let para = [], list = [];
  const flushPara = () => { if (para.length) { blocks.push({ type: 'p', text: para.join('\n') }); para = []; } };
  const flushList = () => { if (list.length) { blocks.push({ type: 'ul', items: [...list] }); list = []; } };

  for (const line of lines) {
    const t = line.trim();
    if (!t) { flushPara(); flushList(); continue; }
    const hMatch = t.match(/^\[(.+?)\]$/);
    if (hMatch) { flushPara(); flushList(); blocks.push({ type: 'h', text: hMatch[1].trim() }); continue; }
    const bMatch = t.match(/^(?:•|-|\*)\s+(.+)$/);
    if (bMatch) { flushPara(); list.push(bMatch[1].trim()); continue; }
    flushList();
    para.push(t);
  }
  flushPara(); flushList();

  return blocks
    .map((b, i) => {
      const prev = i > 0 ? blocks[i - 1] : null;
      if (b.type === 'h') {
        const cls = i > 0 && prev?.type === 'ul' ? 'detail-subhead detail-subhead--divided' : 'detail-subhead';
        return `<h4 class="${cls}"><span class="detail-subhead-bar"></span>${esc(b.text)}</h4>`;
      }
      if (b.type === 'ul') {
        const mt = prev && prev.type !== 'h' ? 'style="margin-top:12px"' : '';
        return `<ul class="detail-list" ${mt}>${b.items.map((it) => `<li><span class="detail-list-dot"></span><span>${esc(it)}</span></li>`).join('')}</ul>`;
      }
      const mt = i > 0 && prev?.type !== 'h' ? 'margin-top:12px;' : '';
      return `<p style="margin:0;${mt}font-size:14.75px;line-height:1.88;color:var(--text-2);white-space:pre-line;">${esc(b.text)}</p>`;
    })
    .join('');
}

function renderHoloCard(g) {
  const isDone = g.status === 'done';
  return `
    <article class="holo-card" onmousemove="App.trackCard(event,this)" onclick="App.openGame('${esc(g.slug)}')" role="button" tabindex="0">
      ${imgTag(g.posterImage || g.coverImage, g.rawPosterImage || g.rawCoverImage, g.title, 'holo-card__img')}
      <div class="holo-card__scrim"></div>
      <div class="holo-card__top">
        <span class="mini-chip ${isDone ? 'mini-chip--gold' : 'mini-chip--cyan'}">${isDone ? '★ 100%' : `${g.progress}%`}</span>
        <span class="mini-chip">${esc(g.client.split(',')[0].trim())}</span>
      </div>
      <div class="holo-card__body">
        <div class="holo-card__genre">${esc(g.genre.split('/')[0].trim())}</div>
        <h3 class="holo-card__title">${esc(g.title)}</h3>
        <div class="glow-bar"><div class="glow-bar__fill" style="width:${g.progress}%"></div></div>
      </div>
    </article>
  `;
}

function renderGameCreditsPanel(team) {
  if (!team || !team.length) return '';
  return `
    <div class="obsidian-panel" style="padding:18px;">
      <div class="card-label">ผู้จัดทำและผู้ร่วมแปล</div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${team
          .map((m) => {
            const av = normalizeImageUrl(m.avatar, 300);
            const inner = `
              <div style="display:flex;align-items:center;gap:10px;">
                ${
                  av
                    ? imgTag(av, m.avatar, m.name, '', 'style="width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid rgba(56,189,248,0.35);"')
                    : `<div style="width:34px;height:34px;border-radius:50%;background:rgba(56,189,248,0.16);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12.5px;color:var(--crystal);">${esc(m.name.slice(0, 1))}</div>`
                }
                <div>
                  <div style="font-size:13px;font-weight:700;color:#fff;">${esc(m.name)}</div>
                  ${m.role ? `<div style="font-size:11px;color:var(--text-3);">${esc(m.role)}</div>` : ''}
                </div>
              </div>
            `;
            return m.link
              ? `<a href="${esc(m.link)}" target="_blank" rel="noopener noreferrer" class="obsidian-well" style="padding:9px 11px;display:flex;align-items:center;justify-content:space-between;">${inner}<span style="color:var(--crystal);">${ICONS.external}</span></a>`
              : `<div class="obsidian-well" style="padding:9px 11px;">${inner}</div>`;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderDonateWidget(settings, compact = false) {
  const kbank = normalizeImageUrl(settings.kbank_qr_image, 900);
  const truemoney = normalizeImageUrl(settings.truemoney_qr_image, 900);
  return `
    <section class="obsidian-panel" style="padding:${compact ? '24px 20px' : '36px 26px'};">
      <div style="text-align:center;max-width:540px;margin:0 auto 24px;">
        <span class="tag-pill tag-pill--gold"><span class="dot-live"></span> ร่วมสนับสนุนนักแปล</span>
        <h2 style="font-family:var(--font-display);font-size:${compact ? '20px' : '24px'};font-weight:800;color:#fff;margin:10px 0 6px;">
          เติมพลังให้ <span style="color:var(--crystal);">แปลเกมสู่ฝัน</span>
        </h2>
        <p style="font-size:14px;color:var(--text-2);margin:0;line-height:1.8;">
          ม็อดทุกชิ้นแจกฟรี 100% ไม่มีระบบ VIP กั๊กเนื้อหา — ร่วมสนับสนุนค่ากาแฟตามศรัทธาเพื่อเป็นแรงใจในการแปลเกมใหม่ต่อไปครับ
        </p>
      </div>

      <div class="qr-pair">
        <div class="obsidian-well qr-box" onclick="App.openLightbox('${esc(kbank)}','MAKE by KBank (รองรับทุกธนาคาร / พร้อมเพย์)')">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-family:var(--font-display);font-size:12.5px;font-weight:700;color:var(--emerald);">● MAKE by KBank</span>
            <span style="font-size:11px;color:var(--text-3);">${ICONS.zoom} ขยาย</span>
          </div>
          <div style="aspect-ratio:2/3;border-radius:8px;overflow:hidden;background:#000;">
            ${imgTag(kbank, settings.kbank_qr_image, 'MAKE by KBank QR', '', 'style="width:100%;height:100%;object-fit:cover;"')}
          </div>
        </div>

        <div class="obsidian-well qr-box" onclick="App.openLightbox('${esc(truemoney)}','TrueMoney Wallet')">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-family:var(--font-display);font-size:12.5px;font-weight:700;color:var(--gold);">● TrueMoney Wallet</span>
            <span style="font-size:11px;color:var(--text-3);">${ICONS.zoom} ขยาย</span>
          </div>
          <div style="aspect-ratio:2/3;border-radius:8px;overflow:hidden;background:#000;">
            ${imgTag(truemoney, settings.truemoney_qr_image, 'TrueMoney Wallet QR', '', 'style="width:100%;height:100%;object-fit:cover;"')}
          </div>
        </div>
      </div>

      ${
        !compact
          ? `<div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--line-soft);text-align:center;font-size:13px;color:var(--text-3);line-height:1.75;">
              ✦ ผลงานทั้งหมดเปิดให้ดาวน์โหลดฟรีสำหรับทุกคน ขอบพระคุณทุกกำลังใจที่มอบให้นักแปลครับ 🙏
            </div>`
          : ''
      }
    </section>
  `;
}

function renderFooter(settings) {
  const logo = normalizeImageUrl(settings.logo_image, 200);
  return `
    <footer class="site-footer">
      <div class="container" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${imgTag(logo, settings.logo_image, 'แปลเกมสู่ฝัน', '', 'style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:1px solid rgba(56,189,248,0.4);"')}
          <span style="font-family:var(--font-display);font-size:14px;font-weight:700;color:#fff;">${esc(settings.site_title || 'แปลเกมสู่ฝัน')}</span>
          <span style="font-size:12.5px;color:var(--text-3);">· ม็อดแปลภาษาไทยฟรี 100%</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <button type="button" class="btn-slim" style="padding:5px 12px;font-size:12px;" onclick="App.navigateSection('home')">หน้าแรก</button>
          <button type="button" class="btn-slim" style="padding:5px 12px;font-size:12px;" onclick="App.navigateSection('catalog')">คลังม็อด</button>
          <button type="button" class="btn-slim" style="padding:5px 12px;font-size:12px;" onclick="App.navigateSection('sims4')">The Sims 4</button>
          <button type="button" class="btn-slim" style="padding:5px 12px;font-size:12px;" onclick="App.navigateSection('inzoi')">inZOI</button>
          <button type="button" class="btn-slim btn-slim--gold" style="padding:5px 12px;font-size:12px;" onclick="App.navigateSection('donate')">★ โดเนท</button>
        </div>
      </div>
    </footer>
  `;
}

/* ==========================================================================
   FULL GAME DETAIL READER
   ========================================================================== */
function renderGameDetailHtml(game, data) {
  if (game.slug === 'the-sims-4') return renderSims4PageHtml(data, true);
  if (game.slug === 'inzoi') return renderInzoiPageHtml(data, true);

  const isDone = game.status === 'done';
  const genres = game.genre.split('/').map((x) => x.trim()).filter(Boolean);

  return `
    <div style="position:relative;padding-bottom:56px;">
      <div class="detail-backdrop">
        ${imgTag(game.coverImage || game.posterImage, game.rawCoverImage || game.rawPosterImage, game.title)}
      </div>

      <div class="container" style="position:relative;z-index:2;padding-top:20px;">
        <button type="button" class="btn-slim" onclick="App.closeGame()">
          ${ICONS.arrowLeft} กลับหน้าคลังม็อด
        </button>

        <div class="detail-grid">
          <aside class="detail-side">
            <div class="detail-poster-box">
              ${imgTag(game.posterImage || game.coverImage, game.rawPosterImage || game.rawCoverImage, game.title)}
            </div>

            <div class="obsidian-panel" style="padding:18px;">
              <div class="card-label">ดาวน์โหลดม็อด</div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${
                  game.downloads.length
                    ? game.downloads
                        .map((d, idx) => `
                          <a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer" class="${idx === 0 ? 'btn-crystal' : 'btn-slim'}" style="width:100%;text-align:center;">
                            ${ICONS.download} <span>${esc(d.label)}</span>
                          </a>
                        `)
                        .join('')
                    : `<div class="obsidian-well" style="padding:12px;text-align:center;font-size:12.5px;color:var(--text-3);">อยู่ระหว่างพัฒนา</div>`
                }
              </div>
            </div>

            ${renderGameCreditsPanel(game.team)}
          </aside>

          <div class="detail-col">
            <div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                <span class="tag-pill ${isDone ? 'tag-pill--gold' : 'tag-pill--cyan'}"><span class="dot-live"></span> ${isDone ? 'แปลสมบูรณ์ 100%' : `กำลังแปล ${game.progress}%`}</span>
                ${genres.map((g) => `<span class="tag-pill">${esc(g)}</span>`).join('')}
                ${game.updatedAt ? `<span class="tag-pill">อัปเดต ${esc(game.updatedAt)}</span>` : ''}
              </div>
              <h1 style="font-family:var(--font-display);font-size:clamp(1.85rem,4vw,2.75rem);font-weight:800;color:#fff;margin:0;line-height:1.14;">
                ${esc(game.title)}
              </h1>
            </div>

            ${
              game.overview
                ? `<section class="obsidian-panel detail-card">
                    <div class="card-label">เกี่ยวกับเกม (Overview)</div>
                    ${renderOverviewHtml(game.overview)}
                  </section>`
                : ''
            }

            <section class="obsidian-panel detail-card">
              <div class="card-label">ข้อมูลทางเทคนิค (Specifications)</div>
              <div class="specs-4">
                <div class="obsidian-well" style="padding:12px 14px;">
                  <div style="font-family:var(--font-hud);font-size:9.5px;color:var(--text-3);">SUPPORTED GAME</div>
                  <div style="font-family:var(--font-hud);font-size:14px;font-weight:700;color:#fff;margin-top:3px;">${esc(game.version || 'Latest')}</div>
                </div>
                <div class="obsidian-well" style="padding:12px 14px;">
                  <div style="font-family:var(--font-hud);font-size:9.5px;color:var(--text-3);">PLATFORM</div>
                  <div style="font-family:var(--font-hud);font-size:14px;font-weight:700;color:#fff;margin-top:3px;">${esc(game.client)}</div>
                </div>
                <div class="obsidian-well" style="padding:12px 14px;">
                  <div style="font-family:var(--font-hud);font-size:9.5px;color:var(--text-3);">PATCH VER</div>
                  <div style="font-family:var(--font-hud);font-size:14px;font-weight:700;color:#fff;margin-top:3px;">v${esc(game.translationVersion)}</div>
                </div>
                <div class="obsidian-well" style="padding:12px 14px;">
                  <div style="font-family:var(--font-hud);font-size:9.5px;color:var(--text-3);">FILE SIZE</div>
                  <div style="font-family:var(--font-hud);font-size:14px;font-weight:700;color:#fff;margin-top:3px;">${esc(game.fileSize || 'N/A')}</div>
                </div>
              </div>
            </section>

            <section class="obsidian-panel detail-card">
              <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px;">
                <div class="card-label" style="margin-bottom:0;">ความคืบหน้าการแปล</div>
                <div style="font-family:var(--font-hud);font-size:22px;font-weight:700;color:var(--gold);">${game.progress}%</div>
              </div>
              <div class="hud-bar-outer"><div class="hud-bar-inner" style="width:${game.progress}%"></div></div>
            </section>

            ${
              game.videoUrl
                ? `<section class="obsidian-panel detail-card">
                    <div class="card-label">วิดีโอตัวอย่าง</div>
                    <div style="position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#000;">
                      <iframe src="${esc(game.videoUrl)}" title="${esc(game.title)}" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>
                    </div>
                  </section>`
                : ''
            }

            <section class="obsidian-panel detail-card">
              <div class="card-label">รายละเอียดการแปล</div>
              ${game.shortDescription ? `<p class="detail-lead">${esc(game.shortDescription)}</p>` : ''}
              ${renderDetailBlocksHtml(game.description)}
            </section>

            ${
              game.instructions && game.instructions.length
                ? `<section class="obsidian-panel detail-card">
                    <div class="card-label">วิธีการลงม็อด (Installation Guide)</div>
                    <div>
                      ${game.instructions
                        .map((st, idx) => {
                          const stepImg = normalizeImageUrl(st.image, 1400);
                          return `
                            <div class="step-row">
                              <div class="step-circle">${idx + 1}</div>
                              <div style="flex:1;min-width:0;">
                                ${st.text ? `<div style="font-size:14.5px;line-height:1.85;color:var(--text-2);white-space:pre-line;">${esc(st.text)}</div>` : ''}
                                ${
                                  stepImg
                                    ? `<div style="margin-top:10px;max-width:480px;border-radius:10px;overflow:hidden;border:1px solid var(--line);cursor:zoom-in;" onclick="App.openLightbox('${esc(stepImg)}','ขั้นตอนที่ ${idx + 1}')">
                                        ${imgTag(stepImg, st.image, `ขั้นตอนที่ ${idx + 1}`)}
                                      </div>`
                                    : ''
                                }
                              </div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  </section>`
                : ''
            }

            ${renderDonateWidget(data.settings, true)}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PAGE 1: HOME — SLEEK, WEIGHTLESS & ZERO BULKY BOXES
   ========================================================================== */
function renderHomePageHtml(data, homeFilter = 'all') {
  const featured = [...data.games].filter((g) => g.heroRank < 900).sort((a, b) => a.heroRank - b.heroRank);
  const heroSlides = (featured.length ? featured : data.games).slice(0, 5);
  const activeHero = heroSlides[0];

  const doneCount = data.games.filter((g) => g.status === 'done').length;
  const filteredGames = data.games.filter((g) => {
    if (homeFilter === 'done') return g.status === 'done';
    if (homeFilter === 'wip') return g.status === 'wip';
    return true;
  });

  const sims4Thumbs = data.sims4Packs.slice(1, 6);
  const logo = normalizeImageUrl(data.settings.logo_image, 200);

  return `
    <!-- 1. SLEEK WIDESCREEN HERO + HAIRLINE CHAPTER INDEX -->
    <section class="hero-sleek" id="heroStage">
      <div class="hero-slides">
        ${heroSlides
          .map(
            (g, i) => `
          <div class="hero-slide ${i === 0 ? 'is-active' : ''}" data-index="${i}">
            ${imgTag(g.coverImage || g.posterImage, g.rawCoverImage || g.rawPosterImage, g.title, 'hero-art')}
          </div>
        `
          )
          .join('')}
      </div>

      <div class="container hero-body">
        <div style="max-width:600px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="tag-pill tag-pill--gold" id="heroBadge"><span class="dot-live"></span> ${esc(activeHero.heroBadge)}</span>
            <span class="tag-pill" id="heroMeta">${esc(activeHero.client)} · ${activeHero.progress}%</span>
          </div>
          <h1 class="hero-title" id="heroTitle">${esc(activeHero.title)}</h1>
          <p class="hero-desc" id="heroSummary">${esc(activeHero.shortDescription || activeHero.description)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn-crystal" id="heroPrimaryBtn" onclick="App.openGame('${esc(activeHero.slug)}')">
              ${ICONS.sparkle} <span>ดูรายละเอียด & ดาวน์โหลด</span>
            </button>
            <button type="button" class="btn-slim" onclick="App.navigateSection('catalog')">
              <span>คลังม็อดทั้งหมด</span> ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </div>

      <div class="hero-index-bar">
        <div class="container" style="padding:0;">
          <div class="hero-index-row">
            ${heroSlides
              .map(
                (g, i) => `
              <button type="button" class="index-tab ${i === 0 ? 'is-active' : ''}" onclick="App.setHeroSlide(${i})">
                <span class="index-line"></span>
                <span class="index-num">${String(i + 1).padStart(2, '0')}</span>
                <span class="index-name">${esc(g.title)}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 2. BORDERLESS 1-ROW STUDIO SIGNATURE & INLINE LINKS -->
    <section class="studio-strip">
      <div class="container studio-row">
        <div class="studio-id">
          ${imgTag(logo, data.settings.logo_image, 'แปลเกมสู่ฝัน', 'studio-avatar')}
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-family:var(--font-display);font-size:16px;font-weight:800;color:#fff;">แปลเกมสู่ฝัน</span>
              <span class="tag-pill tag-pill--cyan" style="font-size:10px;padding:1px 8px;">FREE 100%</span>
            </div>
            <div style="font-size:13px;color:var(--text-3);margin-top:1px;">
              นักแปลเกม PC อิสระชาวไทย — แปลด้วยใจให้ทุกคนเล่นเกมที่รักโดยไร้กำแพงภาษา
            </div>
          </div>
        </div>

        <div class="studio-links">
          ${data.settings.facebook_url ? `<a href="${esc(data.settings.facebook_url)}" target="_blank" rel="noopener noreferrer" class="btn-slim">${ICONS.facebook} Facebook</a>` : ''}
          ${data.settings.nexusmods_url ? `<a href="${esc(data.settings.nexusmods_url)}" target="_blank" rel="noopener noreferrer" class="btn-slim">${ICONS.star} Nexus Mods</a>` : ''}
          ${data.settings.patreon_url ? `<a href="${esc(data.settings.patreon_url)}" target="_blank" rel="noopener noreferrer" class="btn-slim">${ICONS.sparkle} Patreon</a>` : ''}
          <button type="button" class="btn-slim btn-slim--gold" onclick="App.navigateSection('donate')">${ICONS.heart} สนับสนุนนักแปล</button>
        </div>
      </div>
    </section>

    <!-- 3. CRISP 5-PER-ROW POSTER GALLERY -->
    <section class="container reveal" style="padding-top:36px;">
      <div class="section-bar">
        <h2 class="section-heading">ผลงานม็อดแปลภาษาไทย</h2>
        <div class="pill-tabs">
          <button type="button" class="pill-tab ${homeFilter === 'all' ? 'is-active' : ''}" onclick="App.setHomeFilter('all')">ทั้งหมด (${data.games.length})</button>
          <button type="button" class="pill-tab ${homeFilter === 'done' ? 'is-active' : ''}" onclick="App.setHomeFilter('done')">เสร็จแล้ว (${doneCount})</button>
          <button type="button" class="pill-tab ${homeFilter === 'wip' ? 'is-active' : ''}" onclick="App.setHomeFilter('wip')">กำลังแปล (${data.games.length - doneCount})</button>
        </div>
      </div>

      <div class="cards-grid">
        ${filteredGames.map((g) => renderHoloCard(g)).join('')}
      </div>

      <!-- 4. SLIM COMPACT HUB RIBBONS (SIMS 4 & INZOI) -->
      <div class="slim-ribbons">
        <div class="ribbon-bar" onclick="App.navigateSection('sims4')">
          <div>
            <div style="font-family:var(--font-hud);font-size:10.5px;font-weight:700;letter-spacing:0.1em;color:var(--emerald);">◆ THE SIMS 4 HUB</div>
            <div style="font-family:var(--font-display);font-size:16px;font-weight:800;color:#fff;margin:2px 0;">คลังภาคเสริม & ม็อดแปลไทย (${data.sims4Packs.length} รายการ)</div>
            <div style="font-size:12.5px;color:var(--text-3);">ค้นหาสถานะ Expansion, Game Pack, Stuff Pack และม็อดเสริม</div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="mini-thumbs">
              ${sims4Thumbs.map((p) => imgTag(p.coverImage, p.rawCoverImage, p.name)).join('')}
            </div>
            <span class="btn-slim" style="padding:7px 13px;font-size:12px;">เปิดดู ${ICONS.arrowRight}</span>
          </div>
        </div>

        <div class="ribbon-bar" onclick="App.navigateSection('inzoi')">
          <div>
            <div style="font-family:var(--font-hud);font-size:10.5px;font-weight:700;letter-spacing:0.1em;color:var(--gold);">★ INZOI GUIDE · 100%</div>
            <div style="font-family:var(--font-display);font-size:16px;font-weight:800;color:#fff;margin:2px 0;">คู่มือลงม็อด inZOI</div>
            <div style="font-size:12.5px;color:var(--text-3);">รองรับ Windows & macOS</div>
          </div>
          <span class="btn-slim" style="padding:7px 13px;font-size:12px;">วิธีติดตั้ง ${ICONS.arrowRight}</span>
        </div>
      </div>
    </section>
  `;
}

/* ==========================================================================
   PAGE 2: CATALOG (02-mods-catalog.html)
   ========================================================================== */
function getCatalogFilteredGames(data, state) {
  const q = (state.catalogQuery || '').trim().toLowerCase();
  const statusFilter = state.catalogFilter || 'all';
  return data.games.filter((g) => {
    if (statusFilter === 'done' && g.status !== 'done') return false;
    if (statusFilter === 'wip' && g.status !== 'wip') return false;
    if (q && !`${g.title} ${g.genre} ${g.shortDescription} ${g.client}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderCatalogCardsOnly(data, state) {
  const filtered = getCatalogFilteredGames(data, state);
  return filtered.length
    ? `<div class="cards-grid">${filtered.map((g) => renderHoloCard(g)).join('')}</div>`
    : `<div class="obsidian-panel" style="padding:40px 20px;text-align:center;color:var(--text-3);">ไม่พบเกมที่ค้นหา "${esc(state.catalogQuery)}"</div>`;
}

function renderCatalogPageHtml(data, state) {
  const statusFilter = state.catalogFilter || 'all';
  return `
    <div class="container" style="padding-top:32px;padding-bottom:56px;">
      <div style="margin-bottom:18px;">
        <h1 class="section-heading" style="font-size:22px;">คลังม็อดแปลภาษาไทยทั้งหมด</h1>
      </div>

      <div class="toolbar">
        <div class="search-box">
          <span class="search-ico">${ICONS.search}</span>
          <input type="search" id="catalogSearchInput" class="search-input" placeholder="ค้นหาชื่อเกม แนวเกม หรือแพลตฟอร์ม..." value="${esc(state.catalogQuery || '')}" oninput="App.setCatalogQuery(this.value)" />
        </div>
        <div class="pill-tabs">
          <button type="button" class="pill-tab ${statusFilter === 'all' ? 'is-active' : ''}" onclick="App.setCatalogFilter('all')">ทั้งหมด (${data.games.length})</button>
          <button type="button" class="pill-tab ${statusFilter === 'done' ? 'is-active' : ''}" onclick="App.setCatalogFilter('done')">เสร็จ 100%</button>
          <button type="button" class="pill-tab ${statusFilter === 'wip' ? 'is-active' : ''}" onclick="App.setCatalogFilter('wip')">กำลังแปล</button>
        </div>
      </div>

      <div id="catalogResultsHost">
        ${renderCatalogCardsOnly(data, state)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   PAGE 3: THE SIMS 4 HUB (03-the-sims-4.html)
   ========================================================================== */
function renderSims4CardsOnly(data, state, primaryUrl) {
  const cat = state.sims4Category || 'all';
  const q = (state.sims4Query || '').trim().toLowerCase();
  const catLabels = { expansion: 'Expansion', gamepack: 'Game Pack', stuffpack: 'Stuff Pack', mod: 'Mod เสริม' };
  const packs = data.sims4Packs.filter((p) => {
    if (cat !== 'all' && p.category !== cat) return false;
    if (q && !`${p.name} ${p.description} ${p.author}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (!packs.length) {
    return `<div class="obsidian-panel" style="padding:40px 20px;text-align:center;color:var(--text-3);margin-bottom:36px;">ไม่พบภาคเสริมหรือม็อดที่ค้นหา "${esc(state.sims4Query)}"</div>`;
  }

  return `
    <div class="cards-grid" style="margin-bottom:36px;">
      ${packs
        .map((p) => {
          const dl = p.downloadUrl || (p.category !== 'mod' && p.isReleased ? primaryUrl : '');
          const isDone = p.isReleased && p.progress >= 100;
          const statusLabel = p.isReleased ? `${isDone ? '★ ' : ''}${p.progress}%` : `กำลังแปล ${p.progress}%`;
          const subLabel = p.author ? `${catLabels[p.category] || p.category} · ${p.author}` : (catLabels[p.category] || p.category);
          const inner = `
            ${imgTag(p.coverImage, p.rawCoverImage, p.name, 'holo-card__img')}
            <div class="holo-card__scrim"></div>
            <div class="holo-card__top">
              <span class="mini-chip ${p.isReleased ? 'mini-chip--gold' : 'mini-chip--cyan'}">${esc(statusLabel)}</span>
              <span class="mini-chip">${esc(p.category === 'mod' ? 'Mod' : catLabels[p.category] || p.category)}</span>
            </div>
            <div class="holo-card__body">
              <div class="holo-card__genre">${esc(subLabel)}</div>
              <h3 class="holo-card__title">${esc(p.name)}</h3>
              <div class="glow-bar"><div class="glow-bar__fill" style="width:${p.progress}%"></div></div>
            </div>
          `;
          return dl
            ? `<a href="${esc(dl)}" target="_blank" rel="noopener noreferrer" class="holo-card" onmousemove="App.trackCard(event,this)" title="คลิกเพื่อเปิดหน้าดาวน์โหลด">${inner}</a>`
            : `<article class="holo-card" style="cursor:default;opacity:0.8;" onmousemove="App.trackCard(event,this)">${inner}</article>`;
        })
        .join('')}
    </div>
  `;
}

function renderSims4PageHtml(data, showBackBtn = false) {
  const game = data.games.find((g) => g.slug === 'the-sims-4') || {
    title: 'The Sims 4', version: 'Latest', client: 'EA App, Steam', description: '', downloads: [],
  };

  const st = App.state;
  const cat = st.sims4Category || 'all';

  const catCounts = {
    all: data.sims4Packs.length,
    expansion: data.sims4Packs.filter((p) => p.category === 'expansion').length,
    gamepack: data.sims4Packs.filter((p) => p.category === 'gamepack').length,
    stuffpack: data.sims4Packs.filter((p) => p.category === 'stuffpack').length,
    mod: data.sims4Packs.filter((p) => p.category === 'mod').length,
  };

  const primaryUrl = game.downloads?.[0]?.url || 'https://www.curseforge.com/sims4/translations/gamesufun-thai-localization';

  return `
    <div class="container" style="padding-top:24px;padding-bottom:56px;">
      ${showBackBtn ? `<div style="margin-bottom:14px;"><button type="button" class="btn-slim" onclick="App.closeGame()">${ICONS.arrowLeft} ย้อนกลับ</button></div>` : ''}

      <div class="obsidian-panel" style="padding:24px 28px;margin-bottom:28px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
        <div style="max-width:640px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="tag-pill tag-pill--cyan" style="color:#a7f3d0;border-color:rgba(52,211,153,0.45);">◆ THE SIMS 4 THAI HUB</span>
            <span class="tag-pill">${esc(game.version)} · ${esc(game.client)}</span>
          </div>
          <h1 style="font-family:var(--font-display);font-size:clamp(1.6rem,3vw,2.2rem);font-weight:700;color:#fff;margin:0 0 6px;">The Sims 4 ภาษาไทย & คลังส่วนเสริม</h1>
          <p style="font-size:14px;color:var(--text-2);margin:0;">${esc(game.description)}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="${esc(primaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-crystal">${ICONS.download} <span>ดาวน์โหลดตัวหลัก</span></a>
          <a href="#sims4InstallGuide" class="btn-slim">วิธีลงม็อด</a>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-box">
          <span class="search-ico">${ICONS.search}</span>
          <input type="search" id="sims4SearchInput" class="search-input" placeholder="ค้นหาภาคเสริม หรือม็อด..." value="${esc(st.sims4Query || '')}" oninput="App.setSims4Query(this.value)" />
        </div>
        <div class="pill-tabs">
          <button type="button" class="pill-tab ${cat === 'all' ? 'is-active' : ''}" onclick="App.setSims4Category('all')">ทั้งหมด (${catCounts.all})</button>
          <button type="button" class="pill-tab ${cat === 'expansion' ? 'is-active' : ''}" onclick="App.setSims4Category('expansion')">Expansion (${catCounts.expansion})</button>
          <button type="button" class="pill-tab ${cat === 'gamepack' ? 'is-active' : ''}" onclick="App.setSims4Category('gamepack')">Game Pack (${catCounts.gamepack})</button>
          <button type="button" class="pill-tab ${cat === 'stuffpack' ? 'is-active' : ''}" onclick="App.setSims4Category('stuffpack')">Stuff Pack (${catCounts.stuffpack})</button>
          <button type="button" class="pill-tab ${cat === 'mod' ? 'is-active' : ''}" onclick="App.setSims4Category('mod')">Mods (${catCounts.mod})</button>
        </div>
      </div>

      <div id="sims4ResultsHost">
        ${renderSims4CardsOnly(data, st, primaryUrl)}
      </div>

      <section id="sims4InstallGuide" class="obsidian-panel detail-card" style="margin-bottom:28px;">
        <div class="card-label">วิธีติดตั้งม็อดภาษาไทย The Sims 4</div>
        <div class="step-row">
          <div class="step-circle">1</div>
          <div style="font-size:14px;color:var(--text-2);"><strong style="color:#fff;">ดาวน์โหลดไฟล์ .package</strong> — แตกไฟล์ .zip ออกจะได้ไฟล์นามสกุล <code style="color:var(--emerald);">.package</code></div>
        </div>
        <div class="step-row">
          <div class="step-circle">2</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:14px;color:#fff;font-weight:600;margin-bottom:6px;">วางไฟล์ลงในโฟลเดอร์ Mods:</div>
            <div class="obsidian-well" style="padding:9px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
              <code style="font-size:12.5px;color:var(--crystal);">Documents\\Electronic Arts\\The Sims 4\\Mods</code>
              <button type="button" class="btn-slim" id="copySimsPathBtn" style="padding:5px 12px;font-size:11.5px;" onclick="App.copyText('Documents\\\\Electronic Arts\\\\The Sims 4\\\\Mods', 'copySimsPathBtn')">${ICONS.copy} <span>คัดลอก</span></button>
            </div>
          </div>
        </div>
        <div class="step-row">
          <div class="step-circle">3</div>
          <div style="font-size:14px;color:var(--text-2);"><strong style="color:#fff;">เปิดใช้งาน Mods ในตั้งค่าเกม</strong> — ไปที่ Options → Game Options → Other แล้วติ๊กเปิด Enable Custom Content and Mods และ Script Mods Allowed</div>
        </div>
      </section>

      ${game.team && game.team.length ? `<div style="margin-bottom:28px;">${renderGameCreditsPanel(game.team)}</div>` : ''}
      ${renderDonateWidget(data.settings, true)}
    </div>
  `;
}

/* ==========================================================================
   PAGE 4: INZOI GUIDE (04-inzoi.html)
   ========================================================================== */
function renderInzoiPageHtml(data, showBackBtn = false) {
  const game = data.games.find((g) => g.slug === 'inzoi') || { title: 'inZOI', description: '', instructions: [], downloads: [] };
  const os = App.state.inzoiOs || 'windows';
  const mode = App.state.inzoiMode || 'grid';
  const stepIdx = App.state.inzoiStep || 0;
  const steps = os === 'windows' ? game.instructions || [] : game.instructionsMac || [];
  const macUrl = game.downloads?.[0]?.url || 'https://www.nexusmods.com/inzoi/mods/671';

  return `
    <div class="container" style="padding-top:24px;padding-bottom:56px;">
      ${showBackBtn ? `<div style="margin-bottom:14px;"><button type="button" class="btn-slim" onclick="App.closeGame()">${ICONS.arrowLeft} ย้อนกลับ</button></div>` : ''}

      <div class="obsidian-panel" style="padding:24px 28px;margin-bottom:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
        <div style="max-width:620px;">
          <span class="tag-pill tag-pill--gold" style="margin-bottom:8px;">★ แปลเสร็จสมบูรณ์ 100%</span>
          <h1 style="font-family:var(--font-display);font-size:clamp(1.6rem,3vw,2.2rem);font-weight:800;color:#fff;margin:0 0 6px;">inZOI ม็อดภาษาไทยฉบับสมบูรณ์</h1>
          <p style="font-size:14px;color:var(--text-2);margin:0;">${esc(game.description)}</p>
        </div>

        <div class="pill-tabs">
          <button type="button" class="pill-tab ${os === 'windows' ? 'is-active' : ''}" onclick="App.setInzoiOs('windows')">${ICONS.windows} Windows (Steam)</button>
          <button type="button" class="pill-tab ${os === 'mac' ? 'is-active' : ''}" onclick="App.setInzoiOs('mac')">${ICONS.apple} macOS</button>
        </div>
      </div>

      ${
        os === 'mac'
          ? `<div class="obsidian-panel detail-card" style="max-width:620px;margin:0 auto 32px;text-align:center;">
              <h3 style="font-family:var(--font-display);font-size:19px;font-weight:800;color:#fff;margin:0 0 8px;">ดาวน์โหลดม็อดภาษาไทยสำหรับ macOS</h3>
              <p style="font-size:14px;color:var(--text-2);margin:0 auto 18px;">ดาวน์โหลดแพ็กเกจภาษาไทยสำหรับ inZOI บน Mac ได้จากหน้า Nexus Mods อย่างเป็นทางการของเพจ</p>
              <a href="${esc(macUrl)}" target="_blank" rel="noopener noreferrer" class="btn-crystal">${ICONS.download} <span>เปิดหน้าดาวน์โหลด Nexus Mods</span> ${ICONS.external}</a>
            </div>`
          : `
            <div class="toolbar">
              <div style="font-family:var(--font-display);font-size:16px;font-weight:700;color:#fff;">คู่มือติดตั้งผ่านเมนูในเกม (${steps.length} ขั้นตอน)</div>
              <div class="pill-tabs">
                <button type="button" class="pill-tab ${mode === 'grid' ? 'is-active' : ''}" onclick="App.setInzoiMode('grid')">ดูทั้งหมด</button>
                <button type="button" class="pill-tab ${mode === 'walkthrough' ? 'is-active' : ''}" onclick="App.setInzoiMode('walkthrough')">ทีละขั้นตอน</button>
              </div>
            </div>

            ${
              mode === 'walkthrough' && steps.length
                ? (() => {
                    const cur = steps[stepIdx] || steps[0];
                    const curImg = normalizeImageUrl(cur.image, 1400);
                    return `
                      <div class="obsidian-panel detail-card" style="max-width:680px;margin:0 auto 32px;">
                        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
                          <span class="tag-pill tag-pill--cyan">STEP ${stepIdx + 1} / ${steps.length}</span>
                          <div style="display:flex;gap:6px;">
                            <button type="button" class="btn-slim" ${stepIdx === 0 ? 'disabled style="opacity:0.4;"' : ''} onclick="App.setInzoiStep(${stepIdx - 1})">${ICONS.arrowLeft} ก่อนหน้า</button>
                            <button type="button" class="btn-crystal" style="padding:7px 16px;font-size:12.5px;" ${stepIdx >= steps.length - 1 ? 'disabled style="opacity:0.4;"' : ''} onclick="App.setInzoiStep(${stepIdx + 1})">ถัดไป ${ICONS.arrowRight}</button>
                          </div>
                        </div>
                        ${cur.text ? `<p style="font-size:14px;font-weight:600;color:#fff;margin:0 0 12px;">${esc(cur.text)}</p>` : ''}
                        <div style="border-radius:10px;overflow:hidden;background:#000;cursor:zoom-in;" onclick="App.openLightbox('${esc(curImg)}','ขั้นตอนที่ ${stepIdx + 1}')">
                          ${imgTag(curImg, cur.image, `Step ${stepIdx + 1}`, '', 'style="width:100%;max-height:480px;object-fit:contain;margin:0 auto;"')}
                        </div>
                      </div>
                    `;
                  })()
                : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-bottom:32px;">
                    ${steps
                      .map((st, idx) => {
                        const im = normalizeImageUrl(st.image, 900);
                        return `
                          <div class="obsidian-panel" style="padding:10px;cursor:zoom-in;" onclick="App.openLightbox('${esc(im)}','ขั้นตอนที่ ${idx + 1}')">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                              <span class="mini-chip mini-chip--cyan">STEP ${idx + 1}</span>
                              <span style="font-size:11px;color:var(--text-3);">${ICONS.zoom}</span>
                            </div>
                            <div style="aspect-ratio:1/1;border-radius:8px;overflow:hidden;background:#000;">
                              ${imgTag(im, st.image, `ขั้นตอนที่ ${idx + 1}`, '', 'style="width:100%;height:100%;object-fit:cover;"')}
                            </div>
                            ${st.text ? `<div style="margin-top:8px;font-size:12.5px;color:var(--text-2);">${esc(st.text)}</div>` : ''}
                          </div>
                        `;
                      })
                      .join('')}
                  </div>`
            }
          `
      }

      ${game.team && game.team.length ? `<div style="margin-bottom:28px;">${renderGameCreditsPanel(game.team)}</div>` : ''}
      ${renderDonateWidget(data.settings, true)}
    </div>
  `;
}

function renderDonatePageHtml(data) {
  return `
    <div class="container" style="padding-top:36px;padding-bottom:60px;max-width:760px;">
      ${renderDonateWidget(data.settings, false)}
    </div>
  `;
}

/* ==========================================================================
   CONTROLLER
   ========================================================================== */
const App = {
  data: null,
  heroTimerId: null,
  heroIndex: 0,
  savedScrollY: 0,
  state: {
    activeView: window.__PAGE_VIEW || 'home',
    activeGameSlug: null,
    homeFilter: 'all',
    catalogQuery: '',
    catalogFilter: 'all',
    sims4Category: 'all',
    sims4Query: '',
    inzoiOs: 'windows',
    inzoiMode: 'grid',
    inzoiStep: 0,
  },

  async init() {
    initStarfallCanvas();
    this.data = await loadLiveCms((freshData) => {
      this.data = freshData;
      this.render(true);
    });
    this.syncFromHash();
    window.addEventListener('hashchange', () => this.syncFromHash());
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.closeLightbox(); });
    this.render();
  },

  trackCard(e, el) {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  },

  syncFromHash() {
    const h = (location.hash || '').replace(/^#/, '');
    if (h.startsWith('game=')) {
      const slug = decodeURIComponent(h.slice(5));
      if (this.data?.games.some((g) => g.slug === slug)) {
        this.state.activeGameSlug = slug;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    if (['home', 'catalog', 'sims4', 'inzoi', 'donate'].includes(h)) {
      this.state.activeGameSlug = null;
      this.state.activeView = h;
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  navigateSection(viewName) {
    const urlMap = {
      home: this.data?.settings?.nav_home_url,
      catalog: this.data?.settings?.nav_catalog_url,
      sims4: this.data?.settings?.nav_sims4_url,
      inzoi: this.data?.settings?.nav_inzoi_url,
      donate: this.data?.settings?.nav_donate_url,
    };
    const configuredUrl = (urlMap[viewName] || '').trim();
    if (configuredUrl) { window.open(configuredUrl, '_top'); return; }
    this.state.activeGameSlug = null;
    this.state.activeView = viewName;
    history.replaceState(null, '', `#${viewName}`);
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openGame(slug) {
    this.savedScrollY = window.scrollY || 0;
    this.state.activeGameSlug = slug;
    history.pushState(null, '', `#game=${encodeURIComponent(slug)}`);
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  closeGame() {
    this.state.activeGameSlug = null;
    history.replaceState(null, '', `#${this.state.activeView}`);
    this.render();
    window.scrollTo({ top: this.savedScrollY || 0, behavior: 'instant' });
  },

  setHomeFilter(f) { this.state.homeFilter = f; this.render(true); },
  setCatalogFilter(f) { this.state.catalogFilter = f; this.render(true); },
  setCatalogQuery(q) {
    this.state.catalogQuery = q;
    const host = document.getElementById('catalogResultsHost');
    if (host && this.data) {
      host.innerHTML = renderCatalogCardsOnly(this.data, this.state);
    } else {
      this.render(true);
    }
  },
  setSims4Category(c) { this.state.sims4Category = c; this.render(true); },
  setSims4Query(q) {
    this.state.sims4Query = q;
    const host = document.getElementById('sims4ResultsHost');
    if (host && this.data) {
      const game = this.data.games.find((g) => g.slug === 'the-sims-4');
      const primaryUrl = game?.downloads?.[0]?.url || 'https://www.curseforge.com/sims4/translations/gamesufun-thai-localization';
      host.innerHTML = renderSims4CardsOnly(this.data, this.state, primaryUrl);
    } else {
      this.render(true);
    }
  },
  setInzoiOs(os) { this.state.inzoiOs = os; this.state.inzoiStep = 0; this.render(true); },
  setInzoiMode(m) { this.state.inzoiMode = m; this.render(true); },
  setInzoiStep(idx) { this.state.inzoiStep = Math.max(0, idx); this.render(true); },

  setHeroSlide(idx) {
    const slides = document.querySelectorAll('.hero-slide');
    const tabs = document.querySelectorAll('.index-tab');
    if (!slides.length || !this.data) return;

    const featured = [...this.data.games].filter((g) => g.heroRank < 900).sort((a, b) => a.heroRank - b.heroRank);
    const heroList = (featured.length ? featured : this.data.games).slice(0, 5);

    this.heroIndex = ((idx % slides.length) + slides.length) % slides.length;
    const g = heroList[this.heroIndex];

    slides.forEach((s, i) => s.classList.toggle('is-active', i === this.heroIndex));
    tabs.forEach((t, i) => {
      t.classList.remove('is-active');
      if (i === this.heroIndex) {
        void t.offsetWidth;
        t.classList.add('is-active');
      }
    });

    if (g) {
      const badgeEl = document.getElementById('heroBadge');
      const metaEl = document.getElementById('heroMeta');
      const titleEl = document.getElementById('heroTitle');
      const sumEl = document.getElementById('heroSummary');
      const btnEl = document.getElementById('heroPrimaryBtn');

      if (badgeEl) badgeEl.innerHTML = `<span class="dot-live"></span> ${esc(g.heroBadge)}`;
      if (metaEl) metaEl.textContent = `${g.client} · ${g.progress}%`;
      if (titleEl) titleEl.textContent = g.title;
      if (sumEl) sumEl.textContent = g.shortDescription || g.description;
      if (btnEl) btnEl.setAttribute('onclick', `App.openGame('${esc(g.slug)}')`);
    }

    this.startHeroTimer(slides.length);
  },

  startHeroTimer(count) {
    clearTimeout(this.heroTimerId);
    if (count <= 1) return;
    this.heroTimerId = setTimeout(() => { this.setHeroSlide(this.heroIndex + 1); }, 6000);
  },

  bindEffects() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 1) {
      this.startHeroTimer(slides.length);
      const stage = document.getElementById('heroStage');
      if (stage) {
        let sx = 0;
        stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
        stage.addEventListener('touchend', (e) => {
          const dx = e.changedTouches[0].clientX - sx;
          if (Math.abs(dx) > 45) this.setHeroSlide(this.heroIndex + (dx < 0 ? 1 : -1));
        }, { passive: true });
      }
    }

    if ('IntersectionObserver' in window) {
      const revIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add('is-visible'); revIo.unobserve(en.target); }
          });
        },
        { threshold: 0.05 }
      );
      document.querySelectorAll('.reveal').forEach((el) => revIo.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
  },

  openLightbox(src, caption) {
    const lb = document.getElementById('globalLightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCap');
    if (!lb || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption || '';
    lb.classList.add('is-open');
  },

  closeLightbox() {
    const lb = document.getElementById('globalLightbox');
    if (lb) lb.classList.remove('is-open');
  },

  copyText(text, btnId) {
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    const btn = document.getElementById(btnId);
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = `${ICONS.check} <span>คัดลอกแล้ว</span>`;
      setTimeout(() => { btn.innerHTML = orig; }, 2000);
    }
  },

  render(preserveHero = false) {
    clearTimeout(this.heroTimerId);
    const root = document.getElementById('appRoot');
    if (!root || !this.data) return;

    let mainHtml = '';
    if (this.state.activeGameSlug) {
      const g = this.data.games.find((x) => x.slug === this.state.activeGameSlug);
      mainHtml = g ? renderGameDetailHtml(g, this.data) : renderHomePageHtml(this.data, this.state.homeFilter);
    } else if (this.state.activeView === 'catalog') {
      mainHtml = renderCatalogPageHtml(this.data, this.state);
    } else if (this.state.activeView === 'sims4') {
      mainHtml = renderSims4PageHtml(this.data, false);
    } else if (this.state.activeView === 'inzoi') {
      mainHtml = renderInzoiPageHtml(this.data, false);
    } else if (this.state.activeView === 'donate') {
      mainHtml = renderDonatePageHtml(this.data);
    } else {
      mainHtml = renderHomePageHtml(this.data, this.state.homeFilter);
    }

    root.innerHTML = `<main style="flex:1;">${mainHtml}</main>${renderFooter(this.data.settings)}`;
    if (!preserveHero) this.heroIndex = 0;
    this.bindEffects();
  },
};

window.App = App;
document.addEventListener('DOMContentLoaded', () => App.init());
