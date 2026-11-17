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
                aria-label="Filter projects by technology"
                className="flex flex-wrap gap-2"
            >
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
            <p className="sr-only" role="status">
                {visibleCount} projects shown
            </p>
            <div
                id="project-grid"
                className="col-span-full grid gap-4 sm:grid-cols-2 lg:gap-5"
            >
                {entries.map(({ id, filters, featured, card }) => (
                    <div
                        key={id}
                        className={
                            featured ? 'min-w-0 sm:col-span-2' : 'min-w-0'
                        }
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
