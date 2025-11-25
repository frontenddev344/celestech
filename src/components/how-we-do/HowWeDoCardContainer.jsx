import React from 'react'
import HowDoCards from './HowDoCards';
import HowDoCardImg1 from '../../assets/images/how-we-do-card-1.svg';
import HowDoCardImg2 from '../../assets/images/how-we-do-card-2.svg';
import HowDoCardImg3 from '../../assets/images/how-we-do-card-3.svg';
import HowDoCardImg4 from '../../assets/images/how-we-do-card-4.svg';
const cardData = [
  {
    icon: HowDoCardImg1,
    title: "Machinery",
    text: "Advanced Machines Craft Certified Eclipse Lense",
  },
  {
    icon: HowDoCardImg2,
    title: "Packaging Lines",
    text: "Advanced Machines Craft Certified Eclipse Lense",
  },
  {
    icon: HowDoCardImg3,
    title: "Fulfillment",
    text: "Advanced Machines Craft Certified Eclipse Lense",
  },
  {
    icon: HowDoCardImg4,
    title: "Infrastructure",
    text: "Advanced Machines Craft Certified Eclipse Lense",
  },
];

const HowWeDoCardContainer = () => {
  return (
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
      {cardData.map((card, index) => (
        <HowDoCards key={index} data={card} />
      ))}
    </div>
  )
}

export default HowWeDoCardContainer