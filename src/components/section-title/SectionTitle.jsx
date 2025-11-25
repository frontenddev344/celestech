import React from 'react'

const SectionTitle = ({title, align}) => {
  return (
    <h2 className={`text-[clamp(24px,3vw,68px)] text-white uppercase ${align === "left" ? "text-left": "text-center"}`}>{title}</h2>
  )
}

export default SectionTitle