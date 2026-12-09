import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEVICES_JSON = path.join(ROOT, 'devices.json');
const MOCK_JS = path.join(ROOT, 'mockData.js');
const CAT_ORDER = { phone: 0, tablet: 1, laptop: 2 };

export function sortDevices(list) {
  return [...list].sort((a, b) => {
    const ca = CAT_ORDER[a.category] ?? 9;
    const cb = CAT_ORDER[b.category] ?? 9;
    if (ca !== cb) return ca - cb;
    const br = (a.brand || '').localeCompare(b.brand || '');
    if (br !== 0) return br;
    const yr = (b.releaseYear || 0) - (a.releaseYear || 0);
    if (yr !== 0) return yr;
    return (a.name || '').localeCompare(b.name || '');
  });
}

function writeMockJs(devices) {
  const sorted = sortDevices(devices);
  const content = [
    '// Auto-generated from devices.json by scripts/update-catalog.mjs. Do not edit manually.',
    'const CAT_ORDER = { phone: 0, tablet: 1, laptop: 2 };',
    '',
    'export function sortDevices(list) {',
    '  return [...list].sort((a, b) => {',
    '    const ca = CAT_ORDER[a.category] ?? 9, cb = CAT_ORDER[b.category] ?? 9;',
    '    if (ca !== cb) return ca - cb;',
    "    const br = (a.brand || '').localeCompare(b.brand || '');",
    '    if (br !== 0) return br;',
    '    const yr = (b.releaseYear || 0) - (a.releaseYear || 0);',
    '    if (yr !== 0) return yr;',
    "    return (a.name || '').localeCompare(b.name || '');",
    '  });',
    '}',
    '',
    `export const MOCK = ${JSON.stringify(sorted, null, 2)};`,
    ''
  ].join('\n');
  fs.writeFileSync(MOCK_JS, content, 'utf8');
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function isHex(s) {
  return typeof s === 'string' && /^#[0-9a-fA-F]{6}$/.test(s);
}

function validateAndNormalize(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const category = String(raw.category || '').toLowerCase();
  if (!['phone', 'tablet', 'laptop'].includes(category)) return null;

  const brand = String(raw.brand || '').trim();
  const name = String(raw.name || '').trim();
  const releaseYear = Number(raw.releaseYear);
  if (!brand || !name || !Number.isInteger(releaseYear) || releaseYear < 2015 || releaseYear > 2035) {
    return null;
  }

  const dm = raw.dimensions || {};
  const heightMm = Number(dm.heightMm);
  const widthMm = Number(dm.widthMm);
  const thicknessMm = Number(dm.thicknessMm);
  const weightGrams = Number(dm.weightGrams);
  if (![heightMm, widthMm, thicknessMm, weightGrams].every(n => Number.isFinite(n) && n > 0)) {
    return null;
  }

  let priceInr = raw.priceInr != null && Number.isFinite(Number(raw.priceInr)) && Number(raw.priceInr) > 0
    ? Number(raw.priceInr)
    : null;
  const priceUsd = raw.priceUsd != null && Number.isFinite(Number(raw.priceUsd)) && Number(raw.priceUsd) > 0
    ? Number(raw.priceUsd)
    : null;
  if (priceInr == null && priceUsd != null) {
    priceInr = Math.round((priceUsd * 85) / 100) * 100;
  }

  const vis = raw.visuals || {};
  const grad = Array.isArray(vis.screenWallpaperGradient) && vis.screenWallpaperGradient.length >= 2 &&
    isHex(vis.screenWallpaperGradient[0]) && isHex(vis.screenWallpaperGradient[1])
    ? [vis.screenWallpaperGradient[0], vis.screenWallpaperGradient[1]]
    : ['#4facfe', '#00f2fe'];

  const sp = raw.specs || {};
  const dsp = sp.display || {};
  const pf = sp.performance || {};
  const bat = sp.battery || {};
  const ex = sp.connectivityAndExtras || {};
  const bld = sp.build || {};

  const id = slugify(raw.id || `${brand}-${name}`);
  if (!id) return null;

  return {
    id,
    category,
    brand,
    name,
    releaseYear,
    dimensions: { heightMm, widthMm, thicknessMm, weightGrams },
    visuals: {
      frameColor: isHex(vis.frameColor) ? vis.frameColor : '#8e939c',
      backColor: isHex(vis.backColor) ? vis.backColor : '#2b2e38',
      screenWallpaperGradient: grad,
      lenses: Number.isInteger(vis.lenses) ? vis.lenses : (category === 'laptop' ? 0 : category === 'tablet' ? 1 : 2)
    },
    specs: {
      display: {
        sizeInches: Number(dsp.sizeInches) || null,
        type: String(dsp.type || 'OLED'),
        resolution: String(dsp.resolution || ''),
        refreshHz: Number(dsp.refreshHz) || 60,
        peakNits: Number(dsp.peakNits) || null
      },
      performance: {
        chipset: String(pf.chipset || ''),
        ramGb: Number(pf.ramGb) || null,
        storageGb: Number(pf.storageGb) || null,
        benchmarkScore: pf.benchmarkScore != null ? Number(pf.benchmarkScore) : null
      },
      battery: {
        capacity: bat.capacity != null ? String(bat.capacity) : 'Not published',
        wiredWatts: bat.wiredWatts != null ? Number(bat.wiredWatts) : null,
        wirelessWatts: bat.wirelessWatts != null ? Number(bat.wirelessWatts) : 0
      },
      connectivityAndExtras: {
        primaryFeature: String(ex.primaryFeature || ''),
        portsOrSensors: String(ex.portsOrSensors || '')
      },
      build: {
        frameMaterial: String(bld.frameMaterial || 'Aluminum'),
        ip: String(bld.ip || 'None')
      }
    },
    priceInr
  };
}

function extractJsonArray(text) {
  const cleaned = String(text || '').trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('Model response did not contain a JSON array.');
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

function parseCount(raw) {
  const s = String(raw ?? 'all').trim().toLowerCase();
  if (!s || s === 'all' || s === 'unlimited' || s === '0') return Infinity;
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : Infinity;
}

async function callGeminiDiscovery(existing, { query, category, batchLimit }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing. Add GEMINI_API_KEY in GitHub Repo Settings -> Secrets and variables -> Actions.');
  }

  const existingSummary = existing.map(d => `- ${d.category} | ${d.brand} ${d.name} (${d.id})`).join('\n');
  const today = new Date().toISOString().slice(0, 10);
  const scope = query
    ? `Find exact verified specifications for all models matching: "${query}".`
    : `Find ${batchLimit === Infinity ? 'all notable newly launched (around ' + today + ') and missing popular' : 'up to ' + batchLimit + ' newly launched (around ' + today + ') or missing popular'} devices NOT already in the list below across major brands (Apple, Samsung, Google, OnePlus, Xiaomi, Vivo, Nothing, Motorola, Dell, Lenovo, ASUS, HP, Acer, Microsoft)${category !== 'auto' ? ` in category "${category}"` : ''}.`;

  const prompt = [
    `Today is ${today}. You are updating the Spec Desk hardware catalog.`,
    scope,
    '',
    'Existing devices (DO NOT duplicate any of these):',
    existingSummary,
    '',
    `Return ONLY a valid JSON array (no prose, no markdown outside JSON)${batchLimit === Infinity ? '' : ` of up to ${batchLimit} objects`} matching this exact schema:`,
    '[{',
    '  "id": "kebab-case-id",',
    '  "category": "phone" | "tablet" | "laptop",',
    '  "brand": "Samsung",',
    '  "name": "Model Name",',
    '  "releaseYear": 2025,',
    '  "priceInr": 79999,',
    '  "dimensions": { "heightMm": 162.8, "widthMm": 77.6, "thicknessMm": 8.2, "weightGrams": 218 },',
    '  "visuals": { "frameColor": "#8f939c", "backColor": "#6b7280", "screenWallpaperGradient": ["#2563eb", "#06b6d4"], "lenses": 3 },',
    '  "specs": {',
    '    "display": { "sizeInches": 6.9, "type": "Dynamic AMOLED 2X", "resolution": "3120x1440", "refreshHz": 120, "peakNits": 2600 },',
    '    "performance": { "chipset": "Snapdragon 8 Elite", "ramGb": 12, "storageGb": 256, "benchmarkScore": null },',
    '    "battery": { "capacity": "5000 mAh", "wiredWatts": 45, "wirelessWatts": 15 },',
    '    "connectivityAndExtras": { "primaryFeature": "Key camera/webcam feature", "portsOrSensors": "USB-C, Wi-Fi 7, sensors" },',
    '    "build": { "frameMaterial": "Titanium", "ip": "IP68" }',
    '  }',
    '}]',
    '',
    'Rules:',
    '- For laptops, dimensions.heightMm is the closed lid depth (front-to-back in mm), lenses is 0, and ip is "None" unless IP-rated.',
    '- Use null for priceInr only if launch pricing is not announced yet.',
    '- Use verified official specs from search results. Never invent measurements.'
  ].join('\n');

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 8192 }
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API failed (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts || [])
    .map(p => p.text || '')
    .join('\n');

  const rawItems = extractJsonArray(text);
  return rawItems.map(validateAndNormalize).filter(Boolean);
}

