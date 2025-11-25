import React from 'react'

const BannerTextContent = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-[auto_1fr] gap-20 max-w-[950px] mt-10'>
        <div>
            <h4 className='font-bold text-[26px] text-white'>SO certified, Made in Barcelona</h4>
        </div>
        <div className='flex flex-wrap gap-8 mt-6 pt-8 border-t-2 border-gray-300'>
            <p className='text-white text-base font-bold'>With a production capacity of 350,000 glasses per day, Celestech provides SAFE solar vision for millions.</p>
            <p className='text-white text-base font-bold'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.</p>
        </div>
    </div>
  )
}

export default BannerTextContent