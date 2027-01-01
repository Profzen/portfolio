import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ExpertiseSection } from './components/ExpertiseSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-raven-ink">
      <Navbar />
      <main>
        <Hero />
        <ExpertiseSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
