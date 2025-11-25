import React from 'react'
import AboutImage from './AboutImg'
import AboutContent from './AboutContent'

const About = () => {
  return (
    <div className='about-us py-20'>
        <div className='site-container'>
            <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-14'>
                <div className='about-img'>
                    <AboutImage/>
                </div>
                <div className='about-right-content'>
                  <AboutContent/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About