import Image from 'next/image'
import { GraduationCap } from 'lucide-react'
import MarkdownText from '../components/MarkdownText'
import TechStack from '../components/TechStack'
import { aboutContent, careerJourney } from '../data/aboutContent'
import AWSIcon from '../Icons/AWS'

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
                    <MarkdownText className="mt-4 max-w-[54ch] space-y-3 text-base leading-relaxed">
                        {aboutContent}
                    </MarkdownText>
                </section>
                <TechStack />
            </div>
            <section
                aria-labelledby="journey-heading"
                className="section-spacing"
            >
                <h2 id="journey-heading" className="section-title">
                    My Journey
                </h2>
                <ol className="journey-list mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
                    {careerJourney.map(
                        ({
                            label,
                            title,
                            description,
                            icons,
                            certification,
                        }) => (
                            <li key={title} className="journey-stop min-w-0">
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                    <p className="text-sm font-semibold text-violet-ink tabular-nums">
                                        {label}
                                    </p>
                                    <div className="flex gap-1">
                                        {icons?.map(({ label, src, Icon }) => (
                                            <span
                                                key={label}
                                                aria-hidden="true"
                                                title={label}
                                                className="grid size-5 shrink-0 place-items-center rounded-sm bg-white text-neutral-800"
                                            >
                                                {src ? (
                                                    <Image
                                                        src={src}
                                                        width={16}
                                                        height={16}
                                                        alt=""
                                                        className="object-contain"
                                                    />
                                                ) : (
                                                    <Icon className="size-4" />
                                                )}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <h3 className="mt-1 text-base leading-snug font-semibold">
                                    {title}
                                </h3>
                                <MarkdownText className="mt-1.5">
                                    {description}
                                </MarkdownText>
                                {certification && (
                                    <div className="mt-2.5 flex items-start gap-2 text-sm leading-snug">
                                        <span
                                            aria-hidden="true"
                                            className="grid size-5 shrink-0 place-items-center rounded-sm bg-white"
                                        >
                                            <AWSIcon className="size-4" />
                                        </span>
                                        <div>
                                            <p className="mb-0.5 flex items-center gap-1 text-xs font-medium text-subtle">
                                                <GraduationCap
                                                    size={13}
                                                    aria-hidden="true"
                                                />
                                                Studying for
                                            </p>
                                            <a
                                                className="rounded-sm font-semibold text-violet-ink underline underline-offset-2 hover:text-ink"
                                                href={certification.url}
                                            >
                                                {certification.name}
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </li>
                        )
                    )}
                </ol>
            </section>
        </>
    )
}
