import ProjectCard from '../components/ProjectCard'
import ProjectFilter from '../components/ProjectFilter'
import { projects } from '../data/projectsContent'
import { technologies } from '../data/techStack'

const filters = [
    { id: 'all', label: 'All projects' },
    ...['node', 'aws'].map((id) => ({ id, label: technologies[id].label })),
]

export default function ProjectsSection() {
    const entries = projects.map((project) => ({
        id: project.id,
        filters: project.tech,
        featured: project.featured,
        card: <ProjectCard project={project} />,
    }))

    return (
        <section
            id="projects"
            aria-labelledby="projects-heading"
            className="section-spacing grid items-center gap-y-4 border-t border-line sm:grid-cols-[1fr_auto] sm:gap-x-4"
        >
            <h2 id="projects-heading" className="section-title">
                Selected projects
            </h2>
            <ProjectFilter filters={filters} entries={entries} />
        </section>
    )
}
