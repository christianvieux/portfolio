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
                <p className="mb-1.5 text-xs font-semibold text-violet-ink">
                    {featured ? `Featured project · ${context}` : context}
                </p>
                <h3
                    id={`${id}-title`}
                    className="text-xl leading-tight font-bold tracking-tight"
                >
                    {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">
                    {description}
                </p>
                {contribution && (
                    <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                        {contribution}
                    </p>
                )}
                {highlights && (
                    <details className="mt-1.5 text-sm">
                        <summary className="w-fit cursor-pointer rounded-sm py-1 font-semibold text-violet-ink hover:underline">
                            Engineering details
                        </summary>
                        <dl className="mt-1 space-y-2 leading-relaxed">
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
                    </details>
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
