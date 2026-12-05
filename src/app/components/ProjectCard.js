import Image from 'next/image'
import { Code, Star, Video } from 'lucide-react'
import { ProjectStatus, ProjectAction } from './ProjectAvailability'
import Chip from './Chip'
import MarkdownText from './MarkdownText'
import ProjectEngineeringDetails from './ProjectEngineeringDetails'
import ProjectModal from './ProjectModal'
import ProjectOrigin from './ProjectOrigin'
import { TechnologyList } from './TechStack'

const developmentDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
})

export default function ProjectCard({ project }) {
    const {
        id,
        title,
        origin,
        contributionType,
        development,
        featured,
        thumbnail,
        thumbnailAlt = `${title} application screenshot`,
        description,
        contribution,
        highlights,
        demo,
        tech,
        links,
        hosting,
    } = project

    return (
        <article
            aria-labelledby={`${id}-title`}
            className={`project-card h-full min-w-0 overflow-hidden rounded-xl border bg-panel ${featured ? 'border-violet-line' : 'border-line'}`}
        >
            <div className="project-image">
                {thumbnail ? (
                    <Image
                        src={thumbnail}
                        alt={thumbnailAlt}
                        fill
                        sizes="(min-width: 1024px) 330px, (min-width: 768px) 352px, (min-width: 640px) 46vw, (min-width: 400px) 352px, calc(100vw - 2rem)"
                        className="object-contain"
                    />
                ) : (
                    <div className="grid h-full place-items-center text-subtle">
                        <Code size={40} aria-hidden="true" />
                    </div>
                )}
                <ProjectStatus hosting={hosting} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-4">
                <div className="mb-1.5 flex min-h-6 flex-wrap items-center gap-2 text-xs font-medium text-subtle">
                    {featured && (
                        <Chip variant="featured" label="Featured" icon={Star} />
                    )}
                    {demo?.available && demo.url && (
                        <Chip
                            variant="walkthrough"
                            label="Walkthrough"
                            icon={Video}
                        />
                    )}
                    <ProjectOrigin
                        origin={origin}
                        contributionType={contributionType}
                    />
                    <span
                        className={
                            (origin || contributionType)
                                ? 'border-l border-line pl-2'
                                : undefined
                        }
                    >
                        {development.ongoing
                            ? `${developmentDate.format(new Date(development.from))} – Present`
                            : developmentDate.formatRange(
                                  new Date(development.from),
                                  new Date(development.through)
                              )}
                    </span>
                </div>
                <h3
                    id={`${id}-title`}
                    className="text-xl leading-(--portfolio-leading) font-bold tracking-tight"
                >
                    {title}
                </h3>
                <MarkdownText className="mt-2">{description}</MarkdownText>
                {contribution && (
                    <MarkdownText className="mt-1.5">
                        {contribution}
                    </MarkdownText>
                )}
                {(highlights?.length > 0 || demo?.url) && (
                    <ProjectModal
                        title={title}
                        description={<MarkdownText>{description}</MarkdownText>}
                        engineeringDetails={
                            <ProjectEngineeringDetails
                                projectId={id}
                                highlights={highlights}
                            />
                        }
                        demo={demo}
                        thumbnail={thumbnail}
                    >
                        {tech.length > 0 && (
                            <TechnologyList
                                items={tech}
                                label="Project technologies"
                            />
                        )}
                    </ProjectModal>
                )}
                <div className="mt-auto pt-3">
                    <TechnologyList items={tech} label="Technologies" />
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 border-t border-line pt-1">
                        <ProjectAction hosting={hosting} title={title} />
                        {links.map(({ label, url }) => (
                            <a
                                key={url}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${label} for ${title} (opens in a new tab)`}
                                className="portfolio-link"
                            >
                                <Code size={16} aria-hidden="true" />
                                {label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    )
}
