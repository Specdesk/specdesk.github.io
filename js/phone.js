import {
  buildRetailerRows,
  canonicalPhoneUrl,
  deriveProsAndCons,
  esc,
  findSimilarDevices,
  fmtPrice,
  isFlagship,
  loadCatalog,
  loadPriceFeed,
  phoneDisplayName,
  phonePageUrl,
  safeHex,
  safeUrl
} from './catalog.js';

const root = document.getElementById('phoneRoot');

function getRequestedSlug() {
  const params = new URLSearchParams(location.search);
  if (params.get('slug')) return params.get('slug').trim().toLowerCase();
  const match = location.pathname.match(/\/phones\/([^/?#]+)/i);
  return match ? decodeURIComponent(match[1]).toLowerCase() : '';
}

function updateSeo(d) {
  const name = phoneDisplayName(d);
  const canonical = canonicalPhoneUrl(d);
  const priceText = fmtPrice(d.priceInr);
  const desc = `${name} full specifications, dimensions (${d.dimensions.heightMm ?? '—'}×${d.dimensions.widthMm ?? '—'}×${d.dimensions.thicknessMm ?? '—'} mm), display, chipset, battery, and India launch price (${priceText}). Compare in true-scale 3D on Spec Desk.`;
  const img = safeUrl(d.frontImage || d.visuals?.imageUrl);

  document.title = `${name} – Specs, 3D View & Price in India | Spec Desk`;
  const setMeta = (id, attr, val) => { const el = document.getElementById(id); if (el && val) el.setAttribute(attr, val); };
  setMeta('metaDesc', 'content', desc);
  setMeta('canonicalLink', 'href', canonical);
  setMeta('ogTitle', 'content', `${name} – Spec Desk`);
  setMeta('ogDesc', 'content', desc);
  setMeta('ogUrl', 'content', canonical);
  setMeta('twTitle', 'content', `${name} – Spec Desk`);
  setMeta('twDesc', 'content', desc);
  if (img) setMeta('ogImg', 'content', img);

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    brand: { '@type': 'Brand', name: d.brand },
    description: desc,
    url: canonical,
    ...(img ? { image: img } : {}),
    ...(Number(d.priceInr) > 0 ? {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: Number(d.priceInr),
        url: safeUrl(d.sourceUrl) || canonical
      }
    } : {})
  };
  const ldEl = document.createElement('script');
  ldEl.type = 'application/ld+json';
  ldEl.textContent = JSON.stringify(ld);
  document.head.appendChild(ldEl);
}

function addToCompareAndOpen(d) {
  let existing = [];
  try { existing = JSON.parse(localStorage.getItem('sd_sel2') || '[]') || []; } catch { existing = []; }
  const next = [d.id, ...existing.filter(x => x !== d.id)].slice(0, 4);
  try { localStorage.setItem('sd_sel2', JSON.stringify(next)); } catch { }
  location.href = `./index.html?compare=${encodeURIComponent(next.join(','))}#stageSection`;
}

async function mountSinglePhone3D(canvas, d, btns) {
  try {
    const [THREE, o, r] = await Promise.all([
      import('three'),
      import('three/addons/controls/OrbitControls.js'),
      import('three/addons/geometries/RoundedBoxGeometry.js')
    ]);
    const host = canvas.parentElement;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(document.documentElement.dataset.theme === 'paper' ? 0xe9ebf3 : 0x0b0d14, 1);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(34, 1, 0.05, 40);
    const ctl = new o.OrbitControls(cam, canvas);
    ctl.enableDamping = true;
    ctl.minDistance = 0.9;
    ctl.maxDistance = 6;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.15));
    const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(2, 4, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0x22d3ee, 1.0); rim.position.set(-3, 2, -3); scene.add(rim);

    const S = 0.01;
    const w = (d.width_mm || d.dimensions.widthMm || 72) * S;
    const h = (d.height_mm || d.dimensions.heightMm || 152) * S;
    const t = (d.thickness_mm || d.dimensions.thicknessMm || 8) * S;
    const cr = Math.min(w, h) * 0.12;
    const body = new THREE.Mesh(
      new r.RoundedBoxGeometry(w, h, Math.max(t * 2.4, 0.14), 1, cr).scale(1, 1, t / Math.max(t * 2.4, 0.14)),
      new THREE.MeshStandardMaterial({ color: safeHex(d.frameColor || d.visuals?.frameColor, '#8e939c'), metalness: 0.78, roughness: 0.28 })
    );
    const phone = new THREE.Group();
    phone.add(body);

    const scrCanvas = document.createElement('canvas');
    scrCanvas.width = 256; scrCanvas.height = 512;
    const ctx = scrCanvas.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 256, 512);
    g.addColorStop(0, safeHex(d.visuals?.screenWallpaperGradient?.[0], '#4facfe'));
    g.addColorStop(1, safeHex(d.visuals?.screenWallpaperGradient?.[1], '#00f2fe'));
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
    ctx.font = '600 24px sans-serif'; ctx.fillText(d.name, 128, 250, 220);
    ctx.font = '400 15px sans-serif'; ctx.fillText(d.brand, 128, 280, 220);
    const tex = new THREE.CanvasTexture(scrCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.9, h * 0.94),
      new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.35 })
    );
    scr.position.z = t / 2 + 0.001;
    phone.add(scr);

    const back = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.92, h * 0.95),
      new THREE.MeshStandardMaterial({ color: safeHex(d.visuals?.backColor, '#2b2e38'), metalness: 0.15, roughness: 0.25 })
    );
    back.rotation.y = Math.PI;
    back.position.z = -t / 2 - 0.001;
    phone.add(back);

    scene.add(phone);
    const viewPos = {
      front: new THREE.Vector3(0, 0.05, 2.75),
      side: new THREE.Vector3(2.4, 0.05, 0.25),
      back: new THREE.Vector3(0, 0.05, -2.75)
    };
    cam.position.copy(viewPos.front);

    let goal = null, raf = 0;
    const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const resize = () => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      renderer.setSize(rect.width, rect.height, false);
      cam.aspect = rect.width / rect.height;
      cam.updateProjectionMatrix();
      req();
    };
    const tick = () => {
      raf = 0;
      let moving = false;
      if (goal) {
        cam.position.lerp(goal, 0.18);
        if (cam.position.distanceTo(goal) < 0.005) { cam.position.copy(goal); goal = null; }
        else moving = true;
      }
      const prev = cam.position.clone();
      ctl.update();
      if (prev.distanceToSquared(cam.position) > 1e-8) moving = true;
      renderer.render(scene, cam);
      if (moving) raf = requestAnimationFrame(tick);
    };
    ctl.addEventListener('change', req);
    ctl.addEventListener('start', () => { goal = null; req(); });
    new ResizeObserver(resize).observe(host);
    resize();

    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-pressed', x === b));
      goal = (viewPos[b.dataset.view] || viewPos.front).clone();
      req();
    }));
    canvas.hidden = false;
    return true;
  } catch {
    return false;
  }
}

