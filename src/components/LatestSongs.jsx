import React, { useEffect, useState } from "react";

const API_URL =
  "https://cors-anywhere.herokuapp.com/https://rss.applemarketingtools.com/api/v2/in/music/most-played/25/songs.json";

export default function LatestSongs() {
  const [songs, setSongs] = useState([]);
  const [featuredAlbum, setFeaturedAlbum] = useState(null);

  useEffect(() => {
    fetchAlbums();
  }, []);

  const fetchAlbums = async () => {
    try {
      const res = await fetch(
        "/apple-api/api/v2/in/music/most-played/25/songs.json"
      );
      const data = await res.json();
      setSongs(data.feed.results);
      if (data.results.length > 0) setFeaturedAlbum(data.results[0]);
    } catch (error) {
      console.error("Failed to fetch albums:", error);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
      {songs.map((song) => (
        <div key={song.id} className="bg-zinc-800 p-3 sm:p-4 rounded-xl shadow hover:bg-zinc-700 transition-all duration-200 transform hover:scale-105">
          <img
            src={song.artworkUrl100}
            alt={song.name}
            className="rounded-lg mb-2 w-full aspect-square object-cover"
          />
          <h3 className="text-white font-semibold text-sm sm:text-base truncate">{song.name}</h3>
          <p className="text-zinc-400 text-xs sm:text-sm truncate">{song.artistName}</p>
        </div>
      ))}
    </div>
  );
}
