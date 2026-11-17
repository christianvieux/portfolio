import Footer from './components/Footer'
import AboutSection from './sections/AboutSection'
import GameDevSection from './sections/GameDevSection'
import HeroSection from './sections/HeroSection'
import NavSection from './sections/NavSection'
import ProjectsSection from './sections/ProjectsSection'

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
                <ProjectsSection />
                <AboutSection />
                <GameDevSection />
            </main>
            <Footer />
        </>
    )
}
