import { useLocation, useParams, Link } from "react-router-dom";
import React, { useEffect, useState } from "react";

export default function AlbumDetail() {
  const { id } = useParams();
  const location = useLocation();
  const [album, setAlbum] = useState(location.state?.album || null);

  // Fetch again if no album passed (direct URL access)
  useEffect(() => {
    if (!album) {
      fetch(`/itunes/lookup?id=${id}&entity=song`)
        .then((res) => res.json())
        .then((data) => setAlbum(data.results[0]));
    }
  }, [id, album]);

  if (!album) return <p className="p-6 text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link to="/" className="text-blue-600 hover:underline">⬅ Back</Link>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow mt-4">
        <img
          src={album.artworkUrl100.replace("100x100", "600x600")}
          alt={album.collectionName}
          className="rounded-xl w-full mb-4"
        />
        <h1 className="text-2xl font-bold">{album.collectionName}</h1>
        <p className="text-gray-600">{album.artistName}</p>
        {album.collectionViewUrl && (
          <a
            href={album.collectionViewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Open in iTunes
          </a>
        )}
      </div>
    </div>
  );
}
