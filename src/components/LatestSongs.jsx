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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {songs.map((song) => (
        <div key={song.id} className="bg-zinc-800 p-4 rounded-xl shadow">
          <img
            src={song.artworkUrl100}
            alt={song.name}
            className="rounded-lg mb-2 w-full"
          />
          <h3 className="text-white font-semibold">{song.name}</h3>
          <p className="text-zinc-400 text-sm">{song.artistName}</p>
        </div>
      ))}
    </div>
  );
}
