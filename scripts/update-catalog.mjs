import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEVICES_JSON = path.join(ROOT, 'devices.json');
const PENDING_JSON = path.join(ROOT, 'pending.json');
const MOCK_JS = path.join(ROOT, 'mockData.js');
const CAT_ORDER = { phone: 0, tablet: 1, laptop: 2 };

export const BRAND_SOURCES = {
  apple: {
    brand: 'Apple',
    domains: ['apple.com'],
    urls: [
      'https://www.apple.com/in/iphone/',
      'https://www.apple.com/in/iphone/compare/',
      'https://www.apple.com/in/ipad/',
      'https://www.apple.com/in/mac/'
    ]
  },
  samsung: {
    brand: 'Samsung',
    domains: ['samsung.com'],
    urls: [
      'https://www.samsung.com/in/smartphones/',
      'https://www.samsung.com/in/tablets/',
      'https://www.samsung.com/in/computers/'
    ]
  },
  oneplus: {
    brand: 'OnePlus',
    domains: ['oneplus.in', 'oneplus.com'],
    urls: [
      'https://www.oneplus.in/phone',
      'https://www.oneplus.in/tablet'
    ]
  },
  xiaomi: {
    brand: 'Xiaomi',
    domains: ['mi.com', 'xiaomi.com'],
    urls: [
      'https://www.mi.com/in/phone',
      'https://www.mi.com/in/tablet'
    ]
  },
  redmi: {
    brand: 'Redmi',
    domains: ['mi.com', 'xiaomi.com'],
    urls: ['https://www.mi.com/in/phone/']
  },
  realme: {
    brand: 'Realme',
    domains: ['realme.com'],
    urls: ['https://www.realme.com/in/realme-phones']
  },
  vivo: {
    brand: 'Vivo',
    domains: ['vivo.com'],
    urls: ['https://www.vivo.com/in/products']
  },
  oppo: {
    brand: 'Oppo',
    domains: ['oppo.com'],
    urls: ['https://www.oppo.com/in/smartphones/']
  },
  google: {
    brand: 'Google',
    domains: ['store.google.com', 'blog.google', 'support.google.com'],
    urls: [
      'https://store.google.com/in/category/phones',
      'https://store.google.com/in/category/tablets'
    ]
  },
  nothing: {
    brand: 'Nothing',
    domains: ['nothing.tech'],
    urls: ['https://in.nothing.tech/']
  },
  cmf: {
    brand: 'CMF',
    domains: ['nothing.tech'],
    urls: ['https://in.nothing.tech/']
  },
  motorola: {
    brand: 'Motorola',
    domains: ['motorola.in', 'motorola.com'],
    urls: ['https://www.motorola.in/smartphones']
  },
  iqoo: {
    brand: 'iQOO',
    domains: ['iqoo.com'],
    urls: ['https://www.iqoo.com/in/products']
  },
  poco: {
    brand: 'POCO',
    domains: ['poco.in'],
    urls: ['https://www.poco.in/']
  },
  infinix: {
    brand: 'Infinix',
    domains: ['infinixmobiles.in', 'infinixmobility.com'],
    urls: ['https://www.infinixmobiles.in/']
  },
  tecno: {
    brand: 'Tecno',
    domains: ['tecno-mobile.in', 'tecno-mobile.com'],
    urls: ['https://www.tecno-mobile.in/phones']
  },
  itel: {
    brand: 'Itel',
    domains: ['itel-india.com', 'itel-mobile.com'],
    urls: ['https://www.itel-india.com/products/smartphones']
  },
  honor: {
    brand: 'Honor',
    domains: ['honor.com'],
    urls: ['https://www.honor.com/in/phones/']
  },
  hmd: {
    brand: 'HMD',
    domains: ['hmd.com', 'nokia.com'],
    urls: ['https://www.hmd.com/en_in/smartphones']
  },
  nokia: {
    brand: 'Nokia',
    domains: ['hmd.com', 'nokia.com'],
    urls: ['https://www.hmd.com/en_in/nokia-smartphones']
  },
  lava: {
    brand: 'Lava',
    domains: ['lavamobiles.com'],
    urls: ['https://www.lavamobiles.com/smartphones']
  },
  jio: {
    brand: 'Jio',
    domains: ['jio.com', 'reliancedigital.in'],
    urls: ['https://www.jio.com/']
  }
};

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

function numInRange(val, min, max) {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  if (!Number.isFinite(n) || n < min || n > max) return undefined;
  return n;
}

