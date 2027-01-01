import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { TechStackSection } from './components/TechStackSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { ScrollProgressBar } from './components/MotionPrimitives'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-raven-ink">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <TechStackSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
