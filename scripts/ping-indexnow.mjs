const DEFAULT_MAIN_ORIGIN = 'https://www.qyqr.site';
const DEFAULT_SEO_ORIGIN = 'https://seo.qyqr.site';
const ALLOWED_PUBLIC_HOSTS = new Set(['www.qyqr.site', 'seo.qyqr.site']);
const INDEXNOW_ENDPOINTS = [
  'https://www.bing.com/indexnow',
  'https://api.indexnow.org/indexnow',
  'https://yandex.com/indexnow',
];

async function fetchJsonWithFallback(fetchImpl, origins, path) {
  for (const origin of new Set(origins.filter(Boolean))) {
    try {
      const res = await fetchImpl(new URL(path, origin), {
        headers: { Accept: 'application/json', 'User-Agent': 'BreakoutRadarIndexNow/1.0' },
        signal: AbortSignal.timeout(20_000),
      });
      if (res.ok) return await res.json();
    } catch {
      // Try next origin.
    }
  }
  return null;
}

function sanitizeManifest(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const host = String(raw.host || '').trim().toLowerCase();
  const key = String(raw.key || '').trim();
  const keyLocation = String(raw.keyLocation || '').trim();
  if (!ALLOWED_PUBLIC_HOSTS.has(host) || !/^[a-z0-9-]{8,128}$/i.test(key)) return null;
  const expectedKeyLoc = `https://${host}/${key}.txt`;
  if (keyLocation !== expectedKeyLoc) return null;
  const urlList = [...new Set((Array.isArray(raw.urlList) ? raw.urlList : []).filter(u => {
    try {
      const parsed = new URL(String(u));
      return parsed.protocol === 'https:' && parsed.host.toLowerCase() === host;
    } catch { return false; }
  }))].slice(0, 100);
  if (!urlList.length) return null;
  return { host, key, keyLocation, urlList };
}

export async function submitManifest(manifest, fetchImpl = globalThis.fetch) {
  const clean = sanitizeManifest(manifest);
  if (!clean) return { skipped: true, status: 0, attempts: [] };
  const body = JSON.stringify(clean);
  const attempts = [];
  let status = 0;
  for (const endpoint of INDEXNOW_ENDPOINTS) {
    const endpointHost = new URL(endpoint).hostname;
    try {
      const res = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'User-Agent': 'BreakoutRadarIndexNow/1.0' },
        body,
        signal: AbortSignal.timeout(15_000),
      });
      status = res.status;
      attempts.push({ host: endpointHost, status });
      if (status === 200 || status === 202) break;
    } catch {
      status = 0;
      attempts.push({ host: endpointHost, status: 0 });
    }
  }
  return { host: clean.host, count: clean.urlList.length, status, attempts };
}

export async function relayIndexNow({
  fetchImpl = globalThis.fetch,
  mainOrigin = process.env.MAIN_ORIGIN || DEFAULT_MAIN_ORIGIN,
  mainFallbackOrigin = process.env.MAIN_FALLBACK_ORIGIN,
  seoOrigin = process.env.SEO_ORIGIN || DEFAULT_SEO_ORIGIN,
  seoFallbackOrigin = process.env.SEO_FALLBACK_ORIGIN,
} = {}) {
  const [seoManifest, mainManifest] = await Promise.all([
    fetchJsonWithFallback(fetchImpl, [seoOrigin, seoFallbackOrigin], '/api/indexnow/urls'),
    fetchJsonWithFallback(fetchImpl, [mainOrigin, mainFallbackOrigin], '/api/indexnow/urls'),
  ]);
  const results = [];
  for (const manifest of [seoManifest, mainManifest]) {
    if (!manifest) continue;
    results.push(await submitManifest(manifest, fetchImpl));
  }
  return results;
}

if (import.meta.main) {
  const results = await relayIndexNow();
  if (!results.length) {
    console.log('IndexNow relay skipped: no manifests available.');
  } else {
    for (const r of results) {
      console.log(`IndexNow ${r.host}: HTTP ${r.status} (${r.count} URLs) via ${r.attempts.map(a => `${a.host}=${a.status}`).join(', ')}`);
    }
  }
}
