import React from 'react'
import Banner from '../components/Banner/Banner'
import About from '../components/about/About'
import SolutionSec from '../components/solutions/SolutionSec'
import OurHistory from '../components/our-history/OurHistory'
import WhoIts from '../components/who-its/WhoIts'
import WhoWeAre from '../components/who-we-are/WhoWeAre'
import WhatWeDo from '../components/what-we-do/WhatWeDo'
import HowWeDo from '@/components/how-we-do/HowWeDo'
import GetInTouch from '@/components/get-in-touch/GetInTouch'

const Home = () => {
  return (
    <div>
      <Banner/>
      <About/>
      <SolutionSec/>
      <OurHistory/>
      <WhoIts/>
      <WhoWeAre/>
      <WhatWeDo/>
      <HowWeDo/>
      <GetInTouch/>
    </div>
  )
}

export default Home