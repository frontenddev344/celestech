import React from 'react'
import WhoItsTop from './WhoItsTop'
import WhoItsCardContainer from './WhoItsCardContainer'
import WhoBgImg from '../../assets/images/who-it-for.png'

const WhoIts = () => {
  return (
    <div className='who-its py-20' style={{
        backgroundImage: `url(${WhoBgImg})`,
        backgroundPosition:"center",
        backgroundSize:"cover",
        backgroundRepeat: "no-repeat"
    }}>
        <div className='site-container'>
            <WhoItsTop/>
            <WhoItsCardContainer/>
        </div>
    </div>
  )
}

export default WhoIts