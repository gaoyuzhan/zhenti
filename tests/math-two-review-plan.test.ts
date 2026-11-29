import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { assistantMathTwoWrongBatches } from '../src/data/assistant-wrong-batches';
import { getMathTwoReviewTopic, mathTwoReviewNotes } from '../src/data/math-two-review-plan';

test('November 29 Math II review imports 125 recorded questions and two priority questions, without duplicates', () => {
  const batch = assistantMathTwoWrongBatches.find((item) => item.id === 'math2-full-review-20261129');
  assert.ok(batch);
  assert.equal(batch.items.length, 127);
  assert.equal(new Set(batch.items.map((item) => item.year + '-' + item.question)).size, 127);
  for (const item of batch.items) {
    const paper = readFileSync(new URL('../content/math-two-exams/chapters/' + item.year + '.md', import.meta.url), 'utf8');
    assert.match(paper, new RegExp('^### 第\\s*' + item.question + '\\s*题(?:\\D|$)', 'm'));
    assert.notEqual(getMathTwoReviewTopic(item.year, item.question).topic, '待分类');
  }
  assert.ok(mathTwoReviewNotes['2019-22'].includes('待核对'));
  assert.ok(mathTwoReviewNotes['2019-23'].includes('待核对'));
  assert.deepEqual(batch.items.filter((item) => item.year === 2024 && item.question >= 17).map((item) => item.question), [18, 20, 21]);
});
