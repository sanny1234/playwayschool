import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/header'
import Navbar from './components/navbar'
import Home from './pages/Home'
import AboutUs from './pages/aboutus'
import Classes from './pages/classes'
import CallToAction from './pages/calltoaction'
import Appointment from './pages/appointment'
import Contact from './pages/contact'
import Team from './pages/team'
import Footer from './components/footer'

function App() {
  useEffect(() => {
    // Hide spinner first so home page is visible
    const hideSpinner = () => {
      const spinner = document.getElementById('spinner')
      if (spinner) spinner.classList.remove('show')
    }
    hideSpinner()
    const timer = setTimeout(hideSpinner, 300)

    // WOW.js animations (loaded via script tag in index.html)
    try {
      if (typeof window !== 'undefined' && window.WOW) {
        new window.WOW().init()
      }
    } catch (_) {}

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="container-fluid bg-white p-0">
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/calltoaction" element={<CallToAction />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team" element={<Team />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
