import { ChevronDown } from 'lucide-react'
import GameDevCard from '../components/GameDevCard'
import { gameDevContent } from '../data/gameDevContent'

export default function GameDevSection() {
    return (
        <section
            id="gamedev"
            aria-labelledby="experience-heading"
            className="border-t border-line"
        >
            <details>
                <summary className="game-summary">
                    <h2
                        id="experience-heading"
                        className="section-title flex items-center justify-between gap-3"
                    >
                        Additional experience
                        <ChevronDown
                            size={20}
                            aria-hidden="true"
                            className="shrink-0 text-violet-ink"
                        />
                    </h2>
                </summary>
                <div className="pb-3">
                    <h3 className="mb-1.5 text-lg font-semibold">
                        Game development
                    </h3>
                    <p className="mb-4 max-w-[65ch] text-sm leading-relaxed text-subtle">
                        {gameDevContent.description}
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {gameDevContent.projects.map((project) => (
                            <GameDevCard
                                key={project.title}
                                project={project}
                            />
                        ))}
                    </div>
                </div>
            </details>
        </section>
    )
}
