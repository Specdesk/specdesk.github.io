import { FIREBASE_CONFIG } from '../firebase-config.js';
import { MOCK, sortDevices } from '../mockData.js';

export const FB_BASE = 'https://www.gstatic.com/firebasejs/10.12.2/';
export const SITE_ORIGIN = 'https://specdesk.github.io';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

export const safeHex = (c, fb = '#4facfe') =>
  typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.trim()) ? c.trim() : fb;

export const safeUrl = u => {
  if (typeof u !== 'string') return '';
  const s = u.trim();
  if (/^\.\//.test(s)) return s;
  try {
    const x = new URL(s);
    return x.protocol === 'https:' ? x.toString() : '';
  } catch {
    return '';
  }
};

export const fmtPrice = (v, usd = null) => {
  if (v != null && v !== '') {
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) return '₹' + n.toLocaleString('en-IN');
  }
  if (usd != null && usd !== '') {
    const u = Number(usd);
    if (Number.isFinite(u) && u > 0) return '$' + u.toLocaleString('en-US') + ' (Global)';
  }
  return 'Price not listed';
};

export const fmtDevicePrice = d => fmtPrice(d?.priceInr, d?.priceUsd);

export const phoneDisplayName = d =>
  d?.name && d?.brand && d.name.toLowerCase().startsWith(d.brand.toLowerCase())
    ? d.name
    : `${d?.brand || ''} ${d?.name || ''}`.trim();

export const phoneSlug = d =>
  String(d?.slug || d?.id || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const phonePageUrl = d => `./phone.html?slug=${encodeURIComponent(phoneSlug(d))}`;

export const canonicalPhoneUrl = d => `${SITE_ORIGIN}/phones/${encodeURIComponent(phoneSlug(d))}`;

export const isFlagship = d => {
  if (!d) return false;
  const p = Number(d.priceInr);
  if (Number.isFinite(p) && p >= 50000) return true;
  if (d.brand === 'Apple') return /iphone\s*(1[2-9]|air|duo)/i.test(d.name) && !/\bse\b|\b16e\b|\b17e\b/i.test(d.name);
  if (d.brand === 'Samsung') return /galaxy\s*(s\d{2}|z\s*(fold|flip)|note\s*20)/i.test(d.name) && !/\bfe\b/i.test(d.name);
  if (d.brand === 'Google') return /pixel\s*([6-9]|1[0-9]|fold)\b/i.test(d.name) && !/\d+a\b/i.test(d.name);
  if (d.brand === 'OnePlus') return /oneplus\s*(open|[89]|1[0-9])\b/i.test(d.name) && !/nord|ce|\br\b/i.test(d.name);
  if (d.brand === 'Oppo') return /find\s*(x|n)/i.test(d.name);
  if (d.brand === 'vivo') return /\bx(50|60|70|80|90|100|200|300|fold)/i.test(d.name);
  if (d.brand === 'Xiaomi') return /(xiaomi|mi)\s*1[1-9]\b|mix\s*fold/i.test(d.name) && !/lite|note|redmi|poco/i.test(d.name);
  if (d.brand === 'Nothing') return /phone\s*\([1-3]\)(?!a)/i.test(d.name);
  if (d.brand === 'Motorola') return /razr|signature|ultra/i.test(d.name) && !/\bg\d/i.test(d.name);
  if (d.brand === 'iQOO') return /iqoo\s*(7|8|9|1[0-9])\b/i.test(d.name) && !/\bz|\bneo/i.test(d.name);
  if (d.brand === 'Honor') return /magic\s*([4-9]|v)/i.test(d.name);
  return false;
};

/* Parse structured hints strictly from verified strings — never invent specs */
export function extractCameraParts(primaryFeature = '') {
  const s = String(primaryFeature || '');
  if (!s) return { main: null, ultrawide: null, telephoto: null, front: null, mainMp: null, ois: null };
  const mainMatch = s.match(/(\d+(?:\.\d+)?)\s*MP(?:\s*(?:Fusion|main|primary|wide|OIS|Sony|Zeiss))?/i);
  const ultraMatch = s.match(/(\d+(?:\.\d+)?)\s*MP[^,;|]*ultra[\s-]*wide/i);
  const teleMatch = s.match(/(?:(\d+(?:\.\d+)?)\s*MP[^,;|]*(?:telephoto|periscope|zoom)|(\d+(?:\.\d+)?x\s*(?:optical\s*)?(?:telephoto|zoom)))/i);
  const frontMatch = s.match(/(\d+(?:\.\d+)?)\s*MP[^,;|]*(?:front|selfie)/i);
  const ois = /\bOIS\b/i.test(s) ? 'Yes (OIS)' : null;
  return {
    main: mainMatch ? mainMatch[0].trim() : null,
    mainMp: mainMatch ? Number(mainMatch[1]) : null,
    ultrawide: ultraMatch ? ultraMatch[0].trim() : null,
    telephoto: teleMatch ? teleMatch[0].trim() : null,
    front: frontMatch ? frontMatch[0].trim() : null,
    ois
  };
}

export function extractConnectivityParts(portsOrSensors = '', primaryFeature = '') {
  const s = `${portsOrSensors || ''} ${primaryFeature || ''}`;
  const usb = /USB[-\s]?C(?:\s*\([^)]+\))?/i.exec(s)?.[0]?.trim() || (/Lightning/i.test(s) ? 'Lightning' : /micro[\s-]?USB/i.test(s) ? 'microUSB' : null);
  const wifi = /Wi-Fi\s*[4567](?:e|E)?/i.exec(s)?.[0]?.trim() || null;
  const bt = /(?:Bluetooth|BT)\s*\d(?:\.\d)?/i.exec(s)?.[0]?.trim() || null;
  const nfc = /\bNFC\b/i.test(s) ? 'Yes' : null;
  const has5G = /\b5G\b/i.test(s) ? true : /\b4G\b/i.test(s) && !/\b5G\b/i.test(s) ? false : null;
  return { usb, wifi, bt, nfc, has5G };
}

