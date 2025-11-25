import React from 'react'
import GeTInTouchTop from './GeTInTouchTop'
import GetInTouchForm from './GetInTouchForm'
import GetInTouchInfo from './GetInTouchInfo'
import GetInTouchShape from '../../assets/images/texture-2.png'

const GetInTouch = () => {
  return (
    <div className='get-in-touch py-20 relative isolate'>
        <div className='shape absolute bottom-30 left-0 right-0 z-[-1]'>
            <img src={GetInTouchShape} alt="get-in-touch-shape" />
        </div>
        <div className='site-container'>
            <GeTInTouchTop/>
            <GetInTouchForm/>
            <GetInTouchInfo/>
        </div>
    </div>
  )
}

export default GetInTouch