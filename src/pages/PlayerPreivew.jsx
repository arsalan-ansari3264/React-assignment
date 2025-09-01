import React, { useEffect, useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import { BsThreeDots } from "react-icons/bs";
import { BiHeart } from "react-icons/bi";
import { FaBackward, FaForward, FaPause, FaPlay } from "react-icons/fa";
import { PiShuffleThin } from "react-icons/pi";
import { TfiLoop } from "react-icons/tfi";
import { IoArrowBackOutline } from "react-icons/io5";
import VolumeSlider from "../components/VolumeSlider";

const PlayerPreivew = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30); // default 30%
  const { id } = useParams();
  const location = useLocation();
  const [album, setAlbum] = useState(location.state?.album || null);

  // Fetch again if no album passed (direct URL access)
  useEffect(() => {
    if (!album) {
      fetch(`/itunes/lookup?id=${id}&entity=song`)
        .then((res) => res.json())
        .then((data) => setAlbum(data.results[0]));
    }
  }, [id, album]);

  if (!album) return <p className="p-6 text-center">Loading...</p>;

  return (
    <div className="text-white relative bg-[linear-gradient(90deg,hsla(205,46%,10%,1)_0%,hsla(191,28%,23%,1)_100%,hsla(207,41%,27%,1)_100%)] min-h-screen w-full flex items-center justify-center p-4">
      <div className="absolute inset-0">
        <img
          src={album.artworkUrl100.replace("100x100", "600x600")}
          alt="background"
          className="w-full h-full object-cover blur-2xl opacity-50"
        />
      </div>
      
      {/* Back button - responsive positioning */}
      <Link 
        to="/" 
        className="absolute left-4 sm:left-10 top-4 sm:top-10 rounded-full p-2 sm:p-3 ring hover:bg-zinc-800 transition-colors z-10"
      >
        <IoArrowBackOutline size={"1.5rem"} />
      </Link>

      <div className="player w-full max-w-md lg:max-w-lg flex items-center backdrop-blur-xs justify-center flex-col relative z-10">
        {/* image */}
        <div className="h-72 sm:h-80 md:h-96 w-full bg-gray-500 p-3 sm:p-4 rounded-xl flex items-center justify-center mb-2  ">
          <img
            src={album.artworkUrl100.replace("100x100", "600x600")}
            alt={album.collectionName}
            className="h-full w-full rounded-lg object-cover"
          />
        </div>
        
        {/* song info */}
        <div className="flex justify-between items-center w-full mb-4  ">
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-lg sm:text-xl font-semibold truncate">{album.collectionName}</span>
            <div className="truncate w-full max-w-[200px] sm:max-w-[250px] text-sm text-gray-300 mt-1">
              <span>{album.artistName}</span>
            </div>
          </div>
          <div className="flex space-x-3 sm:space-x-4 ml-2">
            <span className="p-2 hover:bg-zinc-800 rounded-full transition-colors cursor-pointer">
              <BiHeart size="20" />
            </span>
            <span className="p-2 hover:bg-zinc-800 rounded-full transition-colors cursor-pointer">
              <BsThreeDots size="20" />
            </span>
          </div>
        </div>

        {/* progress input */}
        <div className="w-full mx-auto flex flex-col items-center gap-2 sm:gap-3 mb-2  ">
          {/* Progress Slider */}
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
            className="w-full h-[3px] sm:h-[2px] bg-zinc-400 rounded-lg appearance-none cursor-pointer accent-zinc-500 hover:accent-zinc-400 transition-colors"
          />

          {/* Song time indicators */}
          <div className="flex justify-between w-full text-xs sm:text-sm text-gray-400">
            <span>1:20</span>
            <span>3:45</span>
          </div>
        </div>

        {/* play pause control */}
        <div className="player-info flex items-center w-full justify-center space-x-4 sm:space-x-6 lg:space-x-8 mb-4  ">
          <button className="p-2 sm:p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            <TfiLoop className="text-gray-400 text-sm sm:text-base" />
          </button>

          <button className="p-2 sm:p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            <FaBackward className="text-sm sm:text-base" />
          </button>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 sm:p-4 rounded-full flex items-center justify-center bg-zinc-600 text-white hover:bg-zinc-500 transition-colors"
          >
            {isPlaying ? <FaPlay className="text-lg sm:text-xl" /> : <FaPause className="text-lg sm:text-xl" />}
          </button>
          
          <button className="p-2 sm:p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            <FaForward className="text-sm sm:text-base" />
          </button>
          
          <button className="p-2 sm:p-3 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            <PiShuffleThin className="text-gray-400 text-sm sm:text-base" />
          </button>
        </div>

        {/* volume slider */}
        <div className="w-full flex items-center justify-center">
          <VolumeSlider />
        </div>
      </div>
    </div>
  );
};

export default PlayerPreivew;
