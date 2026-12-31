import test from 'node:test';
import assert from 'node:assert/strict';
import {NEW_YEAR_WISH_START,NEW_YEAR_WISH_END,isNewYearGreetingActive} from '../src/newYearTiming.js';
test('New Year wishes respect the exact IST start and 23:59 cutoff',()=>{
 assert.equal(NEW_YEAR_WISH_START,Date.parse('2026-12-31T18:30:00Z'));
 assert.equal(NEW_YEAR_WISH_END,Date.parse('2027-01-01T18:29:00Z'));
 assert.equal(isNewYearGreetingActive(NEW_YEAR_WISH_START-1),false);
 assert.equal(isNewYearGreetingActive(NEW_YEAR_WISH_START),true);
 assert.equal(isNewYearGreetingActive(NEW_YEAR_WISH_END-1),true);
 assert.equal(isNewYearGreetingActive(NEW_YEAR_WISH_END),false);
 assert.equal(isNewYearGreetingActive(NEW_YEAR_WISH_END+86400000),false);
});
