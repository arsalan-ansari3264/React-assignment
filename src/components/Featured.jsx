import React from "react";
import Button from "./Button";
import { TiHeart } from "react-icons/ti";
import featuredImg from "../assets/darshan.jpg";
const Featured = () => {
  return (
    <>
      <div className="pb-8 relative pt-4 mt-2 featured  w-full">
        <h2 className="text-lg opacity-50 ml-3  mb-4">Trending Featured</h2>
        <div className="flex flex-col items-start  justify-center relative  w-full h-full">
          <div className=" featured-text relative z-10 left-[10%]">
            <div className="song-name">
              <p className="text-6xl font-[900]">Tera Zikr</p>
            </div>
            <div className="flex space-x-6 artits-name capitalize  items-center">
              <span className="font-bold text-3xl">Darshan Raval</span>
              <span className=" text- xl">
                <strong>63</strong> Millions Plays
              </span>
            </div>
            <div className="flex items-center space-x-4 featured-btn my-6">
              <Button />
              <div className="p-2 border rounded-full cursor-pointer favourite hover:bg-zinc-800 ">
                <TiHeart size={"1.5rem"} className="" />
              </div>
            </div>
          </div>
        </div>
        {/* Featured Image attached */}
        <div className="absolute inset-0 -z-10 ">
          <img
            src={featuredImg}
            alt="featured image"
          className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </>
  );
};

export default Featured;
