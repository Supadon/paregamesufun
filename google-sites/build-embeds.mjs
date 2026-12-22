import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Supa/Desktop/gamsufun/paregamesufun';
const GS_DIR = path.join(ROOT, 'google-sites');
const DIST_DIR = path.join(GS_DIR, 'dist');

fs.mkdirSync(DIST_DIR, { recursive: true });

const styles = fs.readFileSync(path.join(GS_DIR, 'src/styles.css'), 'utf8');
const cmsClient = fs.readFileSync(path.join(GS_DIR, 'src/cms-client.js'), 'utf8');
const views = fs.readFileSync(path.join(GS_DIR, 'src/views.js'), 'utf8');
const cmsSnapshot = JSON.parse(fs.readFileSync(path.join(GS_DIR, 'data/cms-snapshot.json'), 'utf8'));
const driveMap = JSON.parse(fs.readFileSync(path.join(GS_DIR, 'data/drive-assets-map.json'), 'utf8'));

// Map Drive File ID -> local relative path for resilient fallback
const fallbackMap = {};
for (const [relPath, info] of Object.entries(driveMap.assets || {})) {
  if (info?.fileId) fallbackMap[info.fileId] = relPath;
}

const PAGES = [
  { file: '01-home.html', view: 'home', title: 'แปลเกมสู่ฝัน — หน้าแรก (Thai Game Localization)' },
  { file: '02-mods-catalog.html', view: 'catalog', title: 'คลังม็อดภาษาไทยทั้งหมด — แปลเกมสู่ฝัน' },
  { file: '03-the-sims-4.html', view: 'sims4', title: 'The Sims 4 ภาษาไทย & คลังภาคเสริม — แปลเกมสู่ฝัน' },
  { file: '04-inzoi.html', view: 'inzoi', title: 'inZOI ม็อดภาษาไทย (Windows & Mac) — แปลเกมสู่ฝัน' },
  { file: '05-donate.html', view: 'donate', title: 'สนับสนุนผู้แปล — แปลเกมสู่ฝัน' },
];

function compactCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\n\s+/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function compactJs(js) {
  return js
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function buildEmbedHtml({ view, title }) {
  const minStyles = compactCss(styles);
  const minJs = compactJs(cmsClient + '\n' + views);
  return `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<style>
${minStyles}
</style>
</head>
<body>
<canvas id="starfallCanvas" aria-hidden="true"></canvas>
<div class="cosmos-backdrop" aria-hidden="true"></div>
<div class="page-shell" id="appRoot"></div>
<div class="lightbox" id="globalLightbox" onclick="App.closeLightbox()">
  <button type="button" class="btn-slim" style="position:absolute;top:20px;right:20px;padding:8px;border-radius:50%;" onclick="App.closeLightbox()" aria-label="ปิดหน้าต่าง">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  </button>
  <div class="lightbox-inner" onclick="event.stopPropagation()">
    <img id="lightboxImg" src="" alt="Preview" />
    <div id="lightboxCap" style="font-size:13.5px;color:#dcebff;font-weight:600;text-align:center;"></div>
  </div>
</div>
<script>
window.__PAGE_VIEW=${JSON.stringify(view)};
window.__ASSET_FALLBACK_MAP=${JSON.stringify(fallbackMap).replace(/<\//g, '<\\/')};
window.__INITIAL_CMS_SNAPSHOT=${JSON.stringify(cmsSnapshot).replace(/<\//g, '<\\/')};
</script>
<script>
${minJs}
</script>
</body>
</html>`;
}

for (const p of PAGES) {
  const html = buildEmbedHtml(p);
  const outPath = path.join(DIST_DIR, p.file);
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Built ${p.file} (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB)`);
}

// Build an authentic Google Sites Simulator Preview (56px Top Bar + Full-Page Iframe)
const logoEntry = driveMap.assets['/logo.jpg'];
const logoThumb = logoEntry ? `https://drive.google.com/thumbnail?id=${logoEntry.fileId}&sz=w200` : '../public/logo.jpg';

const previewHtml = `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Google Sites Preview — แปลเกมสู่ฝัน</title>
  <link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; background: #000000; color: #ffffff; font-family: 'Anuphan', 'Space Grotesk', sans-serif; overflow: hidden; }
    .gs-topbar {
      height: 56px;
      background: #000000;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      gap: 16px;
    }
    .gs-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 19px;
      font-weight: 700;
      color: #ffffff;
      cursor: pointer;
    }
    .gs-brand img {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      object-fit: cover;
      border: 1.5px solid rgba(56, 189, 248, 0.55);
      box-shadow: 0 0 12px rgba(56, 189, 248, 0.35);
    }
    .gs-nav {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
    }
    .gs-tab {
      padding: 7px 15px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: transparent;
      color: #a3b3cc;
      font-family: inherit;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.22s;
    }
    .gs-tab:hover { color: #ffffff; }
    .gs-tab.active {
      color: #ffffff;
      font-weight: 700;
      border-color: rgba(56, 189, 248, 0.55);
      background: rgba(56, 189, 248, 0.14);
      box-shadow: 0 0 16px rgba(56, 189, 248, 0.25);
    }
    .gs-frame {
      width: 100%;
      height: calc(100vh - 56px);
      border: 0;
      display: block;
      background: #000000;
    }
  </style>
</head>
<body>
  <header class="gs-topbar">
    <div class="gs-brand" onclick="switchTab('dist/01-home.html', document.querySelector('.gs-tab'))">
      <img src="${logoThumb}" onerror="this.src='../public/logo.jpg'" alt="Logo" />
      <span>แปลเกมสู่ฝัน</span>
    </div>
    <nav class="gs-nav">
      <button class="gs-tab active" onclick="switchTab('dist/01-home.html', this)">หน้าแรก</button>
      <button class="gs-tab" onclick="switchTab('dist/02-mods-catalog.html', this)">คลังม็อด</button>
      <button class="gs-tab" onclick="switchTab('dist/03-the-sims-4.html', this)">The Sims 4</button>
      <button class="gs-tab" onclick="switchTab('dist/04-inzoi.html', this)">inZOI</button>
      <button class="gs-tab" onclick="switchTab('dist/05-donate.html', this)">สนับสนุนเรา</button>
    </nav>
  </header>
  <iframe id="embedFrame" class="gs-frame" src="dist/01-home.html" title="Google Sites Full-Page Embed Simulator"></iframe>
  <script>
    function switchTab(src, btn) {
      document.getElementById('embedFrame').src = src;
      document.querySelectorAll('.gs-tab').forEach((b) => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
    }
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(GS_DIR, 'preview.html'), previewHtml, 'utf8');
console.log('Built google-sites/preview.html simulator');
