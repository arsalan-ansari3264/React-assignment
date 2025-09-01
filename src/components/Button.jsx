import React from "react";

const Button = ({ text = "Listen Now", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base text-white transition-all duration-200 bg-transparent border rounded-full shadow-md cursor-pointer hover:bg-zinc-900 focus:ring-2 focus:ring-gray-400 hover:border-zinc-700 focus:outline-none hover:scale-105 active:scale-95"
    >
      {text}
    </button>
  );
};

export default Button;
