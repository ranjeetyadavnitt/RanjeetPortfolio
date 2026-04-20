import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Resume from './components/Resume'
import Blog from './components/Blog'
import GitHubActivity from './components/GitHubActivity'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MouseCursor from './components/MouseCursor'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Show loading screen for at least 2.5 seconds
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(loadingTimer)
  }, [])

  return (
    <div className="min-h-screen bg-dark-950">
      <LoadingScreen isLoading={isLoading} />
      <MouseCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Resume />
        <GitHubActivity />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
