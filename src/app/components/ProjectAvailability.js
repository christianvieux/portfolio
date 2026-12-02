'use client'

import { createContext, useContext } from 'react'
import {
    ArrowUpRight,
    Circle,
    CircleCheck,
    CircleHelp,
    CirclePause,
    Clock,
    Code,
    TriangleAlert,
} from 'lucide-react'

export const ProjectStatuses = createContext({})

const states = {
    permanent: ['Live', CircleCheck, 'Open app', 'ready'],
    showcase: ['No live demo', Code],
    online: ['Running', CircleCheck, 'Open app', 'ready'],
    sleeping: ['Off', Circle, 'Launch app'],
    starting: ['Starting', Clock, 'View startup', 'transition'],
    stopping: ['Stopping', CirclePause, 'View status', 'transition'],
    busy: ['Busy', Clock, 'View status'],
    capacity: ['At capacity', Clock, 'View status'],
    maintenance: ['Maintenance', CirclePause, 'View status'],
    not_published: ['Unpublished', CirclePause],
    failed: ['Failed', TriangleAlert, 'View startup', 'failed'],
    checking: ['Checking…', Clock, 'Visit demo'],
    unknown: ['Unknown', CircleHelp, 'Visit demo'],
}

function useAvailability(hosting) {
    const statuses = useContext(ProjectStatuses)
    if (hosting.kind !== 'on-demand') return states[hosting.kind]
    if (!statuses) return states.checking
    const status = statuses[hosting.projectId]
    switch (status?.state) {
        case 'online':
        case 'sleeping':
        case 'starting':
        case 'stopping':
        case 'busy':
        case 'capacity':
        case 'maintenance':
        case 'not_published':
            return states[status.state]
        case 'unavailable':
            if (['startup_failed', 'startup_timeout'].includes(status.reason))
                return states.failed
    }
    return states.unknown
}

export function ProjectStatus({ hosting }) {
    const [label, Icon, , tone] = useAvailability(hosting)
    return (
        <span className="project-status" data-tone={tone}>
            <Icon size={13} aria-hidden="true" />
            {label}
        </span>
    )
}

export function ProjectAction({ hosting, title }) {
    const [, , action, tone] = useAvailability(hosting)
    if (!action) return null
    return (
        <a
            href={hosting.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${action} for ${title} (opens in a new tab)`}
            className="portfolio-link project-action"
            data-tone={tone}
        >
            <ArrowUpRight size={16} aria-hidden="true" />
            {action}
        </a>
    )
}
