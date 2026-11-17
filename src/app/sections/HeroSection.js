import Image from 'next/image'
import { Download, Mail } from 'lucide-react'
import Chip from '../components/Chip'
import contactContent from '../data/contactContent'
import { heroContent } from '../data/heroContent'

export default function HeroSection() {
    const { name, title, introduction, image } = heroContent

    return (
        <section
            id="hero-section"
            aria-labelledby="name"
            className="hero flex flex-col items-start gap-5 pb-10 sm:flex-row sm:items-center sm:gap-8 lg:gap-10"
        >
            <div className="relative size-24 shrink-0 overflow-hidden rounded-full border-2 border-violet-line bg-violet-tint ring-4 ring-violet-tint sm:size-34 lg:size-40">
                <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 160px, (min-width: 640px) 136px, 96px"
                    className="object-cover"
                />
            </div>
            <div className="min-w-0">
                <h1 id="name" className="hero-title font-bold">
                    {name}
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <p className="text-lg font-semibold text-violet-ink sm:text-xl">
                        {title}
                    </p>
                    <Chip label="Open to work" variant="available" />
                </div>
                <p className="mt-3 text-base text-subtle sm:text-lg">
                    {introduction}
                </p>
                <div
                    id="contact"
                    className="mt-5 flex flex-wrap items-center gap-2"
                >
                    <a
                        className="action action-primary"
                        href={contactContent.resume}
                        download="Christian-Vieux-Resume.pdf"
                    >
                        <Download size={17} aria-hidden="true" />
                        Download Resume
                    </a>
                    <a
                        className="action action-secondary"
                        href={`mailto:${contactContent.email}`}
                    >
                        <Mail size={17} aria-hidden="true" />
                        Email Me
                    </a>
                    <div className="flex basis-full gap-1 sm:ml-2 sm:basis-auto">
                        <a className="nav-link" href={contactContent.github}>
                            GitHub
                        </a>
                        <a className="nav-link" href={contactContent.linkedin}>
                            LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
