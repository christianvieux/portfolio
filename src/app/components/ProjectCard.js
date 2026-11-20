import Image from 'next/image'
import { ArrowUpRight, Code, Star, Video } from 'lucide-react'
import Chip from './Chip'
import MarkdownText from './MarkdownText'
import ProjectModal from './ProjectModal'
import { TechnologyList } from './TechStack'

export default function ProjectCard({ project }) {
    const {
        id,
        title,
        context,
        featured,
        thumbnail,
        description,
        contribution,
        highlights,
        demo,
        tech,
        links,
    } = project

    return (
        <article
            aria-labelledby={`${id}-title`}
            className={`project-card h-full min-w-0 overflow-hidden rounded-xl border bg-panel ${featured ? 'border-violet-line' : 'border-line'}`}
        >
            <div className="project-image">
                <Image
                    src={thumbnail}
                    alt={`${title} application screenshot`}
                    fill
                    sizes="(min-width: 1024px) 330px, (min-width: 768px) 352px, (min-width: 640px) 46vw, (min-width: 400px) 352px, calc(100vw - 2rem)"
                    className="object-contain"
                />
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
                    {context}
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
                        highlights={highlights?.map(
                            ({ title, description }) => ({
                                title,
                                description: (
                                    <MarkdownText>{description}</MarkdownText>
                                ),
                            })
                        )}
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
                        {links.map(({ label, url, type }) => {
                            const Icon = type === 'live' ? ArrowUpRight : Code
                            return (
                                <a
                                    key={url}
                                    href={url}
                                    aria-label={`${label} for ${title}`}
                                    className="portfolio-link"
                                >
                                    <Icon size={16} aria-hidden="true" />
                                    {label}
                                </a>
                            )
                        })}
                    </div>
                </div>
            </div>
        </article>
    )
}
