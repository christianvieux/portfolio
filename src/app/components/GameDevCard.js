import Image from 'next/image'
import GameProjectModal from './GameProjectModal'

export default function GameDevCard({ project }) {
    const { title, period, role, description, thumbnail, attachments } = project

    return (
        <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
            <div className="relative aspect-video border-b border-line bg-canvas">
                <Image
                    src={thumbnail}
                    alt={`${title} preview`}
                    fill
                    sizes="(min-width: 1160px) 320px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>
            <div className="flex flex-1 flex-col p-3.5">
                <p className="text-xs font-semibold text-violet-ink">
                    {role} · {period}
                </p>
                <h4 className="mt-1 text-base font-bold">{title}</h4>
                <p className="mt-1.5 mb-3 text-sm leading-relaxed text-subtle">
                    {description}
                </p>
                <GameProjectModal title={title} attachments={attachments} />
            </div>
        </article>
    )
}