const FALLBACK_DOMAINS = ['gsmarena.com', 'gadgets360.com', '91mobiles.com', 'smartprix.com', 'fonearena.com', 'amazon.in', 'amazon.com', 'flipkart.com'];

function isOfficialSourceUrl(urlStr, allowedDomains = []) {
  if (typeof urlStr !== 'string' || !/^https?:\/\//i.test(urlStr)) return false;
  try {
    const host = new URL(urlStr).hostname.toLowerCase();
    if (host.includes('wikipedia.org') || host.includes('wikimedia.org')) {
      return false;
    }
    if (!allowedDomains.length) return true;
    const valid = [...allowedDomains, ...FALLBACK_DOMAINS];
    return valid.some(d => host === d || host.endsWith('.' + d));
  } catch {
    return false;
  }
}

function parsePriceInr(val) {
  if (val === null || val === undefined || val === '') return null;
  if (typeof val === 'string') {
    const cleaned = val.replace(/[₹,\s]/g, '').replace(/\.00$/, '');
    if (/^\d+$/.test(cleaned)) return numInRange(Number(cleaned), 800, 1500000);
  }
  return numInRange(val, 800, 1500000);
}

export function validateAndNormalize(raw, allowedDomains = [], onReject = null) {
  const reject = reason => {
    if (onReject) onReject(reason, raw);
    return null;
  };
  if (!raw || typeof raw !== 'object') return reject('not an object');
  const category = String(raw.category || '').toLowerCase();
  if (!['phone', 'tablet', 'laptop'].includes(category)) return reject(`invalid category "${raw.category}"`);

  const brand = String(raw.brand || '').trim();
  const name = String(raw.name || '').trim();
  const releaseYear = numInRange(raw.releaseYear, 2015, 2032);
  if (!brand || !name || !Number.isInteger(releaseYear)) return reject(`missing brand/name/releaseYear`);

  if (!isOfficialSourceUrl(raw.sourceUrl, allowedDomains)) return reject(`disallowed sourceUrl "${raw.sourceUrl}"`);

  const dm = raw.dimensions || {};
  const heightMm = numInRange(dm.heightMm, 60, 450);
  const widthMm = numInRange(dm.widthMm, 35, 450);
  const thicknessMm = numInRange(dm.thicknessMm, 2.5, 45);
  const weightGrams = numInRange(dm.weightGrams, 60, 4500);
  if ([heightMm, widthMm, thicknessMm, weightGrams].some(v => v === undefined)) return reject('dimensions out of range');

  const priceInr = parsePriceInr(raw.priceInr);
  if (priceInr === undefined) return reject(`invalid priceInr "${raw.priceInr}"`);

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

  const sizeInches = numInRange(dsp.sizeInches, 3.5, 20);
  const refreshHz = numInRange(dsp.refreshHz, 30, 240);
  const peakNits = numInRange(dsp.peakNits, 100, 10000);
  const ramGb = numInRange(pf.ramGb, 1, 256);
  const storageGb = numInRange(pf.storageGb, 16, 8192);
  const benchmarkScore = numInRange(pf.benchmarkScore, 1000, 20000000);
  const wiredWatts = numInRange(bat.wiredWatts, 0, 300);
  const wirelessWatts = numInRange(bat.wirelessWatts, 0, 150);

  if ([sizeInches, refreshHz, peakNits, ramGb, storageGb, benchmarkScore, wiredWatts, wirelessWatts].some(v => v === undefined)) {
    return reject('specs out of range');
  }

  const id = slugify(raw.id || `${brand}-${name}`);
  if (!id) return reject('empty id');

  const lensesRaw = vis.lenses;
  const lenses = category === 'laptop'
    ? 0
    : [1, 2, 3].includes(Number(lensesRaw))
      ? Number(lensesRaw)
      : (Number(lensesRaw) > 3 ? 3 : null);

  const imgRaw = vis.imageUrl ?? raw.imageUrl;
  const imageUrl = typeof imgRaw === 'string' && /^https?:\/\//i.test(imgRaw.trim()) ? imgRaw.trim() : null;
  const safeUrl = v => {
    if (typeof v !== 'string') return null;
    const s = v.trim();
    if (!s) return null;
    if (/^\.\//.test(s)) return s;
    try {
      const u = new URL(s);
      if (u.protocol !== 'https:') return null;
      if (/^(localhost|127\.|10\.|192\.168\.|169\.254\.)/i.test(u.hostname)) return null;
      return u.toString();
    } catch {
      return null;
    }
  };
  const VALID_CUTOUTS = new Set(['dynamic-island', 'notch', 'punch-hole', 'teardrop', 'bezel', 'none']);
  const VALID_LAYOUTS = new Set(['triple-triangle', 'triple-plateau', 'triple-vertical', 'dual-vertical', 'dual-diagonal', 'dual-plateau', 'single', 'single-plateau', 'bar-horizontal', 'circular-center', 'none']);
  const frameColorHex = isHex(raw.frameColor) ? raw.frameColor : (isHex(vis.frameColor) ? vis.frameColor : '#8e939c');
  const height_mm = numInRange(raw.height_mm ?? dm.heightMm, 60, 450) ?? heightMm;
  const width_mm = numInRange(raw.width_mm ?? dm.widthMm, 35, 450) ?? widthMm;
  const thickness_mm = numInRange(raw.thickness_mm ?? dm.thicknessMm, 2.5, 45) ?? thicknessMm;
  const frontImage = safeUrl(raw.frontImage) ?? safeUrl(imageUrl);
  const backImage = safeUrl(raw.backImage);
  const modelUrl = safeUrl(raw.modelUrl);
  const rawCut = typeof raw.displayCutout === 'string' ? raw.displayCutout.trim().toLowerCase() : '';
  const rawCam = typeof raw.cameraLayout === 'string' ? raw.cameraLayout.trim().toLowerCase() : '';
  const displayCutout = VALID_CUTOUTS.has(rawCut) ? rawCut : null;
  const cameraLayout = VALID_LAYOUTS.has(rawCam) ? rawCam : null;

  return {
    id,
    category,
    brand,
    name,
    releaseYear,
    priceInr,
    height_mm,
    width_mm,
    thickness_mm,
    frameColor: frameColorHex,
    displayCutout,
    cameraLayout,
    frontImage,
    backImage,
    modelUrl,
    dimensions: { heightMm: heightMm ?? height_mm, widthMm: widthMm ?? width_mm, thicknessMm: thicknessMm ?? thickness_mm, weightGrams },
    visuals: {
      frameColor: frameColorHex,
      backColor: isHex(vis.backColor) ? vis.backColor : '#2b2e38',
      screenWallpaperGradient: grad,
      lenses,
      imageUrl: imageUrl ?? frontImage
    },
    specs: {
      display: {
        sizeInches,
        type: dsp.type ? String(dsp.type) : null,
        resolution: dsp.resolution ? String(dsp.resolution) : null,
        refreshHz,
        peakNits
      },
      performance: {
        chipset: pf.chipset ? String(pf.chipset) : null,
        ramGb,
        storageGb,
        benchmarkScore
      },
      battery: {
        capacity: bat.capacity ? String(bat.capacity) : null,
        wiredWatts,
        wirelessWatts
      },
      connectivityAndExtras: {
        primaryFeature: ex.primaryFeature ? String(ex.primaryFeature) : null,
        portsOrSensors: ex.portsOrSensors ? String(ex.portsOrSensors) : null
      },
      build: {
        frameMaterial: bld.frameMaterial ? String(bld.frameMaterial) : null,
        ip: bld.ip ? String(bld.ip) : null
      }
    },
    sourceUrl: raw.sourceUrl,
    updatedAt: new Date().toISOString()
  };
}

function stripHtmlToText(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMatchingLinks(html, baseUrl, allowedDomains, query) {
  const tokens = String(query || '').toLowerCase().split(/\s+/).filter(t => t.length >= 2);
  if (!tokens.length) return [];
  const matches = [];
  const seen = new Set();
  for (const m of String(html || '').matchAll(/href=["']([^"'#]+)["']/gi)) {
    try {
      const abs = new URL(m[1], baseUrl).toString();
      if (seen.has(abs) || !isOfficialSourceUrl(abs, allowedDomains)) continue;
      const lower = abs.toLowerCase();
      if (tokens.every(t => lower.includes(t))) {
        seen.add(abs);
        matches.push(abs);
        if (matches.length >= 2) break;
      }
    } catch {}
  }
  return matches;
}

async function fetchOfficialPages(urls, allowedDomains = [], query = '') {
  const pages = [];
  const visited = new Set();
  const queue = [...urls];
  let totalChars = 0;

  while (queue.length && totalChars < 24000) {
    const url = queue.shift();
    if (!url || visited.has(url)) continue;
    visited.add(url);
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          'Accept-Language': 'en-IN,en;q=0.9',
          Accept: 'text/html,application/xhtml+xml'
        },
        signal: AbortSignal.timeout(15000)
      });
      if (!res.ok) {
        console.warn(`Official fetch HTTP ${res.status} for ${url}`);
        continue;
      }
      const html = await res.text();
      const remaining = 24000 - totalChars;
      const text = stripHtmlToText(html).slice(0, Math.min(7000, remaining));
      if (text.length > 200) {
        pages.push({ url, text });
        totalChars += text.length;
      }
      if (query && pages.length < 6) {
        for (const link of extractMatchingLinks(html, url, allowedDomains, query)) {
          if (!visited.has(link)) queue.push(link);
        }
      }
    } catch (e) {
      console.warn(`Could not fetch ${url}: ${e.message}`);
    }
  }
  console.log(`Fetched ${pages.length}/${visited.size} official pages (${totalChars} chars).`);
  return pages;
}

