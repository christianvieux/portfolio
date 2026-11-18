import { ChevronDown } from 'lucide-react'
import GameDevCard from '../components/GameDevCard'
import { gameDevContent } from '../data/gameDevContent'

export default function GameDevSection() {
    return (
        <section
            id="gamedev"
            aria-labelledby="experience-heading"
            className="mt-3 border-t border-line"
        >
            <details className="game-experience">
                <summary className="game-summary">
                    <h2
                        id="experience-heading"
                        className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-2 text-base font-semibold sm:text-lg"
                    >
                        <span className="col-start-2">
                            Additional Experience
                        </span>
                        <ChevronDown
                            size={16}
                            aria-hidden="true"
                            className="text-violet-ink"
                        />
                    </h2>
                </summary>
                <div className="min-h-0 overflow-clip">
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
                </div>
            </details>
        </section>
    )
}
