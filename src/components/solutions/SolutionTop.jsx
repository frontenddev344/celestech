import React from 'react'
import { Link } from 'react-router-dom'

const SolutionTop = () => {
  return (
    <div className='solution-top text-center mb-12'>
        <Link to="/solutions" className='text-base uppercase inline-block border border-white px-12 py-2 rounded-4xl transition-all transition-duration-300 ease-linear hover:bg-theme'>Solutions</Link>
        <p className='text-xl font-semibold uppercase text-white mt-4'>At Celestech, we offer our customers a production capacity that is unique in Europe:</p>
    </div>
  )
}

export default SolutionTop