async function fetchNewDevicesFromGemini(existing, { query, category, count }) {
  const known = [...existing];
  const existingIds = new Set(known.map(d => d.id));
  const existingNames = new Set(known.map(d => `${d.brand} ${d.name}`.toLowerCase()));
  const collected = [];

  const collectUnique = items => {
    let addedHere = 0;
    for (const item of items) {
      const nameKey = `${item.brand} ${item.name}`.toLowerCase();
      if (existingIds.has(item.id) || existingNames.has(nameKey)) continue;
      existingIds.add(item.id);
      existingNames.add(nameKey);
      known.push(item);
      collected.push(item);
      addedHere++;
      if (collected.length >= count) break;
    }
    return addedHere;
  };

  if (query) {
    const items = await callGeminiDiscovery(known, { query, category, batchLimit: count });
    collectUnique(items);
    return collected;
  }

  // Sweep across categories cleanly when auto + large/unlimited count so JSON stays well-formed
  const categories = category === 'auto' ? ['phone', 'tablet', 'laptop'] : [category];
  const maxPasses = count === Infinity ? categories.length : Math.min(Math.ceil(count / 8) + categories.length, 10);

  for (let pass = 0; pass < maxPasses && collected.length < count; pass++) {
    const cat = categories[pass % categories.length];
    const remaining = count === Infinity ? 15 : Math.min(count - collected.length, 15);
    const items = await callGeminiDiscovery(known, { query: '', category: cat, batchLimit: remaining });
    const addedHere = collectUnique(items);
    if (addedHere === 0 && pass >= categories.length - 1) break;
  }

  return collected;
}

