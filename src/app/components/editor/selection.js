import { paperBox } from './visualLines'

// A range over several columns also returns element boxes. Measure its text only.
function* selectedTextRects(range, paper) {
    const root = range.commonAncestorContainer
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const fragment = document.createRange()
    const startsInText = range.startContainer.nodeType === Node.TEXT_NODE
    if (startsInText) walker.currentNode = range.startContainer
    let node = startsInText ? walker.currentNode : walker.nextNode()
    for (
        ;
        node;
        node = node === range.endContainer ? null : walker.nextNode()
    ) {
        const element = node.parentElement
        if (
            !range.intersectsNode(node) ||
            element.closest('[aria-hidden="true"], .sr-only')
        )
            continue
        const style = getComputedStyle(element)
        if (style.visibility !== 'visible' || style.userSelect === 'none')
            continue
        const start = node === range.startContainer ? range.startOffset : 0
        const end = node === range.endContainer ? range.endOffset : node.length
        if (start >= end) continue
        fragment.setStart(node, start)
        fragment.setEnd(node, end)
        for (const rect of fragment.getClientRects()) {
            if (rect.width && rect.height)
                yield { ...paperBox(rect, paper), node }
        }
    }
}

// Only portfolio text can own the active gutter line. A page-wide selection
// with its focus in browser chrome, navigation or a dialog keeps native styling.
export function readTextSelection(content, paper) {
    const selection = document.getSelection()
    if (!selection || selection.rangeCount !== 1 || selection.isCollapsed)
        return null
    if (
        ![selection.anchorNode, selection.focusNode].every((node) =>
            content.some((root) => root.contains(node))
        )
    )
        return null

    const range = selection.getRangeAt(0)
    const backward =
        selection.focusNode === range.startContainer &&
        selection.focusOffset === range.startOffset
    const fragments = Array.from(selectedTextRects(range, paper))
    const edge = backward ? fragments[0] : fragments.at(-1)
    if (!edge) return null

    // A collapsed range resolves nested inline and bidirectional text. At a
    // soft wrap, pick the boundary on the selected side of the break.
    const caret = range.cloneRange()
    caret.collapse(backward)
    const boundaries = Array.from(caret.getClientRects(), (rect) =>
        paperBox(rect, paper)
    )
    const boundary = boundaries.find(
        (box) =>
            box.bottom > box.top &&
            (selection.focusNode !== edge.node ||
                Math.abs(box.top - edge.top) < 1)
    )
    const focus = boundary ?? {
        ...edge,
        left: backward ? edge.left : edge.right,
    }
    return { fragments, focus }
}
