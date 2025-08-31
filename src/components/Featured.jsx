import React from "react";
import Button from "./Button";
import { TiHeart } from "react-icons/ti";
import featuredImg from "../assets/eduardo-balderas-8cHsKdDplrE-unsplash.jpg";
const Featured = () => {
  return (
    <>
      <div className="py-8 featured  w-full  h-1/2 ">
        <h2 className="text-lg">Trending New Hits</h2>
        <div className="flex flex-col items-start  justify-center relative  w-full h-full">
          <div className=" featured-text relative z-10 left-[5%]">
            <div className="song-name">
              <p className="text-6xl font-[900]">In the million</p>
            </div>
            <div className="flex space-x-2 artits-name">
              <p>camilo cabello</p>
              <p>63 Millions Plays</p>
            </div>
            <div className="flex items-center space-x-4 featured-btn my-6">
              <Button />
              <div className="p-1 border rounded-full cursor-pointer favourite ">
                <TiHeart size={"1.5rem"} className="text-blue-600" />
              </div>
            </div>
          </div>
          
        </div>
      </div>
      <div className="absolute w-[80%] overflow-hidden top-0 -z-10 left-[20%] rounded-[10px] featured-image h-[43%] object-cover  ">
            <img
              src={featuredImg}
              alt="featured image"
              className=" w-full h-full object-cover  bg-left "
            />
          </div>
    </>
  );
};

export default Featured;