export function extractJsonArray(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];

  // 1. Try fenced ```json ... ``` blocks first
  const fences = [...raw.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)].map(m => m[1].trim());
  for (const block of fences) {
    if (block.startsWith('[')) {
      try {
        const parsed = JSON.parse(block);
        if (Array.isArray(parsed)) return parsed;
      } catch {}
    }
  }

  // 2. Scan balanced [...] JSON arrays while ignoring grounding citations like [1]
  let best = null;
  for (let i = 0; i < raw.length; i++) {
    if (raw[i] !== '[') continue;
    let depth = 0, inStr = false, esc = false;
    for (let j = i; j < raw.length; j++) {
      const ch = raw[j];
      if (esc) { esc = false; continue; }
      if (ch === '\\' && inStr) { esc = true; continue; }
      if (ch === '"') { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) {
          const candidate = raw.slice(i, j + 1);
          try {
            const parsed = JSON.parse(candidate);
            if (Array.isArray(parsed) && (!best || parsed.length >= best.length)) {
              best = parsed;
            }
          } catch {}
          break;
        }
      }
    }
  }
  if (best) return best;

  console.warn('Model response had no JSON array; treating as 0 items.');
  return [];
}

function parseCount(raw) {
  const s = String(raw ?? 'all').trim().toLowerCase();
  if (!s || s === 'all' || s === 'unlimited' || s === '0') return Infinity;
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : Infinity;
}