export function parseBatteryMah(capacity) {
  if (!capacity) return null;
  const n = parseFloat(String(capacity).replace(/,/g, ''));
  return Number.isFinite(n) && n >= 500 && n <= 20000 ? n : null;
}

export function inferOs(raw) {
  if (raw.specs?.general?.os) return raw.specs.general.os;
  if (raw.brand === 'Apple') return 'iOS';
  if (raw.brand === 'Jio' && /phone|bharat|prima/i.test(raw.name || '')) return 'KaiOS / JioOS';
  if (raw.brand === 'Nokia' && /105|110|130|150|220|235|3210|2660|5310|5710|6310|8210/i.test(raw.name || '')) return 'Feature OS (S30+)';
  return 'Android';
}

export function normalizeDevice(raw) {
  const v = raw.visuals || {};
  const sp = raw.specs || {};
  const dm = raw.dimensions || {};
  const heightMm = raw.height_mm ?? dm.heightMm ?? null;
  const widthMm = raw.width_mm ?? dm.widthMm ?? null;
  const thicknessMm = raw.thickness_mm ?? dm.thicknessMm ?? null;
  const frameColor = raw.frameColor || v.frameColor || '#88909c';
  const frontImage = raw.frontImage || v.imageUrl || raw.imageUrl || null;
  const backImage = raw.backImage || null;
  const camParts = extractCameraParts(sp.connectivityAndExtras?.primaryFeature);
  const connParts = extractConnectivityParts(sp.connectivityAndExtras?.portsOrSensors, sp.connectivityAndExtras?.primaryFeature);
  const batteryMah = parseBatteryMah(sp.battery?.capacity);
  const slug = phoneSlug(raw);
  const os = inferOs(raw);

  // Merge strictly verified optional detail fields without fabricating missing values
  const camera = {
    main: sp.camera?.main ?? camParts.main,
    mainMp: sp.camera?.mainMp ?? camParts.mainMp,
    ultrawide: sp.camera?.ultrawide ?? camParts.ultrawide,
    telephoto: sp.camera?.telephoto ?? camParts.telephoto,
    front: sp.camera?.front ?? camParts.front,
    video: sp.camera?.video ?? null,
    ois: sp.camera?.ois ?? camParts.ois
  };
  const connectivity = {
    fiveG: sp.connectivity?.fiveG ?? (connParts.has5G === true ? '5G supported' : connParts.has5G === false ? '4G only' : null),
    has5G: sp.connectivity?.has5G ?? connParts.has5G,
    wifi: sp.connectivity?.wifi ?? connParts.wifi,
    bluetooth: sp.connectivity?.bluetooth ?? connParts.bt,
    nfc: sp.connectivity?.nfc ?? connParts.nfc,
    usb: sp.connectivity?.usb ?? connParts.usb
  };
  const general = {
    os,
    updatePolicy: sp.general?.updatePolicy ?? null,
    launchDate: sp.general?.launchDate ?? (raw.releaseYear ? String(raw.releaseYear) : null)
  };
  const display = {
    ...(sp.display || {}),
    protection: sp.display?.protection ?? null
  };
  const performance = {
    ...(sp.performance || {}),
    gpu: sp.performance?.gpu ?? null,
    expandableStorage: sp.performance?.expandableStorage ?? null
  };
  const battery = {
    ...(sp.battery || {}),
    capacityMah: batteryMah,
    reverseWatts: sp.battery?.reverseWatts ?? null
  };

  return {
    ...raw,
    slug,
    height_mm: heightMm,
    width_mm: widthMm,
    thickness_mm: thicknessMm,
    frameColor,
    displayCutout: raw.displayCutout || null,
    cameraLayout: raw.cameraLayout || null,
    frontImage,
    backImage,
    modelUrl: raw.modelUrl || null,
    dimensions: { heightMm, widthMm, thicknessMm, weightGrams: dm.weightGrams ?? null },
    visuals: {
      frameColor,
      backColor: v.backColor || '#2b2e38',
      screenWallpaperGradient: Array.isArray(v.screenWallpaperGradient) && v.screenWallpaperGradient.length >= 2 ? v.screenWallpaperGradient : ['#4facfe', '#00f2fe'],
      lenses: v.lenses ?? 2,
      imageUrl: frontImage
    },
    specs: {
      general,
      display,
      performance,
      camera,
      battery,
      connectivity,
      connectivityAndExtras: sp.connectivityAndExtras || {},
      build: sp.build || {}
    }
  };
}