function base64Url(input) {
  return Buffer.from(input).toString('base64url');
}

async function getGoogleAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64Url(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const sig = signer.sign(sa.private_key, 'base64url');
  const jwt = `${header}.${claim}.${sig}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt
    })
  });
  if (!res.ok) throw new Error(`OAuth token error (${res.status}): ${await res.text()}`);
  const json = await res.json();
  return json.access_token;
}

function toFsValue(val) {
  if (val === null) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFsValue) } };
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFsValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

async function syncToFirestore(devices) {
  const saRaw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!saRaw) {
    console.log('FIREBASE_SERVICE_ACCOUNT not set; skipping Firestore push.');
    return 0;
  }
  if (!devices.length) return 0;

  const sa = JSON.parse(saRaw);
  const projectId = sa.project_id;
  const token = await getGoogleAccessToken(sa);
  let synced = 0;

  for (const item of devices) {
    const { id, ...payload } = item;
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/devices/${encodeURIComponent(id)}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fields: toFsValue(payload).mapValue.fields })
    });
    if (!res.ok) {
      throw new Error(`Firestore upsert failed for ${id} (${res.status}): ${await res.text()}`);
    }
    synced++;
  }
  console.log(`Synced ${synced} device(s) to Firestore project ${projectId}.`);
  return synced;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const current = JSON.parse(fs.readFileSync(DEVICES_JSON, 'utf8'));

  if (args.has('--rebuild-only')) {
    const sorted = sortDevices(current);
    fs.writeFileSync(DEVICES_JSON, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
    writeMockJs(sorted);
    console.log(`Rebuilt devices.json and mockData.js (${sorted.length} devices).`);
    return;
  }

  const query = (process.env.DEVICE_QUERY || '').trim();
  const category = (process.env.TARGET_CATEGORY || 'auto').toLowerCase();
  const count = parseCount(process.env.DEVICE_COUNT);
  const syncAll = process.env.SYNC_ALL_TO_FIRESTORE === 'true';

  const added = await fetchNewDevicesFromGemini(current, { query, category, count });

  const merged = sortDevices([...current, ...added]);
  if (added.length) {
    fs.writeFileSync(DEVICES_JSON, JSON.stringify(merged, null, 2) + '\n', 'utf8');
    writeMockJs(merged);
    console.log(`Added ${added.length} new device(s):`, added.map(d => `${d.category}/${d.brand}/${d.name}`).join(', '));
  } else {
    console.log('No new unique devices added.');
  }

  await syncToFirestore(syncAll ? merged : added);
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
