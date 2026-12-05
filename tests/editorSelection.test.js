import assert from 'node:assert/strict'
import test from 'node:test'
import {
    makeRows,
    paperBox,
    selectionGaps,
    selectionLine,
} from '../src/app/components/editor/visualLines.js'

const step = 24
const left = { left: 20, right: 80, top: 21, bottom: 51 }
const right = { left: 300, right: 380, top: 21, bottom: 51 }
const gap = { ...left, left: 80, right: 300 }
const empty = () => []

test('rows remain consecutive from Projects to the footer as the layout grows', () => {
    const anchors = [
        { row: 0, line: 1 },
        { row: 35, line: 40 },
    ]
    for (const count of [55, 135, 171]) {
        const rows = makeRows(anchors, count)
        assert.deepEqual(
            rows.slice(35),
            Array.from({ length: count - 35 }, (_, i) => 40 + i)
        )
    }
})

test('the gutter is inactive without a selection endpoint', () => {
    assert.equal(selectionLine([10, 11, 12], null, step), undefined)
    assert.equal(selectionLine([10, 11, 12], left, step), 11)
})

test('scrolling preserves the endpoint and its logical line on the paper', () => {
    const rows = [10, 11, 11, 12]
    for (const scroll of [0, 150, 900]) {
        const paper = { left: 0, top: 100 - scroll }
        const focus = paperBox(
            { left: 20, right: 20, top: 150 - scroll, bottom: 170 - scroll },
            paper
        )
        assert.equal(selectionLine(rows, focus, step), 11)
    }
})

test('a gap needs two selected fragments on the same rendered row', () => {
    assert.deepEqual(selectionGaps([], step, empty), [])
    assert.deepEqual(selectionGaps([left], step, empty), [])
    assert.deepEqual(selectionGaps([right], step, empty), [])
    assert.deepEqual(selectionGaps([right, left], step, empty), [gap])
    assert.deepEqual(
        selectionGaps([left, { ...right, top: 45, bottom: 75 }], step, empty),
        []
    )
})

test('partial selections join only at their selected character boundaries', () => {
    const occupied = () => [left, right]
    assert.deepEqual(
        selectionGaps(
            [
                { ...left, left: 40 },
                { ...right, right: 320 },
            ],
            step,
            occupied
        ),
        [gap]
    )
    assert.deepEqual(
        selectionGaps([{ ...left, right: 60 }, right], step, occupied),
        []
    )
    assert.deepEqual(
        selectionGaps([left, { ...right, left: 320 }], step, occupied),
        []
    )
})

test('neighboring text, icons and control padding block the whole gap', () => {
    const obstruction = { ...gap, left: 90, right: 91 }
    assert.deepEqual(
        selectionGaps([left, right], step, () => [obstruction]),
        []
    )
    assert.deepEqual(
        selectionGaps([left, right], step, () => [
            { ...obstruction, top: 50, bottom: 80 },
        ]),
        []
    )
    assert.deepEqual(
        selectionGaps([left, right], step, () => [
            { ...obstruction, top: 51, bottom: 80 },
        ]),
        [gap]
    )
})

test('overlap or a common gutter cell alone does not join incompatible text', () => {
    const small = { ...right, top: 30, bottom: 42 }
    const shifted = { ...right, top: 26, bottom: 56 }
    assert.deepEqual(selectionGaps([left, small], step, empty), [])
    assert.deepEqual(selectionGaps([left, shifted], step, empty), [])
})

test('a surface permits gaps within its own contents and protects its outer edge', () => {
    const a = { ...left, node: 'heading' }
    const b = { ...right, node: 'description' }
    const container = { contains: (node) => node === a.node || node === b.node }
    const occupied = () => [{ ...gap, container }]
    assert.deepEqual(selectionGaps([a, b], step, occupied), [gap])
    assert.deepEqual(
        selectionGaps([a, { ...b, node: 'another card' }], step, occupied),
        []
    )
})

test('a broad selection includes clear leading space from the gutter, ending at the first text', () => {
    const origin = 8
    const prefix = { ...left, left: origin, right: left.left }
    const occupied = () => [left, right]
    for (const fragments of [
        [left, right],
        [right, left],
    ]) {
        assert.deepEqual(selectionGaps(fragments, step, occupied, origin), [
            prefix,
            gap,
        ])
    }
    assert.deepEqual(selectionGaps([right], step, occupied, origin), [])
    assert.deepEqual(
        selectionGaps([{ ...left, left: 30 }, right], step, occupied, origin),
        [gap]
    )
})

test('wrapped rows get independent leading space unless text or a surface occupies it', () => {
    const next = { ...left, top: 55, bottom: 85 }
    const icon = { ...left, left: 5, right: 15 }
    const gaps = selectionGaps([left, next], step, () => [left, next, icon], 0)
    assert.deepEqual(gaps, [{ ...next, left: 0, right: 20 }])
})
