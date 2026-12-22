import { FIREBASE_CONFIG } from '../firebase-config.js';
    import { MOCK, sortDevices } from '../mockData.js';

    const $ = s => document.querySelector(s);
    const $$ = s => [...document.querySelectorAll(s)];
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeHex = (c, fb = '#6366f1') => typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.trim()) ? c.trim() : fb;
    const safeUrl = u => {
      if (typeof u !== 'string') return '';
      const s = u.trim();
      if (/^\.\//.test(s)) return s;
      try { const x = new URL(s); return x.protocol === 'https:' ? x.toString() : ''; } catch { return ''; }
    };
    const fmtInr = v => { if (v == null || v === '') return '—'; const n = Number(v); return Number.isFinite(n) && n > 0 ? '₹' + n.toLocaleString('en-IN') : '—' };
    const store = { get(k, d) { try { const v = localStorage.getItem('sd_' + k); return v == null ? d : JSON.parse(v) } catch { return d } }, set(k, v) { try { localStorage.setItem('sd_' + k, JSON.stringify(v)) } catch { } } };

    /* ============ FIREBASE ADMIN AUTH GATE (NO LOCAL PASSWORDS) ============ */
    let adminUser = null, adminName = 'Admin', booted = false;
    let authFails = 0, authCooldown = 0;

    function isUnlocked() { return Boolean(adminUser); }

    function getFirstName(full) {
      const s = String(full || 'Admin').trim();
      const base = s.includes('@') ? s.split('@')[0].split(/[._-]/)[0] : s.split(/\s+/)[0];
      return base ? base.charAt(0).toUpperCase() + base.slice(1) : 'Admin';
    }

    function timeGreeting() {
      const h = new Date().getHours();
      if (h >= 5 && h < 12) return 'Good morning';
      if (h >= 12 && h < 17) return 'Good afternoon';
      if (h >= 17 && h < 21) return 'Good evening';
      return 'Good night';
    }

    function unlockShell(u) {
      adminUser = u;
      adminName = u.displayName || u.email || 'Admin';
      const first = getFirstName(adminName);
      $('#authGate').classList.add('out');
      $('#adminShell').hidden = false;
      $('#adminWho').textContent = first;
      $('#sideAvatar').textContent = (first[0] || 'A').toUpperCase();
      updateHeaderTitle();
      if (!booted) { booted = true; loadData(); }
    }

    function lockShell(msg = '') {
      adminUser = null;
      $('#adminShell').hidden = true;
      $('#authGate').classList.remove('out');
      $('#loginPass').value = '';
      $('#gateErr').textContent = msg;
    }

    function gateFail(msg) {
      authFails++;
      if (authFails >= 3) { authCooldown = Date.now() + 8000; authFails = 0; }
      $('#gateErr').textContent = msg;
      const card = $('#authGate .gate-card');
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    }

    $('#pwToggle').onclick = () => { const pw = $('#loginPass'); const s = pw.type === 'password'; pw.type = s ? 'text' : 'password'; $('#pwToggle').textContent = s ? 'Hide' : 'Show'; };
    $('#lockBtn').onclick = e => {
      e.stopPropagation();
      const m = $('#lockMenu');
      const open = m.hidden;
      m.hidden = !open;
      $('#lockBtn').setAttribute('aria-expanded', String(open));
    };
    $('#lockScreenAct').onclick = () => { $('#lockMenu').hidden = true; lockShell('Screen locked. Sign back in to continue.'); };
    $('#signOutAct').onclick = () => { $('#lockMenu').hidden = true; if (auth && A) A.signOut(auth); else lockShell(); };
    document.addEventListener('click', e => {
      if (!e.target.closest('.lock-wrap')) {
        const m = $('#lockMenu');
        if (m && !m.hidden) { m.hidden = true; $('#lockBtn').setAttribute('aria-expanded', 'false'); }
      }
    });
    $('#signOutSettingsBtn').onclick = () => { if (auth && A) A.signOut(auth); else lockShell(); };

    /* ============ THEMES & SIDEBAR ============ */
    const THEMES = [
      { id: 'dark', name: 'Dark', a: '#4f46e5', b: '#22d3ee' },
      { id: 'paper', name: 'Paper', a: '#6366f1', b: '#0e7490' },
      { id: 'aurora', name: 'Aurora', a: '#0ea5e9', b: '#34d399' }
    ];
    let cfg = { theme: 'dark', diff: false, remember: true, spin: true, ...store.get('cfg', {}) };
    const applyTheme = id => { cfg.theme = THEMES.some(t => t.id === id) ? id : 'dark'; store.set('cfg', cfg); document.documentElement.dataset.theme = cfg.theme; renderThemes(); studio?.setTheme(cfg.theme); };
    function renderThemes() { $('#adminThemes').innerHTML = THEMES.map(t => `<button class="theme" data-theme-pick="${t.id}" aria-pressed="${cfg.theme === t.id}"><i style="background:linear-gradient(135deg,${t.a},${t.b})"></i>${esc(t.name)}</button>`).join(''); }
    renderThemes();
    $$('[data-adm-cfg]').forEach(el => { el.checked = Boolean(cfg[el.dataset.admCfg]); el.addEventListener('change', () => { cfg[el.dataset.admCfg] = el.checked; store.set('cfg', cfg); }); });
    document.addEventListener('click', e => { const th = e.target.closest('[data-theme-pick]'); if (th) applyTheme(th.dataset.themePick); });

    let activeTab = 'home';
    const TAB_META = {
      home: () => [`${timeGreeting()}, ${getFirstName(adminName)}`, `${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} · ${DEVICES.length.toLocaleString()} phones indexed`],
      catalog: () => ['Products', `${DEVICES.length.toLocaleString()} phones · specs, 3D cutout & camera layouts`],
      analytics: () => ['Analytics', 'Brand share and 3D specification completeness'],
      studio: () => ['3D Studio', 'Interactive 3D phone workbench'],
      prices: () => ['Price Audit', 'Indian (₹) vs Global Variant coverage by brand'],
      media: () => ['Media & 3D Assets', 'Images, mm dimensions, cutouts & GLB readiness'],
      pending: () => ['Pending Devices', 'Devices awaiting approval from daily official sync'],
      indian: () => ['Indian Variant Manager', 'Manage official Indian launches and INR (₹) pricing'],
      global: () => ['Global Variant Manager', 'Manage global / non-India variants and USD ($) pricing'],
      firebase: () => ['Firebase Sync', 'Firestore connection health and chunked batch seeder'],
      workflows: () => ['Integrations', 'GitHub Actions automation & Gemini catalog sync'],
      settings: () => ['Settings', 'Admin access, preferences & aurora themes']
    };
    function updateHeaderTitle() {
      const [t, s] = (TAB_META[activeTab] || TAB_META.home)();
      $('#pageTitle').textContent = t; $('#pageSub').textContent = s;
    }
    function switchTab(id) {
      activeTab = id;
      $$('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === id)));
      $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + id));
      $('#sidebar').classList.remove('open');
      updateHeaderTitle();
      if (id === 'studio') bootStudio();
    }
    $('#sidebar').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) switchTab(b.dataset.tab); });
    $('#mobMenuBtn').onclick = () => $('#sidebar').classList.toggle('open');
    $('#viewAllProds').onclick = () => switchTab('catalog');
    $('#sideSearch').addEventListener('input', e => {
      if (activeTab !== 'catalog') switchTab('catalog');
      $('#catSearch').value = e.target.value; renderCatalog();
    });

    /* ============ DATA & FIREBASE ============ */
    const FB_BASE = 'https://www.gstatic.com/firebasejs/10.12.2/';
    let DEVICES = [], PENDING = [], dataSource = 'mock', chartMode = 'years';
    let db = null, FS = null, auth = null, A = null, user = null;

    async function loadData() {
      try {
        const r = await fetch('./devices.json', { cache: 'no-store' });
        if (r.ok) { const j = await r.json(); if (Array.isArray(j) && j.length) { DEVICES = sortDevices(j.filter(d => !d.category || d.category === 'phone')); dataSource = 'devices.json'; } }
      } catch { }
      if (!DEVICES.length) { DEVICES = sortDevices(MOCK.filter(d => !d.category || d.category === 'phone')); dataSource = 'mockData.js'; }
      $('#srcBadge').textContent = `${DEVICES.length.toLocaleString()} · ${dataSource}`;
      $('#todayDate').textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
      updateHeaderTitle();
      renderHome();
      renderAnalytics();
      populateCatalogFilters();
      renderVariantManagers();
      renderAuditTabs();
      renderShowcase();
      renderCatalog();
      populateStudioSelect();
      if (DEVICES.length) loadEditor(DEVICES.find(d => d.id === 'iphone-17-pro') || DEVICES[0]);
    }

    async function initFirebase() {
      if (!FIREBASE_CONFIG) { $('#authBtn').hidden = true; $('#gateErr').textContent = 'Firebase is not configured in firebase-config.js.'; return; }
      try {
        const { initializeApp, getApps, getApp } = await import(FB_BASE + 'firebase-app.js');
        FS = await import(FB_BASE + 'firebase-firestore.js');
        A = await import(FB_BASE + 'firebase-auth.js');
        const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
        db = FS.getFirestore(app); auth = A.getAuth(app);

        $('#gateGoogleBtn').onclick = () => {
          if (Date.now() < authCooldown) return gateFail('Too many attempts. Wait a few seconds.');
          $('#gateErr').textContent = '';
          A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(e => {
            if (e?.code !== 'auth/popup-closed-by-user') gateFail(e?.code || 'Sign-in failed.');
          });
        };
        $('#gateForm').addEventListener('submit', async e => {
          e.preventDefault();
          if (Date.now() < authCooldown) return gateFail('Too many attempts. Wait a few seconds.');
          const em = $('#loginEmail').value.trim(), pw = $('#loginPass').value;
          if (!em || pw.length < 6) return gateFail('Enter a valid email and password.');
          try {
            await A.signInWithEmailAndPassword(auth, em, pw);
            authFails = 0;
          } catch (err) {
            gateFail(err?.code === 'auth/invalid-credential' ? 'Invalid email or password.' : (err?.code || 'Sign-in failed.'));
          }
        });

        A.onAuthStateChanged(auth, async u => {
          user = u;
          if (!u) {
            $('#authBtn').textContent = 'Firebase';
            lockShell();
            return;
          }
          try {
            const tok = await u.getIdTokenResult(true);
            if (tok.claims?.admin === true) {
              $('#authBtn').textContent = `FB: ${(u.displayName || u.email || 'Admin').split(' ')[0]}`;
              unlockShell(u);
              loadPending();
              refreshFirestoreCount();
            } else {
              await A.signOut(auth);
              gateFail('Access denied: this account does not have the server-side admin claim.');
            }
          } catch {
            lockShell('Could not verify admin token.');
          }
        });
        $('#authBtn').onclick = () => user ? A.signOut(auth) : A.signInWithPopup(auth, new A.GoogleAuthProvider()).catch(() => {});
      } catch {
        $('#gateErr').textContent = 'Firebase Auth unavailable.';
      }
    }
    async function refreshFirestoreCount() {
      if (!db || !FS) return;
      try {
        const snap = await FS.getDocs(FS.collection(db, 'devices'));
        $('#fbStatus').textContent = `Connected to "${FIREBASE_CONFIG.projectId}" · Firestore: ${snap.size} docs | Local: ${DEVICES.length} phones.`;
      } catch (e) { $('#fbStatus').textContent = `Firestore read check failed: ${e.code || e.message}`; }
    }
    $('#fbRefreshBtn').onclick = refreshFirestoreCount;
    $('#fbSeedBtn').onclick = async () => {
      if (!db || !FS) return;
      const btn = $('#fbSeedBtn'), log = $('#fbLog'); btn.disabled = true;
      log.textContent = `Seeding ${DEVICES.length} phones in chunks of 400…\n`;
      try {
        for (let i = 0; i < DEVICES.length; i += 400) {
          const chunk = DEVICES.slice(i, i + 400), batch = FS.writeBatch(db);
          for (const item of chunk) { const { id, ...payload } = item; batch.set(FS.doc(db, 'devices', id), payload); }
          await batch.commit(); log.textContent += `Committed ${Math.min(i + 400, DEVICES.length)}/${DEVICES.length}\n`;
        }
        log.textContent += 'Done!'; await refreshFirestoreCount();
      } catch (e) { log.textContent += `Failed (${e.code || e.message}). Use GitHub Action "Seed Firestore" for service-account writes.`; }
      finally { btn.disabled = false; }
    };

    /* ============ HOME VISUALIZATIONS ============ */
    function sparkSvg(pts, color) {
      const max = Math.max(...pts, 1), min = Math.min(...pts, 0), span = Math.max(1, max - min);
      const xy = pts.map((v, i) => [i / (pts.length - 1) * 90, 30 - (v - min) / span * 24]);
      const d = xy.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      return `<svg class="spark" viewBox="0 0 92 34"><path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><path d="${d} L 90 34 L 0 34 Z" fill="${color}" opacity=".14"/></svg>`;
    }

    function renderHome() {
      const total = DEVICES.length || 1;
      const brands = new Set(DEVICES.map(d => d.brand)).size;
      const withImg = DEVICES.filter(d => d.frontImage || d.visuals?.imageUrl).length;
      const withDims = DEVICES.filter(d => (d.height_mm || d.dimensions?.heightMm) && (d.width_mm || d.dimensions?.widthMm)).length;
      const with3d = DEVICES.filter(d => d.displayCutout && d.cameraLayout).length;
      const pctImg = Math.round(withImg / total * 100);
      const pctDim = Math.round(withDims / total * 100);

      const yearCounts = {};
      for (const d of DEVICES) if (d.releaseYear >= 2020 && d.releaseYear <= 2026) yearCounts[d.releaseYear] = (yearCounts[d.releaseYear] || 0) + 1;
      const yKeys = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
      const yVals = yKeys.map(y => yearCounts[y] || 0);

      $('#kpiRow').innerHTML = [
        ['Total phones', DEVICES.length.toLocaleString(), `${brands} brands · Click for split ↗`, '100%', '#8b5cf6', yVals, 'kpiTotalCard'],
        ['Product images', withImg.toLocaleString(), 'Textured faces', `${pctImg}%`, '#22d3ee', [40, 58, 66, 74, 86, 94, 100], ''],
        ['Real dimensions', withDims.toLocaleString(), 'True scale ready', `${pctDim}%`, '#f472b6', [35, 48, 52, 65, 70, 78, pctDim], ''],
        ['3D cutouts', with3d.toLocaleString(), 'iPhone 13–18', 'Live', '#34d399', [4, 6, 8, 12, 16, 22, 26], '']
      ].map(([l, v, s, p, c, sp, id], i) => `<div class="glass kpi anim"${id ? ` id="${id}" role="button" tabindex="0" style="--i:${i};cursor:pointer"` : ` style="--i:${i}"`}>
        <div class="kpi-top"><span>${esc(l)}</span><span class="pill-stat">${esc(p)}</span></div>
        <div class="kpi-mid"><div><b>${v}</b><br><small>${esc(s)}</small></div>${sparkSvg(sp, c)}</div>
      </div>`).join('');

      $('#kpiTotalCard')?.addEventListener('click', openTotalBreakdown);
      $('#kpiTotalCard')?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTotalBreakdown(); } });

      drawWaveChart(chartMode);

      // Donut
      const r = 46, circ = 2 * Math.PI * r, off = circ * (1 - pctDim / 100);
      $('#readyDonut').innerHTML = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="11"/>
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="url(#dg)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off}" transform="rotate(-90 60 60)"/>
        <defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>
        <text x="60" y="59" text-anchor="middle" fill="#fff" font-family="Sora" font-size="22" font-weight="700">${pctDim}%</text>
        <text x="60" y="74" text-anchor="middle" fill="#949ab2" font-size="9.5">3D scale</text>`;
      $('#readyStats').innerHTML = [
        ['Phones', DEVICES.length.toLocaleString()], ['Brands', brands], ['Images', withImg.toLocaleString()], ['3D Ready', with3d]
      ].map(([k, v]) => `<div class="donut-row"><span>● ${k}</span><b>${v}</b></div>`).join('');

      const maxY = Math.max(...yVals, 1);
      $('#miniYearBars').innerHTML = yVals.map((v, i) => `<i title="${yKeys[i]}: ${v}" style="height:${Math.max(12, Math.round(v / maxY * 100))}%"></i>`).join('');

      // Featured flagships
      const featIds = ['iphone-17-pro', 'iphone-16-pro', 'galaxy-s25-ultra', 'google-pixel-9-pro', 'oneplus-13'];
      const feat = featIds.map(id => DEVICES.find(d => d.id === id)).filter(Boolean);
      $('#featuredList').innerHTML = feat.map(d => {
        const img = safeUrl(d.frontImage || d.visuals?.imageUrl);
        return `<div class="rec-row" data-jump-3d="${esc(d.id)}">
          ${img ? `<img class="rec-img" src="${esc(img)}" alt="" referrerpolicy="no-referrer">` : `<div class="rec-img"></div>`}
          <div style="min-width:0"><b>${esc(d.brand)} ${esc(d.name)}</b><small>${esc(d.releaseYear || '')} · ${esc(d.height_mm || d.dimensions?.heightMm || '—')} mm</small></div>
          <b>${esc(fmtInr(d.priceInr))}</b>
          <span class="tag ${d.displayCutout ? 'ok' : 'cy'}">${d.displayCutout ? '3D Ready' : 'Textured'}</span>
        </div>`;
      }).join('');

      // Brand share bars
      const counts = {}; for (const d of DEVICES) counts[d.brand] = (counts[d.brand] || 0) + 1;
      const top5 = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
      const bColors = ['#8b5cf6', '#38bdf8', '#ec4899', '#fbbf24', '#34d399'];
      $('#brandShareBars').innerHTML = top5.map(([b, c], i) => {
        const pct = Math.round(c / total * 100);
        return `<div class="bar-item"><div class="bar-top"><span>${esc(b)}</span><b>${pct}%</b></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct * 4)}%;background:${bColors[i]}"></div></div></div>`;
      }).join('');

      // AI Sync card
      $('#aiTotal').textContent = DEVICES.length.toLocaleString();
      $('#aiBrands').textContent = brands;
      $('#ai3d').textContent = with3d;
      $('#aiImgPct').textContent = pctImg + '%';
      $('#aiStack').innerHTML = `<i style="flex:${pctImg};background:#8b5cf6"></i><i style="flex:${pctDim};background:#22d3ee"></i><i style="flex:18;background:#ec4899"></i><i style="flex:8;background:#34d399"></i>`;
      $('#aiLegend').innerHTML = `<div><span><i style="background:#8b5cf6"></i>Images</span><b>${pctImg}%</b></div><div><span><i style="background:#22d3ee"></i>Dimensions</span><b>${pctDim}%</b></div><div><span><i style="background:#ec4899"></i>Cutouts</span><b>${with3d}</b></div><div><span><i style="background:#34d399"></i>GLB</span><b>0</b></div>`;
    }

    function openTotalBreakdown() {
      const indian = DEVICES.filter(d => Number(d.priceInr) > 0 && !d.variantTag);
      const global = DEVICES.filter(d => d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0);
      const unpriced = DEVICES.filter(d => (!d.priceInr || d.priceInr <= 0) && (!d.priceUsd || d.priceUsd <= 0));
      const years = [...new Set(DEVICES.map(d => d.releaseYear).filter(Boolean))].sort((a, b) => b - a);

      $('#hbTitle').textContent = `Total Phones (${DEVICES.length.toLocaleString()})`;
      $('#hbSub').textContent = 'Separate Indian vs Global launch breakdown';
      $('#hbBody').innerHTML = `
        <div class="kpi-row" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:16px">
          <div class="glass kpi"><div class="kpi-top">Indian Variant (₹)</div><b>${indian.length.toLocaleString()}</b><button class="btn" type="button" data-hb-tab="indian" style="margin-top:6px;padding:4px 9px;font-size:11.5px">Open Manager →</button></div>
          <div class="glass kpi"><div class="kpi-top">Global Variant ($)</div><b>${global.length.toLocaleString()}</b><button class="btn" type="button" data-hb-tab="global" style="margin-top:6px;padding:4px 9px;font-size:11.5px">Open Manager →</button></div>
          <div class="glass kpi"><div class="kpi-top">Unpriced</div><b>${unpriced.length.toLocaleString()}</b><span class="mu" style="font-size:11.5px">Awaiting INR/USD</span></div>
        </div>
        <div class="tbl-wrap"><table>
          <thead><tr><th>Release Year</th><th>Total</th><th>Indian (₹)</th><th>Global ($)</th><th>Unpriced</th></tr></thead>
          <tbody>${years.map(y => {
            const list = DEVICES.filter(d => d.releaseYear === y);
            const iCnt = list.filter(d => Number(d.priceInr) > 0 && !d.variantTag).length;
            const gCnt = list.filter(d => d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0).length;
            const uCnt = list.length - iCnt - gCnt;
            return `<tr><td><b>${y}</b></td><td>${list.length}</td><td style="color:var(--ok)">${iCnt}</td><td style="color:var(--cy)">${gCnt}</td><td class="mu">${uCnt}</td></tr>`;
          }).join('')}</tbody>
        </table></div>`;
      $('#homeBreakDlg').showModal();
    }

    function openBrandBreakdown() {
      const map = new Map();
      for (const d of DEVICES) {
        const b = d.brand || 'Other';
        if (!map.has(b)) map.set(b, { brand: b, total: 0, indian: 0, global: 0, unpriced: 0 });
        const row = map.get(b);
        row.total++;
        if (Number(d.priceInr) > 0 && !d.variantTag) row.indian++;
        else if (d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0) row.global++;
        else row.unpriced++;
      }
      const list = [...map.values()].sort((a, b) => b.total - a.total);
      $('#hbTitle').textContent = `All Brands (${list.length})`;
      $('#hbSub').textContent = 'Indian vs Global variant counts per brand';
      $('#hbBody').innerHTML = `<div class="tbl-wrap"><table>
        <thead><tr><th>Brand</th><th>Total</th><th>Indian (₹)</th><th>Global ($)</th><th>Unpriced</th><th>Open</th></tr></thead>
        <tbody>${list.map(r => `<tr>
          <td><b>${esc(r.brand)}</b></td>
          <td>${r.total}</td>
          <td style="color:var(--ok)">${r.indian}</td>
          <td style="color:var(--cy)">${r.global}</td>
          <td class="mu">${r.unpriced}</td>
          <td style="white-space:nowrap">
            <button class="btn" type="button" data-hb-brand="${esc(r.brand)}" data-hb-target="indian" style="padding:3px 8px;font-size:11px">INR</button>
            <button class="btn" type="button" data-hb-brand="${esc(r.brand)}" data-hb-target="global" style="padding:3px 8px;font-size:11px">Global</button>
          </td>
        </tr>`).join('')}</tbody>
      </table></div>`;
      $('#homeBreakDlg').showModal();
    }

    $('#brandCard')?.addEventListener('click', openBrandBreakdown);
    $('#brandCard')?.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBrandBreakdown(); } });
    $('#hbBody')?.addEventListener('click', e => {
      const tBtn = e.target.closest('[data-hb-tab]');
      const bBtn = e.target.closest('[data-hb-brand]');
      if (tBtn) {
        $('#homeBreakDlg').close();
        switchTab(tBtn.dataset.hbTab);
      } else if (bBtn) {
        const target = bBtn.dataset.hbTarget;
        const brand = bBtn.dataset.hbBrand;
        $('#homeBreakDlg').close();
        switchTab(target);
        if (target === 'indian' && $('#indBrand')) { $('#indBrand').value = brand; renderIndianTable(); }
        if (target === 'global' && $('#glbBrand')) { $('#glbBrand').value = brand; $('#glbFilter').value = 'all'; renderGlobalTable(); }
      }
    });

    function drawWaveChart(mode) {
      const svg = $('#waveChart');
      let labels = [], vals = [];
      if (mode === 'years') {
        labels = [2020, 2021, 2022, 2023, 2024, 2025, 2026];
        vals = labels.map(y => DEVICES.filter(d => d.releaseYear === y).length);
      } else {
        const c = {}; for (const d of DEVICES) c[d.brand] = (c[d.brand] || 0) + 1;
        const top = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 7);
        labels = top.map(x => x[0]); vals = top.map(x => x[1]);
      }
      const max = Math.max(...vals, 1), W = 640, H = 220, pad = 28, step = (W - pad * 2) / Math.max(1, vals.length - 1);
      const pts = vals.map((v, i) => [pad + i * step, H - 34 - (v / max) * (H - 68)]);
      let d = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const cx = (pts[i - 1][0] + pts[i][0]) / 2;
        d += ` C ${cx} ${pts[i - 1][1]}, ${cx} ${pts[i][1]}, ${pts[i][0]} ${pts[i][1]}`;
      }
      const area = `${d} L ${pts.at(-1)[0]} ${H - 30} L ${pts[0][0]} ${H - 30} Z`;
      const peakI = vals.indexOf(max), peak = pts[peakI];
      svg.innerHTML = `<defs>
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".42"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#818cf8"/><stop offset=".5" stop-color="#22d3ee"/><stop offset="1" stop-color="#c084fc"/></linearGradient>
        </defs>
        <path d="${area}" fill="url(#wg)"/>
        <path d="${d}" fill="none" stroke="url(#wl)" stroke-width="3" stroke-linecap="round"/>
        ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i === peakI ? 5 : 3}" fill="#fff" opacity="${i === peakI ? 1 : .6}"/>
          <text x="${p[0]}" y="${H - 10}" text-anchor="middle" fill="#949ab2" font-size="11">${esc(labels[i])}</text>`).join('')}
        <g transform="translate(${Math.min(W - 92, Math.max(10, peak[0] - 42))}, ${Math.max(4, peak[1] - 32)})">
          <rect width="84" height="22" rx="7" fill="rgba(15,18,38,.92)" stroke="rgba(255,255,255,.18)"/>
          <text x="42" y="15" text-anchor="middle" fill="#f1f3fb" font-size="10.5" font-weight="600">${labels[peakI]}: ${max}</text>
        </g>`;
    }
    $('#chartSeg').addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      chartMode = b.dataset.c;
      $$('#chartSeg button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      drawWaveChart(chartMode);
    });
    document.addEventListener('click', e => {
      const j = e.target.closest('[data-jump-3d]'); if (!j) return;
      const d = DEVICES.find(x => x.id === j.dataset.jump3d);
      if (d) { loadEditor(d); $('#studioModel').value = d.id; switchTab('studio'); }
    });

    /* ============ ANALYTICS ============ */
    function renderAnalytics() {
      const total = DEVICES.length || 1;
      const counts = {}; for (const d of DEVICES) counts[d.brand] = (counts[d.brand] || 0) + 1;
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 12);
      const maxB = top[0]?.[1] || 1;
      $('#allBrandBars').innerHTML = top.map(([b, c]) => `<div class="bar-item"><div class="bar-top"><span>${esc(b)}</span><b>${c}</b></div><div class="bar-track"><div class="bar-fill" style="width:${Math.round(c / maxB * 100)}%;background:linear-gradient(90deg,#6366f1,#22d3ee)"></div></div></div>`).join('');

      const withDims = DEVICES.filter(d => (d.height_mm || d.dimensions?.heightMm) && (d.width_mm || d.dimensions?.widthMm)).length;
      const withImg = DEVICES.filter(d => d.frontImage || d.visuals?.imageUrl).length;
      const withPrice = DEVICES.filter(d => d.priceInr > 0).length;
      const with3d = DEVICES.filter(d => d.displayCutout && d.cameraLayout).length;
      $('#coverageBars').innerHTML = [['Front Image', withImg, '#22d3ee'], ['Price (INR)', withPrice, '#34d399'], ['Dimensions (mm)', withDims, '#8b5cf6'], ['3D Cutout + Cam', with3d, '#e879f9']]
        .map(([l, c, col]) => `<div class="bar-item"><div class="bar-top"><span>${l}</span><b>${c} / ${total}</b></div><div class="bar-track"><div class="bar-fill" style="width:${Math.round(c / total * 100)}%;background:${col}"></div></div></div>`).join('');
    }

    /* ============ PRODUCTS SHOWCASE & EDITOR ============ */
    let editingDev = null;
    function renderShowcase() {
      const ids = ['iphone-17-pro', 'iphone-16-pro', 'iphone-14-pro', 'iphone-13-mini'];
      const picks = ids.map(id => DEVICES.find(d => d.id === id)).filter(Boolean);
      $('#showcaseGrid').innerHTML = picks.map((d, i) => {
        const img = safeUrl(d.frontImage || d.visuals?.imageUrl);
        return `<div class="glass prod-card anim" style="--i:${i}" data-jump-3d="${esc(d.id)}">
          <div class="prod-media"><span class="prod-badge">${esc(d.displayCutout || '3D')}</span>${img ? `<img src="${esc(img)}" alt="${esc(d.name)}" referrerpolicy="no-referrer">` : ''}</div>
          <div class="prod-row"><b>${esc(d.name)}</b><span>${esc(fmtInr(d.priceInr))}</span></div>
          <small class="mu">${esc(d.height_mm || '—')}×${esc(d.width_mm || '—')}×${esc(d.thickness_mm || '—')} mm · ${esc(d.cameraLayout || 'auto')}</small>
        </div>`;
      }).join('');
    }
    function populateCatalogFilters() {
      const brands = [...new Set(DEVICES.map(d => d.brand))].sort((a, b) => a.localeCompare(b));
      $('#catBrand').innerHTML = '<option value="all">All Brands</option>' + brands.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('');
    }
    function renderCatalog() {
      const q = $('#catSearch').value.trim().toLowerCase(), br = $('#catBrand').value, fl = $('#catFilter').value;
      const list = DEVICES.filter(d => {
        if (br !== 'all' && d.brand !== br) return false;
        if (fl === '3d-ready' && !(d.displayCutout && d.cameraLayout)) return false;
        if (fl === 'missing-3d' && (d.displayCutout && d.cameraLayout)) return false;
        if (fl === 'has-glb' && !d.modelUrl) return false;
        if (q && !`${d.brand} ${d.name} ${d.id}`.toLowerCase().includes(q)) return false;
        return true;
      });
      $('#catCount').textContent = `${list.length} phones`;
      $('#catBody').innerHTML = list.slice(0, 120).map(d => {
        const img = safeUrl(d.frontImage || d.visuals?.imageUrl);
        return `<tr class="dev-row ${editingDev?.id === d.id ? 'sel' : ''}" data-pick-id="${esc(d.id)}">
          <td>${img ? `<img class="thumb" src="${esc(img)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}<b>${esc(d.brand)} ${esc(d.name)}</b></td>
          <td>${esc(d.releaseYear || '—')}</td><td>${esc(fmtInr(d.priceInr))}</td>
          <td>${esc(d.height_mm ?? d.dimensions?.heightMm ?? '—')}×${esc(d.width_mm ?? d.dimensions?.widthMm ?? '—')}×${esc(d.thickness_mm ?? d.dimensions?.thicknessMm ?? '—')}</td>
          <td>${esc(d.displayCutout || 'auto')} / ${esc(d.cameraLayout || 'auto')}</td>
        </tr>`;
      }).join('');
    }
    $('#catSearch').addEventListener('input', renderCatalog);
    $('#catBrand').addEventListener('change', renderCatalog);
    $('#catFilter').addEventListener('change', renderCatalog);
    $('#catBody').addEventListener('click', e => { const tr = e.target.closest('[data-pick-id]'); if (!tr) return; const d = DEVICES.find(x => x.id === tr.dataset.pickId); if (d) { loadEditor(d); renderCatalog(); } });

    function loadEditor(d) {
      editingDev = d;
      $('#edId').value = d.id; $('#edPrice').value = d.priceInr ?? '';
      $('#edH').value = d.height_mm ?? d.dimensions?.heightMm ?? ''; $('#edW').value = d.width_mm ?? d.dimensions?.widthMm ?? ''; $('#edT').value = d.thickness_mm ?? d.dimensions?.thicknessMm ?? '';
      $('#edFrame').value = d.frameColor || d.visuals?.frameColor || ''; $('#edBack').value = d.visuals?.backColor || '';
      $('#edLenses').value = String(d.visuals?.lenses || 2); $('#edCutout').value = d.displayCutout || ''; $('#edCam').value = d.cameraLayout || '';
      $('#edFront').value = d.frontImage || d.visuals?.imageUrl || ''; $('#edBackImg').value = d.backImage || ''; $('#edGlb').value = d.modelUrl || '';
      $('#editHint').textContent = `Editing ${d.brand} ${d.name}`; $('#editJsonPreview').textContent = JSON.stringify(d, null, 2);
    }
    function applyEditor() {
      if (!editingDev) return;
      const n = v => { const x = Number(v); return v !== '' && Number.isFinite(x) ? x : null; };
      editingDev.priceInr = n($('#edPrice').value); editingDev.height_mm = n($('#edH').value); editingDev.width_mm = n($('#edW').value); editingDev.thickness_mm = n($('#edT').value);
      editingDev.dimensions = { ...editingDev.dimensions, heightMm: editingDev.height_mm, widthMm: editingDev.width_mm, thicknessMm: editingDev.thickness_mm };
      editingDev.frameColor = $('#edFrame').value.trim() || '#8e939c'; editingDev.displayCutout = $('#edCutout').value || null; editingDev.cameraLayout = $('#edCam').value || null;
      editingDev.frontImage = $('#edFront').value.trim() || null; editingDev.backImage = $('#edBackImg').value.trim() || null; editingDev.modelUrl = $('#edGlb').value.trim() || null;
      editingDev.visuals = { ...editingDev.visuals, frameColor: editingDev.frameColor, backColor: $('#edBack').value.trim() || editingDev.visuals?.backColor || '#2b2e38', lenses: Number($('#edLenses').value) || 2, imageUrl: editingDev.frontImage };
      $('#editJsonPreview').textContent = JSON.stringify(editingDev, null, 2);
      renderCatalog(); studio?.setDevice(editingDev);
    }
    $('#applyEditBtn').onclick = () => { applyEditor(); switchTab('studio'); };
    $('#openInStudioBtn').onclick = () => { applyEditor(); switchTab('studio'); };
    $('#copyJsonBtn').onclick = async () => { if (!editingDev) return; await navigator.clipboard.writeText(JSON.stringify(editingDev, null, 2)); $('#copyJsonBtn').textContent = 'Copied!'; setTimeout(() => { $('#copyJsonBtn').textContent = 'Copy JSON'; }, 1200); };
    const downloadDevicesJson = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(DEVICES, null, 2) + '\n'], { type: 'application/json' }));
      a.download = 'devices.json'; a.click(); URL.revokeObjectURL(a.href);
    };
    $('#exportTopBtn').onclick = downloadDevicesJson;

    /* ============ INDIAN & GLOBAL VARIANT MANAGERS ============ */
    async function saveVariantDoc(d) {
      d.updatedAt = new Date().toISOString();
      if (db && FS && user) {
        try {
          await FS.setDoc(FS.doc(db, 'devices', d.id), {
            priceInr: d.priceInr ?? null,
            priceUsd: d.priceUsd ?? null,
            variantTag: d.variantTag ?? null,
            updatedAt: d.updatedAt
          }, { merge: true });
        } catch (e) { console.warn('Firestore save failed', e); }
      }
    }

    function renderVariantManagers() {
      const brands = [...new Set(DEVICES.map(d => d.brand))].sort();
      const fillBrand = sel => {
        if (!sel) return;
        const cur = sel.value || 'all';
        sel.innerHTML = '<option value="all">All Brands</option>' + brands.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('');
        sel.value = cur;
      };
      fillBrand($('#indBrand'));
      fillBrand($('#glbBrand'));

      const indianList = DEVICES.filter(d => Number(d.priceInr) > 0 && !d.variantTag);
      const missingBoth = DEVICES.filter(d => (!d.priceInr || d.priceInr <= 0) && (!d.priceUsd || d.priceUsd <= 0));
      const globalList = DEVICES.filter(d => d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0);
      $('#indBadge').textContent = String(indianList.length);
      $('#glbBadge').textContent = String(globalList.length);

      const avgInr = indianList.length ? Math.round(indianList.reduce((a, d) => a + Number(d.priceInr), 0) / indianList.length) : 0;
      const avgUsd = globalList.length ? Math.round(globalList.reduce((a, d) => a + (Number(d.priceUsd) || 0), 0) / globalList.length) : 0;

      $('#indKpis').innerHTML = [
        ['Indian Priced', indianList.length.toLocaleString(), 'Verified ₹ launch'],
        ['Missing Price', missingBoth.length.toLocaleString(), 'Needs INR or USD'],
        ['Average Launch', avgInr ? fmtInr(avgInr) : '—', 'Across Indian catalog']
      ].map(([t, v, s], i) => `<div class="glass kpi anim" style="--i:${i}"><div class="kpi-top">${t}</div><b>${v}</b><span class="mu" style="font-size:11.5px">${s}</span></div>`).join('');

      $('#glbKpis').innerHTML = [
        ['Global Variants', globalList.length.toLocaleString(), 'Tagged USD models'],
        ['Unpriced Candidates', missingBoth.length.toLocaleString(), 'Awaiting USD / INR'],
        ['Average Global', avgUsd ? '$' + avgUsd.toLocaleString('en-US') : '—', 'Launch USD']
      ].map(([t, v, s], i) => `<div class="glass kpi anim" style="--i:${i}"><div class="kpi-top">${t}</div><b>${v}</b><span class="mu" style="font-size:11.5px">${s}</span></div>`).join('');

      renderIndianTable();
      renderGlobalTable();
    }

    function renderAuditTabs() {
      const ind = DEVICES.filter(d => Number(d.priceInr) > 0 && !d.variantTag).length;
      const glb = DEVICES.filter(d => d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0).length;
      const unp = DEVICES.length - ind - glb;
      if ($('#priceAuditKpis')) {
        $('#priceAuditKpis').innerHTML = [
          ['Indian Priced (₹)', ind.toLocaleString(), 'India retail launch'],
          ['Global Variants', glb.toLocaleString(), 'Non-India / USD models'],
          ['Unpriced', unp.toLocaleString(), 'Needs verification']
        ].map(([t, v, s], i) => `<div class="glass kpi anim" style="--i:${i}"><div class="kpi-top">${t}</div><b>${v}</b><span class="mu" style="font-size:11.5px">${s}</span></div>`).join('');
      }
      const brands = [...new Set(DEVICES.map(d => d.brand))].sort();
      if ($('#priceAuditBody')) {
        $('#priceAuditBody').innerHTML = brands.map(b => {
          const list = DEVICES.filter(d => d.brand === b);
          const iC = list.filter(d => Number(d.priceInr) > 0 && !d.variantTag).length;
          const gC = list.filter(d => d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0).length;
          const uC = list.length - iC - gC;
          return `<tr><td><b>${esc(b)}</b></td><td>${list.length}</td><td style="color:var(--ok)">${iC}</td><td style="color:var(--cy)">${gC}</td><td class="mu">${uC}</td><td><button class="btn" type="button" data-pa-brand="${esc(b)}" data-pa-t="indian" style="padding:3px 8px;font-size:11px">INR</button> <button class="btn" type="button" data-pa-brand="${esc(b)}" data-pa-t="global" style="padding:3px 8px;font-size:11px">Global</button></td></tr>`;
        }).join('');
      }
      const imgs = DEVICES.filter(d => d.frontImage || d.visuals?.imageUrl).length;
      const dims = DEVICES.filter(d => (d.height_mm || d.dimensions?.heightMm) && (d.width_mm || d.dimensions?.widthMm)).length;
      const cuts = DEVICES.filter(d => d.displayCutout && d.cameraLayout).length;
      const glbs = DEVICES.filter(d => d.modelUrl).length;
      if ($('#mediaKpis')) {
        $('#mediaKpis').innerHTML = [
          ['Product Images', imgs.toLocaleString(), `${Math.round(imgs / Math.max(1, DEVICES.length) * 100)}% coverage`],
          ['Real mm Dims', dims.toLocaleString(), `${Math.round(dims / Math.max(1, DEVICES.length) * 100)}% scale ready`],
          ['Cutout + Cam', cuts.toLocaleString(), 'Parametric 3D'],
          ['GLB Meshes', glbs.toLocaleString(), 'External .glb']
        ].map(([t, v, s], i) => `<div class="glass kpi anim" style="--i:${i}"><div class="kpi-top">${t}</div><b>${v}</b><span class="mu" style="font-size:11.5px">${s}</span></div>`).join('');
      }
      if ($('#mediaBody')) {
        $('#mediaBody').innerHTML = brands.map(b => {
          const list = DEVICES.filter(d => d.brand === b);
          const im = list.filter(d => d.frontImage || d.visuals?.imageUrl).length;
          const dm = list.filter(d => (d.height_mm || d.dimensions?.heightMm) && (d.width_mm || d.dimensions?.widthMm)).length;
          const ct = list.filter(d => d.displayCutout && d.cameraLayout).length;
          const gl = list.filter(d => d.modelUrl).length;
          return `<tr><td><b>${esc(b)}</b></td><td>${list.length}</td><td>${im}</td><td>${dm}</td><td>${ct}</td><td>${gl}</td></tr>`;
        }).join('');
      }
    }
    $('#priceAuditBody')?.addEventListener('click', e => {
      const b = e.target.closest('[data-pa-brand]'); if (!b) return;
      const t = b.dataset.paT, br = b.dataset.paBrand;
      switchTab(t);
      if (t === 'indian' && $('#indBrand')) { $('#indBrand').value = br; renderIndianTable(); }
      if (t === 'global' && $('#glbBrand')) { $('#glbBrand').value = br; $('#glbFilter').value = 'all'; renderGlobalTable(); }
    });

    function renderIndianTable() {
      const q = ($('#indSearch')?.value || '').trim().toLowerCase();
      const b = $('#indBrand')?.value || 'all';
      const f = $('#indFilter')?.value || 'priced';
      const rows = DEVICES.filter(d => {
        if (b !== 'all' && d.brand !== b) return false;
        if (f === 'priced' && !(Number(d.priceInr) > 0 && !d.variantTag)) return false;
        if (f === 'missing' && (Number(d.priceInr) > 0 || Number(d.priceUsd) > 0)) return false;
        if (f === 'all' && d.variantTag === 'Global Variant') return false;
        return !q || `${d.brand} ${d.name} ${d.id}`.toLowerCase().includes(q);
      });
      $('#indCount').textContent = `Showing ${Math.min(80, rows.length)} of ${rows.length.toLocaleString()} Indian / non-global phones`;
      $('#indBody').innerHTML = rows.slice(0, 80).map(d => `
        <tr data-ind-id="${esc(d.id)}">
          <td><b>${esc(d.brand)} ${esc(d.name)}</b><br><small class="mu">${esc(d.id)}</small></td>
          <td>${esc(d.releaseYear || '—')}</td>
          <td><input class="fld v-inp" type="number" min="0" step="1" value="${esc(d.priceInr ?? '')}" placeholder="INR ₹" aria-label="India price for ${esc(d.name)}"></td>
          <td style="white-space:nowrap">
            <button class="btn primary" type="button" data-ind-save="${esc(d.id)}" style="padding:5px 10px;font-size:12px">Save</button>
            <button class="btn" type="button" data-ind-toglobal="${esc(d.id)}" style="padding:5px 9px;font-size:12px">→ Global</button>
          </td>
        </tr>`).join('');
    }

    function renderGlobalTable() {
      const q = ($('#glbSearch')?.value || '').trim().toLowerCase();
      const b = $('#glbBrand')?.value || 'all';
      const f = $('#glbFilter')?.value || 'all';
      const reg = $('#glbRegion')?.value || 'all';
      const s = $('#glbSort')?.value || 'newest';
      const rows = DEVICES.filter(d => {
        if (b !== 'all' && d.brand !== b) return false;
        const isGlb = d.variantTag === 'Global Variant' || Number(d.priceUsd) > 0;
        if (!isGlb) return false;
        if (f === 'priced' && !(Number(d.priceUsd) > 0)) return false;
        if (f === 'unpriced' && Number(d.priceUsd) > 0) return false;
        const rTag = d.regionTag || 'Global / Other';
        if (reg !== 'all' && rTag !== reg) return false;
        return !q || `${d.brand} ${d.name} ${d.id} ${rTag}`.toLowerCase().includes(q);
      });
      rows.sort((a, b2) => {
        const pa = Number(a.priceUsd) || 0, pb = Number(b2.priceUsd) || 0;
        const ya = Number(a.releaseYear) || 0, yb = Number(b2.releaseYear) || 0;
        const ra = a.regionTag || 'Global / Other', rb = b2.regionTag || 'Global / Other';
        if (s === 'region') return ra.localeCompare(rb) || yb - ya || a.brand.localeCompare(b2.brand);
        if (s === 'price-desc') return pb - pa || yb - ya;
        if (s === 'price-asc') return (pa || 1e9) - (pb || 1e9) || yb - ya;
        if (s === 'brand') return a.brand.localeCompare(b2.brand) || a.name.localeCompare(b2.name);
        if (s === 'name') return a.name.localeCompare(b2.name);
        return yb - ya || pb - pa;
      });
      $('#glbCount').textContent = `Showing ${Math.min(80, rows.length)} of ${rows.length.toLocaleString()} global phones`;
      $('#glbBody').innerHTML = rows.slice(0, 80).map(d => {
        const rTag = d.regionTag || 'Global / Other';
        const badgeCls = rTag === 'US' ? 'ok' : rTag === 'China' ? 'pk' : 'cy';
        return `
        <tr data-glb-id="${esc(d.id)}">
          <td><b>${esc(d.brand)} ${esc(d.name)}</b><br><small class="mu">${esc(d.id)}</small></td>
          <td>${esc(d.releaseYear || '—')}</td>
          <td><input class="fld v-inp" type="number" min="0" step="0.01" value="${esc(d.priceUsd ?? '')}" placeholder="USD $" aria-label="Global USD price for ${esc(d.name)}"></td>
          <td><span class="tag ${badgeCls}">${esc(rTag)}</span></td>
          <td style="white-space:nowrap">
            <button class="btn primary" type="button" data-glb-save="${esc(d.id)}" style="padding:5px 10px;font-size:12px">Save</button>
            <button class="btn" type="button" data-glb-toindian="${esc(d.id)}" style="padding:5px 9px;font-size:12px">→ Indian</button>
          </td>
        </tr>`;
      }).join('');
    }

    $('#indSearch')?.addEventListener('input', renderIndianTable);
    $('#indBrand')?.addEventListener('change', renderIndianTable);
    $('#indFilter')?.addEventListener('change', renderIndianTable);
    $('#glbSearch')?.addEventListener('input', renderGlobalTable);
    $('#glbBrand')?.addEventListener('change', renderGlobalTable);
    $('#glbFilter')?.addEventListener('change', renderGlobalTable);
    $('#glbRegion')?.addEventListener('change', renderGlobalTable);
    $('#glbSort')?.addEventListener('change', renderGlobalTable);
    $('#indExportBtn')?.addEventListener('click', downloadDevicesJson);
    $('#glbExportBtn')?.addEventListener('click', downloadDevicesJson);

    $('#indBody')?.addEventListener('click', async e => {
      const sv = e.target.closest('[data-ind-save]');
      const mv = e.target.closest('[data-ind-toglobal]');
      if (sv) {
        const d = DEVICES.find(x => x.id === sv.dataset.indSave); if (!d) return;
        const inp = sv.closest('tr').querySelector('input');
        const val = Number(inp.value);
        d.priceInr = inp.value !== '' && Number.isFinite(val) && val > 0 ? val : null;
        if (d.priceInr) delete d.variantTag;
        await saveVariantDoc(d);
        sv.textContent = 'Saved'; setTimeout(() => renderVariantManagers(), 700);
      } else if (mv) {
        const d = DEVICES.find(x => x.id === mv.dataset.indToglobal); if (!d) return;
        d.priceInr = null;
        d.variantTag = 'Global Variant';
        await saveVariantDoc(d);
        renderVariantManagers();
      }
    });

    $('#glbBody')?.addEventListener('click', async e => {
      const sv = e.target.closest('[data-glb-save]');
      const mv = e.target.closest('[data-glb-toindian]');
      if (sv) {
        const d = DEVICES.find(x => x.id === sv.dataset.glbSave); if (!d) return;
        const inp = sv.closest('tr').querySelector('input');
        const val = Number(inp.value);
        d.priceUsd = inp.value !== '' && Number.isFinite(val) && val > 0 ? val : null;
        d.variantTag = d.priceUsd ? 'Global Variant' : null;
        if (!d.variantTag) delete d.variantTag;
        await saveVariantDoc(d);
        sv.textContent = 'Saved'; setTimeout(() => renderVariantManagers(), 700);
      } else if (mv) {
        const d = DEVICES.find(x => x.id === mv.dataset.glbToindian); if (!d) return;
        delete d.variantTag;
        d.priceUsd = null;
        await saveVariantDoc(d);
        renderVariantManagers();
      }
    });

    /* ============ PENDING QUEUE ============ */
    async function loadPending() {
      let items = [], src = 'pending.json';
      if (db && FS && user) { try { const s = await FS.getDocs(FS.collection(db, 'pending')); items = s.docs.map(d => ({ id: d.id, ...d.data() })); src = 'Firestore pending/'; } catch { } }
      if (!items.length) { try { const r = await fetch('./pending.json', { cache: 'no-store' }); if (r.ok) items = await r.json(); } catch { } }
      PENDING = items;
      $('#pendBadge').textContent = String(items.length);
      $('#pendingStatus').textContent = items.length ? `${items.length} device(s) awaiting approval (${src})` : `Queue is empty (${src})`;
      $('#pendingList').innerHTML = items.map(d => `<div class="rec-row" style="grid-template-columns:1fr auto auto"><div><b>${esc(d.brand)} ${esc(d.name)}</b><small>${esc(d.id)} · ${esc(safeUrl(d.sourceUrl) || '')}</small></div><b>${esc(fmtInr(d.priceInr))}</b><span class="tag pk">Pending</span></div>`).join('');
    }
    $('#refreshPendingBtn').onclick = loadPending;

    /* ============ 3D STUDIO ============ */
    let studio = null, studioBooted = false;
    function populateStudioSelect() {
      $('#studioModel').innerHTML = DEVICES.slice(0, 80).map(d => `<option value="${esc(d.id)}">${esc(d.brand)} ${esc(d.name)}</option>`).join('');
      if (DEVICES.some(d => d.id === 'iphone-17-pro')) $('#studioModel').value = 'iphone-17-pro';
    }
    $('#studioModel').addEventListener('change', () => { const d = DEVICES.find(x => x.id === $('#studioModel').value); if (d) { loadEditor(d); studio?.setDevice(d); } });

    async function bootStudio() {
      if (studioBooted) { studio?.resize(); if (editingDev) studio.setDevice(editingDev); return; }
      studioBooted = true;
      const [THREE, { OrbitControls }, { RoundedBoxGeometry }, { RoomEnvironment }, { GLTFLoader }] = await Promise.all([
        import('three'), import('three/addons/controls/OrbitControls.js'),
        import('three/addons/geometries/RoundedBoxGeometry.js'), import('three/addons/environments/RoomEnvironment.js'),
        import('three/addons/loaders/GLTFLoader.js')
      ]);
      const host = $('#adminStage'), cv = $('#adminGl');
      const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy() || 4, 16);
      const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
      const cam = new THREE.PerspectiveCamera(34, 1, 0.05, 60); cam.position.set(0, 0.45, 2.4);
      const ctl = new OrbitControls(cam, cv); ctl.enableDamping = true; ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI;
      ctl.autoRotate = $('#studioSpin').checked; ctl.autoRotateSpeed = 1.6;
      const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 6, 4);
      const rim = new THREE.DirectionalLight(0x22d3ee, 1.8); rim.position.set(-4, 2, -4);
      const rim2 = new THREE.DirectionalLight(0xa855f7, 1.4); rim2.position.set(4, 1, -4);
      scene.add(key, rim, rim2, new THREE.AmbientLight(0x6677aa, 0.45));
      const grid = new THREE.GridHelper(6, 30, 0x38bdf8, 0x1e293b); grid.position.y = -0.84; scene.add(grid);
      const phoneGroup = new THREE.Group(); scene.add(phoneGroup);
      const S = 0.01, gltfLoader = new GLTFLoader();

      function roundedPlaneGeo(w, h, r) {
        const R = Math.min(r, w / 2 - .001, h / 2 - .001), sh = new THREE.Shape(), P = Math.PI;
        sh.moveTo(-w / 2 + R, -h / 2); sh.lineTo(w / 2 - R, -h / 2); sh.absarc(w / 2 - R, -h / 2 + R, R, -P / 2, 0);
        sh.lineTo(w / 2, h / 2 - R); sh.absarc(w / 2 - R, h / 2 - R, R, 0, P / 2);
        sh.lineTo(-w / 2 + R, h / 2); sh.absarc(-w / 2 + R, h / 2 - R, R, P / 2, P);
        sh.lineTo(-w / 2, -h / 2 + R); sh.absarc(-w / 2 + R, -h / 2 + R, R, P, 1.5 * P);
        const geo = new THREE.ShapeGeometry(sh, 16), pos = geo.attributes.position, uv = new Float32Array(pos.count * 2);
        for (let i = 0; i < pos.count; i++) { uv[i * 2] = (pos.getX(i) + w / 2) / w; uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h; }
        geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo;
      }
      function wallpaperTex(d, wMm, hMm) {
        const k = 1024 / Math.max(wMm, hMm), c = document.createElement('canvas');
        c.width = Math.max(256, Math.round(wMm * k)); c.height = Math.max(256, Math.round(hMm * k));
        const x = c.getContext('2d'), gr = d.visuals?.screenWallpaperGradient || ['#6366f1', '#22d3ee'];
        const g = x.createLinearGradient(0, 0, c.width, c.height); g.addColorStop(0, gr[0]); g.addColorStop(1, gr[1]);
        x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = `600 ${Math.round(Math.min(c.width, c.height) * .08)}px Sora, sans-serif`;
        x.fillText(d.name, c.width / 2, c.height * .48, c.width * .84);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso; return tex;
      }
      function setDevice(d) {
        if (!d) return;
        while (phoneGroup.children.length) {
          const ch = phoneGroup.children[0];
          ch.traverse?.(o => { o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach(m => { m.map?.dispose(); m.emissiveMap?.dispose(); m.dispose(); }); });
          phoneGroup.remove(ch);
        }
        const wMm = d.width_mm || d.dimensions?.widthMm || 72, hMm = d.height_mm || d.dimensions?.heightMm || 150, tMm = d.thickness_mm || d.dimensions?.thicknessMm || 8;
        $('#studioTitle').textContent = `${d.brand} ${d.name}`; $('#studioDims').textContent = `${hMm} × ${wMm} × ${tMm} mm`;
        const w = wMm * S, h = hMm * S, t = tMm * S, cr = Math.min(w, h) * .12, boxD = Math.max(t * 3, Math.min(w, h) * .28);
        const bodyGeo = new RoundedBoxGeometry(w, h, boxD, 4, cr); bodyGeo.scale(1, 1, t / boxD);
        const frameMat = new THREE.MeshPhysicalMaterial({ color: d.frameColor || d.visuals?.frameColor || '#8e939c', metalness: .88, roughness: .26, clearcoat: .2 });
        const backMat = new THREE.MeshPhysicalMaterial({ color: d.visuals?.backColor || d.frameColor || '#2b2e38', metalness: .1, roughness: .18, clearcoat: .9 });
        const wpTex = wallpaperTex(d, wMm, hMm);
        const screen = new THREE.Mesh(roundedPlaneGeo(w - .022, h - .022, Math.max(cr - .011, .01)), new THREE.MeshPhysicalMaterial({ map: wpTex, emissiveMap: wpTex, emissive: 0xffffff, emissiveIntensity: .38, roughness: .08, clearcoat: 1 }));
        screen.position.z = t / 2 + .001;
        const back = new THREE.Mesh(roundedPlaneGeo(w - .01, h - .01, Math.max(cr - .005, .01)), backMat);
        back.rotation.y = Math.PI; back.position.z = -t / 2 - .0006;
        phoneGroup.add(new THREE.Mesh(bodyGeo, frameMat), screen, back);
        const cut = (d.displayCutout || 'dynamic-island').toLowerCase();
        if (cut !== 'none' && cut !== 'bezel') {
          const cm = new THREE.Mesh(new RoundedBoxGeometry(cut === 'notch' ? w * .34 : w * .26, .036, .002, 2, .015), new THREE.MeshBasicMaterial({ color: 0x030407 }));
          cm.position.set(0, h / 2 - .058, t / 2 + .0016); phoneGroup.add(cm);
        }
        const isP = /plateau/i.test(d.cameraLayout || ''), bw = isP ? w * .84 : w * .42, bh = w * .41;
        const bump = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, .024, 3, .03), frameMat);
        bump.position.set(isP ? 0 : w / 2 - bw / 2 - w * .07, h / 2 - bh / 2 - h * .045, -t / 2 - .012); phoneGroup.add(bump);
        const lm = new THREE.MeshPhysicalMaterial({ color: 0x040712, metalness: .3, roughness: .05, clearcoat: 1 });
        const cnt = Number(d.visuals?.lenses) || 2;
        const spots = cnt === 1 ? [[0, 0]] : cnt === 2 ? [[-bw * .2, bh * .2], [bw * .2, -bh * .2]] : [[bw * .24, bh * .2], [bw * .24, -bh * .2], [0, 0]];
        for (const [lx, ly] of spots) { const l = new THREE.Mesh(new THREE.CylinderGeometry(w * .088, w * .088, .016, 24), lm); l.rotation.x = Math.PI / 2; l.position.set(bump.position.x + lx, bump.position.y + ly, -t / 2 - .025); phoneGroup.add(l); }
        if (d.modelUrl) gltfLoader.loadAsync(d.modelUrl).then(g => { const m = g.scene, b = new THREE.Box3().setFromObject(m), sz = b.getSize(new THREE.Vector3()); if (sz.y > 0) m.scale.multiplyScalar(h / sz.y); phoneGroup.clear(); phoneGroup.add(m); }).catch(() => { });
      }
      function resize() { const r = host.getBoundingClientRect(); if (!r.width || !r.height) return; renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); }
      new ResizeObserver(resize).observe(host); resize();
      $('#studioHud').addEventListener('click', e => {
        const b = e.target.closest('[data-pv]'); if (!b) return;
        $$('#studioHud button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        const v = b.dataset.pv;
        if (v === 'front') cam.position.set(0, .1, 2.5); if (v === 'side') cam.position.set(2.5, .1, 0);
        if (v === 'back') cam.position.set(0, .4, -2.0); if (v === 'top') cam.position.set(0, 2.8, .02);
        if (v === 'bottom') cam.position.set(0, -2.3, .6); ctl.target.set(0, 0, 0);
      });
      $('#studioSpin').addEventListener('change', e => { ctl.autoRotate = e.target.checked; });
      let t = 0; renderer.setAnimationLoop(() => { if (!isUnlocked() || activeTab !== 'studio' || document.hidden) return; t += 0.025; phoneGroup.position.y = $('#studioFloat').checked ? Math.sin(t) * .05 : 0; ctl.update(); renderer.render(scene, cam); });
      studio = { setDevice, resize, setTheme(id) { rim.color.setHex(id === 'cosmos' ? 0xa855f7 : id === 'ember' ? 0xfb923c : id === 'cyber' ? 0xec4899 : 0x22d3ee); } };
      setDevice(editingDev || DEVICES.find(d => d.id === 'iphone-17-pro') || DEVICES[0]);
    }

    // 3D spring micro-animation on every interactive click
    document.addEventListener('click', e => {
      const el = e.target.closest('.btn, .nav-it, .kpi[role="button"], #brandCard, .prod-card, .rec-row, .theme');
      if (!el) return;
      el.classList.remove('click3d');
      void el.offsetWidth;
      el.classList.add('click3d');
    });
    document.addEventListener('animationend', e => {
      if (e.animationName === 'click3dPop') e.target.classList.remove('click3d');
    });

    initFirebase();
