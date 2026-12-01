import ProjectCard from '../components/ProjectCard'
import ProjectFilter from '../components/ProjectFilter'
import { projects, projectStatusEndpoint } from '../data/projectsContent'
import { technologies } from '../data/techStack'

const usedTechnologies = new Set(projects.flatMap((project) => project.tech))
const filters = [
    { id: 'all', label: 'All technologies' },
    ...Object.entries(technologies)
        .filter(([id, tech]) => tech.projectFilter && usedTechnologies.has(id))
        .map(([id, tech]) => ({ id, label: tech.label })),
]

export default function ProjectsSection() {
    const entries = projects.map((project) => ({
        id: project.id,
        filters: project.tech,
        managed: project.hosting.kind === 'on-demand',
        interactive: project.hosting.kind !== 'showcase',
        card: <ProjectCard project={project} />,
    }))

    const projectIds = projects
        .filter(({ hosting }) => hosting.kind === 'on-demand')
        .map(({ hosting }) => hosting.projectId)
    const statusUrl = new URL(projectStatusEndpoint)
    statusUrl.searchParams.set('ids', projectIds.join(','))

    return (
        <section
            id="projects"
            aria-labelledby="projects-heading"
            className="section-spacing grid items-center gap-y-4 border-t border-line sm:grid-cols-[1fr_auto] sm:gap-x-4"
        >
            <h2 id="projects-heading" className="section-title">
                Projects
            </h2>
            <ProjectFilter
                filters={filters}
                entries={entries}
                statusUrl={projectIds.length ? statusUrl.href : null}
            />
        </section>
    )
}
