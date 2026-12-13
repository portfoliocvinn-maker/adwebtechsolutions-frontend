import test from 'node:test';
import assert from 'node:assert/strict';
import {homeNav,homeHref,homeSection,scrollHome} from '../src/homeNavigation.js';
test('every home navigation link resolves to its section',()=>{
 for(const id of [...homeNav.map(x=>x[1]),'contact'])assert.equal(homeSection(homeHref(id)),id);
});
test('ordinary routes and unrecognized section names do not trigger home scrolling',()=>{
 for(const hash of ['#/admin','#/contact?section=contact','#/services','#/','', '#/?section=unknown'])assert.equal(homeSection(hash),null);
});
test('scroll accounts for sticky header and honors reduced motion',()=>{
 const calls=[];let reduced=false;
 globalThis.document={getElementById:id=>id==='services'||id==='home'?{getBoundingClientRect:()=>({top:400}),focus:opts=>calls.push(opts)}:null,querySelector:()=>({getBoundingClientRect:()=>({height:80})})};
 globalThis.window={scrollY:100,matchMedia:()=>({matches:reduced}),scrollTo:opts=>calls.push(opts)};
 try{
  scrollHome('services');
  assert.deepEqual(calls,[{preventScroll:true},{top:408,behavior:'smooth'}]);
  calls.length=0;reduced=true;scrollHome('home');
  assert.deepEqual(calls,[{preventScroll:true},{top:0,behavior:'instant'}]);
  calls.length=0;scrollHome('unknown');assert.equal(calls.length,0);
 }finally{delete globalThis.window;delete globalThis.document;}
});
