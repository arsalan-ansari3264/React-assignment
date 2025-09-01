import React from "react";

const Button = ({ text = "Listen Now", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 text-white transition bg-transparent border rounded-full shadow-md cursor-pointer hover:bg-zinc-900 focus:ring-2 focus:ring-gray-400 hover:border-zinc-700 focus:outline-none"
    >
      {text}
    </button>
  );
};

export default Button;
