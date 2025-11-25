import React from 'react'

const AboutContent = () => {
  return (
    <div className='about-content'>
        <h4 className='text-[clamp(24px,4vw,68px)] text-theme font-medium leading-none'>About our</h4>
        <h2 className='text-[clamp(28px,8vw,146px)] text-white uppercase leading-none'>company</h2>
        <div className='flex flex-col gap-4 mt-4 w-full max-w-[500px]'>
            <p className='text-base text-white uppercase'>In Barcelona we have state-of-the-art manufacturing technology to address the lack of European production of safe solar eclipse glasses.</p>
            <p className='text-base text-white uppercase'>With our experience and industrial capacity, Celestech can manufacture up to 350,000 glasses per day, fully certified and ready for distribution.</p>
        </div>
    </div>
  )
}

export default AboutContent