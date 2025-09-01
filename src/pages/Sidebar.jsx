import React from "react";
import { BiLogOut } from "react-icons/bi";
import { CiSettings } from "react-icons/ci";

const Sidebar = () => {
  return (
    <>
      <div className="sidebar fixed h-[calc(100vh-5rem)]  top-0 left-0 w-64 col-span-2 row-span-11 bg-[#18181C] p-4 pb-14 px-8 flex  items-start justify-between flex-col">
        {/* logo */}
        <div className="logo">
          <span className="text-3xl cursor-pointer">LOGO</span>
        </div>

        {/* menu */}
        <div className="menu border-b-[0.5px] w-full pb-4 flex flex-col text-sm text-zinc-400 space-y-2">
          <h3 className="text-xl text-gray-700 pb-2 ">MENU</h3>

          <span className=" cursor-pointer"> Explore</span>
          <span className=" cursor-pointer"> Artists</span>
          <span className=" cursor-pointer">Genres</span>
          <span className=" cursor-pointer"> Albums</span>
        </div>

        {/* library */}
        <div className="library border-b-[0.5px] w-full pb-4 flex flex-col text-sm text-zinc-400 space-y-2">
          <h3 className="text-xl  text-gray-700 pb-2 ">LIBRARY</h3>
          <span className="albums cursor-pointer"> Albums</span>
          <span className="artists cursor-pointer"> Artists</span>
          <span className="genres cursor-pointer">Genres</span>
        </div>

        {/* settings */}
        <div className="settings flex flex-col space-y-2">
          <span className="text-gray-400 cursor-pointer flex items-center space-x-2">
            {" "}
            <CiSettings size={"1.2rem"} />
            <span>Settings</span>
          </span>
          <span className="text-gray-400 cursor-pointer flex items-center space-x-2">
            <BiLogOut />
            <span>Logout</span>
          </span>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
