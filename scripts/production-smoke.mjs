import assert from 'node:assert/strict';
const site=process.env.SITE_URL||'https://adwebtechsolutions-frontend.vercel.app';
const api=process.env.API_URL||'https://adwebtechsolutions-backend-production.up.railway.app';
async function get(url,options={}){
 const r=await fetch(url,{...options,signal:AbortSignal.timeout(20000)});
 return r;
}
for(const route of ['/','/services','/pricing','/maintenance','/service-policy','/restaurant-website-development','/ecommerce-website-development','/admin','/customer']){
 const r=await get(site+route);
 assert.equal(r.status,200,route);
 const html=await r.text();
 assert.ok(html.includes('<h1'),route+' missing heading');
 assert.ok(r.headers.get('content-security-policy')?.includes("frame-ancestors 'none'"),route+' missing CSP');
 if(['/admin','/customer'].includes(route))assert.ok(html.includes('noindex, follow'),route+' missing noindex');
 console.log('PASS '+route);
}
const sitemap=await get(site+'/sitemap.xml');assert.equal(sitemap.status,200);const xml=await sitemap.text();assert.ok(xml.includes('/maintenance</loc>'));assert.ok(!xml.includes('/admin</loc>'));assert.ok(!xml.includes('/customer</loc>'));
const robots=await get(site+'/robots.txt');assert.equal(robots.status,200);assert.ok((await robots.text()).includes('/sitemap.xml'));
const health=await get(api+'/api/health');assert.equal(health.status,200);
const content=await get(api+'/api/content',{headers:{Origin:site}});assert.equal(content.status,200);assert.equal(content.headers.get('access-control-allow-origin'),site);
const assistant=await get(api+'/api/assistant/status');assert.equal(assistant.status,200);assert.equal(typeof (await assistant.json()).aiAvailable,'boolean');
for(const path of ['/api/admin/overview','/api/customer/profile']){const r=await get(api+path);assert.equal(r.status,401,path+' must require authentication');}
console.log('PASS sitemap, robots, health, content/CORS, assistant status and anonymous access checks. No data was written.');
