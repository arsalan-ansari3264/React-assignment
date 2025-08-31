import React from "react";

const Button = ({ text = "Listen Now", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 text-white transition bg-blue-600 rounded-full shadow-md cursor-pointer hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:outline-none" 
    >
    Listen Now  
    </button>
  );
};

export default Button;
