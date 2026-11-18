import { CirclePlay } from 'lucide-react'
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
        <section>
            <h3 className="mb-2 font-semibold">Project walkthrough</h3>
            {failed ? (
                <div className="rounded-xl bg-canvas px-4 py-3">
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
                        className="aspect-video max-h-[45dvh] w-full rounded-xl bg-black object-contain"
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
                            className="chapter-list mt-2 rounded-xl bg-canvas p-1.5"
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
                                        className="chapter-button group"
                                    >
                                        <span className="font-mono text-xs font-semibold tabular-nums">
                                            {time}
                                        </span>
                                        <span>{label}</span>
                                        <CirclePlay
                                            size={16}
                                            aria-hidden="true"
                                            className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-[current=time]:opacity-100"
                                        />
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
