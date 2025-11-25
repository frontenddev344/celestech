import React from 'react'
import SolutionTop from './SolutionTop'
import SolutionsCardGrid from './SolutionsCardGrid'

const SolutionSec = () => {
  return (
    <div className='solutions py-12'>
        <div className='site-container'>
            <SolutionTop/>
            <SolutionsCardGrid/>
        </div>
    </div>
  )
}

export default SolutionSec