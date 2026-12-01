'use client'

import { useEffect, useRef, useState } from 'react'

export default function useProjectStatuses(url, gridRef) {
    const [statuses, setStatuses] = useState({})

    const snapshot = useRef(null)

    useEffect(() => {
        if (!url) return
        let inView = false
        let active = false
        let timer
        let pending

        async function refresh() {
            if (!active || pending) return
            const request = new AbortController()
            pending = request
            const timeout = setTimeout(() => request.abort(), 8000)
            let next = {}
            let delay = 60000
            try {
                const response = await fetch(url, {
                    signal: request.signal,
                    credentials: 'omit',
                    cache: 'no-store',
                })
                if (!response.ok) throw new Error('Status unavailable')
                const { projects } = await response.json()
                next = Object.fromEntries(
                    projects.map((status) => [status.project, status])
                )
                if (
                    projects.some(({ state }) =>
                        ['starting', 'stopping'].includes(state)
                    )
                )
                    delay = 15000
            } catch {
                next = {}
            } finally {
                clearTimeout(timeout)
                if (pending === request) {
                    pending = undefined
                    snapshot.current = {
                        url,
                        statuses: next,
                        expires: Date.now() + delay,
                    }
                    setStatuses(next)
                    timer = setTimeout(refresh, delay)
                }
            }
        }

        function stop() {
            active = false
            clearTimeout(timer)
            pending?.abort()
            pending = undefined
        }

        function sync() {
            const visible = inView && document.visibilityState === 'visible'
            if (active === visible) return
            if (visible) {
                active = true
                const cached = snapshot.current
                if (cached?.url === url && cached.expires > Date.now()) {
                    setStatuses(cached.statuses)
                    timer = setTimeout(refresh, cached.expires - Date.now())
                } else {
                    setStatuses({})
                    void refresh()
                }
            } else {
                stop()
                setStatuses({})
            }
        }

        function leavePage() {
            snapshot.current = null
            stop()
            setStatuses({})
        }

        function visibilityChanged() {
            if (document.hidden) leavePage()
            else sync()
        }

        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting
            sync()
        })
        observer.observe(gridRef.current)
        document.addEventListener('visibilitychange', visibilityChanged)
        window.addEventListener('pagehide', leavePage)
        window.addEventListener('pageshow', sync)
        return () => {
            stop()
            observer.disconnect()
            document.removeEventListener('visibilitychange', visibilityChanged)
            window.removeEventListener('pagehide', leavePage)
            window.removeEventListener('pageshow', sync)
        }
    }, [url, gridRef])

    return url ? statuses : {}
}
