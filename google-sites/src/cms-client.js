/* ==========================================================================
   แปลเกมสู่ฝัน — LIVE GOOGLE SHEETS CMS CLIENT + INSTANT SNAPSHOT HYDRATION
   ========================================================================== */

const CMS_CACHE_KEY = 'gamesufun_cms_v1';
const CMS_CACHE_TTL_MS = 1000 * 60 * 3; // 3 minutes

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function rowsToObjects(headers, rows) {
  return rows
    .filter((r) => r && r.some((cell) => String(cell || '').trim() !== ''))
    .map((r) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h.trim()] = r[idx] !== undefined ? String(r[idx]).trim() : '';
      });
      return obj;
    });
}

function safeJson(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function normalizeImageUrl(url, size = 1200) {
  if (!url) return '';
  const str = String(url).trim();
  const driveIdMatch =
    str.match(/[?&]id=([a-zA-Z0-9_-]{20,})/) ||
    str.match(/\/d\/([a-zA-Z0-9_-]{20,})/);
  if (driveIdMatch) {
    return `https://drive.google.com/thumbnail?id=${driveIdMatch[1]}&sz=w${size}`;
  }
  return str;
}

// Resolve fallback URL if Google Drive image hasn't been shared publicly yet or opened offline
window.__imgFallback = function (imgEl, driveOrOrigUrl) {
  if (!imgEl || imgEl.dataset.fallbackStage === '2') return;
  const map = window.__ASSET_FALLBACK_MAP || {};
  const idMatch = String(driveOrOrigUrl || '').match(/[?&]id=([a-zA-Z0-9_-]{20,})/);
  const relPath = idMatch ? map[idMatch[1]] : (String(driveOrOrigUrl || '').startsWith('/') ? driveOrOrigUrl : null);

  if (!imgEl.dataset.fallbackStage && relPath) {
    imgEl.dataset.fallbackStage = '1';
    if (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      imgEl.src = '../../public' + relPath;
      return;
    }
    imgEl.src = 'https://raw.githubusercontent.com/Supadon/paregamesufun/main/public' + encodeURI(relPath);
    return;
  }

  imgEl.dataset.fallbackStage = '2';
  imgEl.style.opacity = '0.25';
};

function buildDataset(raw) {
  const settingsList = rowsToObjects(raw.settingsHeaders, raw.settingsRows);
  const settings = {};
  for (const s of settingsList) {
    if (s.key) settings[s.key] = s.value || '';
  }

  const team = rowsToObjects(raw.teamHeaders, raw.teamRows).map((m) => ({
    name: m.name,
    role: m.role || '',
    avatar: normalizeImageUrl(m.avatar, 400),
    rawAvatar: m.avatar || '',
    link: m.link || '',
  }));

  const games = rowsToObjects(raw.gamesHeaders, raw.gamesRows)
    .filter((g) => String(g.visible || 'TRUE').toUpperCase() !== 'FALSE')
    .map((g) => {
      const downloads = [];
      if (g.primary_download_url) {
        downloads.push({
          label: g.primary_download_label || 'ดาวน์โหลดม็อดภาษาไทย',
          url: g.primary_download_url,
          type: 'primary',
        });
      }
      for (const extra of safeJson(g.extra_downloads_json, [])) {
        if (extra?.url) downloads.push(extra);
      }

      return {
        slug: g.slug,
        title: g.title,
        genre: g.genre || 'PC Game',
        status: g.status === 'wip' ? 'wip' : 'done',
        progress: Math.max(0, Math.min(100, parseInt(g.progress_percent || '100', 10) || 0)),
        heroRank: g.hero_rank ? parseInt(g.hero_rank, 10) : 999,
        heroBadge: g.hero_badge || (g.status === 'done' ? 'แปลไทยสมบูรณ์ 100%' : 'กำลังพัฒนา'),
        version: g.version || 'Latest',
        client: g.client || 'PC',
        translationVersion: g.translation_version || '1.0',
        fileSize: g.file_size || 'N/A',
        updatedAt: g.updated_at || '',
        shortDescription: g.short_description || '',
        overview: g.overview || '',
        description: g.description || '',
        coverImage: normalizeImageUrl(g.cover_image, 1920),
        rawCoverImage: g.cover_image || '',
        posterImage: normalizeImageUrl(g.poster_image || g.cover_image, 900),
        rawPosterImage: g.poster_image || g.cover_image || '',
        logoImage: normalizeImageUrl(g.logo_image, 800),
        videoUrl: g.video_url || '',
        downloads,
        team: safeJson(g.team_json, []),
        instructions: safeJson(g.instructions_json, []),
        instructionsMac: safeJson(g.instructions_mac_json, []),
      };
    });

  const sims4Packs = rowsToObjects(raw.sims4Headers, raw.sims4Rows).map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category || 'expansion',
    status: p.status === 'done' ? 'done' : 'wip',
    isReleased: String(p.is_released || 'TRUE').toUpperCase() === 'TRUE',
    progress: Math.max(0, Math.min(100, parseInt(p.progress || '0', 10) || 0)),
    version: p.version || 'v1.0',
    author: p.author || '',
    badgeText: p.badge_text || '',
    description: p.description || '',
    coverImage: normalizeImageUrl(p.cover_image, 700),
    rawCoverImage: p.cover_image || '',
    downloadUrl: p.download_url || '',
  }));

  return { settings, team, games, sims4Packs };
}

