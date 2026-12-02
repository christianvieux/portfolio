import Image from 'next/image'
import GameProjectModal from './GameProjectModal'
import { TechnologyList } from './TechStack'

export default function GameDevCard({ project }) {
    const { title, period, role, description, thumbnail, attachments, tech } =
        project

    return (
        <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-panel sm:row-span-4 sm:grid sm:grid-rows-subgrid sm:gap-y-0">
            <div className="relative aspect-video border-b border-line bg-canvas">
                <Image
                    src={thumbnail}
                    alt={`${title} preview`}
                    fill
                    sizes="(min-width: 1160px) 320px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>
            <div className="flex flex-1 flex-col p-3.5 sm:row-span-3 sm:grid sm:grid-rows-subgrid sm:gap-y-0">
                <div className="pb-3">
                    <p className="text-xs font-semibold text-violet-ink">
                        {role} · {period}
                    </p>
                    <h4 className="mt-1 text-base font-bold">{title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-subtle">
                        {description}
                    </p>
                </div>
                <TechnologyList items={tech} label="Tools used" />
                <div className="pt-3">
                    <GameProjectModal title={title} attachments={attachments} />
                </div>
            </div>
        </article>
    )
}
