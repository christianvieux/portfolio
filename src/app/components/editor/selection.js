// A range over several columns also returns element boxes. Measure its text only.
function* selectedTextRects(range) {
    const root = range.commonAncestorContainer
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const fragment = document.createRange()
    let node = root.nodeType === Node.TEXT_NODE ? root : walker.nextNode()
    for (; node; node = walker.nextNode()) {
        const element = node.parentElement
        if (
            !range.intersectsNode(node) ||
            element.closest('[aria-hidden="true"], .sr-only') ||
            getComputedStyle(element).visibility !== 'visible'
        )
            continue
        const start = node === range.startContainer ? range.startOffset : 0
        const end = node === range.endContainer ? range.endOffset : node.length
        if (start >= end) continue
        fragment.setStart(node, start)
        fragment.setEnd(node, end)
        for (const rect of fragment.getClientRects()) {
            if (rect.width && rect.height) yield rect
        }
    }
}

// Only portfolio text can own the active gutter line. A page-wide selection
// with its focus in browser chrome, navigation or a dialog keeps native styling.
export function selectionFocusRect(content) {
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
    let endpoint = null
    for (const rect of selectedTextRects(range)) {
        endpoint = rect
        if (backward) break
    }
    return endpoint
}
