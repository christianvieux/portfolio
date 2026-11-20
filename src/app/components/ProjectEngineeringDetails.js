import { portfolioConfig } from '../data/portfolioConfig'
import MarkdownText from './MarkdownText'
import styles from './ProjectEngineeringDetails.module.css'

function TerminalPrompt({ projectId, children }) {
    return (
        <p
            aria-hidden="true"
            className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs leading-relaxed"
        >
            <span>
                <span className="text-green-ink">~/{projectId}</span>{' '}
                <span className="text-violet-ink">$</span>
            </span>
            {children}
        </p>
    )
}

export default function ProjectEngineeringDetails({ projectId, highlights }) {
    if (!highlights?.length) return null

    const terminal = portfolioConfig.appearance.editorExperience

    return (
        <div
            className={
                terminal
                    ? `${styles.terminal} min-w-0 rounded-xl border border-line bg-canvas font-mono wrap-anywhere`
                    : 'rounded-xl bg-canvas'
            }
        >
            {terminal && (
                <div
                    aria-hidden="true"
                    className="flex items-center gap-1.5 rounded-t-xl border-b border-line bg-violet-tint/40 px-3 py-2 text-xs text-subtle"
                >
                    <span className="size-2 shrink-0 rounded-full bg-violet-line" />
                    <span className="size-2 shrink-0 rounded-full bg-violet-line" />
                    <span className="size-2 shrink-0 rounded-full bg-violet-line" />
                    <span className="ml-1">{projectId}: zsh</span>
                </div>
            )}
            <div
                className={terminal ? 'space-y-3 p-3 sm:p-4' : 'space-y-4 p-4'}
            >
                {highlights.map(({ title, description }) => {
                    const fileName = title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '')

                    return (
                        <section key={title}>
                            {terminal && (
                                <TerminalPrompt projectId={projectId}>
                                    <code>
                                        cat {fileName || 'engineering-notes'}.md
                                    </code>
                                </TerminalPrompt>
                            )}
                            <h3
                                className={
                                    terminal
                                        ? 'mt-1.5 text-sm font-semibold'
                                        : 'font-semibold'
                                }
                            >
                                {title}
                            </h3>
                            <MarkdownText className="mt-1">
                                {description}
                            </MarkdownText>
                        </section>
                    )
                })}
                {terminal && (
                    <TerminalPrompt projectId={projectId}>
                        <span className={`${styles.cursor} h-3 w-1.5`} />
                    </TerminalPrompt>
                )}
            </div>
        </div>
    )
}
