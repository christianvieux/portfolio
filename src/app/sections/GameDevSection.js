import { ChevronDown } from 'lucide-react'
import GameDevCard from '../components/GameDevCard'
import GameDevDisclosure from '../components/GameDevDisclosure'
import MarkdownText from '../components/MarkdownText'
import { gameDevContent } from '../data/gameDevContent'

export default function GameDevSection() {
    return (
        <section
            id="gamedev"
            aria-labelledby="experience-heading"
            className="mt-3 border-t border-line"
        >
            <GameDevDisclosure>
                <summary className="game-summary">
                    <h2
                        id="experience-heading"
                        className="flex items-center justify-center gap-x-2 text-base font-semibold sm:text-lg"
                    >
                        <span>Additional Experience</span>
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
                        <MarkdownText className="mb-4 max-w-[65ch]">
                            {gameDevContent.description}
                        </MarkdownText>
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
            </GameDevDisclosure>
        </section>
    )
}
