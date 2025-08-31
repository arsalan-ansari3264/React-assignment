import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

export default function App() {
  const [albums, setAlbums] = useState([]);
  const [searchTerm, setSearchTerm] = useState("darshan raval"); // default search
  const [loading, setLoading] = useState(false);

  const fetchAlbums = async (term) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/itunes/search?term=${encodeURIComponent(
          term
        )}&media=music&entity=album`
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
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🎵 iTunes Album Search
      </h1>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex justify-center mb-6 gap-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search artist or album..."
          className="px-4 py-2 rounded-lg border border-gray-300 w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {/* Loading state */}
      {loading && <p className="text-center">Loading...</p>}

      {/* Results */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {albums.map((album) => (
          <Link
            key={album.collectionId}
            to={`/album/${album.collectionId}`}
            state={{ album }}
            className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
          >
            <img
              src={album.artworkUrl100.replace("100x100", "300x300")}
              alt={album.collectionName}
              className="rounded-xl w-full mb-3"
            />
            <h2 className="text-lg font-semibold">{album.collectionName}</h2>
            <p className="text-gray-600">{album.artistName}</p>
          </Link>
        ))}
      </div>

      {/* No results */}
      {!loading && albums.length === 0 && (
        <p className="text-center mt-6 text-gray-500">No albums found.</p>
      )}
    </div>
  );
}
