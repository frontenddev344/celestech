import React from 'react'
import BannerTitle from './BannerTitle'
import BannerCoverImage from './BannerCoverImage'
import BannerTextContent from './BannerTextContent'

const Banner = () => {
  return (
    <div className='site-banner py-50 relative'>
        <div className='site-container'>
            <div className='absolute inset-0'>
                <BannerCoverImage/>
            </div>
            <div className='relative'>
                <BannerTitle/>
                <BannerTextContent/>    
            </div>
        </div>
    </div>
  )
}

export default Banner