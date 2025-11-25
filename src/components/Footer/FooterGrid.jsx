import React from 'react'
import SiteLogo from '../Header/SiteLogo'
import FooterTitle from './FooterTitle'
import FooterContact from './FooterContact'
import FooterLinks from './FooterLinks'
import Social from '../social/Social'
const FooterGrid = () => {
  return (
    <div className='grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8'>
        <div className='item'>
            <SiteLogo/>
             <p className="mt-8 text-base text-gray-200 leading-relaxed">
            With a production capacity of 350,000 glasses per day, Celestech
            provides SAFE solar vision for millions.
            </p>
            <div className='mt-8'>
                <Social/>
            </div>
        </div>
        <div className='item md:pl-16'>
            <FooterTitle title="Quick Links" />
             <FooterLinks
            links={["Home", "About", "Blog", "Contact"]}
            pathPrefix="/"
          />
        </div>
        <div className='item '>
            <FooterTitle title="Customer Support" />
             <FooterLinks
            links={["FAQ", "Info", "Privacy", "Policy"]}
            pathPrefix="/"
          />
        </div>
         <div className='item'>
          <FooterTitle title="Contact Us" />
          <FooterContact />
        </div>
    </div>
  )
}

export default FooterGrid