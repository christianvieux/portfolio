function decoration(className, box) {
    const element = document.createElement('span')
    element.className = className
    element.style.left = box.left + 'px'
    element.style.top = box.top + 'px'
    element.style.height = box.bottom - box.top + 'px'
    return element
}

export function renderSelection(layer, focus, gaps) {
    if (!focus && !layer.firstChild) return
    const children = document.createDocumentFragment()
    for (const gap of gaps) {
        const mark = decoration('editor-gap', gap)
        mark.style.width = gap.right - gap.left + 'px'
        mark.style.backgroundPositionX = -gap.left + 'px'
        children.append(mark)
    }
    // A fresh cursor starts in its visible phase on every selection change.
    if (focus) children.append(decoration('editor-cursor', focus))
    layer.replaceChildren(children)
}
