import React, { useEffect, useState } from "react";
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
      <div className="col-span-12 row-start-12 w-full  h-20 left-0 fixed bottom-0 bg-[#18181C] footer-player flex items-center justify-between p-4  ">
        <div className="div1 w-1/3">
          <div className="profile flex items-center gap-4">
            <img
             src={footerImage}
              alt="background"
              className="w-12 h-12 object-cover"
            />
            <div className="info">
              <p>Song Name</p>
              <p>Artist Name</p>
            </div>
          </div>
        </div>
        {/* play pause control */}
        <div className="player-info flex items-center w-1/4 justify-between">
          <p>
            <TfiLoop className="text-gray-400" />
          </p>
          <p>
            <PiShuffleThin className="text-gray-400" />
          </p>
          <p className="p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700">
            <FaBackward />
          </p>
          <p
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 rounded-full flex items-center justify-center bg-zinc-600 text-white hover:bg-zinc-500"
          >
            {isPlaying ? <FaPlay /> : <FaPause />}
          </p>
          <p className="p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700">
            <FaForward />
          </p>
        </div>
        <div className="w-1/3 flex justify-end">
          <VolumeSlider />
        </div>

        {/* progress input */}
        <div className="min-w-full absolute top-0 left-0 max-w-md mx-auto flex flex-col items-center gap-3">
          {/* Progress Slider */}
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
            className="w-full h-[0.5px] bg-zinc-500 rounded-lg appearance-none cursor-pointer  accent-zinc-500 "
          />

          {/* Song time indicators */}
          <div className="flex justify-between   w-full text-sm text-gray-400 ">
            <span className="absolute left-2 -top-[150%]">1:20</span>
            <span className="absolute right-2 -top-[150%]">3:45</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default FooterPlayer;
