import { ChevronDown } from 'lucide-react'
import GameDevCard from '../components/GameDevCard'
import { gameDevContent } from '../data/gameDevContent'

export default function GameDevSection() {
    return (
        <section id="gamedev" aria-label="Game development">
            <details className="rounded-xl border border-line bg-panel">
                <summary className="game-summary">
                    <h2 className="flex items-center justify-between gap-3 text-lg font-semibold">
                        Earlier game development
                        <ChevronDown
                            size={20}
                            aria-hidden="true"
                            className="shrink-0 text-violet-ink"
                        />
                    </h2>
                </summary>
                <div className="border-t border-line p-4 sm:p-5">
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
