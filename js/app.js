
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.classList.contains('dev-img')) t.remove(); }, true);
import { FIREBASE_CONFIG } from '../firebase-config.js';
import { MOCK, sortDevices } from '../mockData.js';
import { normalizeDevice, phonePageUrl } from './catalog.js';
import { mountPhoneFinder } from './finder.js';
import { getModelMeta, loadCachedGLB, setModelStatus } from './models.js';
import { mountSizeVisualizer } from './visualizer.js';

    /* ============ DATA LAYER ============ */
    const FB_BASE = 'https://www.gstatic.com/firebasejs/10.12.2/';
    let fbApp = null, db = null, FS = null, dataSource = 'mock', dataNote = '';

    async function getFirebaseApp() {
      if (!FIREBASE_CONFIG) return null;
      if (fbApp) return fbApp;
      const { initializeApp, getApps, getApp } = await import(FB_BASE + 'firebase-app.js');
      fbApp = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
      return fbApp;
    }

    async function getDb() {
      if (!FIREBASE_CONFIG) return null;
      if (db) return db;
      const app = await getFirebaseApp();
      FS = await import(FB_BASE + 'firebase-firestore.js');
      db = FS.getFirestore(app);
      return db;
    }

    async function loadDevices() {
      try {
        const res = await fetch('./devices.json', { cache: 'no-store' });
        if (res.ok) {
          const raw = await res.json();
          if (Array.isArray(raw) && raw.length) {
            const phones = raw.filter(d => !d.category || d.category === 'phone');
            dataSource = 'json';
            dataNote = `Loaded ${phones.length} phones from devices.json.`;
            return sortDevices(phones.map(normalizeDevice));
          }
          console.warn('devices.json empty, trying Firestore');
        } else {
          console.warn(`devices.json unavailable (HTTP ${res.status}), trying Firestore`);
        }
      } catch (e) {
        console.warn('devices.json unavailable, trying Firestore', e);
      }
      if (FIREBASE_CONFIG) {
        try {
          const firestore = await getDb();
          const snap = await FS.getDocs(FS.collection(firestore, 'devices'));
          const list = snap.docs.map(d => normalizeDevice({ id: d.id, ...d.data() })).filter(d => !d.category || d.category === 'phone');
          if (list.length) {
            dataSource = 'firestore';
            dataNote = `Loaded ${list.length} devices from Firestore.`;
            return sortDevices(list);
          }
          console.warn('Firestore devices collection empty, using built-in mock list');
        } catch (e) {
          console.warn('Firestore unavailable, using built-in mock list', e);
        }
      } else {
        console.warn('Firebase config missing, using built-in mock list');
      }
      dataSource = 'mock';
      const mockPhones = MOCK.filter(d => !d.category || d.category === 'phone');
      dataNote = `Loaded ${mockPhones.length} phones from built-in mock list.`;
      return sortDevices(mockPhones.map(normalizeDevice));
    }

    /* ============ UI STATE ============ */
    const $ = s => document.querySelector(s);
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeHex = (c, fb = '#4facfe') => typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.trim()) ? c.trim() : fb;
    const safeUrl = u => {
      if (typeof u !== 'string') return '';
      const s = u.trim();
      if (/^\.\//.test(s)) return s;
      try { const x = new URL(s); return x.protocol === 'https:' ? x.toString() : ''; } catch { return ''; }
    };
    const store = { get(k, d) { try { const v = localStorage.getItem('sd_' + k); return v == null ? d : JSON.parse(v) } catch { return d } }, set(k, v) { try { localStorage.setItem('sd_' + k, JSON.stringify(v)) } catch { } } };
    const DEF = { theme: 'obsidian', diff: false, remember: true, spin: false };
    const isFlagship = d => {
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
    let cfg = { ...DEF, ...store.get('cfg', {}) };
    const saveCfg = () => store.set('cfg', cfg);
    const THEMES = [
      { id: 'obsidian', name: 'Obsidian', a: '#6366f1', b: '#22d3ee' },
      { id: 'cyber', name: 'Cyber Neon', a: '#ec4899', b: '#22d3ee' },
      { id: 'paper', name: 'Paper', a: '#4f46e5', b: '#0e7490' },
      { id: 'aurora', name: 'Aurora', a: '#22d3ee', b: '#34d399' },
      { id: 'ember', name: 'Ember', a: '#f43f5e', b: '#fb923c' },
      { id: 'gold', name: 'Gold Studio', a: '#d97706', b: '#fbbf24' },
      { id: 'frost', name: 'Frost Ice', a: '#818cf8', b: '#38bdf8' },
      { id: 'cosmos', name: 'Cosmos', a: '#a855f7', b: '#38bdf8' }
    ];
    function renderStageThemes() {
      const el = $('#stageThemes'); if (!el) return;
      el.innerHTML = THEMES.map(t => `<button data-act="theme" data-v="${t.id}" aria-pressed="${cfg.theme === t.id}" title="${esc(t.name)}"><i style="background:linear-gradient(135deg,${t.a},${t.b})"></i>${esc(t.name)}</button>`).join('');
    }
    let stage = null;
    const applyCfg = () => { if (!THEMES.some(t => t.id === cfg.theme)) cfg.theme = 'obsidian'; document.documentElement.dataset.theme = cfg.theme; renderStageThemes(); stage && stage.setTheme && stage.setTheme(cfg.theme) };
    applyCfg();

    let DEVICES = [], sel = [], brandFilter = 'all', query = '', diffOnly = false; const closed = new Set();
    const grad = d => `linear-gradient(135deg,${safeHex(d.visuals.screenWallpaperGradient?.[0], '#4facfe')},${safeHex(d.visuals.screenWallpaperGradient?.[1], '#00f2fe')})`;
    const nm = d => d.name.toLowerCase().startsWith(d.brand.toLowerCase()) ? d.name : `${d.brand} ${d.name}`;
    const fmtPrice = (v, usd = null) => {
      if (v != null && v !== '') { const n = Number(v); if (Number.isFinite(n) && n > 0) return '₹' + n.toLocaleString('en-IN'); }
      if (usd != null && usd !== '') { const u = Number(usd); if (Number.isFinite(u) && u > 0) return '$' + u.toLocaleString('en-US'); }
      return 'Price not listed';
    };
    const price = d => fmtPrice(d?.priceInr, d?.priceUsd);
    const vTag = d => d?.variantTag ? `<span class="tag-global">${esc(d.variantTag)}</span>` : '';
    const catLabel = { phone: 'Phone' };

    /* ============ SPEC MATRIX ============ */
    const U = (v, u) => v == null || !Number.isFinite(Number(v)) ? '—' : Number(v).toLocaleString() + (u || '');
    const SECTIONS = [
      {
        t: 'General', rows: [
          { l: 'Brand', s: d => d.brand },
          { l: 'Model', s: d => d.name },
          { l: 'Launch date / year', s: d => d.specs.general?.launchDate || d.releaseYear },
          { l: 'Operating system', s: d => d.specs.general?.os },
          { l: 'Update policy', s: d => d.specs.general?.updatePolicy }]
      },
      {
        t: 'Display', rows: [
          { l: 'Display size', n: d => d.specs.display.sizeInches, u: ' in', b: 1 },
          { l: 'Technology', s: d => d.specs.display.type },
          { l: 'Resolution', s: d => d.specs.display.resolution, n: d => d.specs.display.resolution ? String(d.specs.display.resolution).split('x').reduce((a, c) => a * Number(c), 1) : null, b: 1 },
          { l: 'Refresh rate', n: d => d.specs.display.refreshHz, u: ' Hz', b: 1 },
          { l: 'Peak brightness', n: d => d.specs.display.peakNits, u: ' nits', b: 1 },
          { l: 'Screen protection', s: d => d.specs.display.protection }]
      },
      {
        t: 'Performance', rows: [
          { l: 'Processor', s: d => d.specs.performance.chipset },
          { l: 'GPU', s: d => d.specs.performance.gpu },
          { l: 'RAM', n: d => d.specs.performance.ramGb, u: ' GB', b: 1 },
          { l: 'Storage', n: d => d.specs.performance.storageGb, u: ' GB', b: 1 },
          { l: 'Expandable storage', s: d => d.specs.performance.expandableStorage }]
      },
      {
        t: 'Camera', rows: [
          { l: 'Main camera', s: d => d.specs.camera?.main || d.specs.connectivityAndExtras?.primaryFeature },
          { l: 'Ultrawide camera', s: d => d.specs.camera?.ultrawide },
          { l: 'Telephoto camera', s: d => d.specs.camera?.telephoto },
          { l: 'Front camera', s: d => d.specs.camera?.front },
          { l: 'Video recording', s: d => d.specs.camera?.video },
          { l: 'OIS', s: d => d.specs.camera?.ois }]
      },
      {
        t: 'Battery & charging', rows: [
          { l: 'Battery capacity', s: d => d.specs.battery.capacity, n: d => d.specs.battery.capacityMah ?? (d.specs.battery.capacity ? parseFloat(String(d.specs.battery.capacity).replace(/,/g, '')) : null), b: 1, k: d => String(d.specs.battery.capacity).replace(/[\d.,\s]/g, '') },
          { l: 'Wired charging', n: d => d.specs.battery.wiredWatts, u: ' W', b: 1 },
          { l: 'Wireless charging', n: d => d.specs.battery.wirelessWatts, u: ' W', b: 1, z: 1 },
          { l: 'Reverse charging', n: d => d.specs.battery.reverseWatts, u: ' W', b: 1, z: 1 }]
      },
      {
        t: 'Physical', rows: [
          { l: 'Height', n: d => d.dimensions.heightMm, u: ' mm' },
          { l: 'Width', n: d => d.dimensions.widthMm, u: ' mm' },
          { l: 'Thickness', n: d => d.dimensions.thicknessMm, u: ' mm', b: -1 },
          { l: 'Weight', n: d => d.dimensions.weightGrams, u: ' g', b: -1 },
          { l: 'Build material', s: d => d.specs.build?.frameMaterial },
          { l: 'IP rating', s: d => d.specs.build?.ip }]
      },
      {
        t: 'Connectivity', rows: [
          { l: '5G', s: d => d.specs.connectivity?.fiveG },
          { l: 'Wi-Fi', s: d => d.specs.connectivity?.wifi },
          { l: 'Bluetooth', s: d => d.specs.connectivity?.bluetooth },
          { l: 'NFC', s: d => d.specs.connectivity?.nfc },
          { l: 'USB type', s: d => d.specs.connectivity?.usb || d.specs.connectivityAndExtras?.portsOrSensors }]
      }
    ];
    let finderApi = null, sizeViz = null;
    function cellText(r, d) {
      if (r.s) { const v = r.s(d); return v == null || v === '' ? '—' : String(v) }
      const n = r.n(d); return r.z && !n ? '—' : U(n, r.u);
    }
    function thumb(d, cls = 'sw') { const u = isFlagship(d) ? safeUrl(d.visuals?.imageUrl) : ''; return `<i class="${cls}" style="background:${grad(d)}">${u ? `<img class="dev-img" src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}</i>` }
    function shareCompareUrl() {
      const url = new URL(location.href);
      if (sel.length) url.searchParams.set('compare', sel.map(d => d.id).join(','));
      else url.searchParams.delete('compare');
      return url.toString();
    }
    function renderMatrix() {
      const el = $('#matrix');
      if (!sel.length) { el.innerHTML = '<div class="glass empty">Pick up to four devices above to compare their specs.</div>'; return }
      el.style.setProperty('--n', sel.length);
      el.dataset.scroll = sel.length > 2 ? '1' : '0';
      el.style.setProperty('--cols', `minmax(clamp(108px,22vw,178px),178px) repeat(${sel.length},minmax(0,1fr))`);
      let h = `<div class="mhead"><div class="mhead-ctl"><label class="tgl"><input type="checkbox" id="diff" ${diffOnly ? 'checked' : ''}>Differences only</label><button type="button" class="share-btn" id="shareCmpBtn">Share URL</button><span class="share-msg" id="shareMsg" aria-live="polite"></span></div>` +
        sel.map(d => `<div class="mdev"><a class="mdev-link" href="${esc(phonePageUrl(d))}">${thumb(d, '')}<b>${esc(nm(d))}</b></a><span>${price(d)}${vTag(d)}</span><div class="mdev-acts"><a href="${esc(phonePageUrl(d))}">Specs</a><button data-rm="${esc(d.id)}" aria-label="Remove ${esc(nm(d))}">Remove</button></div></div>`).join('') + '</div>';
      for (const S of SECTIONS) {
        const title = typeof S.t === 'function' ? S.t(sel) : S.t;
        let rows = '';
        for (const r of S.rows) {
          const txt = sel.map(d => cellText(r, d));
          if (diffOnly && sel.length > 1 && new Set(txt).size === 1) continue;
          const ns = r.n ? sel.map(d => { const v = r.n(d); return v == null || v === '' || !Number.isFinite(Number(v)) ? null : Number(v) }) : [];
          const valid = ns.map((v, i) => ({ v, i })).filter(x => x.v != null && (!r.z || x.v > 0));
          const ok = Boolean(r.b && valid.length > 1 && (!r.k || new Set(valid.map(x => r.k(sel[x.i]))).size === 1) && (!r.c || new Set(valid.map(x => sel[x.i].category)).size === 1));
          const best = ok ? (r.b > 0 ? Math.max(...valid.map(x => x.v)) : Math.min(...valid.map(x => x.v))) : null;
          const worst = ok ? (r.b > 0 ? Math.min(...valid.map(x => x.v)) : Math.max(...valid.map(x => x.v))) : null;
          const tie = ok && valid.every(x => x.v === valid[0].v);
          rows += `<div class="row"><div class="rl">${r.l}</div>` + sel.map((d, i) => {
            const hasVal = ns[i] != null && (!r.z || ns[i] > 0);
            const win = ok && hasVal && !tie && ns[i] === best && best !== 0;
            const lose = ok && hasVal && !tie && ns[i] === worst && ns[i] !== best;
            const w = ok && hasVal && ns[i] > 0 && best > 0 ? Math.round((r.b > 0 ? ns[i] / best : best / ns[i]) * 100) : 0;
            return `<div class="cell ${win ? 'win' : lose ? 'lose' : ''}"><span>${esc(txt[i])}</span>${ok && hasVal ? `<div class="bar"><i style="width:${w}%"></i></div>` : ''}</div>`;
          }).join('') + '</div>';
        }
        if (rows) h += `<details data-s="${esc(title)}" ${closed.has(title) ? '' : 'open'}><summary>${esc(title)}</summary>${rows}</details>`;
      }
      if (!h.includes('<details')) h += '<div class="glass empty">These devices have identical specs in every row.</div>';
      el.innerHTML = h;
    }

    /* ============ SELECTOR ============ */
    function renderBrandPills() {
      const el = $('#pills'); if (!el) return;
      const brands = [...new Set(DEVICES.map(d => d.brand))].sort((a, b) => a.localeCompare(b));
      el.innerHTML = `<button class="pill" data-brand="all" aria-pressed="${brandFilter === 'all'}">All (${DEVICES.length})</button>` +
        brands.map(b => `<button class="pill" data-brand="${esc(b)}" aria-pressed="${brandFilter === b}">${esc(b)}</button>`).join('');
    }
    let activeSlot = null;
    function openSlotSearch(idx) {
      activeSlot = Number.isInteger(idx) ? idx : null;
      renderSlots();
      const input = $('#q');
      if (input) {
        input.placeholder = activeSlot != null ? `Search brand or model for slot ${activeSlot + 1}` : 'Search brand or model';
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus({ preventScroll: true });
        input.select();
      }
      if (query.trim()) renderResults();
    }
    function renderSlots() {
      $('#slots').innerHTML = [0, 1, 2, 3].map(i => {
        const d = sel[i];
        const cls = `slot${d ? ' on' : ''}${activeSlot === i ? ' target' : ''}`;
        return d ? `<div class="${cls}" data-slot="${i}" role="button" tabindex="0" aria-label="Change slot ${i + 1}: ${esc(nm(d))}"><div><b>${esc(nm(d))}</b><small>${d.releaseYear || 'Phone'} · ${price(d)}</small></div><button class="x" data-rm="${esc(d.id)}" aria-label="Remove ${esc(nm(d))}">×</button></div>`
          : `<div class="${cls}" data-slot="${i}" role="button" tabindex="0" aria-label="Select phone for slot ${i + 1}">Slot ${i + 1}: click to search</div>`
      }).join('');
    }
    let catalogIndex = [], resultLimit = 30;
    const debounce = (fn, ms = 120) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
    function buildCatalogIndex(list) {
      catalogIndex = list.map(d => ({
        d,
        q: `${d.brand} ${d.name} ${d.releaseYear || ''} ${d.specs?.performance?.chipset || ''}`.toLowerCase(),
        brand: d.brand || ''
      }));
    }
    function renderResults() {
      const el = $('#results');
      const rawQ = query.trim().toLowerCase();
      if (!rawQ) { el.innerHTML = ''; resultLimit = 30; return }
      const tokens = rawQ.split(/\s+/).filter(Boolean);
      const matched = [];
      for (let i = 0; i < catalogIndex.length; i++) {
        const r = catalogIndex[i];
        if (brandFilter !== 'all' && r.brand !== brandFilter) continue;
        if (tokens.every(t => r.q.includes(t))) matched.push(r.d);
      }
      if (!matched.length) { el.innerHTML = '<div class="empty">No phones match. Try another name or brand.</div>'; return }
      const capped = matched.slice(0, resultLimit);
      const groups = new Map();
      for (const d of capped) {
        if (!groups.has(d.brand)) groups.set(d.brand, { brand: d.brand, items: [] });
        groups.get(d.brand).items.push(d);
      }
      el.innerHTML = (matched.length > capped.length ? `<div class="rgroup"><span>Showing ${capped.length} of ${matched.length} matches</span><span></span></div>` : '') +
        [...groups.values()].map(g =>
          `<div class="rgroup"><span>${esc(g.brand)}</span><span>${g.items.length}</span></div>` +
          g.items.map(d => `<button class="res" data-add="${esc(d.id)}" aria-pressed="${sel.some(s => s.id === d.id)}">${thumb(d, 'sw')}<div><b>${esc(d.name)}</b><span>${esc(d.releaseYear || '')} · ${price(d)}${vTag(d)}</span></div></button>`).join('')
        ).join('') +
        (matched.length > capped.length ? `<button class="btn" id="moreResultsBtn" style="margin:10px auto;display:block">Show 30 more (${matched.length - capped.length} left)</button>` : '');
    }
    function update() {
      store.set('sel2', cfg.remember ? sel.map(d => d.id) : null);
      if (sel.length) {
        const u = new URL(location.href);
        u.searchParams.set('compare', sel.map(d => d.id).join(','));
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      }
      saveUserCloud();
      renderSlots();
      renderResults();
      renderMatrix();
      sizeViz && sizeViz.render(sel);
      finderApi && finderApi.refresh();
      stage && stage.setDevices(sel);
      const badge = $('#stageBadge');
      if (badge) {
        if (!sel.length) badge.textContent = '';
        else {
          const glbCount = sel.filter(d => getModelMeta(d).sourceType === 'glb').length;
          badge.textContent = glbCount === sel.length
            ? '3D source: GLB models'
            : glbCount > 0
              ? `3D source: ${glbCount} GLB · ${sel.length - glbCount} parametric (mm)`
              : '3D source: Parametric (from mm specs)';
        }
      }
      const m = $('#stagemsg');
      if (m && stage) m.textContent = sel.length ? '' : 'Add a phone to put it on the stage.';
    }
    document.addEventListener('click', e => {
      if (e.target.closest('#shareCmpBtn')) {
        const url = shareCompareUrl();
        const msg = $('#shareMsg');
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(url).then(() => { if (msg) msg.textContent = 'Copied!'; }).catch(() => { if (msg) msg.textContent = 'Copy from address bar'; });
        } else if (msg) {
          msg.textContent = 'Copy from address bar';
        }
        return;
      }
      if (e.target.closest('#moreResultsBtn')) { resultLimit += 30; renderResults(); return; }
      const a = e.target.closest('[data-add]'), r = e.target.closest('[data-rm]'), p = e.target.closest('[data-brand]'), v = e.target.closest('[data-v]'), sl = e.target.closest('[data-slot]');
      if (a) {
        const d = DEVICES.find(x => x.id === a.dataset.add);
        if (!d) return;
        const i = sel.findIndex(x => x.id === d.id);
        if (i >= 0) {
          sel.splice(i, 1);
        } else if (activeSlot != null) {
          if (activeSlot < sel.length) sel[activeSlot] = d;
          else if (sel.length < 4) sel.push(d);
          else sel[3] = d;
          activeSlot = null;
          const qEl = $('#q'); if (qEl) qEl.placeholder = 'Search brand or model';
        } else {
          if (sel.length >= 4) sel.pop();
          sel.push(d);
        }
        update()
      }
      else if (r) { activeSlot = null; sel = sel.filter(x => x.id !== r.dataset.rm); update() }
      else if (sl) { openSlotSearch(Number(sl.dataset.slot)) }
      else if (p) { brandFilter = p.dataset.brand; resultLimit = 30; document.querySelectorAll('.pill').forEach(b => b.setAttribute('aria-pressed', b === p)); renderResults() }
      else if (v && !v.closest('[data-act="theme"]')) { document.querySelectorAll('#presets button').forEach(b => b.setAttribute('aria-pressed', b === v)); stage && stage.preset(v.dataset.v) }
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const sl = e.target.closest?.('[data-slot]');
      if (sl && !e.target.closest('[data-rm]')) {
        e.preventDefault();
        openSlotSearch(Number(sl.dataset.slot));
      }
    });
    const onSearchDebounced = debounce(val => { query = val; resultLimit = 30; renderResults(); }, 120);
    $('#q').addEventListener('input', e => onSearchDebounced(e.target.value));
    document.addEventListener('change', e => { if (e.target.id === 'diff') { diffOnly = e.target.checked; renderMatrix() } });
    document.addEventListener('toggle', e => { const s = e.target.dataset?.s; if (s) { e.target.open ? closed.delete(s) : closed.add(s) } }, true);

    /* ============ SETTINGS & LOGIN ============ */
    let user = FIREBASE_CONFIG ? null : store.get('user', null), auth = null, A = null;
    function renderAuth() { $('#loginBtn').textContent = user ? (user.name || 'Account').split(/[ @]/)[0] : 'Log in' }
    async function saveUserCloud() {
      if (!user || !user.uid || !FIREBASE_CONFIG) return;
      try {
        const firestore = await getDb();
        await FS.setDoc(FS.doc(firestore, 'users', user.uid), {
          cfg: { theme: cfg.theme, diff: Boolean(cfg.diff), remember: Boolean(cfg.remember), spin: Boolean(cfg.spin) },
          sel: cfg.remember ? sel.map(d => String(d.id).slice(0, 80)) : [],
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } catch (e) {/* users collection rules optional */ }
    }
    async function loadUserCloud(uid) {
      if (!uid || !FIREBASE_CONFIG) return;
      try {
        const firestore = await getDb();
        const snap = await FS.getDoc(FS.doc(firestore, 'users', uid));
        if (!snap.exists()) return;
        const data = snap.data();
        if (data.cfg) {
          cfg = { ...DEF, ...data.cfg }; saveCfg(); applyCfg();
          diffOnly = cfg.diff; stage && stage.auto(cfg.spin);
        }
        if (cfg.remember && Array.isArray(data.sel)) {
          const picked = data.sel.map(id => DEVICES.find(d => d.id === id)).filter(Boolean).slice(0, 4);
          if (picked.length) sel = picked;
        }
        update();
      } catch (e) {/* users collection rules optional */ }
    }
    function renderSettings() {
      const curQ = store.get('quality', 'auto');
      $('#setBody').innerHTML = `<p class="lbl">Theme</p><div class="themes">${THEMES.map(t => `<button class="theme" data-act="theme" data-v="${t.id}" aria-pressed="${cfg.theme === t.id}"><i style="background:linear-gradient(135deg,${t.a},${t.b})"></i>${t.name}</button>`).join('')}</div>
 <p class="lbl">3D Quality</p>
 <select class="fld" id="qualitySel" aria-label="3D rendering quality">
   <option value="auto"${curQ === 'auto' ? ' selected' : ''}>Auto (recommended)</option>
   <option value="high"${curQ === 'high' ? ' selected' : ''}>High (full PBR reflections)</option>
   <option value="medium"${curQ === 'medium' ? ' selected' : ''}>Medium (balanced)</option>
   <option value="low"${curQ === 'low' ? ' selected' : ''}>Low (fastest / integrated GPU)</option>
   <option value="mobile"${curQ === 'mobile' ? ' selected' : ''}>Mobile (battery saver)</option>
 </select>
 <label class="tgl"><input type="checkbox" data-cfg="diff" ${cfg.diff ? 'checked' : ''}>Show differences only by default</label>
 <label class="tgl"><input type="checkbox" data-cfg="remember" ${cfg.remember ? 'checked' : ''}>Remember the devices I picked</label>
 <label class="tgl"><input type="checkbox" data-cfg="spin" ${cfg.spin ? 'checked' : ''}>Slowly rotate the 3D stage</label>
 <button class="btn" data-act="reset">Reset settings</button>`;
    }
    function renderLogin() {
      const b = $('#loginBody');
      if (user) { b.innerHTML = `<p>Signed in as <b>${esc(user.name)}</b>${user.demo ? '<span class="note"> (local profile)</span>' : ''}</p><button class="btn" data-act="logout">Log out</button>`; return }
      if (auth) {
        b.innerHTML = `<button class="btn primary" data-act="google">Continue with Google</button><p class="note">or sign in with an existing account</p>
  <input class="fld" id="em" type="email" placeholder="Email" autocomplete="email" aria-label="Email"><input class="fld" id="pw" type="password" placeholder="Password" autocomplete="current-password" aria-label="Password">
  <div class="acts"><button class="btn primary" data-act="email-login">Log in</button></div><p id="authMsg" role="alert"></p>`; return
      }
      b.innerHTML = `<p class="note">Firebase isn't connected yet, so this makes a profile that is saved only in this browser. There is no password. Add your config in <code>firebase-config.js</code> to turn on real accounts.</p>
  <input class="fld" id="demoName" placeholder="Your name" aria-label="Your name"><button class="btn primary" data-act="demo">Continue</button><p id="authMsg" role="alert"></p>`;
    }
    const popupErr = e => {
      const c = e?.code || '';
      if (c === 'auth/popup-closed-by-user') return '';
      if (c === 'auth/popup-blocked') return 'Allow popups for this site and try again.';
      if (c === 'auth/unauthorized-domain') return "This website's address is not on Firebase's Authorized domains list.";
      return c ? `Login failed (${c})` : 'Login failed';
    };
    const authErr = e => {
      const c = e?.code || '';
      if (c === 'auth/popup-closed-by-user') return '';
      return ({
        'auth/invalid-credential': 'Wrong email or password.',
        'auth/user-not-found': 'No account found with that email.',
        'auth/wrong-password': 'Wrong password.',
        'auth/email-already-in-use': 'That email already has an account. Try logging in.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/popup-blocked': 'Allow popups for this site and try again.',
        'auth/invalid-email': 'That email address looks wrong.',
        'auth/operation-not-allowed': 'Enable this sign-in provider in Firebase Console -> Authentication -> Sign-in method.',
        'auth/unauthorized-domain': "This website's address is not on Firebase's Authorized domains list.",
        'auth/network-request-failed': 'Network error while contacting Firebase.'
      }[c] || (c ? `Login failed (${c})` : 'Login failed'));
    };
    let authFails = 0, authCooldown = 0;
    async function authAction(a) {
      const say = t => { const m = $('#authMsg'); if (m) m.textContent = t };
      if (Date.now() < authCooldown) return say('Too many attempts. Please wait a few seconds and try again.');
      try {
        if (a === 'demo') { const n = $('#demoName').value.trim().slice(0, 40); if (!n) return say('Enter a name to continue.'); user = { name: n, demo: true }; store.set('user', user) }
        else if (a === 'logout') { if (auth) await A.signOut(auth); user = null; store.set('user', null) }
        else if (a === 'email-login') {
          const em = $('#em').value.trim(), pw = $('#pw').value; if (!em || pw.length < 6) return say('Enter your email and password.');
          const cred = await A.signInWithEmailAndPassword(auth, em, pw);
          authFails = 0;
          if (cred?.user) user = { uid: cred.user.uid, name: cred.user.displayName || cred.user.email }
        } else {
          return say('Public sign-up is disabled.');
        }
        renderAuth(); $('#loginDlg').close();
      } catch (err) {
        authFails++;
        if (authFails >= 3) { authCooldown = Date.now() + 8000; authFails = 0; }
        say(authErr(err));
      }
    }
    async function initAuth() {
      renderAuth(); if (!FIREBASE_CONFIG) return;
      try {
        const app = await getFirebaseApp();
        A = await import(FB_BASE + 'firebase-auth.js');
        auth = A.getAuth(app);
        A.onAuthStateChanged(auth, u => {
          user = u ? { uid: u.uid, name: u.displayName || u.email } : null;
          renderAuth();
          if (u) loadUserCloud(u.uid);
        });
      } catch (e) { console.warn('Firebase Auth unavailable', e) }
    }
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act;
      if (a === 'login') { renderLogin(); $('#loginDlg').showModal() }
      else if (a === 'settings') { renderSettings(); $('#setDlg').showModal() }
      else if (a === 'theme') { cfg.theme = t.dataset.v; saveCfg(); saveUserCloud(); applyCfg(); if ($('#setDlg').open) renderSettings() }
      else if (a === 'reset') { cfg = { ...DEF }; saveCfg(); saveUserCloud(); applyCfg(); diffOnly = cfg.diff; stage && stage.auto(cfg.spin); renderSettings(); update() }
      else if (a === 'google') {
        const say = m => { const el = $('#authMsg'); if (el) el.textContent = m };
        say('');
        A.signInWithPopup(auth, new A.GoogleAuthProvider()).then(cred => {
          if (cred?.user) user = { uid: cred.user.uid, name: cred.user.displayName || cred.user.email };
          renderAuth(); $('#loginDlg').close();
        }).catch(err => say(popupErr(err)));
      }
      else authAction(a);
    });
    document.addEventListener('change', e => {
      if (e.target.id === 'qualitySel') {
        store.set('quality', e.target.value);
        stage && stage.setQuality && stage.setQuality(e.target.value);
        return;
      }
      const k = e.target.dataset && e.target.dataset.cfg; if (!k) return;
      cfg[k] = e.target.checked; saveCfg(); saveUserCloud();
      if (k === 'diff') { diffOnly = cfg.diff; renderMatrix() }
      if (k === 'spin') { syncSpinBtn(); stage && stage.auto(cfg.spin); }
      if (k === 'remember') update();
    });

    /* ============ 3D STAGE (lazy-loaded, true 3D) ============ */
    const STAGE_THEMES = {
      obsidian: { key: 0xffffff, ki: 2.4, rim: 0x22d3ee, ri: 1.5, rim2: 0x6366f1, r2i: .9, amb: 0x6677aa, ai: .42, ring: 0x22d3ee, ro: .42, grid: 0x38bdf8, go: .14, pts: 0x93c5fd, po: .55, sh: .5 },
      cyber: { key: 0xfdf2f8, ki: 2.2, rim: 0xec4899, ri: 2.3, rim2: 0x22d3ee, r2i: 2.0, amb: 0x6b21a8, ai: .45, ring: 0xec4899, ro: .75, grid: 0xec4899, go: .32, pts: 0x22d3ee, po: .8, sh: .6 },
      paper: { key: 0xfffbeb, ki: 2.8, rim: 0x4f46e5, ri: .85, rim2: 0x0e7490, r2i: .6, amb: 0xe2e8f0, ai: .9, ring: 0x94a3b8, ro: .38, grid: 0xcbd5e1, go: .35, pts: 0x64748b, po: .22, sh: .18 },
      aurora: { key: 0xecfdf5, ki: 2.3, rim: 0x34d399, ri: 1.9, rim2: 0x22d3ee, r2i: 1.4, amb: 0x065f46, ai: .42, ring: 0x34d399, ro: .6, grid: 0x10b981, go: .22, pts: 0x6ee7b7, po: .7, sh: .48 },
      ember: { key: 0xfff7ed, ki: 2.4, rim: 0xfb923c, ri: 2.0, rim2: 0xf43f5e, r2i: 1.5, amb: 0x7c2d12, ai: .42, ring: 0xfb923c, ro: .6, grid: 0xf43f5e, go: .2, pts: 0xfdba74, po: .7, sh: .52 },
      gold: { key: 0xfffbeb, ki: 2.6, rim: 0xfbbf24, ri: 2.1, rim2: 0xd97706, r2i: 1.2, amb: 0x78350f, ai: .45, ring: 0xfbbf24, ro: .72, grid: 0xb45309, go: .22, pts: 0xfde68a, po: .75, sh: .52 },
      frost: { key: 0xf0f9ff, ki: 2.6, rim: 0x38bdf8, ri: 1.8, rim2: 0x818cf8, r2i: 1.4, amb: 0x1e3a8a, ai: .48, ring: 0x7dd3fc, ro: .58, grid: 0x38bdf8, go: .28, pts: 0xe0f2fe, po: .78, sh: .42 },
      cosmos: { key: 0xf5f3ff, ki: 2.3, rim: 0xa855f7, ri: 2.2, rim2: 0x38bdf8, r2i: 1.5, amb: 0x3b0764, ai: .42, ring: 0xa855f7, ro: .65, grid: 0x6366f1, go: .18, pts: 0xe9d5ff, po: .9, sh: .58 }
    };
    const COLOR_MAP = {
      'desert titanium': '#bfa48a', 'natural titanium': '#8b8780', 'black titanium': '#2b2c30',
      'white titanium': '#e4e3df', 'blue titanium': '#3c495b', 'titanium': '#8a867e',
      'silver': '#d0d5dd', 'gold': '#d4b483', 'space black': '#242529', 'graphite': '#4b4e54',
      'sierra blue': '#7894b0', 'alpine green': '#4a5f4d', 'deep purple': '#594b63',
      'midnight': '#1f2430', 'starlight': '#f0ece3', 'cosmic orange': '#c8692a',
      'burgundy': '#6b2737', 'glacier': '#d4e2ec', 'mist blue': '#9db4d6', 'sky blue': '#b9cfe5',
      'ultramarine': '#5d7ce6', 'teal': '#6a96a3', 'lavender': '#c6b8e3', 'sage': '#8ea393',
      'black': '#1f2329', 'white': '#eef0f4', 'pink': '#eab8c6', 'red': '#b91c1c', 'yellow': '#e8d26b'
    };
    const resolveColor = (c, fb = '#8e939c') => {
      if (typeof c === 'string') {
        const s = c.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(s) || /^#[0-9a-fA-F]{3}$/.test(s)) return s;
        const mapped = COLOR_MAP[s.toLowerCase()];
        if (mapped) return mapped;
      }
      return fb;
    };
    function showStageFallback(devs, errMsg) {
      const host = $('.stage'), msg = $('#stagemsg'), sk = $('#stageSkel');
      if (sk) sk.hidden = true;
      let fb = host.querySelector('.stage-fb');
      if (!fb) { fb = document.createElement('div'); fb.className = 'stage-fb'; host.appendChild(fb); }
      const maxH = Math.max(150, ...devs.map(d => d.height_mm || d.dimensions?.heightMm || 150));
      fb.innerHTML = devs.map(d => {
        const hPx = Math.round(180 * ((d.height_mm || d.dimensions?.heightMm || 150) / maxH));
        const img = isFlagship(d) ? safeUrl(d.frontImage || d.visuals?.imageUrl) : '';
        return `<div class="stage-fb-card">${img ? `<img src="${esc(img)}" alt="${esc(nm(d))}" style="height:${hPx}px" referrerpolicy="no-referrer">` : `<div style="height:${hPx}px;width:${Math.round(hPx * .48)}px;background:${grad(d)};border-radius:12px"></div>`}<b>${esc(nm(d))}</b></div>`;
      }).join('');
      if (msg && errMsg) msg.textContent = devs.length ? '' : errMsg;
    }

    function makeStage(THREE, { OrbitControls, RoundedBoxGeometry, RoomEnvironment, GLTFLoader, DRACOLoader, KTX2Loader }) {
      const S = 0.01, host = $('.stage'), cv = $('#gl'), skel = $('#stageSkel');
      const isNarrow = () => (host.clientWidth || window.innerWidth) < 720;
      const capDpr = () => Math.min(window.devicePixelRatio || 1, isNarrow() ? 1.0 : 1.25);
      const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !isNarrow() && (window.devicePixelRatio || 1) < 1.5, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
      renderer.setPixelRatio(capDpr());
      renderer.setClearColor(0x0b0d14, 1);
      renderer.shadowMap.enabled = false;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy() || 2, isNarrow() ? 2 : 4);
      const refreshShadow = () => {};

      const scene = new THREE.Scene();
      const pm = new THREE.PMREMGenerator(renderer);
      const envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pm.dispose();

      const cam = new THREE.PerspectiveCamera(34, 1, 0.05, 80);
      const ctl = new OrbitControls(cam, cv);
      ctl.enableDamping = true;
      ctl.dampingFactor = 0.08;
      ctl.minDistance = 0.7;
      ctl.maxDistance = 12;
      ctl.minPolarAngle = 0;
      ctl.maxPolarAngle = Math.PI;
      ctl.minAzimuthAngle = -Infinity;
      ctl.maxAzimuthAngle = Infinity;
      ctl.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

      const key = new THREE.DirectionalLight(0xffffff, 2.3); key.position.set(3, 7, 5);
      const hemi = new THREE.HemisphereLight(0xc7d2fe, 0x1e293b, 0.9);
      const rim = new THREE.DirectionalLight(0x22d3ee, 1.2); rim.position.set(-5, 3, -4);
      const rim2 = rim;
      const amb = hemi;
      scene.add(key, hemi, rim);

      // Zero-cost soft contact shadow blob texture (replaces expensive PCFSoftShadowMap pass)
      const csCanvas = document.createElement('canvas'); csCanvas.width = 128; csCanvas.height = 128;
      const csCtx = csCanvas.getContext('2d');
      const csGrad = csCtx.createRadialGradient(64, 64, 8, 64, 64, 62);
      csGrad.addColorStop(0, 'rgba(0,0,0,0.68)'); csGrad.addColorStop(0.55, 'rgba(0,0,0,0.22)'); csGrad.addColorStop(1, 'rgba(0,0,0,0)');
      csCtx.fillStyle = csGrad; csCtx.fillRect(0, 0, 128, 128);
      const shadowTex = new THREE.CanvasTexture(csCanvas);
      const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: .55, depthWrite: false });
      const shadowGeo = new THREE.PlaneGeometry(1, 1);
      shadowGeo.userData.shared = true; shadowMat.userData.shared = true;

      const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: .42, side: THREE.FrontSide });
      const ring1 = new THREE.Mesh(new THREE.RingGeometry(2.8, 2.85, 48), ringMat);
      ring1.rotation.x = -Math.PI / 2; ring1.position.y = 0.002; scene.add(ring1);
      const ring2 = new THREE.Mesh(new THREE.RingGeometry(3.9, 3.93, 48), ringMat);
      ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.002; scene.add(ring2);

      const gridMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .14 });
      const gridPts = []; for (let i = -8; i <= 8; i++) { gridPts.push(i * .6, 0.001, -4.8, i * .6, 0.001, 4.8, -4.8, 0.001, i * .6, 4.8, 0.001, i * .6) }
      const gridGeo = new THREE.BufferGeometry(); gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
      const baseGrid = new THREE.LineSegments(gridGeo, gridMat);
      scene.add(baseGrid);

      // Faint true-mm (10mm = 0.1 unit) grid revealed in Top-down scale view
      const topGridMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0 });
      const topPts = []; for (let i = -30; i <= 30; i++) { topPts.push(i * .1, 0.003, -2.5, i * .1, 0.003, 2.5, -3.0, 0.003, i * .1, 3.0, 0.003, i * .1) }
      const topGeo = new THREE.BufferGeometry(); topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPts, 3));
      const topGrid = new THREE.LineSegments(topGeo, topGridMat);
      scene.add(topGrid);

      const pCount = isNarrow() ? 36 : 64, pArr = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) { pArr[i * 3] = (Math.random() - .5) * 14; pArr[i * 3 + 1] = Math.random() * 5.2 + .2; pArr[i * 3 + 2] = (Math.random() - .5) * 10 }
      const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pArr, 3));
      const pMat = new THREE.PointsMaterial({ color: 0x93c5fd, size: .042, transparent: true, opacity: .5, depthWrite: false });
      const pts = new THREE.Points(pGeo, pMat); scene.add(pts);

      // Shared reusable geometries & materials across phones (never disposed per swap)
      const shared = {
        unitBox: new THREE.BoxGeometry(1, 1, 1),
        unitCyl: new THREE.CylinderGeometry(1, 1, 1, 12),
        bezelMat: new THREE.MeshStandardMaterial({ color: 0x06070a, metalness: .15, roughness: .22 }),
        cutoutMat: new THREE.MeshBasicMaterial({ color: 0x030407 }),
        lensRingMat: new THREE.MeshStandardMaterial({ color: 0x1e222b, metalness: .92, roughness: .22 }),
        lensGlassMat: new THREE.MeshStandardMaterial({ color: 0x040712, metalness: .35, roughness: .06 }),
        lensInnerMat: new THREE.MeshBasicMaterial({ color: 0x19386b }),
        flashMat: new THREE.MeshStandardMaterial({ color: 0xf6eed6, emissive: 0xfff5d6, emissiveIntensity: .15, roughness: .25 }),
        portMat: new THREE.MeshStandardMaterial({ color: 0x111318, metalness: .6, roughness: .5 }),
        outlineMat: new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.42 })
      };
      shared.unitBox.userData.shared = true;
      shared.unitCyl.userData.shared = true;
      Object.values(shared).forEach(v => { v.userData = v.userData || {}; v.userData.shared = true; });

      // Optional GLB loader setup (free CDN decoders only initialized when needed)
      let gltfLoader = null;
      function getGltfLoader() {
        if (gltfLoader) return gltfLoader;
        gltfLoader = new GLTFLoader();
        if (DRACOLoader) {
          const draco = new DRACOLoader();
          draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
          gltfLoader.setDRACOLoader(draco);
        }
        if (KTX2Loader) {
          const ktx2 = new KTX2Loader();
          ktx2.setTranscoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/basis/');
          ktx2.detectSupport(renderer);
          gltfLoader.setKTX2Loader(ktx2);
        }
        return gltfLoader;
      }

      // Render-on-demand scheduler + IntersectionObserver + visibility pause (auto-rotate OFF by default, manual toggle)
      let items = [], mode = 'front', goal = null, group = null;
      let vis = true, dirty = true, rafId = 0, spinEnabled = Boolean(cfg.spin), userInteracting = false, idleTimer = 0, pendingLoads = 0;

      function setLoading(delta) {
        pendingLoads = Math.max(0, pendingLoads + delta);
        if (skel) skel.hidden = pendingLoads === 0;
      }
      function updateAutoSpin() {
        if (mode === 'live') {
          ctl.autoRotate = true;
          ctl.autoRotateSpeed = 1.65;
        } else if (spinEnabled && !userInteracting && mode !== 'top' && mode !== 'bottom') {
          ctl.autoRotate = true;
          ctl.autoRotateSpeed = 0.85;
        } else {
          ctl.autoRotate = false;
        }
      }
      function requestRender() {
        dirty = true;
        if (!rafId && vis && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        }
      }
      function scheduleIdleResume() {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
          userInteracting = false;
          updateAutoSpin();
          if (ctl.autoRotate) requestRender();
        }, 3000);
      }

      ctl.addEventListener('start', () => {
        goal = null;
        userInteracting = true;
        clearTimeout(idleTimer);
        updateAutoSpin();
        requestRender();
      });
      ctl.addEventListener('change', () => requestRender());
      ctl.addEventListener('end', () => {
        scheduleIdleResume();
        requestRender();
      });

      const STAGE_BG = {
        obsidian: 0x0b0d14, cyber: 0x0f0720, paper: 0xe9ebf3, aurora: 0x061a16,
        ember: 0x1a0e0b, gold: 0x161108, frost: 0x0b1a2e, cosmos: 0x050712
      };
      function setTheme(id) {
        const t = STAGE_THEMES[id] || STAGE_THEMES.obsidian;
        renderer.setClearColor(STAGE_BG[id] ?? STAGE_BG.obsidian, 1);
        key.color.setHex(t.key); key.intensity = t.ki;
        rim.color.setHex(t.rim); rim.intensity = t.ri;
        hemi.color.setHex(t.key); hemi.groundColor.setHex(t.amb); hemi.intensity = Math.max(.65, t.ai * 1.6);
        ringMat.color.setHex(t.ring); ringMat.opacity = t.ro;
        gridMat.color.setHex(t.grid); gridMat.opacity = t.go;
        pMat.color.setHex(t.pts); pMat.opacity = t.po;
        shadowMat.opacity = t.sh;
        requestRender();
      }
      setTheme(cfg.theme);

      const lerp = (a, b, k) => a + (b - a) * k;
      function disposeGroup(g) {
        g.traverse(o => {
          if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose();
          const ms = o.material ? [].concat(o.material) : [];
          ms.forEach(m => {
            if (m.userData?.shared) return;
            ['map', 'emissiveMap', 'roughnessMap', 'metalnessMap', 'normalMap'].forEach(k => m[k] && m[k].dispose());
            m.dispose();
          });
        });
        scene.remove(g);
      }

      // Rounded rect ShapeGeometry with normalized [0..1] UVs
      function roundedPlaneGeo(w, h, r) {
        const R = Math.min(r, w / 2 - .001, h / 2 - .001), sh = new THREE.Shape(), P = Math.PI;
        sh.moveTo(-w / 2 + R, -h / 2); sh.lineTo(w / 2 - R, -h / 2); sh.absarc(w / 2 - R, -h / 2 + R, R, -P / 2, 0);
        sh.lineTo(w / 2, h / 2 - R); sh.absarc(w / 2 - R, h / 2 - R, R, 0, P / 2);
        sh.lineTo(-w / 2 + R, h / 2); sh.absarc(-w / 2 + R, h / 2 - R, R, P / 2, P);
        sh.lineTo(-w / 2, -h / 2 + R); sh.absarc(-w / 2 + R, -h / 2 + R, R, P, 1.5 * P);
        const geo = new THREE.ShapeGeometry(sh, 4);
        const pos = geo.attributes.position, uv = new Float32Array(pos.count * 2);
        for (let i = 0; i < pos.count; i++) {
          uv[i * 2] = (pos.getX(i) + w / 2) / w;
          uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
        }
        geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        return geo;
      }

      function configureTex(tex) {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        return tex;
      }

      function wallpaperTex(d, wMm, hMm) {
        const maxDim = isNarrow() ? 512 : 640;
        const k = maxDim / Math.max(wMm, hMm);
        const c = document.createElement('canvas');
        c.width = Math.max(256, Math.round(wMm * k));
        c.height = Math.max(256, Math.round(hMm * k));
        const x = c.getContext('2d'), W = c.width, H = c.height, m = Math.min(W, H), r = m * .09, b = m * .022;
        x.fillStyle = '#06070a'; x.fillRect(0, 0, W, H);
        const c1 = d.visuals.screenWallpaperGradient[0];
        const c2 = d.visuals.screenWallpaperGradient[1];
        const g = x.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, c1);
        g.addColorStop(1, c2);
        x.save();
        x.beginPath(); x.roundRect(b, b, W - 2 * b, H - 2 * b, Math.max(r - b, 8)); x.clip();
        x.fillStyle = g; x.fillRect(0, 0, W, H);
        // Studio silk-wave / glass orb highlight
        const orb1 = x.createRadialGradient(W * 0.25, H * 0.28, m * 0.04, W * 0.25, H * 0.28, m * 0.72);
        orb1.addColorStop(0, 'rgba(255,255,255,0.42)'); orb1.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = orb1; x.fillRect(0, 0, W, H);
        const orb2 = x.createRadialGradient(W * 0.82, H * 0.76, m * 0.04, W * 0.82, H * 0.76, m * 0.8);
        orb2.addColorStop(0, 'rgba(0,0,0,0.48)'); orb2.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = orb2; x.fillRect(0, 0, W, H);
        x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(0, 0, W, H);
        // Lockscreen-inspired crisp typography
        x.fillStyle = 'rgba(255,255,255,0.95)'; x.textAlign = 'center';
        x.font = `600 ${Math.round(m * .24)}px "IBM Plex Sans", sans-serif`;
        x.fillText('9:41', W / 2, H * .30);
        x.fillStyle = 'rgba(255,255,255,0.94)';
        x.font = `600 ${Math.round(m * .085)}px Sora, sans-serif`;
        x.fillText(d.name, W / 2, H * .56, W * .82);
        x.fillStyle = 'rgba(255,255,255,0.75)';
        x.font = `500 ${Math.round(m * .048)}px "IBM Plex Sans", sans-serif`;
        x.fillText(d.brand.toUpperCase(), W / 2, H * .63, W * .82);
        // Home gesture pill
        x.fillStyle = 'rgba(255,255,255,0.68)';
        x.beginPath(); x.roundRect(W * .34, H * .94, W * .32, Math.max(4, H * .009), 99); x.fill();
        x.restore();
        return configureTex(new THREE.CanvasTexture(c));
      }

      const faceCache = new Map();
      function extractFaceCanvas(img, side, wMm, hMm, cacheKey = '') {
        if (cacheKey && faceCache.has(cacheKey)) return faceCache.get(cacheKey);
        const nw = img.naturalWidth, nh = img.naturalHeight;
        if (!nw || !nh) return null;
        // Scan at <=512px (4x fewer pixels than 1024px) for smooth main-thread performance
        const scale = Math.min(1, 512 / Math.max(nw, nh));
        const cw0 = Math.max(64, Math.round(nw * scale)), ch0 = Math.max(64, Math.round(nh * scale));
        const c = document.createElement('canvas'); c.width = cw0; c.height = ch0;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, cw0, ch0);
        const im = ctx.getImageData(0, 0, cw0, ch0), px = im.data;
        const isWhite = i => {
          const r = px[i], g = px[i + 1], b = px[i + 2];
          if (px[i + 3] < 24) return true;
          const mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
          const mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
          return mn > 234 && (mx - mn) < 22;
        };
        let minX = cw0, minY = ch0, maxX = 0, maxY = 0;
        for (let y = 0; y < ch0; y += 2) {
          for (let x = 0; x < cw0; x += 2) {
            if (!isWhite((y * cw0 + x) * 4)) {
              if (x < minX) minX = x; if (x > maxX) maxX = x;
              if (y < minY) minY = y; if (y > maxY) maxY = y;
            }
          }
        }
        if (maxX <= minX || maxY <= minY) return null;
        let sx = minX, sy = minY, sw = maxX - minX + 1, sh = maxY - minY + 1;
        const phoneRatio = wMm / hMm;
        // If product shot shows Back + Front side by side (like Apple Compare / GSMArena bigpic), crop intact Front handset
        if (side === 'front' && (sw / sh) > 0.62 && phoneRatio < 0.78) {
          const frontW = Math.min(sw, Math.round(sh * Math.min(0.56, Math.max(0.43, phoneRatio))));
          sx = Math.max(minX, maxX - frontW + 1);
          sw = frontW;
        }
        const insetX = Math.round(sw * .022), insetY = Math.round(sh * .014);
        sx += insetX; sy += insetY; sw = Math.max(32, sw - insetX * 2); sh = Math.max(32, sh - insetY * 2);
        const out = document.createElement('canvas');
        const outScale = Math.min(1, 768 / Math.max(sw, sh));
        out.width = Math.max(64, Math.round(sw * outScale));
        out.height = Math.max(64, Math.round(sh * outScale));
        const octx = out.getContext('2d');
        octx.fillStyle = '#06070a';
        octx.fillRect(0, 0, out.width, out.height);
        octx.drawImage(c, sx, sy, sw, sh, 0, 0, out.width, out.height);
        if (cacheKey) {
          if (faceCache.size >= 12) faceCache.delete(faceCache.keys().next().value);
          faceCache.set(cacheKey, out);
        }
        return out;
      }

      async function loadCorsImage(url) {
        const safe = safeUrl(url);
        if (!safe) return null;
        const tryImg = src => new Promise((res, rej) => {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          im.referrerPolicy = 'no-referrer';
          const timer = setTimeout(() => { im.src = ''; rej(new Error('timeout')); }, 6000);
          im.onload = () => { clearTimeout(timer); res(im); };
          im.onerror = () => { clearTimeout(timer); rej(new Error('cors-or-404')); };
          im.src = src;
        });
        const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
        const candidates = isLocal
          ? ['/img-proxy?u=' + encodeURIComponent(safe), safe, 'https://wsrv.nl/?url=' + encodeURIComponent(safe) + '&w=768&h=768&fit=inside&output=webp']
          : [safe, 'https://wsrv.nl/?url=' + encodeURIComponent(safe) + '&w=768&h=768&fit=inside&output=webp'];
        for (const src of candidates) {
          try {
            const im = await tryImg(src);
            if (im && im.naturalWidth > 16) return im;
          } catch { }
        }
        return null;
      }

      function addCutout(root, d, w, h, t) {
        const cut = (d.displayCutout || (/iphone\s*(14\s*pro|15|16(?!e)|17(?!e)|18|air|duo)/i.test(d.name) ? 'dynamic-island'
          : /iphone\s*(13|14|16e|17e)/i.test(d.name) ? 'notch'
            : /iphone\s*se/i.test(d.name) ? 'bezel' : 'punch-hole')).toLowerCase();
        const z = t / 2 + 0.0014;
        const bezelT = 0.011;
        if (cut === 'bezel') {
          const barH = h * .095, barW = w - bezelT * 2;
          for (const sign of [1, -1]) {
            const bar = new THREE.Mesh(shared.unitBox, shared.cutoutMat);
            bar.scale.set(barW, barH, .0016);
            bar.position.set(0, sign * (h / 2 - bezelT - barH / 2), z);
            root.add(bar);
          }
          const home = new THREE.Mesh(shared.unitCyl, shared.lensRingMat);
          home.rotation.x = Math.PI / 2;
          home.scale.set(w * .085, .002, w * .085);
          home.position.set(0, -h / 2 + bezelT + barH / 2, z + .0004);
          root.add(home);
          return;
        }
        if (cut === 'dynamic-island') {
          const iw = Math.min(w * .28, .21), ih = .034;
          const pill = new THREE.Mesh(shared.unitBox, shared.cutoutMat);
          pill.scale.set(iw, ih, .002);
          pill.position.set(0, h / 2 - .062, z);
          root.add(pill);
          const camDot = new THREE.Mesh(shared.unitCyl, shared.lensGlassMat);
          camDot.rotation.x = Math.PI / 2;
          camDot.scale.set(.009, .0024, .009);
          camDot.position.set(iw * .26, h / 2 - .062, z + .0003);
          root.add(camDot);
          return;
        }
        if (cut === 'notch') {
          const nw = Math.min(w * .36, .27), nh = .044;
          const n = new THREE.Mesh(shared.unitBox, shared.cutoutMat);
          n.scale.set(nw, nh, .002);
          n.position.set(0, h / 2 - bezelT - nh * .42, z);
          root.add(n);
          return;
        }
        if (cut === 'teardrop') {
          const n = new THREE.Mesh(shared.unitBox, shared.cutoutMat);
          n.scale.set(.038, .042, .002);
          n.position.set(0, h / 2 - bezelT - .018, z);
          root.add(n);
          return;
        }
        if (cut === 'punch-hole') {
          const dot = new THREE.Mesh(shared.unitCyl, shared.cutoutMat);
          dot.rotation.x = Math.PI / 2;
          dot.scale.set(.016, .002, .016);
          dot.position.set(0, h / 2 - .052, z);
          root.add(dot);
        }
      }

      function addLens(root, x, y, z, r) {
        const ring = new THREE.Mesh(shared.unitCyl, shared.lensRingMat);
        ring.rotation.x = Math.PI / 2;
        ring.scale.set(r, .016, r);
        ring.position.set(x, y, z - .005);
        root.add(ring);

        const glass = new THREE.Mesh(shared.unitCyl, shared.lensGlassMat);
        glass.rotation.x = Math.PI / 2;
        glass.scale.set(r * .82, .018, r * .82);
        glass.position.set(x, y, z - .0065);
        root.add(glass);

        const glint = new THREE.Mesh(shared.unitCyl, shared.lensInnerMat);
        glint.rotation.x = Math.PI / 2;
        glint.scale.set(r * .34, .019, r * .34);
        glint.position.set(x, y, z - .007);
        root.add(glint);
      }

      function addCameraModule(root, d, w, h, t, frameMat, cr) {
        const count = Number(d.visuals?.lenses) || 2;
        let layout = (d.cameraLayout || '').toLowerCase();
        if (!layout) {
          layout = count === 1 ? 'single' : count === 2 ? 'dual-vertical' : (d.brand === 'Apple' ? 'triple-triangle' : 'triple-vertical');
        }
        if (layout === 'none') return;

        const bumpDepth = .024, bz = -t / 2 - bumpDepth / 2 + .001, lz = -t / 2 - bumpDepth;
        const padX = w * .07, padY = h * .045;
        let bw = w * .42, bh = w * .42, bx = w / 2 - bw / 2 - padX, by = h / 2 - bh / 2 - padY;
        let lenses = [], flashPos = null;

        if (layout === 'triple-plateau' || layout === 'dual-plateau' || layout === 'single-plateau') {
          bw = w - padX * 1.4; bh = w * (layout === 'single-plateau' ? .26 : .41);
          bx = 0; by = h / 2 - bh / 2 - padY;
          if (layout === 'triple-plateau') {
            lenses = [[bw * .27, bh * .22, w * .094], [bw * .27, -bh * .22, w * .094], [bw * .05, 0, w * .094]];
            flashPos = [-bw * .31, bh * .22];
          } else if (layout === 'dual-plateau') {
            lenses = [[bw * .25, bh * .16, w * .088], [bw * .25, -bh * .16, w * .088]];
            flashPos = [-bw * .3, 0];
          } else {
            lenses = [[bw * .3, 0, w * .09]];
            flashPos = [-bw * .3, 0];
          }
        } else if (layout === 'bar-horizontal') {
          bw = w * .92; bh = w * .24; bx = 0; by = h / 2 - bh / 2 - h * .10;
          const lr = w * .068;
          lenses = count >= 3 ? [[bw * .22, 0, lr], [0, 0, lr], [-bw * .22, 0, lr]] : [[bw * .16, 0, lr], [-bw * .16, 0, lr]];
          flashPos = [-bw * .38, 0];
        } else if (layout === 'circular-center') {
          bw = w * .52; bh = bw; bx = 0; by = h / 2 - bh / 2 - h * .10;
          const cyl = new THREE.Mesh(shared.unitCyl, frameMat);
          cyl.rotation.x = Math.PI / 2; cyl.scale.set(bw / 2, bumpDepth, bw / 2); cyl.position.set(bx, by, bz); root.add(cyl);
          const lr = w * .072;
          lenses = [[bw * .18, bw * .16, lr], [-bw * .18, bw * .16, lr], [0, -bw * .18, lr]];
          lenses.forEach(([lx, ly, r]) => addLens(root, bx + lx, by + ly, lz, r));
          return;
        } else if (layout === 'triple-triangle') {
          const lr = w * .092;
          lenses = [[bw * .21, bh * .21, lr], [bw * .21, -bh * .21, lr], [-bw * .19, 0, lr]];
          flashPos = [-bw * .21, bh * .24];
        } else if (layout === 'dual-diagonal') {
          const lr = w * .088;
          lenses = [[bw * .2, bh * .2, lr], [-bw * .2, -bh * .2, lr]];
          flashPos = [-bw * .21, bh * .21];
        } else if (layout === 'dual-vertical') {
          bw = w * .23; bh = w * .43; bx = w / 2 - bw / 2 - padX; by = h / 2 - bh / 2 - padY;
          const lr = w * .082;
          lenses = [[0, bh * .24, lr], [0, -bh * .24, lr]];
          flashPos = [-bw * .78, 0];
        } else if (layout === 'triple-vertical') {
          bw = w * .22; bh = w * .56; bx = w / 2 - bw / 2 - padX; by = h / 2 - bh / 2 - padY;
          const lr = w * .072;
          lenses = [[0, bh * .3, lr], [0, 0, lr], [0, -bh * .3, lr]];
          flashPos = [-bw * .78, bh * .12];
        } else {
          bw = w * .22; bh = bw; bx = w / 2 - bw / 2 - padX; by = h / 2 - bh / 2 - padY;
          lenses = [[0, 0, w * .082]];
          flashPos = [-bw * .78, 0];
        }

        const isl = new THREE.Mesh(
          new RoundedBoxGeometry(bw, bh, bumpDepth, 1, Math.min(bw, bh, cr) * .35),
          frameMat
        );
        isl.position.set(bx, by, bz);
        root.add(isl);

        for (const [lx, ly, lr] of lenses) addLens(root, bx + lx, by + ly, lz, lr);
        if (flashPos) {
          const fl = new THREE.Mesh(shared.unitCyl, shared.flashMat);
          fl.rotation.x = Math.PI / 2;
          fl.scale.set(w * .034, .006, w * .034);
          fl.position.set(bx + flashPos[0], by + flashPos[1], lz + .001);
          root.add(fl);
        }
      }

      function addSideButtons(root, d, w, h, t, frameMat) {
        const bw = .008, bd = Math.min(t * .38, .024);
        const mk = (x, y, len) => {
          const b = new THREE.Mesh(shared.unitBox, frameMat);
          b.scale.set(bw, len, bd);
          b.position.set(x, y, 0);
          root.add(b);
        };
        mk(w / 2 + bw * .35, h * .13, h * .12);   // Power button
        mk(-w / 2 - bw * .35, h * .16, h * .09);  // Volume Up
        mk(-w / 2 - bw * .35, h * .04, h * .09);  // Volume Down
        mk(-w / 2 - bw * .35, h * .26, h * .045); // Action / Mute button
        if (/iphone\s*(16(?!e)|17(?!e)|18|air|duo)/i.test(d.name)) {
          mk(w / 2 + bw * .22, -h * .16, h * .085); // Camera Control
        }
        // Bottom USB-C / Lightning port
        const port = new THREE.Mesh(shared.unitBox, shared.portMat);
        port.scale.set(w * .14, .006, t * .34);
        port.position.set(0, -h / 2 - .0002, 0);
        root.add(port);
      }

      function buildParametricPhone(d, item) {
        const wMm = d.width_mm || d.dimensions?.widthMm || 72;
        const hMm = d.height_mm || d.dimensions?.heightMm || 150;
        const tMm = d.thickness_mm || d.dimensions?.thicknessMm || 8;
        const w = wMm * S, h = hMm * S, t = tMm * S;
        const wideFold = w > h * 1.1;
        const cr = wideFold ? Math.min(w, h) * .055 : Math.min(w, h) * .12;

        const matSpec = String(d.specs?.build?.frameMaterial || '').toLowerCase();
        const isTi = /titanium/.test(matSpec), isSS = /stainless/.test(matSpec);
        const frameHex = resolveColor(d.frameColor || d.visuals?.frameColor, '#8e939c');
        const backHex = resolveColor(d.visuals?.backColor, frameHex);

        const frameMat = new THREE.MeshStandardMaterial({
          color: frameHex,
          metalness: isSS ? .92 : isTi ? .84 : .8,
          roughness: isSS ? .16 : isTi ? .34 : .28
        });
        const backMat = new THREE.MeshStandardMaterial({
          color: backHex,
          metalness: .1,
          roughness: .22
        });

        // Body geometry using RoundedBoxGeometry (segments=2 cuts bevel triangles while staying smooth)
        const boxDepth = Math.max(t * 3, Math.min(w, h) * .28);
        const bodyGeo = new RoundedBoxGeometry(w, h, boxDepth, 1, cr);
        bodyGeo.scale(1, 1, t / boxDepth);
        const body = new THREE.Mesh(bodyGeo, frameMat);

        const frontGroup = new THREE.Group();
        const backGroup = new THREE.Group();

        const bezelMesh = new THREE.Mesh(roundedPlaneGeo(w - .008, h - .008, Math.max(cr - .004, .012)), shared.bezelMat);
        bezelMesh.position.z = t / 2 + .0004;

        const screenGeo = roundedPlaneGeo(w - .022, h - .022, Math.max(cr - .011, .01));
        const wpTex = wallpaperTex(d, wMm, hMm);
        const screenMat = new THREE.MeshStandardMaterial({
          map: wpTex, emissiveMap: wpTex, emissive: 0xffffff, emissiveIntensity: .38,
          roughness: .1, color: 0xffffff
        });
        const screenMesh = new THREE.Mesh(screenGeo, screenMat);
        screenMesh.position.z = t / 2 + .0009;

        const backMesh = new THREE.Mesh(roundedPlaneGeo(w - .010, h - .010, Math.max(cr - .005, .01)), backMat);
        backMesh.rotation.y = Math.PI;
        backMesh.position.z = -t / 2 - .0004;

        frontGroup.add(bezelMesh, screenMesh);
        addCutout(frontGroup, d, w, h, t);
        backGroup.add(backMesh);
        addCameraModule(backGroup, d, w, h, t, frameMat, cr);

        const blobShadow = new THREE.Mesh(shadowGeo, shadowMat);
        blobShadow.rotation.x = -Math.PI / 2;
        blobShadow.scale.set(w * 1.45, Math.max(t * 5, .28), 1);
        blobShadow.position.set(0, 0.001, 0);
        item.shadowBlob = blobShadow;

        const root = new THREE.Group();
        root.add(body, frontGroup, backGroup);
        addSideButtons(root, d, w, h, t, frameMat);
        item.frontGroup = frontGroup;
        item.backGroup = backGroup;

        // Procedural studio display & metallic back inside the 3D stage (instant, zero CORS/image lag).
        // Real product images remain untouched everywhere else (search, Phone Finder, table, product pages).
        return root;
      }

      function buildPhone(d) {
        const wMm = d.width_mm || d.dimensions?.widthMm || 72;
        const hMm = d.height_mm || d.dimensions?.heightMm || 150;
        const tMm = d.thickness_mm || d.dimensions?.thicknessMm || 8;
        const w = wMm * S, h = hMm * S, t = tMm * S;
        const container = new THREE.Group();
        container.rotation.order = 'YXZ';
        const item = { root: container, w, dep: t, h, vh: h, t, cur: { x: 0, ry: 0, f: 0 }, goal: { x: 0, ry: 0, f: 0 } };

        const para = buildParametricPhone(d, item);
        container.add(para);

      // Priority 1: Load cached GLB if modelUrl is present
        if (d.modelUrl) {
          setLoading(1);
          loadCachedGLB(getGltfLoader(), d.id, d.modelUrl).then(m => {
            if (!items.includes(item)) return;
            const box = new THREE.Box3().setFromObject(m);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            if (size.y > 0) {
              const sc = h / size.y;
              m.scale.multiplyScalar(sc);
              m.position.set(-center.x * sc, -center.y * sc, -center.z * sc);
            }
            m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false } });
            container.remove(para);
            disposeGroup(para);
            container.add(m);
            requestRender();
          }).catch(() => {
            setModelStatus(d.id, 'parametric');
          }).finally(() => { setLoading(-1); requestRender(); });
        } else {
          setModelStatus(d.id, 'parametric');
        }

        return item;
      }

      function setDevices(devs) {
        if (group) { disposeGroup(group); group = null }
        items = [];
        const fb = host.querySelector('.stage-fb');
        if (fb) fb.remove();
        if (!devs.length) { requestRender(); return }
        group = new THREE.Group();
        for (const d of devs) {
          const it = buildPhone(d);
          group.add(it.root);
          if (it.shadowBlob) group.add(it.shadowBlob);
          items.push(it);
        }
        scene.add(group);
        layout(true);
        refreshShadow();
        requestRender();
      }

      let outlineMode = false;
      function applyOutline(on) {
        outlineMode = Boolean(on);
        items.forEach(it => {
          it.root.traverse(o => {
            if (!o.isMesh) return;
            if (outlineMode) {
              if (!o.userData.origMat) o.userData.origMat = o.material;
              o.material = shared.outlineMat;
            } else if (o.userData.origMat) {
              o.material = o.userData.origMat;
            }
          });
        });
      }

      function layout(snap) {
        if (!items.length) return;
        const vw = host.clientWidth || window.innerWidth;
        const gap = outlineMode ? 0 : (vw < 540 ? 0.24 : vw < 900 ? 0.34 : 0.44);
        const pad = cam.aspect < 1 ? 1.36 : 1.24;
        const ext = items.map(i => mode === 'side' ? i.dep : i.w);
        const tot = outlineMode ? Math.max(...ext) : ext.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
        let x = -tot / 2;
        items.forEach((it, i) => {
          it.goal.x = outlineMode ? 0 : x + ext[i] / 2;
          x += ext[i] + gap;
          it.goal.ry = mode === 'side' ? -Math.PI / 2 : mode === 'back' ? Math.PI : 0;
          it.goal.f = mode === 'top' ? 1 : mode === 'bottom' ? -1 : 0;
          if (snap) Object.assign(it.cur, it.goal);
        });
        const maxH = Math.max(...items.map(i => i.vh));
        const vExt = (mode === 'top' || mode === 'bottom') ? Math.max(...items.map(i => i.h)) : maxH;
        const vf = cam.fov * Math.PI / 180;
        const dist = Math.max(tot / cam.aspect, vExt) / (2 * Math.tan(vf / 2)) * pad + .45;

        if (mode === 'top') {
          goal = { pos: new THREE.Vector3(0, Math.max(1.5, dist * .95), 0.015), tg: new THREE.Vector3(0, 0, 0) };
        } else if (mode === 'bottom') {
          goal = { pos: new THREE.Vector3(0, Math.max(0.18, maxH * .08), Math.max(1.1, dist * .72)), tg: new THREE.Vector3(0, Math.max(0.25, maxH * .25), 0) };
        } else if (mode === 'back') {
          const horizDist = tot / (2 * cam.aspect * Math.tan(vf / 2)) * 1.18 + .25;
          goal = {
            pos: new THREE.Vector3(0, maxH * .76, Math.max(1.15, dist * .74, horizDist)),
            tg: new THREE.Vector3(0, maxH * .68, 0)
          };
        } else if (mode === 'side') {
          goal = { pos: new THREE.Vector3(0, maxH * .54, Math.max(1.1, dist * .86)), tg: new THREE.Vector3(0, maxH * .5, 0) };
        } else {
          goal = { pos: new THREE.Vector3(0, maxH * .56 + .16, dist + .35), tg: new THREE.Vector3(0, maxH * .48, 0) };
        }
        if (snap) {
          cam.position.copy(goal.pos);
          ctl.target.copy(goal.tg);
          goal = null;
        }
        updateAutoSpin();
        requestRender();
      }

      function resize() {
        const r = host.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const maxDpr = (typeof QUALITY_PROFILES !== 'undefined' && QUALITY_PROFILES[activeQuality]?.dpr) || capDpr();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        renderer.setSize(r.width, r.height, false);
        cam.aspect = r.width / r.height;
        cam.fov = r.width < 540 ? 40 : r.width < 900 ? 36 : 33;
        cam.updateProjectionMatrix();
        layout(false);
        requestRender();
      }
      function watchDpr() {
        if (!window.matchMedia) return;
        const mq = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
        mq.addEventListener('change', () => { resize(); watchDpr() }, { once: true });
      }
      const isPerfMode = new URLSearchParams(location.search).get('perf') === '1';
      let perfEl = null, gpuName = '';
      if (isPerfMode) {
        try {
          const gl = renderer.getContext();
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          gpuName = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)).slice(0, 32) : 'WebGL';
        } catch { gpuName = 'WebGL'; }
        perfEl = document.createElement('div');
        perfEl.style.cssText = 'position:absolute;left:14px;top:36px;z-index:4;font:11px/1.35 ui-monospace,monospace;background:rgba(0,0,0,.78);color:#e2e8f0;border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:6px 9px;pointer-events:none;white-space:pre';
        host.appendChild(perfEl);
      }

      const QUALITY_PROFILES = {
        high: { dpr: 1.75, env: true, particles: true, tone: THREE.ACESFilmicToneMapping },
        medium: { dpr: 1.25, env: true, particles: true, tone: THREE.ACESFilmicToneMapping },
        low: { dpr: 1.0, env: false, particles: false, tone: THREE.NoToneMapping },
        mobile: { dpr: 0.95, env: false, particles: false, tone: THREE.NoToneMapping }
      };
      let userQuality = store.get('quality', 'auto');
      let activeQuality = 'medium';
      function resolveAutoQuality() {
        const cores = navigator.hardwareConcurrency || 4;
        if (isNarrow() || cores <= 4) return 'mobile';
        if (cores <= 8) return 'medium';
        return 'high';
      }
      function applyQuality(q) {
        userQuality = q || 'auto';
        activeQuality = userQuality === 'auto' ? resolveAutoQuality() : (QUALITY_PROFILES[userQuality] ? userQuality : 'medium');
        const p = QUALITY_PROFILES[activeQuality];
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.dpr));
        renderer.toneMapping = p.tone;
        scene.environment = p.env ? envTex : null;
        pts.visible = p.particles;
        resize();
        requestRender();
      }
      applyQuality(userQuality);

      const onResize = () => resize();
      const onOrient = () => resize();
      const onVis = () => { if (!document.hidden) requestRender(); };
      const ro = new ResizeObserver(onResize);
      ro.observe(host);
      window.addEventListener('resize', onResize);
      window.addEventListener('orientationchange', onOrient);
      window.visualViewport?.addEventListener('resize', onResize);
      document.addEventListener('visibilitychange', onVis);
      watchDpr();
      resize();

      new IntersectionObserver(e => {
        vis = e[0].isIntersecting;
        if (vis) requestRender();
      }, { threshold: 0.01 }).observe(host);

      const prevPos = new THREE.Vector3(), prevTg = new THREE.Vector3();
      const fwdVec = new THREE.Vector3(), toCamVec = new THREE.Vector3();
      let shadowDirty = false;
      function tick() {
        rafId = 0;
        if (!vis || document.hidden) return;
        let moving = dirty;
        dirty = false;

        // Smooth top-down grid fade
        const wantTopGrid = mode === 'top' ? .28 : 0;
        if (Math.abs(topGridMat.opacity - wantTopGrid) > .005) {
          topGridMat.opacity = lerp(topGridMat.opacity, wantTopGrid, .12);
          moving = true;
        }

        // Smooth model transitions + front/back group culling
        let movedModel = false;
        for (const it of items) {
          const c = it.cur, g = it.goal;
          if (Math.abs(c.x - g.x) > .0008 || Math.abs(c.ry - g.ry) > .0008 || Math.abs(c.f - g.f) > .0008) {
            c.x = lerp(c.x, g.x, .18);
            c.ry = lerp(c.ry, g.ry, .18);
            c.f = lerp(c.f, g.f, .18);
            moving = true;
            movedModel = true;
          } else {
            Object.assign(c, g);
          }
          const py = lerp(it.h / 2 + .02, it.t / 2 + .01, c.f);
          it.root.position.set(c.x, py, 0);
          it.root.rotation.set(-Math.PI / 2 * c.f, c.ry, 0);
          if (it.shadowBlob) {
            it.shadowBlob.position.x = c.x;
            it.shadowBlob.scale.set(it.w * 1.45, lerp(Math.max(it.t * 5, .28), it.h * 1.15, c.f), 1);
          }
          if (it.frontGroup && it.backGroup) {
            fwdVec.set(0, 0, 1).applyEuler(it.root.rotation);
            toCamVec.subVectors(cam.position, it.root.position).normalize();
            const dot = fwdVec.dot(toCamVec);
            it.backGroup.visible = dot <= 0.35;
            it.frontGroup.visible = dot >= -0.35;
          }
        }
        if (movedModel) { shadowDirty = true; }
        else if (shadowDirty) { shadowDirty = false; refreshShadow(); }

        if (goal) {
          cam.position.lerp(goal.pos, .18);
          ctl.target.lerp(goal.tg, .18);
          if (cam.position.distanceTo(goal.pos) < .004 && ctl.target.distanceTo(goal.tg) < .004) {
            cam.position.copy(goal.pos);
            ctl.target.copy(goal.tg);
            goal = null;
          } else {
            moving = true;
          }
        }

        prevPos.copy(cam.position);
        prevTg.copy(ctl.target);
        ctl.update();
        if (prevPos.distanceToSquared(cam.position) > 1e-10 || prevTg.distanceToSquared(ctl.target) > 1e-10) {
          moving = true;
        }

        if (ctl.autoRotate) {
          pts.rotation.y += .0006;
          moving = true;
        }

        const t0 = isPerfMode ? performance.now() : 0;
        renderer.render(scene, cam);
        if (isPerfMode && perfEl) {
          const dt = Math.max(0.1, performance.now() - t0);
          const now = performance.now();
          const frameMs = tick.lastT ? (now - tick.lastT) : dt;
          const fps = Math.round(1000 / Math.max(1, frameMs));
          const info = renderer.info.render;
          perfEl.textContent = `FPS: ${fps} (${frameMs.toFixed(1)} ms)\nCalls: ${info.calls} · Tris: ${info.triangles}\nModels: ${items.length} · Q: ${activeQuality} (${userQuality})\nDPR: ${renderer.getPixelRatio().toFixed(2)} · ${gpuName}`;
        }
        if (moving) {
          const now = performance.now();
          if (tick.lastT && (now - tick.lastT) > 28 && activeQuality !== 'low' && activeQuality !== 'mobile') {
            tick.slow = (tick.slow || 0) + 1;
            if (tick.slow >= 20 && userQuality === 'auto') {
              activeQuality = activeQuality === 'high' ? 'medium' : 'low';
              const p = QUALITY_PROFILES[activeQuality];
              renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.dpr));
              renderer.toneMapping = p.tone;
              scene.environment = p.env ? envTex : null;
              pts.visible = p.particles;
              tick.slow = 0;
            }
          } else {
            tick.slow = 0;
          }
          tick.lastT = now;
          rafId = requestAnimationFrame(tick);
        } else {
          tick.lastT = 0;
          tick.slow = 0;
        }
      }
      updateAutoSpin();
      requestRender();

      cv.addEventListener('webglcontextlost', e => {
        e.preventDefault();
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        showStageFallback(sel, 'WebGL context lost — showing 2D scale preview.');
      });
      cv.addEventListener('webglcontextrestored', () => {
        const fb = host.querySelector('.stage-fb');
        if (fb) fb.remove();
        requestRender();
      });

      return {
        setDevices,
        setTheme,
        setQuality: applyQuality,
        dispose() {
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          clearTimeout(idleTimer);
          ro.disconnect();
          window.removeEventListener('resize', onResize);
          window.removeEventListener('orientationchange', onOrient);
          window.visualViewport?.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVis);
          if (group) disposeGroup(group);
          envTex.dispose();
          shadowTex.dispose();
          renderer.dispose();
        },
        preset(v) {
          if (v === 'outline') {
            applyOutline(!outlineMode);
            layout(false);
            requestRender();
            return;
          }
          if (v === 'reset') {
            outlineMode = false;
            applyOutline(false);
            mode = 'front';
            userInteracting = false;
            layout(true);
            requestRender();
            return;
          }
          mode = v;
          if (v !== 'live') { userInteracting = true; scheduleIdleResume(); }
          layout(false);
          requestRender();
        },
        auto(on) { spinEnabled = Boolean(on); updateAutoSpin(); requestRender() }
      };
    }

    async function boot3d() {
      const msg = $('#stagemsg'), skel = $('#stageSkel');
      if (skel) skel.hidden = false;
      try {
        const [THREE, o, r, e, gltfMod, dracoMod, ktxMod] = await Promise.all([
          import('three'),
          import('three/addons/controls/OrbitControls.js'),
          import('three/addons/geometries/RoundedBoxGeometry.js'),
          import('three/addons/environments/RoomEnvironment.js'),
          import('three/addons/loaders/GLTFLoader.js'),
          import('three/addons/loaders/DRACOLoader.js').catch(() => ({})),
          import('three/addons/loaders/KTX2Loader.js').catch(() => ({}))
        ]);
        stage = makeStage(THREE, {
          OrbitControls: o.OrbitControls,
          RoundedBoxGeometry: r.RoundedBoxGeometry,
          RoomEnvironment: e.RoomEnvironment,
          GLTFLoader: gltfMod.GLTFLoader,
          DRACOLoader: dracoMod.DRACOLoader,
          KTX2Loader: ktxMod.KTX2Loader
        });
        stage.auto(cfg.spin); stage.setTheme(cfg.theme);
        stage.setDevices(sel);
        if (skel) skel.hidden = true;
        msg.textContent = sel.length ? '' : 'Add a phone to put it on the stage.';
      } catch (err) {
        console.error(err);
        showStageFallback(sel, 'WebGL unavailable — showing flat scale preview.');
      }
    }

    function observeStageBoot() {
      const host = $('.stage');
      if (!host || !('IntersectionObserver' in window)) { boot3d(); return; }
      let booted = false;
      const io = new IntersectionObserver(entries => {
        if (!booted && entries[0].isIntersecting) {
          booted = true;
          io.disconnect();
          boot3d();
        }
      }, { rootMargin: '250px' });
      io.observe(host);
    }

    /* ============ BOOT ============ */
    const syncViewport = () => {
      const w = window.visualViewport?.width || window.innerWidth;
      document.documentElement.dataset.viewport = w <= 540 ? 'mobile' : w <= 960 ? 'tablet' : 'desktop';
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    window.visualViewport?.addEventListener('resize', syncViewport);
    DEVICES = await loadDevices();
    buildCatalogIndex(DEVICES);
    renderBrandPills();
    const cmpParam = new URLSearchParams(location.search).get('compare');
    const urlIds = cmpParam ? cmpParam.split(',').map(s => s.trim()).filter(Boolean) : [];
    const fromUrl = urlIds.map(id => DEVICES.find(d => d.id === id || d.slug === id)).filter(Boolean).slice(0, 4);
    const savedIds = cfg.remember ? store.get('sel2', null) : null;
    const saved = Array.isArray(savedIds) ? savedIds.map(id => DEVICES.find(d => d.id === id)).filter(Boolean).slice(0, 4) : [];
    sel = fromUrl.length ? fromUrl : (saved.length ? saved : ['iphone-16-pro', 'galaxy-s25-ultra', 'google-pixel-9-pro', 'oneplus-13'].map(id => DEVICES.find(d => d.id === id)).filter(Boolean));
    if (!sel.length && DEVICES.length) sel = [DEVICES[0]];
    diffOnly = cfg.diff;
    sizeViz = mountSizeVisualizer($('#sizeViz'));
    finderApi = mountPhoneFinder($('#finder'), {
      devices: DEVICES,
      getSelected: () => sel,
      onToggleCompare: d => {
        const idx = sel.findIndex(x => x.id === d.id);
        if (idx >= 0) sel.splice(idx, 1);
        else { if (sel.length >= 4) sel.pop(); sel.push(d); }
        update();
        $('#matrix')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    function syncSpinBtn() {
      const btn = $('#autoSpinBtn');
      if (!btn) return;
      const on = Boolean(cfg.spin);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = on ? 'Auto-rotate: On' : 'Auto-rotate: Off';
    }
    const autoSpinBtn = $('#autoSpinBtn');
    if (autoSpinBtn) {
      autoSpinBtn.addEventListener('click', () => {
        cfg.spin = !cfg.spin;
        saveCfg();
        saveUserCloud();
        syncSpinBtn();
        stage && stage.auto(cfg.spin);
      });
    }
    syncSpinBtn();

    update();
    initAuth();
    observeStageBoot();
