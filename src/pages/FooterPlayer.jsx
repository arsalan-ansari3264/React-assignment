import React, { useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { TfiLoop } from "react-icons/tfi";
import { PiShuffleThin } from "react-icons/pi";
import { FaForward, FaBackward } from "react-icons/fa6";

import footerImage from "../assets/footer-cover.jpg";
import VolumeSlider from "../components/VolumeSlider";

const FooterPlayer = ({ albums }) => {
  const [progress, setProgress] = useState(30); // default 30%
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      <div className="col-span-12 row-start-12 w-full h-16 sm:h-20 left-0 fixed bottom-0 bg-[#18181C] footer-player flex items-center justify-between p-2 sm:p-4 z-40">
        {/* Song Info - Responsive layout */}
        <div className="flex-1 sm:w-1/3 min-w-0">
          <div className="profile flex items-center gap-2 sm:gap-4">
            <img
              src={footerImage}
              alt="background"
              className="w-8 h-8 sm:w-12 sm:h-12 object-cover rounded"
            />
            <div className="info min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-medium truncate">
                Song Name
              </p>
              <p className="text-xs text-gray-400 truncate">Artist Name</p>
            </div>
          </div>
        </div>

        {/* Play Controls - Center section */}
        <div className="player-info flex items-center justify-center flex-1 sm:w-1/4 space-x-1 sm:space-x-6">
          {/* Hide some controls on very small screens */}

          <div className="hidden sm:block">
            <PiShuffleThin className="text-gray-400 text-sm sm:text-base hover:text-white cursor-pointer transition-colors" />
          </div>

          <button className="p-2 sm:p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            <FaBackward className="text-xs sm:text-sm" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 sm:p-3 rounded-full flex items-center justify-center bg-zinc-600 text-white hover:bg-zinc-500 transition-colors"
          >
            {isPlaying ? (
              <FaPlay className="text-xs sm:text-sm" />
            ) : (
              <FaPause className="text-xs sm:text-sm" />
            )}
          </button>

          <button className="p-2 sm:p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            <FaForward className="text-xs sm:text-sm" />
          </button>
          <div className="hidden sm:block">
            <TfiLoop className="text-gray-400 text-sm sm:text-base hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Volume Control - Right section */}
        <div className="flex-1 sm:w-1/3 flex justify-end">
          <VolumeSlider />
        </div>

        {/* Progress Bar - Overlay at top */}
        <div className="absolute top-0 left-0 right-0 max-w-md mx-auto flex flex-col items-center gap-2 sm:gap-3">
          {/* Progress Slider */}
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
            className="w-full h-[2px] sm:h-[3px] bg-zinc-500  appearance-none cursor-pointer accent-zinc-500 hover:accent-zinc-400 transition-colors"
          />

          {/* Song time indicators - Hidden on very small screens */}
          <div className="hidden sm:flex justify-between w-full text-xs text-gray-400">
            <span>1:20</span>
            <span>3:45</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterPlayer;
