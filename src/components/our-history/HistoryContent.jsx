import React from "react";

const HistoryContent = ({ activeYear }) => {
  if (!activeYear) return null; // 👈 Prevent rendering until it's defined

  return (
    <div
      className="history-content h-full relative rounded-lg min-h-[600px]"
      style={{
        backgroundImage: `url(${activeYear.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.6s ease-in-out",
      }}
    >
      <div className="flex items-center justify-start h-full">
        <div className="max-w-lg bg-black p-8 rounded-lg md:-ml-10">
          <h3 className="text-xl font-semibold mb-4 text-white">
            {activeYear.year} {activeYear.title}
          </h3>
          <p className="text-base text-gray-300 leading-relaxed">
            {activeYear.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HistoryContent;
