import test from 'node:test';
import assert from 'node:assert/strict';
import {buildLeadPayload,labelFor} from '../src/leadFields.js';
const existing={name:' Test ',email:'test@example.test',businessName:'Studio',message:'Need a website',interest:'Professional'};
test('normalizes phone and retains package and questionnaire details',()=>{
 const payload=buildLeadPayload({...existing,phone:'+91 98765-43210',preferredContact:'PHONE',businessCategory:'RETAIL',projectType:'NEW_WEBSITE',budgetRange:'FROM_5000_TO_10000',leadSource:'REFERRAL'});
 assert.equal(payload.phone,'+919876543210');
 assert.equal(payload.message,'Interested in: Professional\nNeed a website');
 assert.equal(payload.preferredContact,'PHONE');
 assert.equal(payload.leadSource,'REFERRAL');
 assert.equal(labelFor('leadSource',payload.leadSource),'Referral');
});
test('legacy and optional fields work with email preference',()=>{
 const payload=buildLeadPayload(existing);
 assert.equal(payload.phone,null);assert.equal(payload.preferredContact,'EMAIL');assert.equal(payload.budgetRange,null);
 assert.equal(labelFor('businessCategory',null),'Not provided');
});
test('rejects invalid phone, missing phone preference and invalid questionnaire choices',()=>{
 assert.throws(()=>buildLeadPayload({...existing,phone:'abc'}),/valid mobile/);
 assert.throws(()=>buildLeadPayload({...existing,preferredContact:'PHONE'}),/phone call/);
 assert.throws(()=>buildLeadPayload({...existing,leadSource:'made-up'}),/available option/);
});
