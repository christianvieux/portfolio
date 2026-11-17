import Image from 'next/image'
import { ArrowUpRight, Code } from 'lucide-react'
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
        tech,
        links,
    } = project

    return (
        <article
            aria-labelledby={`${id}-title`}
            className={`project-card h-full min-w-0 overflow-hidden rounded-2xl border bg-panel ${featured ? 'project-featured border-violet-line' : 'border-line'}`}
        >
            <div className="project-image">
                <Image
                    src={thumbnail}
                    alt={`${title} application screenshot`}
                    fill
                    sizes={
                        featured
                            ? '(min-width: 1160px) 480px, (min-width: 900px) 45vw, 100vw'
                            : '(min-width: 1160px) 540px, (min-width: 640px) 50vw, 100vw'
                    }
                    className={
                        featured ? 'object-contain' : 'object-cover object-top'
                    }
                />
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 lg:p-6">
                <p className="mb-1.5 text-xs font-semibold text-violet-ink">
                    {featured ? `Featured project · ${context}` : context}
                </p>
                <h3
                    id={`${id}-title`}
                    className={
                        featured
                            ? 'text-2xl font-bold tracking-tight sm:text-3xl'
                            : 'text-xl font-bold tracking-tight'
                    }
                >
                    {title}
                </h3>
                <p
                    className={`mt-2 text-sm leading-relaxed ${featured ? 'font-medium text-ink' : 'text-subtle'}`}
                >
                    {description}
                </p>
                {contribution && (
                    <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                        {contribution}
                    </p>
                )}
                {highlights && (
                    <dl className="mt-4 space-y-3 border-t border-line pt-3 text-sm leading-relaxed">
                        {highlights.map(
                            ({ title: label, description: detail }) => (
                                <div key={label}>
                                    <dt className="font-semibold text-ink">
                                        {label}
                                    </dt>
                                    <dd className="mt-0.5 text-subtle">
                                        {detail}
                                    </dd>
                                </div>
                            )
                        )}
                    </dl>
                )}
                <div className="mt-auto pt-4">
                    <TechnologyList items={tech} label="Technologies" />
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-0.5 border-t border-line pt-1.5">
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
