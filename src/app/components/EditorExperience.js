'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Braces, ChevronRight } from 'lucide-react'
import { readTextSelection } from './editor/selection'
import {
    occupiedTextAndSurfaces,
    selectionGaps,
    selectionLine,
} from './editor/visualLines'
import { renderSelection } from './editor/decorations'

// Ordered source locations for the landmarks in the shared portfolio layout.
const sections = [
    {
        id: 'hero-section',
        firstLine: 1,
        file: 'heroContent.js',
        symbol: 'heroContent',
    },
    {
        id: 'about',
        firstLine: 10,
        gutterColor: 'blue',
        file: 'aboutContent.js',
        symbol: 'aboutContent',
    },
    {
        id: 'journey',
        firstLine: 25,
        gutterColor: 'violet',
        file: 'aboutContent.js',
        symbol: 'careerJourney',
    },
    {
        id: 'projects',
        firstLine: 40,
        gutterColor: 'green',
        file: 'projectsContent.js',
        symbol: 'projects',
    },
    {
        id: 'gamedev',
        firstLine: 89,
        gutterColor: 'gold',
        file: 'gameDevContent.js',
        symbol: 'gameDevContent',
    },
]

// This virtual outline belongs to the portfolio. Its line addresses survive reflow.
const experienceBodyLine = 90
const closingLine = 114
const footerLine = 115

// One entry per screen row. A wrapped logical line only needs its number printed once.
function makeRows(blocks, count) {
    const rows = []
    for (const [index, block] of blocks.entries()) {
        const next = blocks[index + 1]
        const end = next?.row ?? count
        const length = block.fullRows ?? end - block.row
        const lineCount = (next?.line ?? block.line + 1) - block.line
        for (let row = block.row; row < end; row++) {
            const offset = Math.floor(((row - block.row) * lineCount) / length)
            rows[row] = block.line + Math.min(offset, lineCount - 1)
        }
    }
    return rows
}

