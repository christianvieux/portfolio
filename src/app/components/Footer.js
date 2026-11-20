import { heroContent } from '../data/heroContent'
import { portfolioConfig } from '../data/portfolioConfig'

const { lastUpdated } = portfolioConfig
const formattedDate = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
}).format(new Date(lastUpdated))

export default function Footer() {
    return (
        <footer className="border-t border-line">
            <div className="page-width flex flex-col items-center justify-center gap-x-2 gap-y-1 py-6 text-center text-sm text-subtle sm:flex-row">
                <span>
                    © {new Date().getFullYear()} {heroContent.name}
                </span>
                <span aria-hidden="true" className="hidden sm:inline">
                    ·
                </span>
                <span>
                    Last updated{' '}
                    <time dateTime={lastUpdated}>{formattedDate}</time>
                </span>
            </div>
        </footer>
    )
}