async function callGeminiForBrand(brandCfg, existingForBrand, { query, category, batchLimit }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing. Add GEMINI_API_KEY in GitHub Repo Settings -> Secrets and variables -> Actions.');
  }

  const officialPages = await fetchOfficialPages(brandCfg.urls, brandCfg.domains, query);
  const useSearchGrounding = (process.env.GEMINI_USE_SEARCH ?? 'true').trim().toLowerCase() !== 'false';
  if (!useSearchGrounding && !officialPages.length) {
    console.warn(`Skipping Gemini call for ${brandCfg.brand}: direct fetch returned 0 pages and GEMINI_USE_SEARCH is false.`);
    return [];
  }
  const siteFilters = brandCfg.domains.map(d => `site:${d}`).join(' OR ');
  const existingSummary = existingForBrand.length
    ? existingForBrand.map(d => `- ${d.id} | ${d.category} | ${d.name} | ₹${d.priceInr ?? 'null'}`).join('\n')
    : '(none yet)';
  const today = new Date().toISOString().slice(0, 10);

  const pageContext = officialPages.length
    ? officialPages.map(p => `SOURCE URL: ${p.url}\nPAGE TEXT:\n${p.text}`).join('\n\n---\n\n')
    : `(Direct fetch returned empty/JS-only HTML; search ONLY official manufacturer domains: ${siteFilters})`;

  const taskDesc = query
    ? `Extract verified specs and current India INR price for "${query}" from ${brandCfg.brand}'s official pages (${siteFilters}).`
    : `Check ${brandCfg.brand}'s official India pages (${siteFilters}) for:\n1) Any newly launched or missing ${category === 'auto' ? 'phones, tablets, or laptops' : category + 's'} NOT in the existing list.\n2) Current official India base-storage INR price updates for any existing ${brandCfg.brand} devices listed below if their price changed.`;

  const prompt = [
    `Today is ${today}. You are updating the Spec Desk hardware database for brand: ${brandCfg.brand}.`,
    taskDesc,
    '',
    'CRITICAL RULES:',
    `- Use ONLY official ${brandCfg.brand} manufacturer pages (${siteFilters}). NEVER use Wikipedia, GSMArena, 91mobiles, Smartprix, or third-party rumor blogs.`,
    '- Return ONLY a valid JSON array (no markdown outside JSON, no prose)' + (batchLimit === Infinity ? '' : ` of up to ${batchLimit} objects`) + '.',
    '- NEVER invent or guess a value. Return null for ANY field not explicitly found on the official manufacturer page.',
    '- Attach the exact official `sourceUrl` (`https://...`) for every record.',
    '- If a device already exists in the list, reuse its exact id.',
    '- Generate `visuals` (`frameColor` hex, `backColor` hex, `screenWallpaperGradient` [c1, c2] hexes, and `lenses`: 1|2|3 for phones/tablets or 0 for laptops) from the official color names and camera setup.',
    '- Also fill the 3D phone fields when present on the official page (otherwise leave as null, NEVER guess): `height_mm`, `width_mm`, `thickness_mm`, `frameColor` (hex or official finish color), `displayCutout` ("dynamic-island" | "notch" | "punch-hole" | "teardrop" | "bezel" | "none"), `cameraLayout` ("triple-triangle" | "triple-plateau" | "triple-vertical" | "dual-vertical" | "dual-diagonal" | "dual-plateau" | "single" | "single-plateau" | "bar-horizontal" | "circular-center"), `frontImage`, `backImage`, `modelUrl`.',
    '',
    `Existing ${brandCfg.brand} devices in catalog:`,
    existingSummary,
    '',
    'Exact JSON schema for each item:',
    '[{',
    '  "id": "kebab-case-id",',
    '  "category": "phone" | "tablet" | "laptop",',
    `  "brand": "${brandCfg.brand}",`,
    '  "name": "Model Name",',
    '  "releaseYear": 2025,',
    '  "priceInr": 79900,',
    '  "height_mm": 149.6,',
    '  "width_mm": 71.5,',
    '  "thickness_mm": 7.95,',
    '  "frameColor": "#b8c3d1",',
    '  "displayCutout": "dynamic-island",',
    '  "cameraLayout": "dual-vertical",',
    '  "frontImage": "https://...",',
    '  "backImage": null,',
    '  "modelUrl": null,',
    '  "dimensions": { "heightMm": 149.6, "widthMm": 71.5, "thicknessMm": 7.95, "weightGrams": 177 },',
    '  "visuals": { "frameColor": "#b8c3d1", "backColor": "#9db4d6", "screenWallpaperGradient": ["#4facfe", "#00f2fe"], "lenses": 2, "imageUrl": "https://..." },',
    '  "specs": {',
    '    "display": { "sizeInches": 6.3, "type": "Super Retina XDR OLED", "resolution": "2622x1206", "refreshHz": 120, "peakNits": 3000 },',
    '    "performance": { "chipset": "A19", "ramGb": null, "storageGb": 256, "benchmarkScore": null },',
    '    "battery": { "capacity": null, "wiredWatts": null, "wirelessWatts": 25 },',
    '    "connectivityAndExtras": { "primaryFeature": "48MP Fusion Main + Ultra Wide", "portsOrSensors": "USB-C, Wi-Fi 7" },',
    '    "build": { "frameMaterial": "Aluminum", "ip": "IP68" }',
    '  },',
    '  "sourceUrl": "https://www.apple.com/in/iphone-17/specs/"',
    '}]',
    '',
    'OFFICIAL PAGE CONTENT:',
    pageContext
  ].join('\n');

  const primaryModel = (process.env.GEMINI_MODEL || '').trim() || 'gemini-4-hydrogen';
  const fallbackModel = (process.env.GEMINI_FALLBACK_MODEL || '').trim() || 'gemini-3.5-flash-lite';
  const generationConfig = { maxOutputTokens: 32768 };
  const thinkingLevel = (process.env.GEMINI_THINKING_LEVEL ?? 'low').trim().toLowerCase();
  if (thinkingLevel && thinkingLevel !== 'none' && thinkingLevel !== 'off') {
    generationConfig.thinkingConfig = { thinkingLevel };
  }

  async function requestModel(modelName, withSearch) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    console.log(`Calling Gemini (${modelName}${withSearch ? ' + google_search' : ''}) for ${brandCfg.brand}...`);
    const payload = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig
    };
    if (withSearch) {
      payload.tools = [{ google_search: {} }];
    }
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(60000)
    });
  }

  const modelsToTry = [...new Set([primaryModel, fallbackModel].filter(Boolean))];
  let usedModel = primaryModel;
  let res = null;
  let lastErrText = '';
  const statusByModel = new Map();

  outer:
  for (const modelName of modelsToTry) {
    const searchModes = useSearchGrounding
      ? (officialPages.length ? [true, false] : [true])
      : [false];

    for (const withSearch of searchModes) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        usedModel = modelName;
        try {
          res = await requestModel(modelName, withSearch);
        } catch (err) {
          res = null;
          statusByModel.set(modelName, 'error');
          lastErrText = err?.message || String(err);
          console.warn(`Gemini "${modelName}"${withSearch ? ' (+search)' : ''} request error: ${lastErrText}`);
          if (attempt === 1) {
            await new Promise(r => setTimeout(r, 5000));
            continue;
          }
          break;
        }
        statusByModel.set(modelName, res.status);
        if (res.ok) break outer;

        lastErrText = await res.text();
        console.warn(`Gemini "${modelName}"${withSearch ? ' (+search)' : ''} HTTP ${res.status}: ${lastErrText.slice(0, 220)}`);

        // If Search Grounding caused a quota/tier error and we already have direct official pages, drop search immediately.
        if (withSearch && (res.status === 429 || res.status === 403 || res.status === 400) && searchModes.includes(false)) {
          console.warn('Retrying without google_search grounding (Free Tier does not include Search Grounding)...');
          break;
        }
        if ((res.status === 429 || res.status === 500 || res.status === 503) && attempt === 1) {
          console.warn(`Waiting 5s before retrying "${modelName}"...`);
          await new Promise(r => setTimeout(r, 5000));
          continue;
        }
        break;
      }
    }
  }

  if (!res || !res.ok) {
    if (modelsToTry.length && modelsToTry.every(m => statusByModel.get(m) === 429)) {
      const quotaErr = new Error('Gemini quota exhausted for both models; try again after the quota resets or use a new API key');
      quotaErr.noStack = true;
      throw quotaErr;
    }
    throw new Error(`Gemini API failed using model "${usedModel}" (${res?.status ?? 'unknown'}): ${lastErrText}`);
  }

  const data = await res.json();
  const parts = data.candidates?.[0]?.content?.parts || [];
  const answerParts = parts.filter(p => !p.thought);
  const text = (answerParts.length ? answerParts : parts).map(p => p.text || '').join('\n');
  const rawItems = extractJsonArray(text);
  const rejections = [];
  const validItems = rawItems
    .map(item => validateAndNormalize(item, brandCfg.domains, (reason, bad) => rejections.push(`${bad?.name || bad?.id || '?'}: ${reason}`)))
    .filter(Boolean);
  if (rejections.length) {
    console.warn(`Rejected ${rejections.length} item(s): ${rejections.slice(0, 5).join(' | ')}`);
  }
  console.log(`Model "${usedModel}" produced ${validItems.length} valid item(s) for ${brandCfg.brand} (${rawItems.length} raw).`);
  return validItems;
}

