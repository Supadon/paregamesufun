import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = 'C:/Users/Supa/Desktop/gamsufun/paregamesufun';
const SPREADSHEET_ID = '1PE8LjaQwSg30NY9qc_h0GdPuN4iENbc4a7nlEJANL7Q';
const MAP_PATH = path.join(ROOT, 'google-sites/data/drive-assets-map.json');
const CMS_SNAPSHOT_PATH = path.join(ROOT, 'google-sites/data/cms-snapshot.json');
const BATCH_REQ_PATH = path.join(ROOT, 'google-sites/data/sheets-batch.json');

const driveState = JSON.parse(fs.readFileSync(MAP_PATH, 'utf8'));
const games = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/games.json'), 'utf8'));
const sims4Packs = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/sims4-packs.json'), 'utf8'));
const teamPool = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/team-pool.json'), 'utf8'));
const settings = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/settings.json'), 'utf8'));

function toDriveThumb(localOrExternalUrl, width = 1600) {
  if (!localOrExternalUrl) return '';
  if (/^https?:\/\//i.test(localOrExternalUrl)) return localOrExternalUrl;
  const entry = driveState.assets[localOrExternalUrl];
  if (entry?.fileId) {
    return `https://drive.google.com/thumbnail?id=${entry.fileId}&sz=w${width}`;
  }
  return localOrExternalUrl;
}

// Curated featured order for Hero Carousel (1..5)
const HERO_RANKS = {
  'the-operator': 1,
  'inzoi': 2,
  'the-sims-4': 3,
  'directive-8020': 4,
  'heavy-rain': 5,
};

const HERO_BADGES = {
  'the-operator': 'ผลงานแปลใหม่ล่าสุด',
  'inzoi': 'แปลไทย 100% · Windows & Mac',
  'the-sims-4': 'เมกะโปรเจกต์ + 27 แพ็กเสริม',
  'directive-8020': 'Sci-Fi Horror · แปลไทยสมบูรณ์',
  'heavy-rain': 'Interactive Drama ระดับตำนาน',
};

// Sort games: featured/recent first
const sortedGames = [...games].sort((a, b) => {
  const dA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
  const dB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
  return dB - dA;
});

const gamesHeaders = [
  'slug',
  'title',
  'genre',
  'status',
  'progress_percent',
  'hero_rank',
  'hero_badge',
  'version',
  'client',
  'translation_version',
  'file_size',
  'updated_at',
  'short_description',
  'overview',
  'description',
  'cover_image',
  'poster_image',
  'logo_image',
  'video_url',
  'primary_download_label',
  'primary_download_url',
  'extra_downloads_json',
  'team_json',
  'instructions_json',
  'instructions_mac_json',
  'visible',
];

const gamesRows = sortedGames.map((g) => {
  const prog = g.progress?.translate ?? (g.status === 'done' ? 100 : 0);
  const primaryDl = (g.downloads || [])[0] || { label: 'ดาวน์โหลดม็อด', url: '' };
  const extraDls = (g.downloads || []).slice(1);
  const mappedTeam = (g.team || []).map((m) => {
    const pool = teamPool.find((p) => p.name.toLowerCase() === m.name.toLowerCase());
    const rawAvatar = m.avatar || pool?.avatar || '';
    return {
      name: m.name,
      role: m.role || '',
      avatar: toDriveThumb(rawAvatar, 400),
      link: m.link || m.url || pool?.link || pool?.url || '',
    };
  });
  const mappedInstructions = (g.instructions || []).map((s) => ({
    text: s.text || '',
    image: toDriveThumb(s.image || '', 1400),
    aspectRatio: s.aspectRatio || '16:9',
  }));
  const mappedInstructionsMac = (g.instructionsMac || []).map((s) => ({
    text: s.text || '',
    image: toDriveThumb(s.image || '', 1400),
    aspectRatio: s.aspectRatio || '16:9',
  }));

  const fileSizeNorm =
    g.fileSize && /^\d+(\.\d+)?$/.test(String(g.fileSize).trim())
      ? `${g.fileSize} MB`
      : g.fileSize || '';

  return [
    g.slug,
    g.title,
    g.genre || '',
    g.status || 'done',
    String(prog),
    HERO_RANKS[g.slug] ? String(HERO_RANKS[g.slug]) : '',
    HERO_BADGES[g.slug] || '',
    g.version || '',
    g.client || '',
    String(g.translationVersion || '1.0'),
    fileSizeNorm,
    g.updatedAt || '',
    g.shortDescription || '',
    g.overview || '',
    g.description || '',
    toDriveThumb(g.coverImage, 1920),
    toDriveThumb(g.posterImage, 1000),
    '',
    g.videoUrl || '',
    primaryDl.label || 'ดาวน์โหลดม็อด',
    primaryDl.url || '',
    extraDls.length ? JSON.stringify(extraDls) : '',
    JSON.stringify(mappedTeam),
    mappedInstructions.length ? JSON.stringify(mappedInstructions) : '',
    mappedInstructionsMac.length ? JSON.stringify(mappedInstructionsMac) : '',
    'TRUE',
  ];
});

const sims4Headers = [
  'id',
  'name',
  'category',
  'status',
  'is_released',
  'progress',
  'version',
  'author',
  'badge_text',
  'description',
  'cover_image',
  'download_url',
];

const sims4Rows = sims4Packs.map((p) => [
  p.id.trim(),
  p.name,
  p.category,
  p.status || 'wip',
  p.isReleased ? 'TRUE' : 'FALSE',
  String(p.progress ?? 0),
  p.version || 'v1.0',
  p.author || '',
  p.badgeText || '',
  p.description || '',
  toDriveThumb(p.coverImage, 800),
  p.downloadUrl || '',
]);

const teamHeaders = ['name', 'role', 'avatar', 'link'];
const teamRows = teamPool.map((m) => [
  m.name,
  m.name === 'แปลเกมสู่ฝัน' ? 'ผู้ก่อตั้ง & นักแปลหลัก' : 'ผู้ร่วมสร้างสรรค์ผลงาน',
  toDriveThumb(m.avatar, 400),
  m.link || m.url || '',
]);

const settingsHeaders = ['key', 'value', 'note'];
const settingsRows = [
  ['site_title', 'แปลเกมสู่ฝัน', 'ชื่อเว็บไซต์หลัก'],
  ['site_subtitle', 'Thai PC Game Localization Observatory', 'คำโปรยรอง'],
  [
    'hero_statement',
    'นักแปลเกม PC อิสระชาวไทย แปลด้วยใจเพื่อให้ทุกคนสัมผัสเรื่องราวในเกมที่รักโดยไร้กำแพงภาษา — ดาวน์โหลดฟรี 100%',
    'คำอธิบายพันธกิจเพจ',
  ],
  ['logo_image', toDriveThumb('/logo.jpg', 400), 'โลโก้เพจ แปลเกมสู่ฝัน'],
  ['kbank_qr_image', toDriveThumb('/kbank-qr.jpg', 1000), 'QR Code MAKE by KBank / พร้อมเพย์'],
  ['truemoney_qr_image', toDriveThumb('/truemoney-qr.jpg', 1000), 'QR Code TrueMoney Wallet'],
  ['nexusmods_logo_image', toDriveThumb('/nexusmods-logo.png', 400), 'ไอคอน Nexus Mods'],
  ['facebook_url', settings.socialLinks?.facebook || 'https://www.facebook.com/profile.php?id=61559423189253', 'ลิงก์เพจ Facebook'],
  ['nexusmods_url', settings.socialLinks?.nexusmods || 'https://www.nexusmods.com/profile/GameSuFun/mods', 'ลิงก์โปรไฟล์ Nexus Mods'],
  ['patreon_url', 'https://www.patreon.com/GameSuFun', 'ลิงก์คลังม็อดเสริม Patreon (ฟรี)'],
  ['discord_url', settings.socialLinks?.discord || 'https://discord.gg', 'ลิงก์ Discord ชุมชน'],
  ['nav_home_url', '', 'เว้นว่างได้ หรือใส่ลิงก์หน้าแรกของ Google Sites เช่น /view/gamesufun/หน้าแรก'],
  ['nav_catalog_url', '', 'ใส่ลิงก์หน้าคลังม็อดของ Google Sites เมื่อสร้างหน้าแยก (ถ้าเว้นว่างจะเปิดในหน้าเดียวทันที)'],
  ['nav_sims4_url', '', 'ใส่ลิงก์หน้า The Sims 4 ของ Google Sites เมื่อสร้างหน้าแยก'],
  ['nav_inzoi_url', '', 'ใส่ลิงก์หน้า inZOI ของ Google Sites เมื่อสร้างหน้าแยก'],
  ['nav_donate_url', '', 'ใส่ลิงก์หน้าโดเนทของ Google Sites เมื่อสร้างหน้าแยก'],
];

const batchPayload = [
  { op: 'write', range: 'GAMES!A1', data: [gamesHeaders, ...gamesRows] },
  { op: 'write', range: 'SIMS4_PACKS!A1', data: [sims4Headers, ...sims4Rows] },
  { op: 'write', range: 'TEAM!A1', data: [teamHeaders, ...teamRows] },
  { op: 'write', range: 'SETTINGS!A1', data: [settingsHeaders, ...settingsRows] },
];

fs.writeFileSync(BATCH_REQ_PATH, JSON.stringify(batchPayload, null, 2), 'utf8');

// Also write clean structured CMS snapshot for instant 0ms embed rendering!
const cmsSnapshot = {
  spreadsheetId: SPREADSHEET_ID,
  driveFolderId: driveState.folderId,
  generatedAt: new Date().toISOString(),
  gamesHeaders,
  gamesRows,
  sims4Headers,
  sims4Rows,
  teamHeaders,
  teamRows,
  settingsHeaders,
  settingsRows,
};
fs.writeFileSync(CMS_SNAPSHOT_PATH, JSON.stringify(cmsSnapshot, null, 2), 'utf8');

console.log('Executing gsheets mutate batch...');
const out = execSync(`gsheets mutate batch ${SPREADSHEET_ID} -f "${BATCH_REQ_PATH}"`, { encoding: 'utf8' });
console.log(out);
