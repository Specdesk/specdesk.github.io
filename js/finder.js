import { esc, fmtPrice, isFlagship, phoneDisplayName, phonePageUrl, safeHex, safeUrl } from './catalog.js';

export function mountPhoneFinder(container, { devices, getSelected, onToggleCompare }) {
  if (!container) return { refresh: () => {} };

  const brands = [...new Set(devices.map(d => d.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const osList = [...new Set(devices.map(d => d.specs.general?.os).filter(Boolean))].sort();
  const ramOpts = [...new Set(devices.map(d => Number(d.specs.performance?.ramGb)).filter(n => n > 0))].sort((a, b) => a - b);
  const stoOpts = [...new Set(devices.map(d => Number(d.specs.performance?.storageGb)).filter(n => n > 0))].sort((a, b) => a - b);
  const hzOpts = [...new Set(devices.map(d => Number(d.specs.display?.refreshHz)).filter(n => n >= 60))].sort((a, b) => a - b);

  const state = {
    q: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    chip: '',
    minRam: '',
    minStorage: '',
    minDisplay: '',
    minHz: '',
    minBat: '',
    minMp: '',
    fiveG: '',
    os: '',
    sort: 'newest',
    limit: 24
  };

  const indexed = devices.map(d => ({
    d,
    search: `${d.brand} ${d.name} ${d.releaseYear || ''} ${d.specs.performance?.chipset || ''} ${d.specs.connectivityAndExtras?.primaryFeature || ''}`.toLowerCase(),
    chip: String(d.specs.performance?.chipset || '').toLowerCase(),
    price: Number(d.priceInr) > 0 ? Number(d.priceInr) : null,
    indianRank: (Number(d.priceInr) > 0 && !d.variantTag) ? 2 : (Number(d.priceUsd) > 0 ? 1 : 0),
    year: Number(d.releaseYear) || 0,
    ram: Number(d.specs.performance?.ramGb) || 0,
    sto: Number(d.specs.performance?.storageGb) || 0,
    disp: Number(d.specs.display?.sizeInches) || 0,
    hz: Number(d.specs.display?.refreshHz) || 0,
    bat: Number(d.specs.battery?.capacityMah) || 0,
    mp: Number(d.specs.camera?.mainMp) || 0,
    has5G: d.specs.connectivity?.has5G,
    os: d.specs.general?.os || ''
  }));

  container.innerHTML = `
    <div class="finder-head">
      <div>
        <h2>Phone Finder</h2>
        <p class="finder-sub">Filter all ${devices.length.toLocaleString()} smartphones without reloading.</p>
      </div>
      <div class="finder-actions">
        <span class="finder-count" id="fCount"></span>
        <select id="fSort" class="fld finder-sel" aria-label="Sort smartphones">
          <option value="newest">Sort: Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="battery">Battery capacity</option>
          <option value="refresh">Refresh rate</option>
          <option value="display">Display size</option>
          <option value="ram">RAM</option>
        </select>
        <button class="btn" type="button" id="fClear">Clear all</button>
      </div>
    </div>

    <div class="finder-search-wrap">
      <input id="fQuery" type="search" class="fld" placeholder="Search model, brand, or chipset (e.g. Snapdragon 8, Pixel 9)…" autocomplete="off" aria-label="Finder search">
      <div class="finder-suggest" id="fSuggest" hidden></div>
    </div>

    <details class="finder-filters" id="fDetails" open>
      <summary>Filters</summary>
      <div class="finder-grid">
        <label>Brand
          <select id="fBrand" class="fld"><option value="">All brands</option>${brands.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('')}</select>
        </label>
        <label>Min price (₹)
          <input id="fMinP" type="number" min="0" step="1000" class="fld" placeholder="e.g. 15000">
        </label>
        <label>Max price (₹)
          <input id="fMaxP" type="number" min="0" step="1000" class="fld" placeholder="e.g. 50000">
        </label>
        <label>Processor / Chipset
          <input id="fChip" type="text" class="fld" placeholder="e.g. Snapdragon, A18, Dimensity">
        </label>
        <label>Min RAM
          <select id="fRam" class="fld"><option value="">Any</option>${ramOpts.map(r => `<option value="${r}">${r} GB+</option>`).join('')}</select>
        </label>
        <label>Min Storage
          <select id="fSto" class="fld"><option value="">Any</option>${stoOpts.map(s => `<option value="${s}">${s} GB+</option>`).join('')}</select>
        </label>
        <label>Min Display
          <select id="fDisp" class="fld">
            <option value="">Any</option>
            <option value="6.0">6.0"+</option>
            <option value="6.5">6.5"+</option>
            <option value="6.7">6.7"+</option>
            <option value="7.0">7.0"+ (Foldables)</option>
          </select>
        </label>
        <label>Min Refresh rate
          <select id="fHz" class="fld"><option value="">Any</option>${hzOpts.map(h => `<option value="${h}">${h} Hz+</option>`).join('')}</select>
        </label>
        <label>Min Battery
          <select id="fBat" class="fld">
            <option value="">Any</option>
            <option value="4000">4,000 mAh+</option>
            <option value="4500">4,500 mAh+</option>
            <option value="5000">5,000 mAh+</option>
            <option value="5500">5,500 mAh+</option>
            <option value="6000">6,000 mAh+</option>
          </select>
        </label>
        <label>Min Camera (MP)
          <select id="fMp" class="fld">
            <option value="">Any</option>
            <option value="48">48 MP+</option>
            <option value="50">50 MP+</option>
            <option value="64">64 MP+</option>
            <option value="108">108 MP+</option>
            <option value="200">200 MP</option>
          </select>
        </label>
        <label>5G Support
          <select id="f5G" class="fld">
            <option value="">Any</option>
            <option value="yes">5G listed</option>
            <option value="no">4G only listed</option>
          </select>
        </label>
        <label>OS
          <select id="fOs" class="fld"><option value="">All OS</option>${osList.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>
        </label>
      </div>
    </details>

    <div class="finder-results" id="fResults"></div>
    <div class="finder-more-wrap"><button class="btn" type="button" id="fMore" hidden>Show more</button></div>
  `;

  const $ = s => container.querySelector(s);
  const debounce = (fn, ms = 120) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  function cardThumb(d) {
    const grad = `linear-gradient(135deg,${safeHex(d.visuals?.screenWallpaperGradient?.[0])},${safeHex(d.visuals?.screenWallpaperGradient?.[1])})`;
    const img = isFlagship(d) ? safeUrl(d.frontImage || d.visuals?.imageUrl) : '';
    return `<div class="fcard-thumb" style="background:${grad}">${img ? `<img class="dev-img" src="${esc(img)}" alt="${esc(phoneDisplayName(d))}" loading="lazy" referrerpolicy="no-referrer">` : `<span>${esc(d.brand)}</span>`}</div>`;
  }

  function getMatches() {
    const tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const chipQ = state.chip.trim().toLowerCase();
    const minP = state.minPrice !== '' ? Number(state.minPrice) : null;
    const maxP = state.maxPrice !== '' ? Number(state.maxPrice) : null;
    const minRam = state.minRam !== '' ? Number(state.minRam) : 0;
    const minSto = state.minStorage !== '' ? Number(state.minStorage) : 0;
    const minDisp = state.minDisplay !== '' ? Number(state.minDisplay) : 0;
    const minHz = state.minHz !== '' ? Number(state.minHz) : 0;
    const minBat = state.minBat !== '' ? Number(state.minBat) : 0;
    const minMp = state.minMp !== '' ? Number(state.minMp) : 0;

    const out = indexed.filter(r => {
      if (state.brand && r.d.brand !== state.brand) return false;
      if (state.os && r.os !== state.os) return false;
      if (minP != null && (r.price == null || r.price < minP)) return false;
      if (maxP != null && (r.price == null || r.price > maxP)) return false;
      if (chipQ && !r.chip.includes(chipQ)) return false;
      if (minRam && r.ram < minRam) return false;
      if (minSto && r.sto < minSto) return false;
      if (minDisp && r.disp < minDisp) return false;
      if (minHz && r.hz < minHz) return false;
      if (minBat && r.bat < minBat) return false;
      if (minMp && r.mp < minMp) return false;
      if (state.fiveG === 'yes' && r.has5G !== true) return false;
      if (state.fiveG === 'no' && r.has5G !== false) return false;
      if (tokens.length && !tokens.every(t => r.search.includes(t))) return false;
      return true;
    });

    out.sort((a, b) => {
      switch (state.sort) {
        case 'price-asc': return (a.price ?? 1e12) - (b.price ?? 1e12);
        case 'price-desc': return (b.price ?? -1) - (a.price ?? -1);
        case 'battery': return b.bat - a.bat || b.year - a.year;
        case 'refresh': return b.hz - a.hz || b.year - a.year;
        case 'display': return b.disp - a.disp || b.year - a.year;
        case 'ram': return b.ram - a.ram || b.year - a.year;
        default: return b.indianRank - a.indianRank || b.year - a.year || (b.price ?? 0) - (a.price ?? 0);
      }
    });
    return out.map(x => x.d);
  }

  function renderSuggestions() {
    const box = $('#fSuggest');
    const q = state.q.trim().toLowerCase();
    if (!q || q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    const hits = indexed
      .filter(r => r.search.includes(q))
      .sort((a, b) => b.indianRank - a.indianRank || b.year - a.year)
      .slice(0, 6);
    if (!hits.length) { box.hidden = true; return; }
    box.innerHTML = hits.map(r =>
      `<button type="button" data-f-pick="${esc(r.d.id)}"><span>${esc(phoneDisplayName(r.d))}</span><small>${esc(r.d.releaseYear || '')} · ${fmtPrice(r.d.priceInr, r.d.priceUsd)}</small></button>`
    ).join('');
    box.hidden = false;
  }

  function render() {
    const matches = getMatches();
    const selIds = new Set(getSelected().map(x => x.id));
    $('#fCount').textContent = `${matches.length.toLocaleString()} match${matches.length === 1 ? '' : 'es'}`;
    const box = $('#fResults');
    if (!matches.length) {
      box.innerHTML = '<div class="empty">No smartphones match these filters. Try widening the price range or clearing a filter.</div>';
      $('#fMore').hidden = true;
      return;
    }
    const slice = matches.slice(0, state.limit);
    box.innerHTML = slice.map(d => {
      const chips = [
        d.specs.display?.sizeInches ? `${d.specs.display.sizeInches}"` : '',
        d.specs.display?.refreshHz ? `${d.specs.display.refreshHz}Hz` : '',
        d.specs.performance?.ramGb ? `${d.specs.performance.ramGb}GB` : '',
        d.specs.battery?.capacityMah ? `${d.specs.battery.capacityMah}mAh` : ''
      ].filter(Boolean).join(' · ');
      const inCompare = selIds.has(d.id);
      return `<article class="fcard">
        <a class="fcard-link" href="${esc(phonePageUrl(d))}">${cardThumb(d)}</a>
        <div class="fcard-body">
          <a class="fcard-title" href="${esc(phonePageUrl(d))}"><b>${esc(phoneDisplayName(d))}</b></a>
          <div class="fcard-meta">${esc(d.releaseYear || '')}${d.specs.performance?.chipset ? ` · ${esc(d.specs.performance.chipset)}` : ''}</div>
          <div class="fcard-specs">${esc(chips || 'Specs listed on product page')}</div>
          <div class="fcard-price">${fmtPrice(d.priceInr, d.priceUsd)}${d.variantTag ? `<span class="tag-global">${esc(d.variantTag)}</span>` : ''}</div>
          <div class="fcard-btns">
            <button type="button" class="btn${inCompare ? ' fcard-added' : ''}" data-f-compare="${esc(d.id)}">${inCompare ? 'In compare' : '+ Compare'}</button>
            <a class="btn" href="${esc(phonePageUrl(d))}">Details</a>
          </div>
        </div>
      </article>`;
    }).join('');
    const more = $('#fMore');
    more.hidden = matches.length <= slice.length;
    if (!more.hidden) more.textContent = `Show 24 more (${matches.length - slice.length} left)`;
  }

  const updateDebounced = debounce(() => { state.limit = 24; render(); renderSuggestions(); }, 100);
  const bind = (id, key, isText = false) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener(isText ? 'input' : 'change', e => {
      state[key] = e.target.value;
      if (isText) updateDebounced();
      else { state.limit = 24; render(); }
    });
  };
  bind('#fQuery', 'q', true);
  bind('#fChip', 'chip', true);
  bind('#fMinP', 'minPrice', true);
  bind('#fMaxP', 'maxPrice', true);
  bind('#fBrand', 'brand');
  bind('#fRam', 'minRam');
  bind('#fSto', 'minStorage');
  bind('#fDisp', 'minDisplay');
  bind('#fHz', 'minHz');
  bind('#fBat', 'minBat');
  bind('#fMp', 'minMp');
  bind('#f5G', 'fiveG');
  bind('#fOs', 'os');
  bind('#fSort', 'sort');

  $('#fClear').addEventListener('click', () => {
    Object.assign(state, { q: '', brand: '', minPrice: '', maxPrice: '', chip: '', minRam: '', minStorage: '', minDisplay: '', minHz: '', minBat: '', minMp: '', fiveG: '', os: '', sort: 'newest', limit: 24 });
    container.querySelectorAll('input').forEach(i => i.value = '');
    container.querySelectorAll('select').forEach(s => s.selectedIndex = 0);
    $('#fSuggest').hidden = true;
    render();
  });
  $('#fMore').addEventListener('click', () => { state.limit += 24; render(); });

  container.addEventListener('click', e => {
    const cmp = e.target.closest('[data-f-compare]');
    if (cmp) {
      const d = devices.find(x => x.id === cmp.dataset.fCompare);
      if (d) onToggleCompare(d);
      return;
    }
    const pick = e.target.closest('[data-f-pick]');
    if (pick) {
      const d = devices.find(x => x.id === pick.dataset.fPick);
      if (d) {
        $('#fSuggest').hidden = true;
        location.href = phonePageUrl(d);
      }
    }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.finder-search-wrap')) $('#fSuggest').hidden = true;
  });

  render();
  return { refresh: render };
}
