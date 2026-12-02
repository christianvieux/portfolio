import { projects, projectStatusEndpoint } from '../../data/projectsContent.js'

const batch = new URL(projectStatusEndpoint)
batch.searchParams.set(
    'ids',
    projects
        .filter(({ hosting }) => hosting.kind === 'on-demand')
        .map(({ hosting }) => hosting.projectId)
        .join(',')
)

export async function GET() {
    const headers = { 'Cache-Control': 'no-store' }
    try {
        // Only the catalog determines the upstream URL and IDs.
        const response = await fetch(batch, {
            cache: 'no-store',
            credentials: 'omit',
            redirect: 'error',
            signal: AbortSignal.timeout(6000),
        })
        if (!response.ok) throw new Error('Status unavailable')
        const payload = await response.json()
        if (!Array.isArray(payload.projects))
            throw new Error('Invalid status batch')
        return Response.json({ projects: payload.projects }, { headers })
    } catch {
        return Response.json({ projects: [] }, { status: 503, headers })
    }
}
