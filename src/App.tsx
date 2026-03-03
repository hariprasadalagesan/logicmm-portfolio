import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Experience from './components/sections/Experience'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Testimonials from './components/sections/Testimonials'
import Contact from './components/sections/Contact'

function App() {
  const [scrollY, setScrollY] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="h-12 w-12 rounded-full border-4 border-primary-500 border-t-transparent"
          />
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative min-h-screen bg-dark-950"
        >
          {/* Background gradient */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div 
              className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-dark-950 to-dark-950"
              style={{
                transform: `translateY(${scrollY * 0.1}px)`,
              }}
            />
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />
          </div>

          {/* Navigation */}
          <Navbar scrollY={scrollY} />

          {/* Main Content */}
          <main className="relative z-10">
            <section id="home">
              <Hero />
            </section>
            
            <section id="services">
              <Services />
            </section>
            
            <section id="experience">
              <Experience />
            </section>
            
            <section id="about">
              <About />
            </section>
            
            <section id="projects">
              <Projects />
            </section>
            
            <section id="skills">
              <Skills />
            </section>
            
            <section id="testimonials">
              <Testimonials />
            </section>
            
            <section id="contact">
              <Contact />
            </section>
          </main>

          {/* Footer */}
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
