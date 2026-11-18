import DarkModeSwitch from '../components/DarkModeSwitch'
import { heroContent } from '../data/heroContent'

export default function NavSection() {
    const { name } = heroContent
    return (
        <header className="site-header sticky top-0 z-10 border-b border-line">
            <a
                href="#main"
                className="skip-link absolute z-20 rounded-md bg-action px-4 py-3 text-on-action"
            >
                Skip to content
            </a>
            <nav
                aria-label="Portfolio"
                className="page-width flex min-h-15 items-center justify-between gap-3"
            >
                <a
                    href="#main"
                    aria-label={`${name}, back to top`}
                    className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-line bg-violet-tint text-sm font-bold tracking-tight text-violet-ink"
                >
                    {name
                        .trim()
                        .split(/\s+/)
                        .map((part) => part[0])
                        .join('')}
                </a>
                <div className="flex items-center gap-1 sm:gap-4">
                    <a className="nav-link" href="#about">
                        About
                    </a>
                    <a className="nav-link" href="#projects">
                        Work
                    </a>
                    <DarkModeSwitch />
                </div>
            </nav>
        </header>
    )
}
