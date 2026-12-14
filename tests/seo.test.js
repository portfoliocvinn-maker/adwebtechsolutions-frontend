import test from 'node:test';
import assert from 'node:assert/strict';
import {routeFor,legacyDestination,seoFor,publicRoutes,staticRoutes,siteOrigin,structuredData} from '../src/seo.js';
const url=path=>new URL(path,siteOrigin);
test('clean routes and legacy hash routes continue working',()=>{
 for(const p of ['/services','/portfolio','/pricing','/admin','/customer','/restaurant-website-development']){
  assert.equal(routeFor(url(p)),p);
  assert.equal(routeFor(url('/#'+p)),p);
  assert.equal(legacyDestination(url('/#'+p)),p);
 }
 assert.equal(routeFor(url('/#/?section=pricing')),'/');
 assert.equal(legacyDestination(url('/#/?section=pricing')),null);
 assert.equal(legacyDestination(url('/#/contact?interest=Restaurant%20website')),'/contact?interest=Restaurant%20website');
 assert.equal(routeFor(url('/#/services/custom-service')),'/services/custom-service');
 assert.equal(legacyDestination(url('/#/services/custom-service')),null);
 assert.equal(routeFor(url('/services/#/admin')),'/services');
});
test('unique canonical public routes and private pages excluded',()=>{
 const canonicals=new Set(publicRoutes.map(p=>seoFor(p).canonical));
 assert.equal(canonicals.size,publicRoutes.length);
 for(const p of publicRoutes){assert.equal(seoFor(p).indexable,true);assert.ok(seoFor(p).title.includes('ADWebTechSolutions'));assert.ok(seoFor(p).description.length>40);}
 for(const p of ['/admin','/customer','/privacy','/404','/unknown']){assert.equal(seoFor(p).indexable,false);assert.ok(!publicRoutes.includes(p));}
 assert.ok(staticRoutes.includes('/admin'));assert.ok(staticRoutes.includes('/customer'));
 assert.equal(structuredData().address.addressLocality,'Guntur');
});
