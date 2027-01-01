import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { TechStackSection } from './components/TechStackSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { ScrollProgressBar } from './components/MotionPrimitives'

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-ink">
      <ScrollProgressBar />
      <main>
        <Hero />
        <AboutSection />
        <TechStackSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
