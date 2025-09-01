import React from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import cover from "../assets/cover.jpg";

const SmallCard = () => {
  return (
    <div className="w-full sm:w-[48%] md:w-[30%] flex h-auto min-h-[60px] border-[0.5px] hover:bg-zinc-900 border-zinc-600 items-center justify-between px-2 sm:px-3 cursor-pointer py-2 sm:py-3 rounded-xl transition-all duration-200 hover:scale-105">
      <div className="profile flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
        <img
          src={cover}
          alt="song profile image"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover bg-cover flex-shrink-0"
        />
        <div className="song-info min-w-0 flex-1">
          <p className="text-xs sm:text-sm font-medium truncate">Song Name</p>
          <p className="text-xs text-gray-400 truncate">Artist Name</p>
        </div>
      </div>

      <div className="options text-zinc-700 hover:text-zinc-400 transition-colors p-1">
        <BsThreeDotsVertical size="16" />
      </div>
    </div>
  );
};

export default SmallCard;
