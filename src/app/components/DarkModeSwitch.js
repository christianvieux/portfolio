'use client'

import { Moon, Sun } from 'lucide-react'

export default function DarkModeSwitch() {
    function toggleTheme() {
        const root = document.documentElement
        const theme =
            root.dataset.theme ??
            (window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light')
        const nextTheme = theme === 'dark' ? 'light' : 'dark'

        root.dataset.theme = nextTheme
        try {
            localStorage.setItem('darkMode', String(nextTheme === 'dark'))
        } catch {
            // The theme can still be changed when storage is restricted.
        }
    }

    return (
        <button
            type="button"
            className="theme-button grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-panel text-violet-ink transition-colors hover:bg-violet-tint"
            onClick={toggleTheme}
        >
            <span className="theme-when-light">
                <Moon size={17} aria-hidden="true" />
                <span className="sr-only">Switch to dark theme</span>
            </span>
            <span className="theme-when-dark">
                <Sun size={18} aria-hidden="true" />
                <span className="sr-only">Switch to light theme</span>
            </span>
        </button>
    )
}
