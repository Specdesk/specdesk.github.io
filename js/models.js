import { safeUrl } from './catalog.js';

const glbCache = new Map();
const statusMap = new Map();

export function getModelMeta(d) {
  const heightMm = Number(d?.height_mm ?? d?.dimensions?.heightMm) || null;
  const widthMm = Number(d?.width_mm ?? d?.dimensions?.widthMm) || null;
  const thicknessMm = Number(d?.thickness_mm ?? d?.dimensions?.thicknessMm) || null;
  const weightGrams = Number(d?.dimensions?.weightGrams) || null;
  const modelUrl = safeUrl(d?.modelUrl || '');
  const previewImage = safeUrl(d?.frontImage || d?.visuals?.imageUrl || '');
  const hasVerifiedDims = Boolean(heightMm && widthMm && thicknessMm);
  const status = statusMap.get(d?.id) || (modelUrl ? 'idle' : 'parametric');

  return {
    id: d?.id || '',
    brand: d?.brand || '',
    name: d?.name || '',
    modelUrl: modelUrl || null,
    heightMm,
    widthMm,
    thicknessMm,
    weightGrams,
    colors: [d?.frameColor || d?.visuals?.frameColor, d?.visuals?.backColor].filter(Boolean),
    previewImage: previewImage || null,
    sourceType: modelUrl && status === 'glb' ? 'glb' : 'parametric',
    hasVerifiedDims,
    status
  };
}

export function setModelStatus(id, status) {
  if (id) statusMap.set(id, status);
}

export async function validateModelAsset(url) {
  const safe = safeUrl(url);
  if (!safe) return { ok: false, reason: 'Invalid or non-HTTPS URL' };
  if (!/\.glb(\?|#|$)/i.test(safe)) return { ok: false, reason: 'Expected .glb asset' };
  try {
    const res = await fetch(safe, { method: 'HEAD' });
    return res.ok
      ? { ok: true, sizeBytes: Number(res.headers.get('content-length')) || null }
      : { ok: false, reason: `HTTP ${res.status}` };
  } catch (e) {
    return { ok: false, reason: e?.message || 'Network error' };
  }
}

export async function loadCachedGLB(gltfLoader, id, url) {
  const safe = safeUrl(url);
  if (!safe) throw new Error('Invalid GLB URL');
  if (glbCache.has(safe)) {
    setModelStatus(id, 'glb');
    return glbCache.get(safe).clone(true);
  }
  setModelStatus(id, 'loading');
  try {
    const gltf = await gltfLoader.loadAsync(safe);
    if (!gltf?.scene) throw new Error('Empty GLB scene');
    if (glbCache.size >= 8) glbCache.delete(glbCache.keys().next().value);
    glbCache.set(safe, gltf.scene);
    setModelStatus(id, 'glb');
    return gltf.scene.clone(true);
  } catch (err) {
    setModelStatus(id, 'error');
    throw err;
  }
}
