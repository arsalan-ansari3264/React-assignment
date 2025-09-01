import React, { useState } from "react";
import { FaVolumeHigh } from "react-icons/fa6";

const VolumeSlider = () => {
  const [volume, setVolume] = useState(50); // default 50%

  return (
    <div className=" max-w-52 relative  flex grow items-center gap-4 ">
      {/* Slider icon */}
      <FaVolumeHigh />
      {/* Slider */}
      <input
        type="range"
        min="0"
        max="100"
        value={volume}
        onChange={(e) => setVolume(e.target.value)}
        className="w-full h-[0.7px] bg-zinc-400 rounded-lg appearance-none cursor-pointer accent-zinc-500"
      />

    </div>
  );
};

export default VolumeSlider;
