import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const config=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));
test('global browser policy protects pages and permits the production API',()=>{
 const h=Object.fromEntries(config.headers.find(x=>x.source==='/(.*)').headers.map(x=>[x.key,x.value]));
 const csp=h['Content-Security-Policy'];
 assert.ok(csp.includes("script-src 'self';"));
 assert.ok(csp.includes("object-src 'none'"));
 assert.ok(csp.includes("frame-ancestors 'none'"));
 assert.ok(csp.includes('connect-src \'self\' https://adwebtechsolutions-backend-production.up.railway.app'));
 assert.ok(csp.includes("img-src 'self' https: data: blob:"));
 assert.equal(h['X-Content-Type-Options'],'nosniff');
 assert.equal(h['X-Frame-Options'],'DENY');
});
test('private login pages remain non-indexable and non-cacheable',()=>{
 for(const route of ['/admin','/customer']){
  const h=Object.fromEntries(config.headers.find(x=>x.source===route).headers.map(x=>[x.key,x.value]));
  assert.equal(h['Cache-Control'],'no-store');
  assert.match(h['X-Robots-Tag'],/noindex/);
 }
});
