import React, { useEffect, useState } from "react";
import "./App.css";
import Input from "./components/Input";
import Sidebar from "./pages/Sidebar";
import Featured from "./components/Featured";
import FooterPlayer from "./pages/FooterPlayer";
import pfp from "./assets/pfp-pictures.jpg";
import { Link } from "react-router-dom";
import LatestSongs from "./components/LatestSongs";
import { HiMenu, HiX } from "react-icons/hi";

const App = () => {
  const [albums, setAlbums] = useState([]);
  const [featuredAlbum, setFeaturedAlbum] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("darshan raval"); // default search
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen relative z-10 text-white bg-black">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="fixed inset-y-0 left-0 w-64 bg-[#18181C] p-4 pb-14 px-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl cursor-pointer">LOGO</span>
              <button
                onClick={toggleMobileMenu}
                className="p-2 hover:bg-zinc-800 rounded-lg"
              >
                <HiX size={24} />
              </button>
            </div>
            <Sidebar isMobile={true} />
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex">
        {/* Sidebar - Hidden on mobile, visible on desktop */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 min-h-screen">
          {/* Mobile Header */}
          <div className="lg:hidden bg-[#18181C] p-4 border-b border-zinc-700">
            <div className="flex items-center justify-between">
              <button
                onClick={toggleMobileMenu}
                className="p-2 hover:bg-zinc-800 rounded-lg"
              >
                <HiMenu size={24} />
              </button>
              <span className="text-xl font-bold">LOGO</span>
              <div className="w-8 h-8 rounded-full bg-zinc-400 overflow-hidden">
                <img src={pfp} alt="profile pic" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="p-4 pb-24  lg:pl-8 lg:pr-8 md:w-full lg:w-[80%] float-end">
            {/* Top header - Hidden on mobile, visible on desktop */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="flex space-x-4 capitalize text-gray-500">
                <span className="cursor-pointer hover:text-white transition-colors">
                  music
                </span>
                <span className="cursor-pointer hover:text-white transition-colors">
                  videos
                </span>
                <span className="cursor-pointer hover:text-white transition-colors">
                  Podcast
                </span>
              </div>

              {/* Search input */}
              <div className="search">
                <Input
                  handleSearch={handleSearch}
                  setSearchTerm={setSearchTerm}
                  searchTerm={searchTerm}
                />
              </div>

              {/* Profile section */}
              <div className="flex items-center space-x-2 profile">
                <div className="name text-sm text-gray-400">Arsalan</div>
                <div className="profile-icon">
                  <div className="w-8 h-8 rounded-full bg-zinc-400 overflow-hidden">
                    <img src={pfp} alt="profile pic" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Search - Visible only on mobile */}
            <div className="lg:hidden mb-6">
              <Input
                handleSearch={handleSearch}
                setSearchTerm={setSearchTerm}
                searchTerm={searchTerm}
              />
            </div>

            {/* Featured */}
            <Featured />

            {/* Loading state */}
            {loading && <p className="text-center py-8">Loading...</p>}

            {/* Results Grid */}
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-6">
              {albums.map((album) => (
                <Link
                  key={album.collectionId}
                  to={`/album/${album.collectionId}`}
                  state={{ album }}
                  className="bg-zinc-900 hover:bg-zinc-800 p-3 sm:p-4 rounded-2xl shadow hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                > 
                  <img
                    src={album.artworkUrl100.replace("100x100", "300x300")}
                    alt={album.collectionName}
                    className="rounded-xl w-full mb-3 aspect-square object-cover"
                  />
                  <h2 className="truncate w-full text-base sm:text-lg font-semibold text-gray-100">
                    {album.collectionName}
                  </h2>
                  <p className="truncate w-[95%] text-sm sm:text-base text-gray-400">
                    {album.artistName}
                  </p>
                </Link>
              ))}
            </div>

            {/* No results */}
            {!loading && albums.length === 0 && (
              <p className="text-center mt-6 text-gray-500">No albums/Music found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Footer player */}
      <FooterPlayer albums={albums} />
    </div>
  );
};

export default App;
