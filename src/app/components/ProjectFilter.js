'use client'

import { useState } from 'react'

export default function ProjectFilter({ filters, entries }) {
    const [activeFilter, setActiveFilter] = useState('all')
    const visibleCount = entries.filter(
        ({ filters }) =>
            activeFilter === 'all' || filters.includes(activeFilter)
    ).length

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
                <div className="flex flex-wrap gap-2">
                    {filters.map(({ id, label }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={activeFilter === id}
                            aria-controls="project-grid"
                            onClick={() => setActiveFilter(id)}
                            className="filter-button"
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            <p className="sr-only" role="status">
                {visibleCount} projects shown
            </p>
            <div
                id="project-grid"
                className="project-grid col-span-full grid gap-4"
            >
                {entries.map(({ id, filters, card }) => (
                    <div
                        key={id}
                        className="min-w-0"
                        hidden={
                            activeFilter !== 'all' &&
                            !filters.includes(activeFilter)
                        }
                    >
                        {card}
                    </div>
                ))}
            </div>
        </>
    )
}