function specRow(label, val) {
  const txt = val == null || val === '' ? 'Not listed' : String(val);
  return `<div class="spec-row"><span>${esc(label)}</span><span>${esc(txt)}</span></div>`;
}

async function init() {
  const slug = getRequestedSlug();
  const [{ devices }, priceFeed] = await Promise.all([loadCatalog(), loadPriceFeed()]);
  const d = devices.find(x => x.slug === slug || x.id === slug);
  if (!d) {
    root.innerHTML = `<div class="glass notfound"><h1>Phone not found</h1><p>We couldn't find a smartphone matching <code>${esc(slug || '(empty)')}</code>.</p><a class="btn primary" href="./index.html#finder">Browse all ${devices.length.toLocaleString()} phones</a></div>`;
    return;
  }

  updateSeo(d);
  const name = phoneDisplayName(d);
  const img = isFlagship(d) ? safeUrl(d.frontImage || d.visuals?.imageUrl) : '';
  const pricing = buildRetailerRows(d, priceFeed);
  const { pros, cons } = deriveProsAndCons(d);
  const similar = findSimilarDevices(d, devices, 4);

  const disp = d.specs.display, perf = d.specs.performance, bat = d.specs.battery, dim = d.dimensions;
  const cam = d.specs.camera, conn = d.specs.connectivity, gen = d.specs.general, bld = d.specs.build;

  root.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="./index.html">Home</a><span>/</span>
      <a href="./index.html#finder">Phones</a><span>/</span>
      <span>${esc(d.brand)}</span><span>/</span>
      <span>${esc(d.name)}</span>
    </nav>

    <div class="hero">
      <div class="viewer">
        <canvas id="pgl" hidden></canvas>
        <div class="viewer-img" id="imgWrap"${img ? '' : ' hidden'}>${img ? `<img src="${esc(img)}" alt="${esc(name)} product image" referrerpolicy="no-referrer">` : ''}</div>
        <div class="viewer-bar" id="vBar">
          <button type="button" data-view="front" aria-pressed="true">Front 3D</button>
          <button type="button" data-view="side" aria-pressed="false">Side</button>
          <button type="button" data-view="back" aria-pressed="false">Back</button>
          ${img ? `<button type="button" data-view="photo" aria-pressed="false">Photo</button>` : ''}
        </div>
      </div>

      <div class="glass info">
        <div>
          <div class="brand-tag">${esc(d.brand)}${d.releaseYear ? ` · ${esc(d.releaseYear)}` : ''}${d.variantTag ? `<span class="tag-global">${esc(d.variantTag)}</span>` : ''}</div>
          <h1>${esc(name)}</h1>
        </div>
        <div>
          <div class="price-big">${fmtPrice(pricing.lowestPriceInr ?? pricing.launchPriceInr, d.priceUsd)}</div>
          <div class="price-sub">${pricing.lowestPriceInr ? `Lowest verified seller · Launch price: ${fmtPrice(pricing.launchPriceInr, d.priceUsd)}` : (pricing.launchPriceInr ? 'Official India launch price (base variant)' : (d.priceUsd ? 'Official global launch price (USD)' : 'India launch price not listed'))}</div>
        </div>
        <div class="highlights">
          <div class="hl"><small>Display</small><b>${disp.sizeInches ? `${esc(disp.sizeInches)}"` : '—'}${disp.refreshHz ? ` · ${esc(disp.refreshHz)} Hz` : ''}</b></div>
          <div class="hl"><small>Processor</small><b>${esc(perf.chipset || '—')}</b></div>
          <div class="hl"><small>Memory</small><b>${perf.ramGb ? `${esc(perf.ramGb)} GB` : '—'} / ${perf.storageGb ? `${esc(perf.storageGb)} GB` : '—'}</b></div>
          <div class="hl"><small>Battery</small><b>${esc(bat.capacity || '—')}${bat.wiredWatts ? ` · ${esc(bat.wiredWatts)} W` : ''}</b></div>
        </div>
        <div class="cta-row">
          <button type="button" class="btn primary" id="addCmpBtn">Add to 3D Comparison</button>
          ${safeUrl(d.sourceUrl) ? `<a class="btn" href="${esc(safeUrl(d.sourceUrl))}" target="_blank" rel="noopener noreferrer">Official spec page</a>` : ''}
        </div>
      </div>
    </div>

    <section class="glass block" aria-label="Indian price comparison">
      <h2>Price Comparison (India · INR)</h2>
      <p class="price-sub" style="margin:-6px 0 12px">
        Original launch price: <b>${fmtPrice(pricing.launchPriceInr)}</b>
        ${pricing.priceSpreadInr ? ` · Spread across sellers: <b>₹${pricing.priceSpreadInr.toLocaleString('en-IN')}</b>` : ''}
        ${pricing.updatedAt ? ` · Updated ${esc(pricing.updatedAt)}` : ' · Live retailer pricing requires an affiliate API feed (see prices.json)'}
      </p>
      <div class="price-grid">
        ${pricing.rows.map(r => `
          <div class="seller">
            <b>${esc(r.retailer)}</b>
            <span class="${r.verified ? 'seller-price' : 'seller-muted'}">${r.verified ? fmtPrice(r.priceInr) : 'Unavailable'}</span>
            <span class="seller-muted seller-avail">${esc(r.offers || r.availability)}</span>
            ${r.url ? `<a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${r.verified ? 'Buy' : 'Visit store'}</a>` : '<span class="seller-muted">—</span>'}
          </div>
        `).join('')}
      </div>
    </section>

    <section class="glass block" aria-label="Complete specifications">
      <h2>Full Specifications</h2>
      <div class="spec-cat"><h3>General</h3>
        ${specRow('Brand', d.brand)}${specRow('Model', d.name)}${specRow('Launch date / year', gen.launchDate)}${specRow('Operating system', gen.os)}${specRow('Software update policy', gen.updatePolicy)}
      </div>
      <div class="spec-cat"><h3>Display</h3>
        ${specRow('Size', disp.sizeInches ? `${disp.sizeInches} in` : null)}${specRow('Technology', disp.type)}${specRow('Resolution', disp.resolution)}${specRow('Refresh rate', disp.refreshHz ? `${disp.refreshHz} Hz` : null)}${specRow('Peak brightness', disp.peakNits ? `${disp.peakNits.toLocaleString()} nits` : null)}${specRow('Screen protection', disp.protection)}
      </div>
      <div class="spec-cat"><h3>Performance</h3>
        ${specRow('Processor', perf.chipset)}${specRow('GPU', perf.gpu)}${specRow('RAM', perf.ramGb ? `${perf.ramGb} GB` : null)}${specRow('Storage', perf.storageGb ? `${perf.storageGb} GB` : null)}${specRow('Expandable storage', perf.expandableStorage)}
      </div>
      <div class="spec-cat"><h3>Camera</h3>
        ${specRow('Main camera', cam.main || d.specs.connectivityAndExtras?.primaryFeature)}${specRow('Ultrawide camera', cam.ultrawide)}${specRow('Telephoto camera', cam.telephoto)}${specRow('Front camera', cam.front)}${specRow('Video recording', cam.video)}${specRow('OIS', cam.ois)}
      </div>
      <div class="spec-cat"><h3>Battery & Charging</h3>
        ${specRow('Capacity', bat.capacity)}${specRow('Wired charging', bat.wiredWatts ? `${bat.wiredWatts} W` : null)}${specRow('Wireless charging', bat.wirelessWatts ? `${bat.wirelessWatts} W` : null)}${specRow('Reverse charging', bat.reverseWatts ? `${bat.reverseWatts} W` : null)}
      </div>
      <div class="spec-cat"><h3>Physical Specifications</h3>
        ${specRow('Height', dim.heightMm ? `${dim.heightMm} mm` : null)}${specRow('Width', dim.widthMm ? `${dim.widthMm} mm` : null)}${specRow('Thickness', dim.thicknessMm ? `${dim.thicknessMm} mm` : null)}${specRow('Weight', dim.weightGrams ? `${dim.weightGrams} g` : null)}${specRow('Build material', bld?.frameMaterial)}${specRow('IP rating', bld?.ip)}
      </div>
      <div class="spec-cat"><h3>Connectivity</h3>
        ${specRow('5G', conn.fiveG)}${specRow('Wi-Fi', conn.wifi)}${specRow('Bluetooth', conn.bluetooth)}${specRow('NFC', conn.nfc)}${specRow('USB type', conn.usb || d.specs.connectivityAndExtras?.portsOrSensors)}
      </div>
    </section>

    <section class="glass block" aria-label="Pros and cons">
      <h2>Highlights (from listed specs)</h2>
      <div class="pc-grid">
        <div class="pc-box pros"><h3>Strengths</h3><ul>${(pros.length ? pros : ['Standard specifications for its listed price segment']).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="pc-box cons"><h3>Trade-offs</h3><ul>${(cons.length ? cons : ['No major spec drawbacks flagged from available data']).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
    </section>

    <section class="glass block" aria-label="Similar smartphones">
      <h2>Compare With Similar Smartphones</h2>
      <div class="rel-grid">
        ${similar.map(s => `
          <article class="rel-card">
            <a class="name" href="${esc(phonePageUrl(s))}">${esc(phoneDisplayName(s))}</a>
            <small>${esc(s.releaseYear || '')} · ${fmtPrice(s.priceInr, s.priceUsd)}</small>
            <div class="rel-actions">
              <a class="btn" href="./index.html?compare=${encodeURIComponent(`${d.id},${s.id}`)}#matrix">Compare</a>
              <a class="btn" href="${esc(phonePageUrl(s))}">Specs</a>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('addCmpBtn').addEventListener('click', () => addToCompareAndOpen(d));
  const canvas = document.getElementById('pgl');
  const imgWrap = document.getElementById('imgWrap');
  const vBtns = [...document.querySelectorAll('#vBar button')];
  const threeBtns = vBtns.filter(b => b.dataset.view !== 'photo');

  imgWrap.hidden = true;
  const ok = await mountSinglePhone3D(canvas, d, threeBtns);
  if (!ok && img) imgWrap.hidden = false;

  const photoBtn = vBtns.find(b => b.dataset.view === 'photo');
  if (photoBtn) {
    photoBtn.addEventListener('click', () => {
      vBtns.forEach(x => x.setAttribute('aria-pressed', x === photoBtn));
      canvas.hidden = true;
      imgWrap.hidden = false;
    });
    threeBtns.forEach(b => b.addEventListener('click', () => {
      canvas.hidden = false;
      imgWrap.hidden = true;
    }));
  }
}

init();
