import EditorExperience from '../components/EditorExperience'
import { portfolioConfig } from '../data/portfolioConfig'
import DarkModeSwitch from '../components/DarkModeSwitch'
import { projects } from '../data/projectsContent'
import { heroContent } from '../data/heroContent'

const sectionLinks = [
    { id: 'contact', label: 'Contact' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Work' },
]

export default function NavSection() {
    const { name } = heroContent
    return (
        <header className="site-header sticky top-0 z-10 border-b border-line">
            <a
                href="#main"
                className="skip-link absolute z-20 rounded-md bg-action px-4 py-3 text-on-action"
            >
                Skip to content
            </a>
            {portfolioConfig.appearance.editorExperience && (
                <EditorExperience
                    name={name}
                    role={heroContent.title}
                    featured={
                        projects.find((project) => project.featured)?.title
                    }
                />
            )}
            <nav
                aria-label="Portfolio"
                className="page-width flex min-h-15 items-center justify-between gap-3"
            >
                <a
                    href="#main"
                    aria-label={`${name}, back to top`}
                    className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-line bg-violet-tint text-sm font-bold tracking-tight text-violet-ink"
                >
                    {name
                        .trim()
                        .split(/\s+/)
                        .map((part) => part[0])
                        .join('')}
                </a>
                <div className="flex shrink-0 items-center gap-1 sm:gap-4">
                    {sectionLinks.map(({ id, label }) => (
                        <a
                            key={id}
                            className="nav-link px-2 sm:px-2.5"
                            href={`#${id}`}
                        >
                            {label}
                        </a>
                    ))}
                    <DarkModeSwitch />
                </div>
            </nav>
        </header>
    )
}
