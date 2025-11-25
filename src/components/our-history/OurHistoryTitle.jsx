import React from 'react'
import SecSubTitle from '../sec-sub-title/SecSubTitle'
import SectionTitle from '../section-title/SectionTitle'

const OurHistoryTitle = () => {
  return (
    <div className='history-title'>
      <SectionTitle title="our History" align="left"/>
       <SecSubTitle desc="Celestech began with a simple mission: to make solar observation safe and accessible for everyone. For years, our team collaborated with astronomical institutions worldwide, ensuring millions could experience the wonder of a solar eclipse without risk to their eyes." align="left"/>
    </div>
  )
}

export default OurHistoryTitle