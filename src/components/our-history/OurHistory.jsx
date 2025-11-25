import React, { useState } from 'react'
import OurHistoryTitle from './OurHistoryTitle'
import HistoryList from './HistoryList';
import HistoryContent from './HistoryContent';
import HistoryBgImg from '../../assets/images/history-bg-img.png'
import historyDataImg1 from '../../assets/images/about-img-left.png'

const OurHistory = () => {

   const historyData = [
    {
      year: 2015,
      title: "The Beginning Of A Vision",
      description: `Founded with a vision for safe eclipse viewing, Celestack began its journey with a commitment to protecting eyes during solar events. Our small team of astronomy enthusiasts and optical engineers set out to create the safest solar viewing products available.
      In our first year, we developed proprietary lens technology that exceeded international safety standards while maintaining exceptional visual clarity.
      In our first year, we developed proprietary lens technology that exceeded international safety standards while maintaining exceptional visual clarity.
      `,
      img: historyDataImg1,
    },
    {
      year: 2016,
      title: "Global Expansion",
      description: `After a successful first year, Celestech began international distribution, partnering with global observatories and institutions.`,
      img: "https://images.unsplash.com/photo-1503775201840-b0d6c94400f4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    },
    {
      year: 2017,
      title: "Innovation In Lens Technology",
      description: `Introduced an advanced multilayer lens that improved clarity while maintaining 100% UV and IR protection.`,
      img: "https://images.unsplash.com/photo-1689099687200-a092b8a916fb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",
    },
    {
      year: 2018,
      title: "Sustainability Commitment",
      description: `Started using eco-friendly materials, ensuring our products contribute to both eye safety and environmental well-being.`,
      img: "https://images.unsplash.com/photo-1559657693-e816ff3bd9af?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    },
  ];

  const [activeYear, setActiveYear] = useState(historyData[0]);


  return (
    <div className='our-history pl-4 py-20' 
      style={{backgroundImage: `url(${HistoryBgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        }}>

        <div className='our-history-container max-w-[1655px] ml-auto'>
          <div className='grid md:grid-cols-[1fr_1.5fr] gap-20'>
            <div>
               <OurHistoryTitle/>
               <HistoryList data={historyData} activeYear={activeYear} setActiveYear={setActiveYear}/>
            </div>
            <div>
             <HistoryContent activeYear={activeYear} />
            </div>
          </div>
        </div>
    </div>
  )
}

export default OurHistory