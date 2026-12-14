import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const sitemap=await readFile('dist/sitemap.xml','utf8');
const robots=await readFile('dist/robots.txt','utf8');
const paths=['/','/services','/portfolio','/pricing','/about','/contact','/website-development-guntur','/restaurant-website-development','/ecommerce-website-development','/maintenance','/service-policy'];
for(const p of paths){
 const html=await readFile(p==='/'?'dist/index.html':'dist'+p+'.html','utf8');
 assert.match(html,/<h1[ >]/,p+' has a visible heading');
 assert.match(html,/<meta name="robots" content="index, follow">/);
 const canonical=html.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
 assert.ok(canonical);
 assert.ok(sitemap.includes('<loc>'+canonical+'</loc>'));
 assert.equal(new URL(canonical).pathname,p);
 assert.ok(!html.includes('<div id="root"></div>'),'Page is pre-rendered');
}
for(const p of ['/admin','/customer','/privacy','/404']){
 const html=await readFile('dist'+p+'.html','utf8');
 assert.match(html,/<meta name="robots" content="noindex, follow">/);
 assert.ok(!sitemap.includes(p+'</loc>'));
 if(['/admin','/customer'].includes(p))assert.ok(!html.includes('type="password"'));
}
const home=await readFile('dist/index.html','utf8');
assert.match(home,/application\/ld\+json/);
assert.ok(home.includes('href="/restaurant-website-development"'));
assert.ok(home.includes('href="/ecommerce-website-development"'));
assert.ok(robots.includes('/sitemap.xml'));
console.log('Static SEO build checks passed.');

const {readdir}=await import('node:fs/promises');
const assets=await readdir('dist/assets');
for(const prefix of ['Admin-','CustomerPortal-']){
 const chunk=assets.find(x=>x.startsWith(prefix)&&x.endsWith('.js'));
 assert.ok(chunk,'Expected separate private workspace chunk: '+prefix);
 assert.ok(!home.includes('/assets/'+chunk),'Private workspace should not be directly loaded by home HTML');
}
console.log('Private workspace chunk checks passed.');
