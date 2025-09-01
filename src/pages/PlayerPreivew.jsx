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
    <div className=" text-white relative bg-[linear-gradient(90deg,hsla(205,46%,10%,1)_0%,hsla(191,28%,23%,1)_100%,hsla(207,41%,27%,1)_100%)] h-screen w-full flex items-center justify-center ">
      <div className="absolute inset-0">
        <img
          src={album.artworkUrl100.replace("100x100", "600x600")}
          alt="background"
          className="w-full h-full object-cover blur-2xl opacity-50 "
        />
      </div>
      <Link to="/" className=" absolute left-10 top-10 rounded-full p-2 ring">
        <IoArrowBackOutline size={"1.5rem"} />
      </Link>

      <div className="player h-[90vh] w-lg flex items-center backdrop-blur-xs  justify-center flex-col ">
        {/* image */}
        <div className="h-[70%] w-full bg-gray-500 p-4 rounded-xl  flex items-center justify-center ">
          <img
            src={album.artworkUrl100.replace("100x100", "600x600")}
            alt={album.collectionName}
            className="h-full w-full rounded-lg object-cover"
          />
        </div>
        {/* song info */}
        <div className="flex justify-between items-center mt-4 w-full ">
          <div className="flex flex-col ">
            <span>{album.collectionName}</span>
            <div className=" truncate w-[250px]  text-sm text-gray-300 mt-1 ">
              <span> {album.artistName}</span>
            </div>
          </div>
          <div className="flex space-x-4">
            <span>
              <BiHeart />
            </span>
            <span>
              <BsThreeDots />
            </span>
          </div>
        </div>

        {/* progress input */}
        <div className="min-w-full mt-4 max-w-md mx-auto flex flex-col items-center gap-3">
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
            <span className=" ">1:20</span>
            <span className=" ">3:45</span>
          </div>
        </div>

        {/* play pause control */}
        <div className="player-info flex items-center w-full justify-center space-x-8 ">
          <p>
            <TfiLoop className="text-gray-400" />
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
          <p>
            <PiShuffleThin className="text-gray-400" />
          </p>
        </div>

        {/* volume slider */}
        <div className="mt-4 w-full flex items-center justify-center">
          <VolumeSlider />
        </div>
      </div>
    </div>
  );
};

export default PlayerPreivew;
