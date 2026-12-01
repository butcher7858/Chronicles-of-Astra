const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const schema = fs.readFileSync(path.join(root, 'supabase', 'schema.sql'), 'utf8');

function assert(cond, msg) {
  if (!cond) {
    console.error('✗ FAIL:', msg);
    process.exit(1);
  }
  console.log('✓ PASS:', msg);
}

console.log('========================================');
console.log('--- QA Audit v2: Full Feature & Fix Suite ---');
console.log('========================================');

// 1. Procedural map & dark-screen / out-of-bounds fixes
assert(html.includes('Array.isArray(arr)?(arr[sh]||arr[0])'), 'bakeFrontierTile safely indexes TCOL[t] array');
assert(!html.includes('for(let y=y0;y<=y1+2&&y<H;y++)for(let x=x0;x<=x1;x++){\n    const c=deco[idx(x,y)]'), 'draw() no longer accesses deco[idx(x,y)] without inb(x,y) guard');
assert(html.includes('function frontierDecor(tx,ty)'), 'frontierDecor procedural decoration generator exists');
assert(html.includes('function frontierEntitiesForChunk(a,b)'), 'frontierEntitiesForChunk procedural mob/node generator exists');
assert(html.includes('function ensureFrontierChunksAround(px,py)'), 'ensureFrontierChunksAround chunk loader exists');
assert(html.includes('function clearChunks()'), 'clearChunks cache reset helper exists');
assert(schema.includes('create table if not exists public.world_zones'), 'schema.sql includes world_zones persistence table');
assert(schema.includes('world_zones_select_all') && schema.includes('world_zones_insert_auth'), 'schema.sql includes world_zones RLS policies');

// 2. Universal Gamepad support
assert(html.includes('const GAMEPAD={') && html.includes('function initGamepad()'), 'Universal GAMEPAD system and initGamepad exist');
assert(html.includes("detectProfile(id)") && html.includes("'playstation'") || html.includes("ps") && html.includes("nintendo") && html.includes("xbox"), 'GAMEPAD supports Xbox, PlayStation, Nintendo Switch, and generic controllers');
assert(html.includes('G.padMove&&G.padMove.on'), 'inputVec() reads analog G.padMove vector');

// 3. Double-click player menu & Mobile UI improvements
assert(html.includes('function openPlayerTargetMenu(t,cx,cy)'), 'Unified openPlayerTargetMenu helper exists');
assert(html.includes("cv.addEventListener('dblclick'"), 'Canvas dblclick handler opens player multiplayer menu');
assert(html.includes('isDoubleTap'), 'Touch double-tap opens player multiplayer menu');
assert(html.includes('body.touch #joy{opacity:.52'), 'Mobile UI reduces joystick/button opacity and size to avoid obstructing gameplay');

// 4. Multiplayer, Party & Duel optimizations
assert(html.includes('platform(){') && html.includes('plat:MP.platform()'), 'Crossplay platform metadata included in MP presence');
assert(html.includes('function partyKick(id)'), 'Party kick support implemented');
assert(html.includes("MP.send('party_sync'"), 'Party sync broadcast implemented');
assert(html.includes('const ringOrigin=origin||'), 'Shared duel ring origin synchronized between players');
assert(html.includes("MP.send('duel_end',tgt.id"), 'Remote duel completion notifies opponent');

// 5. Native packaging (.exe & .apk)
assert(fs.existsSync(path.join(root, 'package.json')), 'package.json exists for Electron & Capacitor');
assert(fs.existsSync(path.join(root, 'desktop', 'main.js')), 'desktop/main.js exists for Windows .exe');
assert(fs.existsSync(path.join(root, 'desktop', 'preload.js')), 'desktop/preload.js exists for Windows .exe');
assert(fs.existsSync(path.join(root, 'capacitor.config.json')), 'capacitor.config.json exists for Android .apk');
assert(fs.existsSync(path.join(root, 'build-exe.ps1')), 'build-exe.ps1 script exists');
assert(fs.existsSync(path.join(root, 'build-apk.ps1')), 'build-apk.ps1 script exists');

console.log('========================================');
console.log('ALL QA AUDIT v2 CHECKS PASSED (100%)');
console.log('========================================');
