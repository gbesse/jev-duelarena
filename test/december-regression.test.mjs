import test from 'node:test';
import assert from 'node:assert/strict';
import {bracket} from '../src/index.mjs';
test('invalid worker limits fail before attempting a duel',async()=>{
 for(const concurrency of [0,-1,1.5,NaN,65]){
  await assert.rejects(bracket(['a','b','c'],{concurrency,provider(){assert.fail('provider called');}}),/Invalid concurrency/);
 }
});
