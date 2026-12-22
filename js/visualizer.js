import { esc, phoneDisplayName, safeHex } from './catalog.js';

const PALETTE = ['#22d3ee', '#f59e0b', '#a855f7', '#34d399'];

export function mountSizeVisualizer(container) {
  if (!container) return { render: () => {} };
  let mode = 'overlay'; // 'overlay' | 'side' | 'thickness'
  let orient = 'portrait'; // 'portrait' | 'landscape'
  let lastDevices = [];

  function render(devices = lastDevices) {
    lastDevices = Array.isArray(devices) ? devices : [];
    if (!lastDevices.length) {
      container.innerHTML = '<div class="empty">Select up to four smartphones to visualize exact physical dimensions.</div>';
      return;
    }

    const items = lastDevices.map((d, i) => ({
      d,
      i,
      color: PALETTE[i % PALETTE.length],
      name: phoneDisplayName(d),
      h: Number(d.height_mm ?? d.dimensions?.heightMm) || null,
      w: Number(d.width_mm ?? d.dimensions?.widthMm) || null,
      t: Number(d.thickness_mm ?? d.dimensions?.thicknessMm) || null,
      g: Number(d.dimensions?.weightGrams) || null,
      scr: Number(d.specs?.display?.sizeInches) || null,
      fill: safeHex(d.visuals?.frameColor || d.frameColor, PALETTE[i % PALETTE.length])
    }));

    const measured = items.filter(x => x.h && x.w);
    const maxH = measured.length ? Math.max(...measured.map(x => orient === 'landscape' ? x.w : x.h)) : 165;
    const maxW = measured.length ? Math.max(...measured.map(x => orient === 'landscape' ? x.h : x.w)) : 80;
    const maxT = Math.max(12, ...items.map(x => x.t || 0));
    const maxG = Math.max(1, ...items.map(x => x.g || 0));

    let svg = '';
    if (!measured.length) {
      svg = '<div class="empty">Dimensions (mm) are not listed for the selected phone(s).</div>';
    } else if (mode === 'thickness') {
      const pxPerMm = 18;
      const gap = 36;
      const totalW = measured.reduce((a, x) => a + ((x.t || 8) * pxPerMm * 0.25) + gap, gap);
      const vbW = Math.max(320, Math.round(totalW + 40));
      const vbH = 220;
      let cx = 40;
      const bars = measured.map(x => {
        const thick = x.t || 0;
        const bh = Math.round(((x.h || 150) / maxH) * 155);
        const bw = Math.max(8, Math.round(thick * 2.6));
        const by = vbH - 34 - bh;
        const out = `<g>
          <rect x="${cx}" y="${by}" width="${bw}" height="${bh}" rx="${Math.max(2, bw / 3)}" fill="${x.color}" fill-opacity="0.24" stroke="${x.color}" stroke-width="2"/>
          <text x="${cx + bw / 2}" y="${vbH - 16}" fill="currentColor" font-size="11" text-anchor="middle">${thick ? `${thick} mm` : '—'}</text>
          <text x="${cx + bw / 2}" y="${by - 8}" fill="${x.color}" font-size="10" text-anchor="middle">${esc(x.d.name.slice(0, 14))}</text>
        </g>`;
        cx += bw + 66;
        return out;
      }).join('');
      svg = `<svg viewBox="0 0 ${Math.max(vbW, cx)} ${vbH}" class="viz-svg" role="img" aria-label="Side thickness comparison">${bars}</svg>`;
    } else if (mode === 'overlay') {
      const scale = 2.0;
      const vbW = Math.max(360, Math.round(maxW * scale + 120));
      const vbH = Math.max(260, Math.round(maxH * scale + 70));
      const cx = vbW / 2;
      const bottomY = vbH - 36;
      const rects = [...measured].sort((a, b) => (b.h * b.w) - (a.h * a.w)).map(x => {
        const dw = (orient === 'landscape' ? x.h : x.w) * scale;
        const dh = (orient === 'landscape' ? x.w : x.h) * scale;
        const rx = Math.min(dw, dh) * 0.11;
        return `<rect x="${(cx - dw / 2).toFixed(1)}" y="${(bottomY - dh).toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" rx="${rx.toFixed(1)}" fill="${x.color}" fill-opacity="0.10" stroke="${x.color}" stroke-width="2"/>`;
      }).join('');
      const guideTop = bottomY - maxH * scale;
      svg = `<svg viewBox="0 0 ${vbW} ${vbH}" class="viz-svg" role="img" aria-label="Overlapping real-size phone silhouettes">
        <line x1="20" y1="${bottomY}" x2="${vbW - 20}" y2="${bottomY}" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="4 4"/>
        <line x1="20" y1="${guideTop.toFixed(1)}" x2="${vbW - 20}" y2="${guideTop.toFixed(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="4 4"/>
        ${rects}
        <text x="22" y="${(guideTop - 8).toFixed(1)}" fill="currentColor" opacity="0.65" font-size="11">${orient === 'landscape' ? maxW : maxH} mm max</text>
      </svg>`;
    } else {
      const scale = 1.65;
      const gap = 28;
      let cx = 24;
      const vbH = Math.max(240, Math.round(maxH * scale + 78));
      const bottomY = vbH - 42;
      const shapes = measured.map(x => {
        const dw = (orient === 'landscape' ? x.h : x.w) * scale;
        const dh = (orient === 'landscape' ? x.w : x.h) * scale;
        const rx = Math.min(dw, dh) * 0.11;
        const g = `<g>
          <rect x="${cx.toFixed(1)}" y="${(bottomY - dh).toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" rx="${rx.toFixed(1)}" fill="${x.color}" fill-opacity="0.14" stroke="${x.color}" stroke-width="2"/>
          <text x="${(cx + dw / 2).toFixed(1)}" y="${(bottomY - dh / 2).toFixed(1)}" fill="currentColor" font-size="11" text-anchor="middle">${x.h}×${x.w}</text>
          <text x="${(cx + dw / 2).toFixed(1)}" y="${bottomY + 18}" fill="currentColor" opacity="0.85" font-size="11" text-anchor="middle">${esc(x.d.name.slice(0, 16))}</text>
        </g>`;
        cx += dw + gap;
        return g;
      }).join('');
      svg = `<svg viewBox="0 0 ${Math.max(360, Math.round(cx))} ${vbH}" class="viz-svg" role="img" aria-label="Side-by-side phone dimensions">${shapes}</svg>`;
    }

    const delta = (arr) => {
      const vals = arr.filter(v => v != null && Number.isFinite(v));
      if (vals.length < 2) return '—';
      const diff = Math.max(...vals) - Math.min(...vals);
      return diff === 0 ? '0 (identical)' : `${diff.toFixed(diff < 10 ? 2 : 1)}`;
    };

    container.innerHTML = `
      <div class="viz-head">
        <div>
          <h2>Size Visualizer</h2>
          <p class="finder-sub">Proportional silhouettes, thickness profile, and exact dimension differences (verified mm).</p>
        </div>
        <div class="viz-controls">
          <div class="viz-seg" role="group" aria-label="Visualizer view">
            <button type="button" data-viz-mode="overlay" aria-pressed="${mode === 'overlay'}">Overlay</button>
            <button type="button" data-viz-mode="side" aria-pressed="${mode === 'side'}">Side-by-side</button>
            <button type="button" data-viz-mode="thickness" aria-pressed="${mode === 'thickness'}">Thickness</button>
          </div>
          <div class="viz-seg" role="group" aria-label="Orientation">
            <button type="button" data-viz-orient="portrait" aria-pressed="${orient === 'portrait'}">Portrait</button>
            <button type="button" data-viz-orient="landscape" aria-pressed="${orient === 'landscape'}">Landscape</button>
          </div>
        </div>
      </div>

      <div class="viz-canvas">${svg}</div>

      <div class="viz-legend">
        ${items.map(x => `
          <div class="viz-item">
            <span class="viz-dot" style="background:${x.color}"></span>
            <div>
              <b>${esc(x.name)}</b>
              <small>${x.h ?? '—'} × ${x.w ?? '—'} × ${x.t ?? '—'} mm · ${x.g ? `${x.g} g` : 'Weight —'}${x.scr ? ` · ${x.scr}"` : ''}</small>
              ${x.g ? `<div class="bar"><i style="width:${Math.round((x.g / maxG) * 100)}%;background:${x.color}"></i></div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="viz-deltas">
        <span><b>Height Δ:</b> ${delta(items.map(x => x.h))} mm</span>
        <span><b>Width Δ:</b> ${delta(items.map(x => x.w))} mm</span>
        <span><b>Thickness Δ:</b> ${delta(items.map(x => x.t))} mm</span>
        <span><b>Weight Δ:</b> ${delta(items.map(x => x.g))} g</span>
        <span><b>Screen Δ:</b> ${delta(items.map(x => x.scr))} in</span>
      </div>
    `;
  }

  container.addEventListener('click', e => {
    const m = e.target.closest('[data-viz-mode]');
    const o = e.target.closest('[data-viz-orient]');
    if (m) { mode = m.dataset.vizMode; render(); }
    if (o) { orient = o.dataset.vizOrient; render(); }
  });

  return { render };
}