let cachedPriceFeed = null;
export async function loadPriceFeed() {
  if (cachedPriceFeed) return cachedPriceFeed;
  try {
    const res = await fetch('./prices.json', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && typeof json === 'object') {
        cachedPriceFeed = json;
        return json;
      }
    }
  } catch { /* optional feed */ }
  cachedPriceFeed = { updatedAt: null, source: null, listings: {} };
  return cachedPriceFeed;
}

export function buildRetailerRows(device, priceFeed) {
  const listings = priceFeed?.listings?.[device.id] || priceFeed?.listings?.[device.slug] || [];
  const verifiedMap = new Map();
  if (Array.isArray(listings)) {
    for (const item of listings) {
      if (item?.retailer && Number.isFinite(Number(item.priceInr)) && Number(item.priceInr) > 0) {
        verifiedMap.set(item.retailer.toLowerCase(), {
          retailer: item.retailer,
          priceInr: Number(item.priceInr),
          offers: item.offers || null,
          availability: item.availability || 'Available',
          url: safeUrl(item.url),
          updatedAt: item.updatedAt || priceFeed?.updatedAt || null,
          verified: true
        });
      }
    }
  }
  const officialUrl = safeUrl(device.sourceUrl);
  const baseStores = [
    { key: 'amazon india', label: 'Amazon India', fallbackUrl: '' },
    { key: 'flipkart', label: 'Flipkart', fallbackUrl: '' },
    { key: 'official store', label: `${device.brand} Official Store`, fallbackUrl: officialUrl }
  ];
  const rows = baseStores.map(s => {
    const hit = verifiedMap.get(s.key);
    if (hit) {
      verifiedMap.delete(s.key);
      return hit;
    }
    return {
      retailer: s.label,
      priceInr: null,
      offers: null,
      availability: s.fallbackUrl ? 'Official listing available' : 'Live price API not connected',
      url: s.fallbackUrl,
      updatedAt: null,
      verified: false
    };
  });
  for (const extra of verifiedMap.values()) rows.push(extra);
  const validPrices = rows.filter(r => r.verified && r.priceInr).map(r => r.priceInr);
  const lowest = validPrices.length ? Math.min(...validPrices) : null;
  const highest = validPrices.length ? Math.max(...validPrices) : null;
  return {
    rows,
    lowestPriceInr: lowest,
    priceSpreadInr: lowest != null && highest != null && highest > lowest ? highest - lowest : 0,
    launchPriceInr: Number.isFinite(Number(device.priceInr)) && Number(device.priceInr) > 0 ? Number(device.priceInr) : null,
    updatedAt: priceFeed?.updatedAt || null,
    source: priceFeed?.source || null
  };
}

