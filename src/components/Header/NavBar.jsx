import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = ({menuOpen,setMenuOpen}) => {

    const navItems = [
        {
            label: 'About Us',
            href: 'about-us'
        },
        {
            label: 'Our History',
            href: 'our-history'
        },
        {
            label: 'Projects',
            href: 'solutions'
        },
        {
            label: 'Contact Us',
            href: 'contact-us'
        }
    ]

  return (
    <div className={`site-nav bg-black lg:translate-x-0 fixed ml-auto p-10 max-w-[400px] lg:ml-0 lg:static lg:bg-transparent inset-0 lg:max-w-full lg:p-0 z-50 ${menuOpen? 'translate-x-0' : 'translate-x-100'}  transition-all duration-400 ease-in-out`}>
    <div onClick={()=> setMenuOpen(!menuOpen)} className='closed-menu border border-white/60 rounded-full size-12 lg:hidden flex justify-center items-center mb-10'>
        <i className="ri-close-large-line"></i>
    </div>
        <ul className='flex flex-col gap-4 items-center lg:flex-row flex-wrap lg:gap-12'>
        {navItems.map((item, index)=>(
            <li key={index}>
                <Link
                to={item.href}
                className="text-2xl lg:text-base font-semibold text-white hover:text-theme transition-all duration-300 ease-in-out"
                >
                {item.label}
                </Link>

            </li>
        ))}
        </ul>
    </div>
  )
}

export default NavBar