/* ============ FIRESTORE REST HELPERS ============ */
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

function fromFsValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('nullValue' in v) return null;
  if ('booleanValue' in v) return v.booleanValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('stringValue' in v) return v.stringValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFsValue);
  if ('mapValue' in v) {
    const out = {};
    for (const [k, val] of Object.entries(v.mapValue.fields || {})) {
      out[k] = fromFsValue(val);
    }
    return out;
  }
  return null;
}

async function createFirestoreClient() {
  const saRaw = (process.env.FIREBASE_SERVICE_ACCOUNT || '').trim();
  if (!saRaw) {
    console.log('FIREBASE_SERVICE_ACCOUNT not set; running local JSON mode only.');
    return null;
  }
  let sa;
  try {
    sa = JSON.parse(saRaw);
  } catch (e) {
    throw new Error(`FIREBASE_SERVICE_ACCOUNT is not valid JSON: ${e.message}`);
  }
  if (!sa.project_id || !sa.client_email || !sa.private_key) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT is missing project_id, client_email, or private_key.');
  }
  const projectId = sa.project_id;
  const token = await getGoogleAccessToken(sa);
  const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;

  async function list(col) {
    const out = [];
    let pageToken = '';
    do {
      const qs = new URLSearchParams({ pageSize: '300' });
      if (pageToken) qs.set('pageToken', pageToken);
      const res = await fetch(`${base}/${col}?${qs}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.status === 404) return [];
      if (!res.ok) throw new Error(`Firestore list ${col} failed (${res.status}): ${await res.text()}`);
      const json = await res.json();
      for (const doc of json.documents || []) {
        const id = doc.name.split('/').pop();
        out.push({ id, ...fromFsValue({ mapValue: { fields: doc.fields || {} } }) });
      }
      pageToken = json.nextPageToken || '';
    } while (pageToken);
    return out;
  }

  async function upsert(colPath, id, payload) {
    const url = `${base}/${colPath}/${encodeURIComponent(id)}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: toFsValue(payload).mapValue.fields })
    });
    if (!res.ok) throw new Error(`Firestore upsert ${colPath}/${id} failed (${res.status}): ${await res.text()}`);
  }

  async function del(colPath, id) {
    const url = `${base}/${colPath}/${encodeURIComponent(id)}`;
    const res = await fetch(url, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok && res.status !== 404) {
      throw new Error(`Firestore delete ${colPath}/${id} failed (${res.status}): ${await res.text()}`);
    }
  }

  return { projectId, list, upsert, del };
}

