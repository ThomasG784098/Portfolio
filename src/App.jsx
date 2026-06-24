import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Writeups from './components/Writeups'
import Contact from './components/Contact'
import WriteupPage from './components/WriteupPage'

function MainPage({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Certifications />
        <Skills />
        <Projects />
        <Writeups />
        <Contact />
      </main>
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainPage theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/writeups/:slug" element={
          <>
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <WriteupPage />
          </>
        } />
      </Routes>
    </HashRouter>
  )
}
