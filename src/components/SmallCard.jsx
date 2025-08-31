import React from "react";
import { BsThreeDotsVertical } from "react-icons/bs";

import cover from "../assets/cover.jpg";
const SmallCard = () => {
  return (
    <div className="w-[30%] flex h-1/5 border items-center justify-between px-1 cursor-pointer py-1 rounded-xl">
      <div className="profile flex items-center space-x-2">
        <img
          src={cover}
          alt="song profile image"
          className="w-10 h-10 rounded-lg object-cover bg-cover"
        />
        <div className="song-info">
          <p className="text-sm">Song Name</p>
          <p className="text-xs">Artist Name</p>
        </div>
      </div>

      <div className="options">
        <BsThreeDotsVertical />
      </div>
    </div>
  );
};

export default SmallCard;
