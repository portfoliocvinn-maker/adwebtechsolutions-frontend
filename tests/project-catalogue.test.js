import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultProjects,groupedProjects,projectCategory,withProjectCategories} from '../src/projectCatalogue.js';
test('six requested links are grouped and ordered',()=>{
 const groups=groupedProjects(defaultProjects);
 assert.deepEqual(groups.map(g=>[g.label,g.projects.map(p=>p.domain)]),[
  ['Business Websites',['owntag.in','ownmymedicine.in','portfoliocv.in']],
  ['Personal Branding & Portfolios',['vajrabilash.in','revathiyeduri.in','teamjayadeepika.com']]
 ]);
});
test('legacy projects are classified without overwriting existing CMS choices',()=>{
 assert.equal(projectCategory({domain:'WWW.VAJRABILASH.IN'}),'personal');
 assert.equal(projectCategory({domain:'owntag.in',category:'personal'}),'personal');
 assert.equal(projectCategory({domain:'example.com'}),'other');
 assert.deepEqual(withProjectCategories({projects:[]}).projects,[]);
 const legacy={domain:'owntag.in',name:'Custom display name',image:'example-image'};
 assert.deepEqual(withProjectCategories({projects:[legacy]}).projects,[{...legacy,category:'business'}]);
 assert.equal(legacy.category,undefined);
});
