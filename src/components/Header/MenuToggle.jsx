import React from 'react'

const MenuToggle = ({menuOpen,setMenuOpen}) => {
  console.log(menuOpen)
  return (
    <div className='lg:hidden'>
        <button onClick={()=> setMenuOpen (!menuOpen)} className='text-2xl'><i className="ri-menu-3-fill"></i></button>
    </div>
  )
}

export default MenuToggle