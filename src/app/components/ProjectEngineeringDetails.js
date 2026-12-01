import { portfolioConfig } from '../data/portfolioConfig'
import MarkdownText from './MarkdownText'
import styles from './ProjectEngineeringDetails.module.css'

function TerminalPrompt({ projectId, children }) {
    return (
        <p
            aria-hidden="true"
            className={`${styles.prompt} flex flex-wrap items-baseline gap-x-2 gap-y-0.5`}
        >
            <span>
                <span className={styles.path}>~/{projectId}</span>{' '}
                <span className={styles.delimiter}>$</span>
            </span>
            {children}
        </p>
    )
}

function terminalMarkdownComponents(termCategories) {
    return {
        strong({ children }) {
            const category =
                typeof children === 'string' &&
                Object.hasOwn(termCategories, children)
                    ? termCategories[children]
                    : undefined

            return <strong data-category={category}>{children}</strong>
        },
    }
}

export default function ProjectEngineeringDetails({ projectId, highlights }) {
    if (!highlights?.length) return null

    const terminal = portfolioConfig.appearance.editorExperience

    return (
        <div
            className={
                terminal
                    ? `${styles.terminal} min-w-0 rounded-xl border font-mono wrap-anywhere`
                    : 'rounded-xl bg-canvas'
            }
        >
            {terminal && (
                <div
                    aria-hidden="true"
                    className={`${styles.header} flex items-center gap-1.5 rounded-t-xl border-b px-3 py-2 text-xs`}
                >
                    <span
                        className={`${styles.dot} size-2 shrink-0 rounded-full`}
                    />
                    <span
                        className={`${styles.dot} size-2 shrink-0 rounded-full`}
                    />
                    <span
                        className={`${styles.dot} size-2 shrink-0 rounded-full`}
                    />
                    <span className="ml-1">{projectId}: zsh</span>
                </div>
            )}
            <div
                className={
                    terminal
                        ? 'space-y-3 p-3 text-xs leading-relaxed sm:p-4'
                        : 'space-y-4 p-4'
                }
            >
                {highlights.map(({ title, description, termCategories }) => {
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
                                        ? 'mt-1.5 font-semibold text-white'
                                        : 'font-semibold'
                                }
                            >
                                {title}
                            </h3>
                            <MarkdownText
                                className={
                                    terminal ? `${styles.output} mt-1` : 'mt-1'
                                }
                                components={
                                    terminal && termCategories
                                        ? terminalMarkdownComponents(
                                              termCategories
                                          )
                                        : undefined
                                }
                            >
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
