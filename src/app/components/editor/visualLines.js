// All geometry is relative to the paper, including when the selection is offscreen.
export function paperBox(rect, paper) {
    return {
        left: rect.left - paper.left,
        right: rect.right - paper.left,
        top: rect.top - paper.top,
        bottom: rect.bottom - paper.top,
    }
}

function visualRow(box, step) {
    return Math.floor((box.top + box.bottom) / (2 * step))
}

export function selectionLine(rows, focus, step) {
    return focus ? rows[visualRow(focus, step)] : undefined
}

export function makeRows(blocks, count) {
    const rows = []
    for (const [index, block] of blocks.entries()) {
        const next = blocks[index + 1]
        const end = next?.row ?? count
        const length = end - block.row
        const lineCount = next ? next.line - block.line : length
        for (let row = block.row; row < end; row++) {
            rows[row] =
                block.line + Math.floor(((row - block.row) * lineCount) / length)
        }
    }
    return rows
}

function gapBetween(left, right) {
    const top = Math.max(left.top, right.top)
    const bottom = Math.min(left.bottom, right.bottom)
    const height = Math.max(left.bottom - left.top, right.bottom - right.top)
    // Different font sizes or baselines can share a gutter cell. Only join
    // fragments whose ink bands agree to within normal font-metric variation.
    if (right.left <= left.right || bottom - top < height * 0.9) return null
    return { left: left.right, right: right.left, top, bottom }
}

function overlaps(a, b) {
    return (
        a.left < b.right &&
        b.left < a.right &&
        a.top < b.bottom &&
        b.top < a.bottom
    )
}

export function selectionGaps(fragments, step, occupiedAreas, contentLeft) {
    const rows = new Map()
    for (const fragment of fragments) {
        const row = visualRow(fragment, step)
        if (!rows.has(row)) rows.set(row, [])
        rows.get(row).push(fragment)
    }

    const gaps = []
    for (const row of rows.values()) {
        row.sort((a, b) => a.left - b.left)
        const first = row[0]
        // A selection continuing onto another row or across an aligned gap
        // includes the visual line start only if its entire prefix is empty.
        const includesStart =
            rows.size > 1 ||
            row.some((fragment, i) => i > 0 && gapBetween(row[i - 1], fragment))
        if (includesStart && contentLeft < first.left) {
            const prefix = {
                left: contentLeft,
                right: first.left,
                top: first.top,
                bottom: first.bottom,
            }
            if (!occupiedAreas().some((area) => overlaps(area, prefix)))
                gaps.push(prefix)
        }
        for (let i = 1; i < row.length; i++) {
            const left = row[i - 1]
            const right = row[i]
            const gap = gapBetween(left, right)
            if (!gap) continue
            const blocked = occupiedAreas().some(
                (area) =>
                    overlaps(area, gap) &&
                    !(
                        area.container?.contains(left.node) &&
                        area.container.contains(right.node)
                    )
            )
            if (!blocked) gaps.push(gap)
        }
    }
    return gaps
}

// Whole text runs also protect the unselected part of an endpoint. Surface
// boxes protect control padding, media and the boundaries between cards.
export function occupiedTextAndSurfaces(content, paper) {
    const areas = []
    const range = document.createRange()
    for (const root of content) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
        while (walker.nextNode()) {
            range.selectNodeContents(walker.currentNode)
            for (const rect of range.getClientRects()) {
                if (rect.width && rect.height) areas.push(paperBox(rect, paper))
            }
        }
        const surfaces = root.querySelectorAll(
            'article, a, button, summary, input, select, textarea, img, svg, video, canvas, iframe, .journey-marker, [aria-hidden="true"], [role="img"], [inert]'
        )
        for (const container of surfaces) {
            for (const rect of container.getClientRects()) {
                areas.push({ ...paperBox(rect, paper), container })
            }
        }
    }
    return areas
}
