import { heroContent } from '../data/heroContent'

export default function Footer() {
    return (
        <footer className="border-t border-line">
            <div className="page-width py-6 text-center text-sm text-subtle">
                © {new Date().getFullYear()} {heroContent.name}
            </div>
        </footer>
    )
}
