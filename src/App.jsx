import React, { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import Sidebar from "./pages/Sidebar";
import Featured from "./components/Featured";

import FooterPlayer from "./pages/FooterPlayer";
import pfp from "./assets/pfp-pictures.jpg";
import { Link } from "react-router-dom";
import LatestSongs from "./components/LatestSongs";

const App = () => {
  const [albums, setAlbums] = useState([]);
  const [featuredAlbum, setFeaturedAlbum] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("darshan raval"); // default search

  const fetchAlbums = async (term) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/itunes/search?term=${encodeURIComponent(
          term
        )}&media=video&entity=album`
      );
      const data = await res.json();
      setAlbums(data.results || []);
    } catch (err) {
      console.error("Error fetching albums:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbums(searchTerm); // initial fetch
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      fetchAlbums(searchTerm);
    }
    // console.log(albums);
  };


  return (
    <div className="grid h-screen relative z-10  grid-cols-12 grid-rows-12 gap-0 text-white bg-black main-container">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="max-w-full h-[calc(100vh-5rem)] overflow-y-auto pb-20 p-4  col-span-10 row-span-11 col-start-3">
        {/* top header */}
        <div className="flex items-center justify-between top">
          <div className="flex space-x-4  capitalize top-left text-gray-500">
            <span className="  cursor-pointer">
              music
            </span>
            <span className="  cursor-pointer">
              videos
            </span>
            <span className="  cursor-pointer">
              Podcast
            </span>
          </div>

          {/* search input */}
          <div className="search">
            {/* <!-- Input --> */}
            <Input
              handleSearch={handleSearch}
              setSearchTerm={setSearchTerm}
              searchTerm={searchTerm}
            />
          </div>

          {/* profile input */}
          <div className="flex items-center space-x-2 profile">
            <div className="name text-sm text-gray-400">Arsalan</div>
            <div className="profile-icon">
              <div className="w-8 h-8 rounded-full bg-zinc-400 overflow-hidden">
                <img src={pfp} alt="profile pic " />
              </div>
            </div>
          </div>
        </div>

        {/* featured */}
        <Featured />

        {/* Loading state */}
        {loading && <p className="text-center">Loading...</p>}

        {/* Results */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-2">
          {albums.map((album) => (
            <Link
              key={album.collectionId}
              to={`/album/${album.collectionId}`}
              state={{ album }}
              className="bg-zinc-900 hover:bg-zinc-800 p-4 rounded-2xl shadow hover:shadow-lg transition"
            > 
              <img
                src={album.artworkUrl100.replace("100x100", "300x300")}
                alt={album.collectionName}
                className="rounded-xl w-full mb-3"
              />
              <h2 className=" truncate w-full text-lg font-semibold text-gray-100">
                {album.collectionName}
              </h2>
              <p className=" truncate w-[95%] text-gray-400">
                {album.artistName}
              </p>
            </Link>
          ))}
        </div>

        {/* latest songs */}
        {/* <div className="latest-songs ">
          <h2 className="flex items-center mb-4 text-lg opacity-50">
            Latest songs <IoIosArrowForward size={"1.2rem"} className="mt-1" />
          </h2>
          <div className="card-container flex flex-wrap gap-4 items-center justify-between">
            {arr.map((card, index) => {
              return <SmallCard key={index} />;
            })}
          </div>
        </div> */}
      </div>

      {/* footer player */}
      <FooterPlayer albums={albums}/>

      {/* No results */}
      {!loading && albums.length === 0 && (
        <p className="text-center mt-6 text-gray-500">No albums/Music found.</p>
      )}
    </div>
  );
};

export default App;
