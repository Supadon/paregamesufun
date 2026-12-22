import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = 'C:/Users/Supa/Desktop/gamsufun/paregamesufun';
const OUT_DIR = path.join(ROOT, 'google-sites', 'data');
const MAP_PATH = path.join(OUT_DIR, 'drive-assets-map.json');

fs.mkdirSync(OUT_DIR, { recursive: true });

function runCmd(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { shell: true, windowsHide: true });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => (stdout += d.toString()));
    child.stderr.on('data', (d) => (stderr += d.toString()));
    child.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`${cmd} ${args.join(' ')} exited ${code}: ${stderr || stdout}`));
      } else {
        resolve(stdout.trim());
      }
    });
  });
}

function collectReferencedAssets() {
  const games = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/games.json'), 'utf8'));
  const sims4 = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/sims4-packs.json'), 'utf8'));
  const team = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/team-pool.json'), 'utf8'));

  const set = new Set([
    '/logo.jpg',
    '/kbank-qr.jpg',
    '/truemoney-qr.jpg',
    '/nexusmods-logo.png',
    '/uploads/1795520245318-capsule_616x353.jpg',
  ]);

  for (const g of games) {
    if (g.coverImage) set.add(g.coverImage);
    if (g.posterImage) set.add(g.posterImage);
    for (const m of g.team || []) if (m.avatar) set.add(m.avatar);
    for (const i of g.instructions || []) if (i.image) set.add(i.image);
    for (const i of g.instructionsMac || []) if (i.image) set.add(i.image);
  }
  for (const p of sims4) {
    if (p.coverImage) set.add(p.coverImage);
  }
  for (const m of team) {
    if (m.avatar) set.add(m.avatar);
  }

  return [...set].filter((rel) => rel.startsWith('/') && fs.existsSync(path.join(ROOT, 'public', rel)));
}

function extractId(output) {
  const idLabel = output.match(/\(ID:\s*([a-zA-Z0-9_-]+)\)/i) || output.match(/\bID:\s*([a-zA-Z0-9_-]+)/i);
  if (idLabel) return idLabel[1];
  try {
    const parsed = JSON.parse(output);
    return parsed.id || parsed.fileId || parsed.ID || parsed.File?.id || null;
  } catch {
    const m = output.match(/\b([a-zA-Z0-9_-]{28,44})\b/);
    return m ? m[1] : null;
  }
}

async function main() {
  let state = { folderId: null, folderName: 'แปลเกมสู่ฝัน — Google Sites Assets', assets: {} };
  if (fs.existsSync(MAP_PATH)) {
    state = JSON.parse(fs.readFileSync(MAP_PATH, 'utf8'));
  }

  if (!state.folderId) {
    console.log('Creating Google Drive folder...');
    const out = await runCmd('gdrive', ['mutate', 'mkdir', '"แปลเกมสู่ฝัน — Google Sites Assets"', '--json']);
    const folderId = extractId(out);
    if (!folderId) throw new Error('Could not parse folderId from: ' + out);
    state.folderId = folderId;
    fs.writeFileSync(MAP_PATH, JSON.stringify(state, null, 2), 'utf8');
    console.log('Created folderId:', folderId);
  }

  const assets = collectReferencedAssets();
  const todo = assets.filter((rel) => !state.assets[rel]?.fileId);
  console.log(`Total assets: ${assets.length}, Remaining to upload: ${todo.length}`);

  const CONCURRENCY = 6;
  let idx = 0;
  let completed = 0;

  async function worker() {
    while (idx < todo.length) {
      const currentIdx = idx++;
      const rel = todo[currentIdx];
      const fullPath = path.join(ROOT, 'public', rel);
      const out = await runCmd('gdrive', ['mutate', 'upload', `"${fullPath}"`, '--parent', state.folderId, '--json']);
      const fileId = extractId(out);
      if (!fileId) {
        throw new Error(`Failed to get fileId for ${rel}: ${out}`);
      }
      state.assets[rel] = {
        fileId,
        driveUrl: `https://drive.google.com/file/d/${fileId}/view`,
        thumbUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`,
      };
      completed++;
      if (completed % 5 === 0 || completed === todo.length) {
        fs.writeFileSync(MAP_PATH, JSON.stringify(state, null, 2), 'utf8');
        console.log(`Uploaded ${completed}/${todo.length}: ${rel} -> ${fileId}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  fs.writeFileSync(MAP_PATH, JSON.stringify(state, null, 2), 'utf8');
  console.log('ALL DONE! Folder ID:', state.folderId, 'Total mapped:', Object.keys(state.assets).length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
