import React from "react";
import Button from "./Button";
import { TiHeart } from "react-icons/ti";
import featuredImg from "../assets/darshan.jpg";

const Featured = () => {
  return (
    <>
      <div className="pb-6 sm:pb-8 relative pt-2 sm:pt-4 mt-2 featured w-full">
        <h2 className="text-base sm:text-lg opacity-50 ml-1 sm:ml-3 mb-3 sm:mb-4">Trending Featured</h2>
        <div className="flex flex-col items-start justify-center relative w-full h-full min-h-[200px] sm:min-h-[300px] md:min-h-[400px]">
          <div className="featured-text relative z-10 left-[5%] sm:left-[10%] max-w-[90%] sm:max-w-[80%] md:max-w-[70%]">
            <div className="song-name">
              <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[900] leading-tight">Tera Zikr</p>
            </div>
            <div className="flex flex-col sm:flex-row sm:space-x-6 artits-name capitalize items-start sm:items-center space-y-2 sm:space-y-0 mt-2 sm:mt-4">
              <span className="font-bold text-xl sm:text-2xl md:text-3xl">Darshan Raval</span>
              <span className="text-sm sm:text-base md:text-xl">
                <strong>311</strong> Millions Plays
              </span>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4 featured-btn my-4 sm:my-6">
              <Button />
              <div className="p-2 sm:p-3 border rounded-full cursor-pointer favourite hover:bg-red-500 transition-colors">
                <TiHeart size={"1.2rem"} className="sm:w-6 sm:h-6" />
              </div>
            </div>
          </div>
        </div>
        {/* Featured Image attached */}
        <div className="absolute inset-0 -z-10">
          <img
            src={featuredImg}
            alt="featured image"
            className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
          />
        </div>
      </div>
    </>
  );
};

export default Featured;
