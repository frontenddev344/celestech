import React from 'react'

const HistoryList = ({data, activeYear, setActiveYear}) => {
  return (
    <div className='history-list mt-12'>
        <ul className="flex flex-col gap-2">
        {data.map((item) => (
          <li
            key={item.year}
            onMouseEnter={() => setActiveYear(item)}
            className={`flex items-center text-xl gap-2 cursor-pointer border-b border-gray-700 pb-2 transition-all duration-300 ${
              activeYear.year === item.year
                ? "text-theme"
                : "text-gray-300 hover:text-white"
            }`}
          >
            <i className={` ${activeYear.year === item.year ? "text-theme ri-arrow-right-long-line" : "text-white ri-arrow-right-up-long-line"} transition-all duration-500 ease-in-out`}></i>
            <span>{item.year}</span>
            <span className="ml-2">Foundation</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default HistoryList