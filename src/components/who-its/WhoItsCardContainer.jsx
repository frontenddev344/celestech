import React from 'react'
import VerticalCard from './VerticalCard'
import VerticalImg1 from '../../assets/images/vertical-icon-1.svg'
import VerticalImg2 from '../../assets/images/vertical-icon-2.svg'
import VerticalImg3 from '../../assets/images/vertical-icon-3.svg'
import VerticalImg4 from '../../assets/images/vertical-icon-4.svg'

const WhoItsCardContainer = () => {

    const verticalCarddata = [
  {
    icon: VerticalImg1,
    title: "Retail",
    description:
      "Streamline inventory management and enhance the customer shopping experience, both online and in-store.",
  },
  {
    icon: VerticalImg2,
    title: "Schools",
    description:
      "Provide safe, educational solar observation tools for students and teachers.",
  },
  {
    icon: VerticalImg3,
    title: "Institutions",
    description:
      "Partner with research institutions for safe and certified solar observation.",
  },
  {
    icon: VerticalImg4,
    title: "Distributors",
    description:
      "Enable efficient distribution channels and support global outreach.",
  },
];

  return (
    <div className='flex flex-col gap-4'>
        {verticalCarddata.map((cardData, index) => (
        <VerticalCard key={index} data={cardData} /> 
      ))}
    </div>
  )
}

export default WhoItsCardContainer