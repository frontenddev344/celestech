import React from 'react'

const GetInTouchInfo = () => {
  return (
    <div className='grid lg:grid-cols-3 gap-4 mt-30'>
        <div className='info-card flex gap-4 p-5 rounded-lg border border-white/30'>
            <div className='size-10 shrink-0 rounded-full text-base flex justify-center items-center transition-all duration-300 bg-theme text-white hover:bg-white hover:text-theme'>
                <i className="ri-map-pin-line"></i>
            </div>
            <div className='info-content'>
                <h4 className='text-lg font-semibold text-white'>Location</h4>
                <p>Carrer del Cobalt, 102
                    08907 L'Hospitalet de Llobregat
                    Barcelona, Spain</p>
            </div>
        </div>
        <div className='info-card flex gap-4 p-5 rounded-lg border border-white/30'>
            <div className='size-10 shrink-0 rounded-full text-base flex justify-center items-center transition-all duration-300 bg-theme text-white hover:bg-white hover:text-theme'>
                <i className="ri-smartphone-line"></i>
            </div>
            <div className='info-content'>
                <h4 className='text-lg font-semibold text-white'>Phone No</h4>
                <p><a href="tel:+34 900 49 90 90 88">+34 900 49 90 90 88</a></p>
            </div>
        </div>
        <div className='info-card flex gap-4 p-5 rounded-lg border border-white/30'>
            <div className='size-10 shrink-0 rounded-full text-base flex justify-center items-center transition-all duration-300 bg-theme text-white hover:bg-white hover:text-theme'>
                <i className="ri-mail-line"></i>
            </div>
            <div className='info-content'>
                <h4 className='text-lg font-semibold text-white'>Email</h4>
                <p><a href="mailto:info@celestech.com">info@celestech.com</a></p>
            </div>
        </div>
    </div>
  )
}

export default GetInTouchInfo