async function fetchSheetTabCsv(spreadsheetId, sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  if (text.trim().startsWith('<!DOCTYPE') || text.trim().startsWith('<html')) {
    throw new Error('Sheet requires public viewer access');
  }
  const parsed = parseCsv(text);
  if (parsed.length < 1) throw new Error('Empty CSV');
  return { headers: parsed[0], rows: parsed.slice(1) };
}

async function loadLiveCms(onUpdate) {
  const snap = window.__INITIAL_CMS_SNAPSHOT;
  const initialData = buildDataset(snap);

  // Check sessionStorage cache first
  try {
    const cachedStr = sessionStorage.getItem(CMS_CACHE_KEY);
    if (cachedStr) {
      const cached = JSON.parse(cachedStr);
      if (Date.now() - cached.ts < CMS_CACHE_TTL_MS && cached.raw) {
        setTimeout(() => refreshFromSheets(snap.spreadsheetId, onUpdate), 50);
        return buildDataset(cached.raw);
      }
    }
  } catch {}

  refreshFromSheets(snap.spreadsheetId, onUpdate);
  return initialData;
}

async function refreshFromSheets(spreadsheetId, onUpdate) {
  if (!spreadsheetId || location.protocol === 'file:') return;
  try {
    const [g, s, t, cfg] = await Promise.all([
      fetchSheetTabCsv(spreadsheetId, 'GAMES'),
      fetchSheetTabCsv(spreadsheetId, 'SIMS4_PACKS'),
      fetchSheetTabCsv(spreadsheetId, 'TEAM'),
      fetchSheetTabCsv(spreadsheetId, 'SETTINGS'),
    ]);

    const raw = {
      spreadsheetId,
      gamesHeaders: g.headers,
      gamesRows: g.rows,
      sims4Headers: s.headers,
      sims4Rows: s.rows,
      teamHeaders: t.headers,
      teamRows: t.rows,
      settingsHeaders: cfg.headers,
      settingsRows: cfg.rows,
    };

    try {
      sessionStorage.setItem(CMS_CACHE_KEY, JSON.stringify({ ts: Date.now(), raw }));
    } catch {}

    if (typeof onUpdate === 'function') {
      onUpdate(buildDataset(raw));
    }
  } catch {
    // Gracefully stay on embedded snapshot if sheet isn't publicly shared yet
  }
}
