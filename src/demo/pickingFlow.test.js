import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initialState, reducer } from './pickingFlow.js'

const run = (steps, from = initialState) =>
  steps.reduce((state, [type, tote]) => reducer(state, { type, tote }), from)

const atFirstPick = run([['load', 'A'], ['load', 'B'], ['arrive']])

test('a full run ends with everything unloaded and no exceptions', () => {
  const end = run([
    ['scan'], ['put', 'A'], ['put', 'A'], ['put', 'B'], ['complete', 'A'], ['complete', 'B'], ['arrive'],
    ['scan'], ['put', 'B'], ['put', 'B'], ['complete', 'B'], ['arrive'],
    ['unload', 'A'], ['unload', 'B'],
  ], atFirstPick)
  assert.equal(end.stage, 'done')
  assert.deepEqual(end.exceptions, [])
})

test('items cannot go in a tote before the scan, or past what it needs', () => {
  assert.equal(run([['put', 'A']], atFirstPick).counts.A, 0)
  assert.equal(run([['scan'], ['put', 'B'], ['put', 'B']], atFirstPick).counts.B, 1)
})

test('a tote that is not full cannot be completed', () => {
  assert.equal(run([['scan'], ['put', 'A'], ['complete', 'A']], atFirstPick).closed.A, null)
})

test('item missing asks which tote, then records how many are short', () => {
  const asking = run([['scan'], ['put', 'A'], ['itemMissing']], atFirstPick)
  assert.equal(asking.choosingTote, true)
  const after = run([['chooseTote', 'A']], asking)
  assert.deepEqual(after.exceptions, [{ tote: 'A', item: 'Lemon hand soap', short: 1 }])
  assert.equal(after.stage, 'pick')
})

test('item missing on the last open tote moves the robot on', () => {
  const state = run([['scan'], ['put', 'A'], ['put', 'A'], ['complete', 'A'], ['itemMissing']], atFirstPick)
  assert.equal(state.stage, 'drive')
  assert.equal(state.exceptions[0].tote, 'B')
})

test('a full tote cannot have an exception', () => {
  const state = run([['scan'], ['put', 'B'], ['itemMissing']], atFirstPick)
  assert.equal(state.exceptions[0].tote, 'A')
})

test('no action works while offline, and the picks are kept', () => {
  const offline = run([['scan'], ['put', 'A'], ['cut'], ['put', 'A']], atFirstPick)
  assert.equal(offline.counts.A, 1)
  assert.equal(run([['reconnect'], ['put', 'A']], offline).counts.A, 2)
})
