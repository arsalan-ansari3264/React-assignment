import React, { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import Sidebar from "./pages/Sidebar";
import Featured from "./components/Featured";
import { IoIosArrowForward } from "react-icons/io";
import SmallCard from "./components/SmallCard";

const API_URL =
  "https://itunes.apple.com/search?term=Alex&media=music&entity=album";

const App = () => {
  const [albums, setAlbums] = useState([]);
  const [featuredAlbum, setFeaturedAlbum] = useState(null);

  // useEffect(() => {
  //   fetchAlbums();
  // }, []);

  const fetchAlbums = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setAlbums(data.results);
      if (data.results.length > 0) setFeaturedAlbum(data.results[0]);
    } catch (error) {
      console.error("Failed to fetch albums:", error);
    }
  };

  const arr = new Array(9).fill(1);
  console.log(arr);

  return (
    <div className="grid h-screen relative z-10 grid-cols-5 grid-rows-5 gap-0 text-white bg-black main-container">
      {/* Sidebar */}
      <Sidebar />
      {/* Main content */}
      <div className="col-start-2 max-w-full  col-end-6 row-start-1 row-end-5 p-4 main-content">
        {/* top header */}
        <div className="flex items-center justify-between top">
          <div className="flex space-x-2 top-left">
            <div className="button">music</div>
            <div className="button">videos</div>
            <div className="button">Podcast</div>
          </div>

          {/* search input */}
          <div className="search">
            {/* <!-- Input --> */}
            <Input />{" "}
          </div>

          {/* profile input */}
          <div className="flex items-center space-x-2 profile">
            <div className="name">Arsalan</div>
            <div className="profile-icon">
              <p className="w-8 h-8 rounded-full bg-zinc-400"></p>
            </div>
          </div>
        </div>

        {/* featured */}
        <Featured />

        {/* latest songs */}
        <div className="latest-songs ">
          <h2 className="flex items-center mb-4 text-lg">
            Latest songs <IoIosArrowForward size={"1.2rem"} className="mt-1" />
          </h2>
          <div className="card-container flex flex-wrap gap-4 items-center justify-between">
            {arr.map((card, index) => {
              return <SmallCard key={index} />;
            })}
          </div>
        </div>
      </div>
      {/* footer player */}
      <div className="col-start-1 col-end-6 row-start-5 row-end-6 bg-zinc-800 footer-player">
        footer player
      </div>
    </div>
  );
};

export default App;
