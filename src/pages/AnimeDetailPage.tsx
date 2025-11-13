import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const AnimeDetailPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState<any>(null);

  useEffect(() => {
    fetch(`https://api.jikan.moe/v4/anime/${id}`)
      .then((res) => res.json())
      .then((data) => setAnime(data.data));
  }, [id]);

  if (!anime)
    return <p className="text-center text-gray-400 mt-10">Loading...</p>;

  return (
    <div className="bg-[#0f172a] min-h-screen text-white">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <button
          onClick={() => navigate("/")}
          className="text-blue-400 hover:text-blue-300 font-semibold transition-all"
        >
          ← Back to Search
        </button>
      </div>

      {/* Banner Section */}
      <div className="relative w-full h-[400px] sm:h-[500px] overflow-hidden">
        <img
          src={anime.images.jpg.large_image_url}
          alt={anime.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent" />
        <div className="absolute bottom-6 left-6 sm:left-12 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-blue-400">
            {anime.title}
          </h1>
          <p className="mt-2 text-gray-300 text-sm sm:text-base">
            {anime.title_japanese}
          </p>
          <div className="flex gap-6 mt-4 text-sm sm:text-base text-gray-300">
            <p>⭐ {anime.score || "N/A"}</p>
            <p>🎬 {anime.episodes || "?"} Episodes</p>
            <p>📅 {anime.year || "Unknown"}</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Synopsis */}
        <div>
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">
            Synopsis
          </h2>
          <p className="text-gray-300 leading-relaxed">{anime.synopsis}</p>
        </div>

        {/* Trailer Section */}
        {anime.trailer?.embed_url && (
          <div>
            <h2 className="text-2xl font-semibold text-blue-400 mb-3">
              Watch Trailer
            </h2>
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg border border-blue-500/30">
              <iframe
                src={anime.trailer.embed_url}
                title="Anime Trailer"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        )}

        {/* Extra Info */}
        <div className="border-t border-blue-500/30 pt-6 text-gray-300 space-y-1">
          <p>
            <span className="font-semibold text-blue-400">Status:</span>{" "}
            {anime.status}
          </p>
          <p>
            <span className="font-semibold text-blue-400">Rating:</span>{" "}
            {anime.rating || "N/A"}
          </p>
          <p>
            <span className="font-semibold text-blue-400">Type:</span>{" "}
            {anime.type}
          </p>
          <p>
            <span className="font-semibold text-blue-400">Studio:</span>{" "}
            {anime.studios?.[0]?.name || "Unknown"}
          </p>
        </div>

        {/* MyAnimeList Link */}
        <div className="pt-6">
          <a
            href={anime.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-md"
          >
            View on MyAnimeList
          </a>
        </div>
      </div>
    </div>
  );
};

export default AnimeDetailPage;