export default function EditorExperience({ name, role, featured }) {
    const [host, setHost] = useState(null)
    const [active, setActive] = useState(0)
    const paper = useRef(null)
    const numbers = useRef(null)
    const changes = useRef(null)
    const decorations = useRef(null)
    const map = useRef(null)
    const mini = useRef(null)
    const viewport = useRef(null)
    const status = useRef(null)
    const statusSection = useRef(null)
    const section = sections[active]

    // Mount the paper beside the content, outside the sticky header's stacking context.
    const attachTab = useCallback((tab) => {
        if (tab) setHost(document.getElementById('portfolio-document'))
    }, [])

    useEffect(() => {
        if (!host) return

        const landmarks = sections.map(({ id }) => document.getElementById(id))
        const header = document.querySelector('.site-header')
        const mapControl = map.current
        const content = [
            host.querySelector('main'),
            host.querySelector('footer'),
        ]
        const hasGutter = matchMedia('(min-width: 62rem)')
        let starts, origin, step, height, pageHeight, anchorInset
        let drag
        let pendingMapY
        let needsSelection = true
        let contentLeft
        let occupied
        let selectedLine
        let frame = 0
        let needsMeasure = true
        const experience = document.getElementById('gamedev')
        const summary = experience.querySelector('summary')
        const body = summary.nextElementSibling
        const footerDate = host.querySelector('footer time')
        let rows = []
        let previousLabels = ''
        const numberLabels = new Map()
        let activeLabel
        let currentSection = -1

        function measure() {
            const y = window.scrollY
            starts = landmarks.map((el) => y + el.getBoundingClientRect().top)
            pageHeight = document.documentElement.scrollHeight
            anchorInset =
                parseFloat(
                    getComputedStyle(document.documentElement).scrollPaddingTop
                ) || header.offsetHeight

            const rect = paper.current.getBoundingClientRect()
            contentLeft = hasGutter.matches
                ? numbers.current.getBoundingClientRect().right - rect.left
                : 0
            origin = y + rect.top
            height = rect.height
            step = parseFloat(getComputedStyle(numbers.current).lineHeight)
            if (!height || !Number.isFinite(step) || step <= 0) {
                rows = []
                return
            }
            const count = Math.ceil(height / step)
            // Pick the row containing each boundary. The body has zero visible rows
            // when folded. While animating, reveal lines against its unfolded height.
            const rowAt = (top) =>
                Math.min(
                    count,
                    Math.max(0, Math.round((top - rect.top) / step))
                )
            const centerRow = ({ top, height }) =>
                Math.floor((top + height / 2 - rect.top) / step)
            const summaryRect = summary.getBoundingClientRect()
            const summaryRow = centerRow(summaryRect)
            const bodyRow = rowAt(summaryRect.bottom)
            const afterBody = rowAt(experience.getBoundingClientRect().bottom)
            const blocks = sections.map(({ id, firstLine }, i) => ({
                row: id === 'gamedev' ? summaryRow : rowAt(starts[i] - y),
                line: firstLine,
            }))
            blocks[0].row = 0
            blocks.push(
                {
                    row: bodyRow,
                    line: experienceBodyLine,
                    fullRows: Math.max(1, Math.round(body.scrollHeight / step)),
                },
                { row: afterBody, line: closingLine },
                {
                    row: Math.max(
                        afterBody,
                        centerRow(footerDate.getBoundingClientRect())
                    ),
                    line: footerLine,
                }
            )
            rows = makeRows(blocks, count)
            if (!hasGutter.matches) return
            const labels = rows.map((line, i) =>
                line === rows[i - 1] ? '' : line
            )
            const labelText = labels.join('\n')
            if (labelText !== previousLabels) {
                const gutter = document.createDocumentFragment()
                numberLabels.clear()
                for (const [row, line] of labels.entries()) {
                    if (row) gutter.append('\n')
                    if (line === '') continue
                    const label = document.createElement('span')
                    label.textContent = line
                    gutter.append(label)
                    numberLabels.set(line, label)
                }
                numbers.current.replaceChildren(gutter)
                previousLabels = labelText
            }

            const changeBars = document.createDocumentFragment()
            for (const [index, { gutterColor }] of sections.entries()) {
                if (!gutterColor) continue
                const landmark = landmarks[index]
                let first, end
                if (landmark === experience) {
                    first = summaryRow
                    // Follow the visible body rows as the disclosure animates.
                    end = afterBody > bodyRow ? afterBody : first + 1
                } else {
                    const heading = landmark.querySelector('h2')
                    first = rowAt(heading.getBoundingClientRect().top)
                    end = rowAt(landmark.getBoundingClientRect().bottom) - 1
                }
                const bar = document.createElement('span')
                bar.dataset.color = gutterColor
                bar.style.setProperty('--row-index', first)
                bar.style.setProperty('--row-count', Math.max(1, end - first))
                changeBars.append(bar)
            }
            changes.current.replaceChildren(changeBars)

            starts.forEach((start, i) => {
                // The first section includes the header in the whole-page map.
                const top = i === 0 ? 0 : start
                const end = starts[i + 1] ?? pageHeight
                const band = mini.current.children[i]
                band.style.top = (top / pageHeight) * 100 + '%'
                band.style.height = ((end - top) / pageHeight) * 100 + '%'
            })
            viewport.current.style.height =
                Math.min(1, innerHeight / pageHeight) * 100 + '%'
        }

        function updateSelection() {
            const bounds = paper.current.getBoundingClientRect()
            const selection = readTextSelection(content, bounds)
            const focus = selection?.focus
            selectedLine = selectionLine(rows, focus, step)
            const gaps = selection
                ? selectionGaps(
                      selection.fragments,
                      step,
                      () => {
                          occupied ??= occupiedTextAndSurfaces(content, bounds)
                          return occupied
                      },
                      contentLeft
                  )
                : []
            renderSelection(decorations.current, focus, gaps)
            const label = numberLabels.get(selectedLine)
            if (label !== activeLabel) {
                activeLabel?.removeAttribute('data-active')
                label?.setAttribute('data-active', '')
                activeLabel = label
            }
        }

        function scrollPage(top) {
            window.scrollTo({ top, behavior: 'instant' })
            schedule()
        }

        function navigateMap(clientY) {
            const { top, height } = mapControl.getBoundingClientRect()
            if (!height || !drag) return
            scrollPage(
                ((clientY - top) / height) * pageHeight -
                    drag.grab * innerHeight
            )
        }

        function startDrag(event) {
            if (event.button !== 0 || drag) return
            const view = viewport.current.getBoundingClientRect()
            // Drag the existing window from its grab point. Track clicks center it.
            const grab =
                event.clientY >= view.top && event.clientY <= view.bottom
                    ? (event.clientY - view.top) / view.height
                    : 0.5
            event.preventDefault()
            mapControl.focus({ preventScroll: true })
            mapControl.setPointerCapture(event.pointerId)
            drag = { id: event.pointerId, grab }
            navigateMap(event.clientY)
        }

        function moveDrag(event) {
            if (event.pointerId !== drag?.id) return
            pendingMapY = event.clientY
            schedule()
        }

        function endDrag(event) {
            if (event.pointerId !== drag?.id) return
            if (pendingMapY !== undefined && event.type === 'pointerup') {
                navigateMap(pendingMapY)
            }
            pendingMapY = undefined
            drag = undefined
        }

        function navigateWithKey(event) {
            const max = Math.max(0, pageHeight - innerHeight)
            const y = window.scrollY
            const targets = {
                ArrowUp: y - 40,
                ArrowLeft: y - 40,
                ArrowDown: y + 40,
                ArrowRight: y + 40,
                PageUp: y - innerHeight,
                PageDown: y + innerHeight,
                Home: 0,
                End: max,
            }
            if (!Object.hasOwn(targets, event.key)) return
            event.preventDefault()
            scrollPage(targets[event.key])
        }

        function paint() {
            frame = 0
            if (needsMeasure) {
                measure()
                needsMeasure = false
                needsSelection = true
            }
            if (pendingMapY !== undefined) {
                const position = pendingMapY
                pendingMapY = undefined
                navigateMap(position)
            }
            const y = Math.max(0, window.scrollY)
            const remaining = Math.max(0, pageHeight - innerHeight - y)
            // Let short final sections reach the reading position at the end of the page.
            const endProgress = Math.max(0, 1 - remaining / anchorInset)
            const readingY =
                y + anchorInset + endProgress * (innerHeight - anchorInset)
            const index = Math.max(
                0,
                starts.findLastIndex((start) => start <= readingY + 1)
            )
            if (index !== currentSection) {
                setActive(index)
                currentSection = index
            }
            const max = Math.max(0, pageHeight - innerHeight)
            viewport.current.style.top =
                (Math.min(y, max) / pageHeight) * 100 + '%'
            const progress = max
                ? Math.round((Math.min(y, max) / max) * 100)
                : 0
            if (mapControl.getAttribute('aria-valuenow') !== String(progress)) {
                mapControl.setAttribute('aria-valuenow', progress)
            }

            if (needsSelection) {
                updateSelection()
                needsSelection = false
            }
            if (!rows.length) return
            const readingRow = Math.max(
                0,
                Math.min(
                    rows.length - 1,
                    Math.floor((readingY - origin) / step)
                )
            )
            const line = selectedLine ?? rows[readingRow]
            if (status.current.textContent !== String(line)) {
                status.current.textContent = line
                statusSection.current.textContent =
                    line === footerLine
                        ? 'footer'
                        : sections.findLast(
                              ({ firstLine }) => firstLine <= line
                          ).symbol
            }
        }

        function schedule() {
            if (!frame) frame = requestAnimationFrame(paint)
        }
        function invalidate() {
            needsMeasure = true
            occupied = undefined
            schedule()
        }
        function selectionChanged() {
            needsSelection = true
            schedule()
        }

        const mapListeners = {
            pointerdown: startDrag,
            pointermove: moveDrag,
            pointerup: endDrag,
            pointercancel: endDrag,
            lostpointercapture: endDrag,
            keydown: navigateWithKey,
        }
        // Filtering can replace a card without changing any section dimensions.
        const mutations = new MutationObserver(invalidate)
        for (const root of content)
            mutations.observe(root, {
                subtree: true,
                childList: true,
                characterData: true,
                attributes: true,
                attributeFilter: ['class', 'open', 'hidden'],
            })
        const observer = new ResizeObserver(invalidate)
        for (const element of [host, header, ...landmarks])
            observer.observe(element)
        for (const [type, listener] of Object.entries(mapListeners))
            mapControl.addEventListener(type, listener)
        document.addEventListener('selectionchange', selectionChanged)
        window.addEventListener('resize', invalidate)
        window.addEventListener('scroll', schedule, { passive: true })
        document.fonts.addEventListener('loadingdone', invalidate)
        schedule()
        return () => {
            mutations.disconnect()
            observer.disconnect()
            document.removeEventListener('selectionchange', selectionChanged)
            for (const [type, listener] of Object.entries(mapListeners))
                mapControl.removeEventListener(type, listener)
            window.removeEventListener('resize', invalidate)
            window.removeEventListener('scroll', schedule)
            document.fonts.removeEventListener('loadingdone', invalidate)
            cancelAnimationFrame(frame)
        }
    }, [host])

    return (
        <>
            <div
                ref={attachTab}
                className="editor-chrome"
                data-section={section.id}
                aria-hidden="true"
            >
                <div className="editor-file">
                    <b>JS</b>
                    <span>{section.file}</span>
                </div>
                <div className="editor-path">
                    <span className="editor-root-path">
                        <span>src</span>
                        <ChevronRight />
                        <span>app</span>
                        <ChevronRight />
                    </span>
                    <span>data</span>
                    <ChevronRight />
                    <span>{section.file}</span>
                    <ChevronRight />
                    <strong>{section.symbol}</strong>
                </div>
            </div>
            {host &&
                createPortal(
                    <div className="editor-layer">
                        <div
                            ref={paper}
                            className="editor-paper"
                            aria-hidden="true"
                        >
                            <pre ref={numbers} className="editor-numbers" />
                            <div ref={changes} className="editor-changes" />
                            <pre className="editor-code">
                                <span>const</span>
                                {' profile = {\n  name: '}
                                <i>{JSON.stringify(name)}</i>
                                {',\n  role: '}
                                <i>{JSON.stringify(role)}</i>
                                {featured && (
                                    <>
                                        {',\n  featured: '}
                                        <i>{JSON.stringify(featured)}</i>
                                    </>
                                )}
                                {'\n};'}
                            </pre>
                        </div>
                        <div
                            ref={decorations}
                            className="editor-selection"
                            aria-hidden="true"
                        />
                        <div
                            ref={map}
                            className="editor-map"
                            role="slider"
                            tabIndex={0}
                            aria-label="Page position"
                            aria-orientation="vertical"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={0}
                        >
                            <div
                                ref={mini}
                                className="editor-bands"
                                aria-hidden="true"
                            >
                                {sections.map(({ id }, i) => (
                                    <span key={id} data-active={i === active} />
                                ))}
                            </div>
                            <div
                                ref={viewport}
                                className="editor-map-window"
                                aria-hidden="true"
                            />
                        </div>
                        <div className="editor-status" aria-hidden="true">
                            <div>
                                <span>
                                    <Braces size={12} /> JavaScript
                                </span>
                                <span>
                                    <span ref={statusSection}>
                                        {sections[0].symbol}
                                    </span>
                                    <i />
                                    Ln <b ref={status}>1</b>
                                    <span className="editor-encoding">
                                        <i />
                                        UTF-8
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>,
                    host
                )}
        </>
    )
}
