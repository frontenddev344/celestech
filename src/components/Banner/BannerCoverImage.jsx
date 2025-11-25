import React from 'react'
import BannerImg from '../../assets/images/site-banner.png'
const BannerCoverImage = () => {
  return (
    <div className='h-full w-full'>
        <img src={BannerImg} className='w-full h-full object-cover' alt="banner-img" />
    </div>
  )
}

export default BannerCoverImage