import React from 'react'
import SolcardImg1 from '../../assets/images/sol-card-1.png'
import { Link } from 'react-router-dom'
const SolutionsCard = (props) => {
     const { img, title, desc, link } = props.cardData
  return (
    <div className='solution-card flex flex-col bg-linear-to-b from-[#1c222c] to-[#090e16] rounded-[10px] relative p-8'>
        <div className="card-icon max-w-12 sm:max-w-16 md:max-w-20 lg:max-w-25">
            <img src={img}alt="sol-card-1" />
        </div>
        <h4 className='text-xl text-white font-semibold my-6'>{title}</h4>
        <p className='text-base text-[rgba(204,204,204,0.8)] mb-4'>{desc}</p>
        <Link to={link} className="w-full max-w-[200px] mt-auto text-base capitalize inline-flex items-center justify-between gap-2 border border-white px-4 py-2 rounded-4xl transition-all transition-duration-300 ease-linear hover:bg-theme">read more <span className='size-5 rounded-full bg-white inline-flex justify-center items-center text-black'><i className="ri-arrow-right-up-long-line"></i></span></Link>
        
    </div>
  )
}

export default SolutionsCard