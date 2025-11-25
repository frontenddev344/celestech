import React from 'react'
import HowWeDoTop from './HowWeDoTop'
import HowWeDoCardContainer from './HowWeDoCardContainer'
import HowWeDoImg from '../../assets/images/how-we-do-bg-img.jpg'
const HowWeDo = () => {
  return (
    <div className='how-we-do py-20 bg-repeat bg-cover bg-center bg-theme-black/60 bg-blend-multiply' style={{backgroundImage: `url(${HowWeDoImg})`}}>
        <div className='site-container'>
            <HowWeDoTop/>
            <HowWeDoCardContainer/>
        </div>
    </div>
  )
}

export default HowWeDo