import React from 'react'
import logo from '../../assets/images/site-logo.svg'
import { Link } from 'react-router-dom'

const SiteLogo = () => {
  return (
    <div className='site-logo'>
        <Link to="/" className='max-w-38 sm:max-w-40 block'>
         <img src={logo} alt="Site Logo" className='w-full h-full object-cover' />
        </Link>
    </div>
  )
}

export default SiteLogo