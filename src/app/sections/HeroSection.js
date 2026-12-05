import Image from 'next/image'
import { Download, Mail } from 'lucide-react'
import Chip from '../components/Chip'
import contactContent from '../data/contactContent'
import { heroContent } from '../data/heroContent'

export default function HeroSection() {
    const { name, title, introduction, image, availability } = heroContent
    const { resumeUrl } = contactContent

    return (
        <section
            id="hero-section"
            aria-labelledby="name"
            className="portfolio-hero grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 pb-7 sm:gap-x-7 sm:pb-9 lg:pb-6"
        >
            <div className="relative size-16 overflow-hidden rounded-full border-2 border-violet-line bg-violet-tint shadow-sm min-[375px]:size-20 sm:row-span-3 sm:size-32 lg:size-40">
                <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 160px, (min-width: 640px) 128px, (min-width: 375px) 80px, 64px"
                    className="object-cover"
                />
            </div>
            <div className="min-w-0">
                <h1 id="name" className="hero-title font-bold">
                    {name}
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 lg:mt-2">
                    <p className="text-base font-semibold text-violet-ink sm:text-xl lg:leading-(--portfolio-leading)">
                        {title}
                    </p>
                    {availability && (
                        <Chip label={availability} variant="available" />
                    )}
                </div>
            </div>
            <p className="col-span-full mt-4 text-base text-subtle sm:col-start-2 sm:mt-2 sm:text-lg sm:leading-(--portfolio-leading) lg:mt-6">
                {introduction}
            </p>
            <div
                className="col-span-full mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 sm:col-start-2"
            >
                <a
                    className="action action-primary"
                    href={resumeUrl ?? undefined}
                    role={resumeUrl ? undefined : 'link'}
                    aria-disabled={resumeUrl ? undefined : true}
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
                <div className="flex gap-1 sm:ml-1">
                    <a
                        className="nav-link pl-0 sm:pl-2.5"
                        href={contactContent.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub (opens in a new tab)"
                    >
                        GitHub
                    </a>
                    <a className="nav-link" href={contactContent.linkedin}>
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    )
}
