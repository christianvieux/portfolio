import { useRef, useState } from 'react'

function seconds(time) {
    return time.split(':').reduce((total, part) => total * 60 + Number(part), 0)
}

export default function VideoPlayerWithTimestamps({ demo, title, thumbnail }) {
    const { url, timestamps = [], captions } = demo
    const player = useRef(null)
    const [ready, setReady] = useState(false)
    const [failed, setFailed] = useState(false)
    const [activeTime, setActiveTime] = useState(null)

    function updateChapter() {
        const chapter = timestamps.findLast(
            ({ time }) => seconds(time) <= player.current.currentTime
        )
        setActiveTime(chapter?.time)
    }

    async function playChapter(time) {
        const video = player.current
        video.currentTime = seconds(time)
        try {
            await video.play()
        } catch {
            // Seeking still works when the browser requires its native play control.
        }
    }

    return (
        <section className="border-t border-line pt-4">
            <h3 className="mb-2 font-semibold">Project walkthrough</h3>
            {failed ? (
                <div>
                    <p role="status" className="text-sm text-subtle">
                        The walkthrough video is currently unavailable.
                    </p>
                    <button
                        type="button"
                        className="portfolio-link cursor-pointer"
                        onClick={() => setFailed(false)}
                    >
                        Retry video
                    </button>
                </div>
            ) : (
                <>
                    <video
                        ref={player}
                        src={url}
                        poster={thumbnail}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={`${title} walkthrough`}
                        className="aspect-video max-h-[45dvh] w-full rounded-lg bg-black object-contain"
                        onLoadedMetadata={() => {
                            setReady(true)
                            updateChapter()
                        }}
                        onTimeUpdate={updateChapter}
                        onSeeked={updateChapter}
                        onError={() => {
                            setReady(false)
                            setActiveTime(null)
                            setFailed(true)
                        }}
                    >
                        {captions && (
                            <track
                                kind="captions"
                                src={captions.url}
                                srcLang={captions.language}
                                label={captions.label}
                            />
                        )}
                    </video>
                    {timestamps.length > 0 && (
                        <ol
                            aria-label="Video chapters"
                            className="mt-2 grid gap-1 sm:grid-cols-2"
                        >
                            {timestamps.map(({ time, label }) => (
                                <li key={time}>
                                    <button
                                        type="button"
                                        disabled={!ready}
                                        aria-current={
                                            activeTime === time
                                                ? 'time'
                                                : undefined
                                        }
                                        onClick={() => playChapter(time)}
                                        className="flex min-h-10 w-full cursor-pointer items-baseline gap-2 rounded-md px-2 py-1.5 text-left text-sm text-subtle hover:bg-violet-tint disabled:cursor-default aria-current:bg-violet-tint aria-current:text-violet-ink"
                                    >
                                        <span className="font-semibold tabular-nums">
                                            {time}
                                        </span>
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ol>
                    )}
                </>
            )}
        </section>
    )
}
