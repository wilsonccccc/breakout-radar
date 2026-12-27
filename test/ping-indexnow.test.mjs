import assert from 'node:assert/strict';
import test from 'node:test';
import { relayIndexNow, submitManifest } from '../scripts/ping-indexnow.mjs';

test('submitManifest posts directly to Bing IndexNow and stops on 200/202', async () => {
  const posted = [];
  const result = await submitManifest({
    host: 'seo.qyqr.site',
    key: 'abcdef1234567890',
    keyLocation: 'https://seo.qyqr.site/abcdef1234567890.txt',
    urlList: ['https://seo.qyqr.site/', 'https://evil.example/drop'],
  }, async (url, init) => {
    posted.push({ url, body: JSON.parse(init.body) });
    return new Response('', { status: 200 });
  });
  assert.equal(result.status, 200);
  assert.equal(result.count, 1);
  assert.equal(posted.length, 1);
  assert.equal(posted[0].url, 'https://www.bing.com/indexnow');
  assert.deepEqual(posted[0].body.urlList, ['https://seo.qyqr.site/']);
});

test('relayIndexNow falls back to SEO_FALLBACK_ORIGIN on 403 and submits both domains', async () => {
  const submittedHosts = [];
  const results = await relayIndexNow({
    seoFallbackOrigin: 'https://breakout-seo.demo.workers.dev',
    fetchImpl: async (url, init) => {
      const href = String(url);
      if (href === 'https://seo.qyqr.site/api/indexnow/urls') return new Response(null, { status: 403 });
      if (href === 'https://breakout-seo.demo.workers.dev/api/indexnow/urls') {
        return Response.json({
          host: 'seo.qyqr.site',
          key: 'seoindexnowkey1234',
          keyLocation: 'https://seo.qyqr.site/seoindexnowkey1234.txt',
          urlList: ['https://seo.qyqr.site/guides/demo'],
        });
      }
      if (href === 'https://www.qyqr.site/api/indexnow/urls') {
        return Response.json({
          host: 'www.qyqr.site',
          key: 'breakoutmainindexnow2026qyqr01',
          keyLocation: 'https://www.qyqr.site/breakoutmainindexnow2026qyqr01.txt',
          urlList: ['https://www.qyqr.site/tools/demo'],
        });
      }
      if (href === 'https://www.bing.com/indexnow') {
        const body = JSON.parse(init.body);
        submittedHosts.push(body.host);
        return new Response('', { status: 202 });
      }
      throw new Error('Unexpected fetch: ' + href);
    },
  });
  assert.equal(results.length, 2);
  assert.deepEqual(submittedHosts.sort(), ['seo.qyqr.site', 'www.qyqr.site']);
  assert.ok(results.every(r => r.status === 202));
});
