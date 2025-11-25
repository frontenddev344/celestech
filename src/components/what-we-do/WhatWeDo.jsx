import React from 'react'
import WhatWeDoTop from './WhatWeDoTop'
import WhatWeDoATabs from './WhatWeDoATabs'
import whatWeDoImg from '../../assets/images/what-we-do-bg-img.png'

const WhatWeDo = () => {
  return (
    <div className="what-we-do py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${whatWeDoImg})` }}>
      <div className="site-container">
        <WhatWeDoTop />
        <WhatWeDoATabs />
      </div>
    </div>
  )
}

export default WhatWeDo
