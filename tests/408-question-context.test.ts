import assert from 'node:assert/strict';
import test from 'node:test';
import { get408Prerequisites } from '../src/lib/408-question-context';

test('408 linked questions retain the required earlier question context', () => {
  assert.deepEqual(get408Prerequisites(2023, 44), [43]);
  assert.deepEqual(get408Prerequisites(2017, 45), [43, 44]);
  assert.deepEqual(get408Prerequisites(2014, 43), [42]);
  assert.deepEqual(get408Prerequisites(2026, 44), [43]);
  assert.deepEqual(get408Prerequisites(2023, 43), []);
});
