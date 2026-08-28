import { Analytics } from '@vercel/analytics/react'
import AnimatedBackground from './components/AnimatedBackground'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Education from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Timeline from './components/Timeline'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8dfcf]">
      <AnimatedBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <section id="journey" className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] border border-[#8d7452]/20 bg-[#101010]/70 p-6 shadow-[0_0_70px_rgba(180,132,69,0.1)] sm:p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-[#d7b37b]">Journey</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#f5ead9] sm:text-4xl">
              From fundamentals to systems-minded building
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#c8b59a]">
              My path has moved from understanding computer science fundamentals to producing technical work that blends software development, databases, simulations, and networking into meaningful solutions.
            </p>
          </div>
        </section>
        <Projects />
        <Skills />
        <Timeline />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}

export default App
