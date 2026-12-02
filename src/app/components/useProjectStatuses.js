'use client'

import { useEffect, useState } from 'react'

export default function useProjectStatuses(enabled, gridRef) {
    const [statuses, setStatuses] = useState(null)

    useEffect(() => {
        if (!enabled) return
        let inView = false
        let pending
        let timer
        let nextPoll = 0

        function stop() {
            clearTimeout(timer)
            pending?.abort()
            pending = undefined
        }

        async function refresh() {
            if (!inView || document.hidden || pending) return
            clearTimeout(timer)
            const request = new AbortController()
            pending = request
            const timeout = setTimeout(() => request.abort(), 8000)
            let delay = 10000
            try {
                const response = await fetch('/api/project-status', {
                    signal: request.signal,
                    credentials: 'omit',
                    cache: 'no-store',
                })
                if (!response.ok) throw new Error('Status unavailable')
                const { projects } = await response.json()
                if (pending !== request) return
                setStatuses(
                    Object.fromEntries(projects.map((s) => [s.project, s]))
                )
                delay = projects.some(({ state }) =>
                    ['starting', 'stopping'].includes(state)
                )
                    ? 15000
                    : 60000
            } catch {
                if (pending === request) setStatuses({})
            } finally {
                clearTimeout(timeout)
                if (pending === request) {
                    pending = undefined
                    nextPoll = Date.now() + delay
                    timer = setTimeout(refresh, delay)
                }
            }
        }

        function resume() {
            if (!document.hidden && inView && !pending) {
                setStatuses(null)
                void refresh()
            }
        }

        function suspend() {
            stop()
            nextPoll = 0
            setStatuses(null)
        }

        function visibilityChanged() {
            if (document.hidden) suspend()
            else resume()
        }

        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            if (!inView) stop()
            else if (!document.hidden) {
                if (nextPoll <= Date.now()) resume()
                else timer = setTimeout(refresh, nextPoll - Date.now())
            }
        })
        observer.observe(gridRef.current)
        document.addEventListener('visibilitychange', visibilityChanged)
        window.addEventListener('focus', resume)
        window.addEventListener('pagehide', suspend)
        window.addEventListener('pageshow', resume)
        return () => {
            suspend()
            observer.disconnect()
            document.removeEventListener('visibilitychange', visibilityChanged)
            window.removeEventListener('focus', resume)
            window.removeEventListener('pagehide', suspend)
            window.removeEventListener('pageshow', resume)
        }
    }, [enabled, gridRef])

    return enabled ? statuses : null
}
