import React, { useState, useEffect } from 'react'
import SiteLogo from './SiteLogo'
import NavBar from './NavBar'
import LandDropDown from './LandDropDown'
import MenuToggle from './MenuToggle'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`site-header py-3 fixed left-0 right-0 top-0 z-50 transition-all duration-300 backdrop-blur-none ${
        scrolled ? 'lg:bg-[#ffffff2e] bg-black/90 backdrop-blur-none lg:backdrop-blur-md' : ''
      }`}
    >
      <div className='site-container flex flex-wrap justify-between items-center gap-4'>
        <SiteLogo />
        <NavBar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <LandDropDown />
        <MenuToggle menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      </div>
    </div>
  )
}

export default Header
