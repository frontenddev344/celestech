import React, { useState, useRef, useEffect } from 'react'
import 'remixicon/fonts/remixicon.css'
import EngLogo from '../../assets/images/eng-logo.png'
import SpnLogo from '../../assets/images/spn-logo.png'

const LangDropdown = () => {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState({
    img: EngLogo,
    label: 'english',
  })

  const dropdownRef = useRef(null)

  const dropDown = [
    { img: EngLogo, label: 'english' },
    { img: SpnLogo, label: 'spanish' },
  ]

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (item) => {
    setSelected(item)
    setOpen(false)
  }

  return (
    <div className="relative inline-block text-left ml-auto lg:ml-0" ref={dropdownRef}>
      {/* Dropdown Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 text-black border border-gray-300 rounded-md bg-white shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
      >
        <img src={selected.img} alt={selected.label} className="size-6 rounded-full" />
        <span className="capitalize text-sm font-medium">{selected.label}</span>
        <i
          className={`ri-arrow-down-s-line text-gray-500 text-lg transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        ></i>
      </button>

      {/* Dropdown Menu */}
      {open && (
        <ul className="absolute left-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-20 overflow-hidden animate-fadeIn">
          {dropDown.map((item) => (
            <li
              key={item.label}
              onClick={() => handleSelect(item)}
              className="flex items-center gap-2 px-3 py-2 text-black cursor-pointer hover:bg-gray-100 transition-colors duration-200"
            >
              <img src={item.img} alt={item.label} className="size-6 rounded-full" />
              <span className="capitalize text-sm">{item.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default LangDropdown
