import React from 'react'

const HowDoCards = ({data}) => {
    const {icon,title,text} = data
  return (
    <div className='card flex flex-col gap-4 p-6 bg-theme-black rounded-lg justify-center items-center'>
        <div className='icon size-10'>
          <img src={icon} alt="" />
        </div>
       <h4 className='text-center text-xl font-semibold'>{title}</h4>
       <p className='text-center text-base'>{text}</p>
    </div>
  )
}

export default HowDoCards