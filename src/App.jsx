import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Divisions } from '@/components/sections/Divisions'
import { Projects } from '@/components/sections/Projects'
import { Achievements } from '@/components/sections/Achievements'
import { Gallery } from '@/components/sections/Gallery'
import { Team } from '@/components/sections/Team'
import { Recruitment } from '@/components/sections/Recruitment'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Divisions />
        <Projects />
        <Achievements />
        <Gallery />
        <Team />
        <Recruitment />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
