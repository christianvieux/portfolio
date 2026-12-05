import Image from 'next/image'
import MarkdownText from '../components/MarkdownText'
import TechStack from '../components/TechStack'
import { aboutContent, careerJourney } from '../data/aboutContent'

export default function AboutSection() {
    return (
        <>
            <div
                id="about"
                className="section-spacing grid gap-7 border-t border-line md:grid-cols-[0.9fr_1.1fr] md:gap-8 lg:gap-12"
            >
                <section aria-labelledby="about-heading">
                    <h2 id="about-heading" className="section-title">
                        About Me
                    </h2>
                    <MarkdownText className="mt-4 max-w-[54ch] space-y-3 text-base leading-(--portfolio-leading) lg:space-y-6">
                        {aboutContent}
                    </MarkdownText>
                </section>
                <TechStack />
            </div>
            <section
                id="journey"
                aria-labelledby="journey-heading"
                className="section-spacing @container"
            >
                <h2 id="journey-heading" className="section-title">
                    My Journey
                </h2>
                <ol className="journey-list mt-5">
                    {careerJourney.map(
                        ({
                            label,
                            title,
                            description,
                            icon,
                            certification,
                        }) => (
                            <li key={label} className="journey-stop">
                                <p className="text-sm font-semibold text-violet-ink tabular-nums">
                                    {label}
                                </p>
                                <div className="journey-marker">
                                    <span className="journey-icon">
                                        {icon.src ? (
                                            <Image
                                                src={icon.src}
                                                width={icon.size ?? 20}
                                                height={icon.size ?? 20}
                                                alt={icon.label}
                                                className="object-contain"
                                            />
                                        ) : (
                                            <icon.Icon
                                                className="size-5"
                                                role="img"
                                                aria-label={icon.label}
                                                aria-hidden={false}
                                            />
                                        )}
                                    </span>
                                </div>
                                <h3 className="text-base leading-snug font-semibold text-balance">
                                    {title}
                                </h3>
                                <div className="max-w-prose text-sm leading-relaxed text-subtle">
                                    <MarkdownText>{description}</MarkdownText>
                                    {certification && (
                                        <p className="mt-2">
                                            Currently studying for{' '}
                                            <a
                                                className="rounded-sm text-violet-ink underline underline-offset-2 hover:text-ink"
                                                href={certification.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {certification.name}
                                            </a>
                                        </p>
                                    )}
                                </div>
                            </li>
                        )
                    )}
                </ol>
            </section>
        </>
    )
}
