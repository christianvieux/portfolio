import Footer from './components/Footer'
import AboutSection from './sections/AboutSection'
import GameDevSection from './sections/GameDevSection'
import HeroSection from './sections/HeroSection'
import NavSection from './sections/NavSection'
import ProjectsSection from './sections/ProjectsSection'

// Refresh the prerendered copyright year on long-lived deployments.
export const revalidate = 86400

export default function Page() {
    return (
        <>
            <NavSection />
            <main
                id="main"
                tabIndex={-1}
                className="page-width pt-8 pb-10 sm:pt-11 sm:pb-14"
            >
                <HeroSection />
                <AboutSection />
                {/* Keep the Work anchor reachable when filtering removes a row.
                    The sticky header and footer occupy the rest of the viewport. */}
                <div className="min-h-[calc(100svh-8rem)]">
                    <ProjectsSection />
                    <GameDevSection />
                </div>
            </main>
            <Footer />
        </>
    )
}