async function approvePending(fsClient) {
  const approveIdsRaw = (process.env.APPROVE_IDS || 'all').trim();
  const approveAll = !approveIdsRaw || approveIdsRaw.toLowerCase() === 'all';
  const idSet = new Set(approveIdsRaw.split(',').map(s => s.trim()).filter(Boolean));

  const currentDevices = JSON.parse(fsClient ? '[]' : fs.readFileSync(DEVICES_JSON, 'utf8'));
  const localDevices = JSON.parse(fs.readFileSync(DEVICES_JSON, 'utf8'));
  const localPending = fs.existsSync(PENDING_JSON) ? JSON.parse(fs.readFileSync(PENDING_JSON, 'utf8')) : [];

  const remoteDevices = fsClient ? await fsClient.list('devices') : currentDevices;
  const remotePending = fsClient ? await fsClient.list('pending') : localPending;

  const pendingPool = fsClient && remotePending.length ? remotePending : localPending;
  const toApprove = pendingPool.filter(p => approveAll || idSet.has(p.id));
  if (!toApprove.length) {
    console.log('No pending devices matched for approval.');
    return;
  }

  const byId = new Map(localDevices.map(d => [d.id, d]));
  for (const d of remoteDevices) byId.set(d.id, d);

  const approvedIds = new Set();
  for (const item of toApprove) {
    const { id, status, createdAt, ...rest } = item;
    const clean = { id, ...rest, updatedAt: new Date().toISOString() };
    if (fsClient) {
      await fsClient.upsert('devices', id, rest);
      await fsClient.del('pending', id);
    }
    byId.set(id, clean);
    approvedIds.add(id);
  }

  const merged = sortDevices([...byId.values()]);
  const remainingPending = pendingPool.filter(p => !approvedIds.has(p.id));
  fs.writeFileSync(DEVICES_JSON, JSON.stringify(merged, null, 2) + '\n', 'utf8');
  fs.writeFileSync(PENDING_JSON, JSON.stringify(sortDevices(remainingPending), null, 2) + '\n', 'utf8');
  writeMockJs(merged);
  console.log(`Approved ${approvedIds.size} device(s): ${[...approvedIds].join(', ')}`);
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const localDevices = JSON.parse(fs.readFileSync(DEVICES_JSON, 'utf8'));
  const localPending = fs.existsSync(PENDING_JSON) ? JSON.parse(fs.readFileSync(PENDING_JSON, 'utf8')) : [];

  if (args.has('--rebuild-only')) {
    const sorted = sortDevices(localDevices);
    fs.writeFileSync(DEVICES_JSON, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
    writeMockJs(sorted);
    console.log(`Rebuilt devices.json and mockData.js (${sorted.length} devices).`);
    return;
  }

  const dryRun = args.has('--dry-run');
  const fsClient = dryRun ? null : await createFirestoreClient();

  if (args.has('--approve')) {
    await approvePending(fsClient);
    return;
  }

  if (args.has('--seed-devices')) {
    if (!fsClient) throw new Error('FIREBASE_SERVICE_ACCOUNT is required for --seed-devices.');
    for (const item of localDevices) {
      const { id, ...payload } = item;
      await fsClient.upsert('devices', id, payload);
    }
    console.log(`Seeded ${localDevices.length} devices to Firestore project ${fsClient.projectId}.`);
    return;
  }

  const brandArg = (process.env.TARGET_BRAND || 'apple').trim().toLowerCase();
  const brandKeys = brandArg === 'all' ? Object.keys(BRAND_SOURCES) : [brandArg].filter(k => BRAND_SOURCES[k]);
  if (!brandKeys.length) {
    throw new Error(`Unknown TARGET_BRAND "${brandArg}". Valid: ${Object.keys(BRAND_SOURCES).join(', ')}, all`);
  }

  const query = (process.env.DEVICE_QUERY || '').trim();
  const category = (process.env.TARGET_CATEGORY || 'auto').toLowerCase();
  const count = parseCount(process.env.DEVICE_COUNT);

  const remoteDevices = fsClient ? await fsClient.list('devices') : [];
  const remotePending = fsClient ? await fsClient.list('pending') : [];

  const deviceMap = new Map(localDevices.map(d => [d.id, d]));
  for (const d of remoteDevices) deviceMap.set(d.id, d);

  const pendingMap = new Map(localPending.map(d => [d.id, d]));
  for (const p of remotePending) pendingMap.set(p.id, p);

  let priceUpdates = 0;
  let newPendingCount = 0;
  const discoveredPreview = [];

  for (let idx = 0; idx < brandKeys.length; idx++) {
    const key = brandKeys[idx];
    if (idx > 0) await new Promise(r => setTimeout(r, 2000));
    const brandCfg = BRAND_SOURCES[key];
    const existingForBrand = [...deviceMap.values()].filter(
      d => (d.brand || '').toLowerCase() === brandCfg.brand.toLowerCase()
    );

    const discovered = await callGeminiForBrand(brandCfg, existingForBrand, {
      query,
      category,
      batchLimit: count === Infinity ? 15 : count
    });
    if (dryRun && discovered.length && !discoveredPreview.length) {
      discoveredPreview.push(discovered[0]);
    }

    for (const item of discovered) {
      const existing = deviceMap.get(item.id);
      if (existing) {
        // Direct price update + priceHistory subcollection
        if (item.priceInr != null && existing.priceInr !== item.priceInr) {
          const prev = existing.priceInr ?? null;
          const updated = {
            ...existing,
            priceInr: item.priceInr,
            sourceUrl: item.sourceUrl,
            updatedAt: item.updatedAt
          };
          deviceMap.set(item.id, updated);
          if (fsClient) {
            const { id, ...payload } = updated;
            await fsClient.upsert('devices', id, payload);
            const histId = item.updatedAt.replace(/[:.]/g, '-');
            await fsClient.upsert(`devices/${encodeURIComponent(id)}/priceHistory`, histId, {
              priceInr: item.priceInr,
              previousPriceInr: prev,
              sourceUrl: item.sourceUrl,
              recordedAt: item.updatedAt
            });
          }
          priceUpdates++;
          console.log(`Price updated for ${item.id}: ₹${prev} -> ₹${item.priceInr}`);
        }
        continue;
      }

      if (!pendingMap.has(item.id)) {
        const pendingRecord = {
          ...item,
          status: 'pending',
          createdAt: item.updatedAt
        };
        pendingMap.set(item.id, pendingRecord);
        if (fsClient) {
          const { id, ...payload } = pendingRecord;
          await fsClient.upsert('pending', id, payload);
        }
        newPendingCount++;
        console.log(`Queued in pending: ${item.brand} ${item.name} (${item.id})`);
      }
    }
  }

  if (dryRun) {
    console.log('Dry run: skipping Firestore and file writes.');
    if (discoveredPreview.length) {
      console.log('First record returned:\n' + JSON.stringify(discoveredPreview[0], null, 2));
    }
    return;
  }

  if (priceUpdates > 0) {
    const mergedDevices = sortDevices([...deviceMap.values()]);
    fs.writeFileSync(DEVICES_JSON, JSON.stringify(mergedDevices, null, 2) + '\n', 'utf8');
    writeMockJs(mergedDevices);
  }
  if (newPendingCount > 0) {
    const mergedPending = sortDevices([...pendingMap.values()]);
    fs.writeFileSync(PENDING_JSON, JSON.stringify(mergedPending, null, 2) + '\n', 'utf8');
  }

  console.log(`Done. New pending devices: ${newPendingCount}, Price updates applied: ${priceUpdates}.`);
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch(err => {
    if (err?.noStack) {
      console.error(err.message);
    } else {
      console.error(err);
    }
    process.exit(1);
  });
}
