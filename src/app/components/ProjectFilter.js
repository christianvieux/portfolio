'use client'

import { useState } from 'react'

export default function ProjectFilter({ filters, entries }) {
    const [activeFilter, setActiveFilter] = useState('all')
    const visibleEntries = entries.filter(
        ({ filters }) =>
            activeFilter === 'all' || filters.includes(activeFilter)
    )

    return (
        <>
            <div
                role="group"
                aria-labelledby="project-filter-label"
                className="flex flex-col items-start gap-1.5 lg:flex-row lg:items-center lg:gap-3"
            >
                <span
                    id="project-filter-label"
                    className="text-xs font-medium text-subtle"
                >
                    Filter by technology
                </span>
                <div className="flex flex-wrap gap-x-1.5 gap-y-0.5">
                    {filters.map(({ id, label }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={activeFilter === id}
                            aria-controls="project-grid"
                            onClick={() => setActiveFilter(id)}
                            className="filter-button"
                        >
                            <span>{label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <p className="sr-only" role="status">
                {visibleEntries.length} projects shown
            </p>
            <div
                id="project-grid"
                className="project-grid col-span-full grid gap-4"
            >
                {visibleEntries.map(({ id, card }) => (
                    <div key={id} className="min-w-0">
                        {card}
                    </div>
                ))}
            </div>
        </>
    )
}
