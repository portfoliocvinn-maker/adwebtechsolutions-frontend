import test from 'node:test';
import assert from 'node:assert/strict';
import {withIndustryDefaults,safeDemoUrl} from '../src/industryCatalogue.js';
import {homeHref,homeSection} from '../src/homeNavigation.js';
test('old CMS snapshots preserve existing fields and receive new defaults',()=>{
 const old={services:[{title:'My service'}],plans:[],demos:[],projects:[],testimonials:[]};
 const next=withIndustryDefaults(old);
 assert.deepEqual(next.services,old.services);
 assert.equal(next.industryPackages.length,3);
 assert.equal(next.liveDemos.length,2);
 assert.equal(old.liveDemos,undefined);
});
test('explicitly empty new sections stay empty',()=>{
 const next=withIndustryDefaults({industryPackages:[],liveDemos:[]});
 assert.deepEqual(next.industryPackages,[]);
 assert.deepEqual(next.liveDemos,[]);
});
test('external demo links require HTTPS and reject credentials',()=>{
 assert.equal(safeDemoUrl('https://example.com/'),'https://example.com/');
 for(const u of ['javascript:alert(1)','http://example.com','https://u:p@example.com','/demo'])assert.equal(safeDemoUrl(u),null);
});
test('new home sections support smooth navigation links',()=>{
 for(const id of ['industry-packages','live-demos'])assert.equal(homeSection(homeHref(id)),id);
});
