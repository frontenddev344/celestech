import React from 'react'
import SolutionsCard from './SolutionsCard'
import SolcardImg1 from "../../assets/images/sol-card-1.png";
import SolcardImg2 from "../../assets/images/sol-card-2.png";
import SolcardImg3 from "../../assets/images/sol-card-3.png";
import SolcardImg4 from "../../assets/images/sol-card-4.png";
const SolutionsCardGrid = () => {
    const solutionsData = [
  {
    img: SolcardImg1,
    title: "Manufacture certified in Europe",
    desc: "All our products are produced in Barcelona and comply with ISO and CE standards. Each batch of solar filter film is tested in our own laboratory to ensure maximum safety.",
    link: "/solutions/europe-certification",
  },
  {
    img: SolcardImg2,
    title: "Custom design & branding",
    desc: "We offer full customization of solar eclipse glasses with your logo, colors, and packaging for brand consistency and visibility.",
    link: "/solutions/custom-branding",
  },
  {
    img: SolcardImg3,
    title: "Worldwide distribution",
    desc: "Our logistics team ensures safe, fast, and global shipping with eco-friendly packaging and reliable delivery partners.",
    link: "/solutions/distribution",
  },
  {
    img: SolcardImg4,
    title: "Eco-friendly materials",
    desc: "We prioritize sustainability with recyclable and biodegradable materials, reducing environmental impact at every step.",
    link: "/solutions/eco-materials",
  },
];
  return (
     <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5'>
      {solutionsData.map((card, idx) => (
        <SolutionsCard key={idx} cardData={card} />
      ))}
    </div>

  )
}

export default SolutionsCardGrid