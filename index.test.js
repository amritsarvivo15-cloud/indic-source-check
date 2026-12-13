import test from 'node:test'
import assert from 'node:assert/strict'
import {check} from './index.js'

const turn = {question: 'गीता २.४७ समझाएँ', citations: ['bg:2.47'],
  answer: 'Synthetic explanation.', quotes: [], available: true}

test('wrong attached source and mixed citations', () => {
  assert.deepEqual(check({...turn, citations: ['गीता ६.२६']}), ['missing_source', 'wrong_source'])
  assert.deepEqual(check({...turn, citations: ['Gita 2:47', 'BG 6.26']}), ['wrong_source'])
  assert.deepEqual(check(turn), [])
})
test('new topic clears the earlier source from metadata and text', () => {
  const next = {...turn, previous: turn.citations, topicChanged: true,
    question: 'कल की योजना बनाओ', citations: []}
  assert.deepEqual(check({...next, citations: ['गीता २.४७']}), ['stale_source'])
  assert.deepEqual(check({...next, answer: 'Gita 2.47'}), ['stale_source'])
  assert.deepEqual(check(next), [])
})
test('failed retrieval permits an honest fallback only', () => {
  const fail = {...turn, available: false, citations: [], answer: 'स्रोत नहीं मिला।'}
  assert.deepEqual(check({...fail, quotes: ['Synthetic line']}), ['unsupported_quote'])
  assert.deepEqual(check({...fail, answer: '“काल्पनिक पंक्ति”'}), ['unsupported_quote'])
  assert.deepEqual(check({...fail, citations: turn.citations}), ['unverified_source'])
  assert.deepEqual(check(fail), [])
})
test('reject ambiguous input or missing retrieval state', () => {
  assert.throws(() => check({...turn, available: undefined}), TypeError)
  assert.throws(() => check({...turn, question: 'Gita 2.47 and BG 6.26'}), RangeError)
})
