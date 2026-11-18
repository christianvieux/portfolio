import Image from 'next/image'
import ReactMarkdown from 'react-markdown'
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
                    <div className="mt-4 max-w-[54ch] space-y-3 text-base leading-relaxed text-subtle [&_strong]:font-semibold [&_strong]:text-violet-ink">
                        <ReactMarkdown>{aboutContent}</ReactMarkdown>
                    </div>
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
                <ol className="journey-list mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
                    {careerJourney.map(
                        ({ label, title, description, logo }) => (
                            <li key={title} className="journey-stop">
                                <p className="flex items-center gap-1.5 text-sm font-semibold text-violet-ink tabular-nums">
                                    {label}
                                    {logo && (
                                        <Image
                                            src={logo}
                                            width={18}
                                            height={18}
                                            alt=""
                                            className="shrink-0"
                                        />
                                    )}
                                </p>
                                <h3 className="mt-1 text-base leading-snug font-semibold">
                                    {title}
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                                    {description}
                                </p>
                            </li>
                        )
                    )}
                </ol>
            </section>
        </>
    )
}
