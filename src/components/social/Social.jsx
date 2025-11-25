import React from 'react'

const Social = () => {
     const icons = [
    { icon: "ri-facebook-fill", link: "#" },
    { icon: "ri-instagram-line", link: "#" },
    { icon: "ri-twitter-x-line", link: "#" },
  ];
  return (
    <div className='flex flex-wrap gap-4'>
            {icons.map((item, i) => (
                <a
                key={i}
                href={item.link}
                className="size-10 rounded-xl text-base flex justify-center items-center transition-all duration-300 bg-white text-black hover:bg-theme hover:text-white"
                >
                <i className={item.icon}></i>
                </a>
            ))}
    </div>
  )
}

export default Social