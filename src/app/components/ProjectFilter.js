'use client'

import { useEffect, useRef, useState } from 'react'
import { ProjectStatuses } from './ProjectAvailability'
import useProjectStatuses from './useProjectStatuses'

const categories = [
    ['all', 'All projects'],
    ['interactive', 'Interactive demos'],
    ['showcase', 'Showcase only'],
]

export default function ProjectFilter({ filters, entries }) {
    const [category, setCategory] = useState('all')
    const [technology, setTechnology] = useState('all')
    const grid = useRef(null)
    const visibleEntries = entries.filter(
        ({ interactive, filters }) =>
            (category === 'all' ||
                interactive === (category === 'interactive')) &&
            (technology === 'all' || filters.includes(technology))
    )
    const showStatuses = visibleEntries.some(({ managed }) => managed)
    const statuses = useProjectStatuses(showStatuses, grid)

    useEffect(() => {
        grid.current.scrollLeft = 0
    }, [category, technology])

    return (
        <>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <div
                    role="group"
                    aria-label="Demo availability"
                    className="flex flex-wrap gap-x-1.5"
                >
                    {categories.map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={category === id}
                            aria-controls="project-grid"
                            onClick={() => setCategory(id)}
                            className="filter-button"
                        >
                            <span>{label}</span>
                        </button>
                    ))}
                </div>
                <select
                    aria-label="Filter by technology"
                    aria-controls="project-grid"
                    value={technology}
                    onChange={(event) => setTechnology(event.target.value)}
                    className="min-h-11 max-w-full rounded-md bg-panel px-2 text-sm text-subtle"
                >
                    {filters.map(({ id, label }) => (
                        <option key={id} value={id}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>
            <p className="sr-only" role="status">
                {visibleEntries.length} projects shown
            </p>
            <div
                id="project-grid"
                ref={grid}
                role="region"
                aria-label="Project results"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The mobile scroll region needs keyboard focus.
                tabIndex={visibleEntries.length > 1 ? 0 : undefined}
                className="project-grid col-span-full grid min-w-0 gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
            >
                <ProjectStatuses.Provider value={statuses}>
                    {visibleEntries.map(({ id, card }) => (
                        <div key={id} className="min-w-0">
                            {card}
                        </div>
                    ))}
                </ProjectStatuses.Provider>
                {!visibleEntries.length && (
                    <p className="text-sm text-subtle">
                        No projects match these filters.
                    </p>
                )}
            </div>
        </>
    )
}
