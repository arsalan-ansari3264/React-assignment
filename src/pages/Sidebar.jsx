import React from "react";

const Sidebar = () => {
  return (
    <>
      <div className="sidebar col-start-1 col-end-2 row-start-1 row-end-5 bg-[#18181C] p-4 px-8 flex  items-start justify-between flex-col">
        {/* logo */}
        <div className="logo">
          <p className="text-3xl">LOGO</p>
        </div>

        {/* menu */}
        <div className="menu">
          <h3 className="text-xl">MENU</h3>
          <p className="albums"> Albums</p>
          <p className="artists"> Artists</p>
          <p className="genres">Genres</p>
        </div>
        {/* library */}
        <div className="menu">
          <h3 className="text-xl">LIBRARY</h3>
          <p className="albums"> Albums</p>
          <p className="artists"> Artists</p>
          <p className="genres">Genres</p>
        </div>

        {/* settings */}
        <div className="settings">
          <p>Settings</p>
          <p>Logout</p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
