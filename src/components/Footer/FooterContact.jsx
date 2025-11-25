import React from "react";

const FooterContact = () => {
  return (
    <div className="space-y-3">
      <p>
        <span className="font-semibold">Email:</span>{" "}
        <a href="mailto:info@celestech.com" className="text-gray-400 hover:text-white">
          info@celestech.com
        </a>
      </p>
      <p>
        <span className="font-semibold">Phone:</span>{" "}
        <a href="tel:+1234567890" className="text-gray-400 hover:text-white">
          +1 234 567 890
        </a>
      </p>

      <form className="flex items-center mt-8">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-3 py-2 rounded-l-md text-black outline-none bg-white"
        />
        <button
          type="submit"
          className="bg-theme hover:bg-theme/70 cursor-pointer text-white px-4 py-2 rounded-r-md transition-colors duration-200"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default FooterContact;
