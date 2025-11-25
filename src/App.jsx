import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SmoothScroll from './components/Smooth-scroll/SmoothScroll'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import Solutions from './pages/Solutions'
import OurHistory from './pages/OurHistory'

const App = () => {
  return (
      <div className="font-Barlow bg-theme-black min-h-screen text-white">
      <SmoothScroll />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/our-history" element={<OurHistory />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