export function deriveProsAndCons(d) {
  const pros = [], cons = [];
  const disp = d.specs.display;
  const bat = d.specs.battery;
  const perf = d.specs.performance;
  const dim = d.dimensions;
  const build = d.specs.build;

  if (disp.refreshHz >= 120) pros.push(`${disp.refreshHz} Hz display refresh rate`);
  else if (disp.refreshHz && disp.refreshHz <= 60) cons.push(`${disp.refreshHz} Hz refresh rate (below 90/120 Hz standard)`);

  if (disp.peakNits >= 1600) pros.push(`High peak brightness (${disp.peakNits.toLocaleString()} nits)`);

  if (bat.capacityMah >= 5500) pros.push(`Large ${bat.capacityMah.toLocaleString()} mAh battery`);
  else if (bat.capacityMah && bat.capacityMah < 4000) cons.push(`Smaller ${bat.capacityMah.toLocaleString()} mAh battery`);

  if (bat.wiredWatts >= 65) pros.push(`Fast ${bat.wiredWatts} W wired charging`);
  else if (bat.wiredWatts && bat.wiredWatts <= 25) cons.push(`Modest ${bat.wiredWatts} W wired charging`);

  if (bat.wirelessWatts > 0) pros.push(`Wireless charging supported (${bat.wirelessWatts} W)`);
  if (build?.ip && /IP6[789]/i.test(build.ip)) pros.push(`${build.ip} water & dust resistance`);
  if (perf.ramGb >= 12) pros.push(`${perf.ramGb} GB RAM in listed configuration`);
  if (perf.storageGb >= 256) pros.push(`${perf.storageGb} GB base storage`);
  if (dim.thicknessMm && dim.thicknessMm <= 7.8) pros.push(`Slim ${dim.thicknessMm} mm profile`);
  if (dim.weightGrams && dim.weightGrams >= 220) cons.push(`Heavier build at ${dim.weightGrams} g`);
  if (d.specs.connectivity?.has5G === false) cons.push('No 5G connectivity listed');

  return { pros: pros.slice(0, 5), cons: cons.slice(0, 4) };
}

export function findSimilarDevices(target, allDevices, limit = 4) {
  const tp = Number(target.priceInr) || 0;
  const ts = Number(target.specs?.display?.sizeInches) || 6.5;
  return allDevices
    .filter(d => d.id !== target.id)
    .map(d => {
      let score = 0;
      const dp = Number(d.priceInr) || 0;
      if (tp > 0 && dp > 0) {
        const diffRatio = Math.abs(dp - tp) / Math.max(tp, 1);
        score += Math.max(0, 50 - diffRatio * 60);
      }
      if (d.brand === target.brand) score += 8;
      if (d.releaseYear && target.releaseYear) score += Math.max(0, 15 - Math.abs(d.releaseYear - target.releaseYear) * 5);
      const ds = Number(d.specs?.display?.sizeInches);
      if (ds) score += Math.max(0, 10 - Math.abs(ds - ts) * 8);
      return { d, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(x => x.d);
}

export async function loadCatalog() {
  try {
    const res = await fetch('./devices.json', { cache: 'no-store' });
    if (res.ok) {
      const raw = await res.json();
      if (Array.isArray(raw) && raw.length) {
        const phones = raw.filter(d => !d.category || d.category === 'phone');
        return { source: 'json', devices: sortDevices(phones.map(normalizeDevice)) };
      }
    }
  } catch (e) {
    console.warn('devices.json unavailable, trying Firestore', e);
  }
  if (FIREBASE_CONFIG) {
    try {
      const { initializeApp, getApps, getApp } = await import(FB_BASE + 'firebase-app.js');
      const FS = await import(FB_BASE + 'firebase-firestore.js');
      const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
      const snap = await FS.getDocs(FS.collection(FS.getFirestore(app), 'devices'));
      const list = snap.docs.map(d => normalizeDevice({ id: d.id, ...d.data() })).filter(d => !d.category || d.category === 'phone');
      if (list.length) return { source: 'firestore', devices: sortDevices(list) };
    } catch (e) {
      console.warn('Firestore unavailable, using built-in mock list', e);
    }
  }
  const mockPhones = MOCK.filter(d => !d.category || d.category === 'phone');
  return { source: 'mock', devices: sortDevices(mockPhones.map(normalizeDevice)) };
}
