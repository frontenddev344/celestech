import React from 'react'

const SecSubTitle = ({desc, align}) => {
  return (
    <p className={`text-base text-[rgba(204,204,204,0.8)] w-full max-w-[900px] mx-auto ${align === "left" ? "text-left" : "text-center"}`}>{desc}</p>
  )
}

export default SecSubTitle