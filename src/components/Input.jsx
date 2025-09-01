import React, { useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { CiSearch } from "react-icons/ci";

const Input = ({ handleSearch, searchTerm, setSearchTerm }) => {
  const [value, setValue] = useState("");

  return (
    <div className="relative w-full max-w-[400px]">
      <form
        onSubmit={handleSearch}
        className="relative flex items-center w-full gap-2"
      >
        {/* Search Icon */}
        <span className="absolute text-gray-400 left-3 sm:left-4">
          <CiSearch size={"1.2rem"} />
        </span>

        {/* Input */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search artist or album..."
          className="w-full h-9 sm:h-10 pl-8 sm:pl-10 pr-8 text-sm text-white bg-[#18181C] placeholder-gray-400 transition rounded-full peer focus:outline-none focus:ring-1 focus:ring-zinc-600 focus:bg-transparent"
        />

        {/* Fancy background (behind input) */}
        <div className="absolute inset-0 rounded-full bg-[#18181C] shadow-md peer-focus:border-[0.5px] peer-focus:border-gray-500 peer-focus:bg-transparent -z-10"></div>

        {/* Close Button (shows only when typing) */}
        {value && (
          <button
            type="reset"
            onClick={() => setValue("")}
            className="absolute flex items-center justify-center w-5 h-5 text-gray-400 rounded-full right-2 sm:right-3 hover:text-white transition-colors"
          >
            <RxCross1 size="14" />
          </button>
        )}
      </form>
    </div>
  );
};

export default Input;
