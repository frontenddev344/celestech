import React from 'react'

const VerticalCard = ({ data }) => {
  const { icon, title, description } = data

  return (
    <div className='vertical-card flex gap-8 border bg-[#141414] border-[#2c2c2c] p-4 rounded-lg text-white'>
      <div className='icon w-full max-w-16 mb-4'>
        <img src={icon} alt={title} />
      </div>
      <div className='card-content'>
        <h4 className='text-2xl uppercase font-semibold mb-2'>{title}</h4>
        <p className='text-base text-white leading-relaxed w-full max-w-[700px]'>{description}</p>
      </div>
    </div>
  )
}

export default VerticalCard
