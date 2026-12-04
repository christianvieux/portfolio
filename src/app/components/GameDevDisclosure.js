'use client'

import { useEffect, useRef } from 'react'

export default function GameDevDisclosure({ children }) {
    const disclosure = useRef(null)

    useEffect(() => {
        const details = disclosure.current

        function revealGameDev() {
            if (window.location.hash !== '#gamedev') return

            details.open = true
            // The initial fragment scroll may have happened while the section was collapsed.
            details.scrollIntoView({ block: 'start' })
        }

        revealGameDev()
        window.addEventListener('hashchange', revealGameDev)
        return () => window.removeEventListener('hashchange', revealGameDev)
    }, [])

    return (
        <details ref={disclosure} className="game-experience">
            {children}
        </details>
    )
}
