import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { fetchAnime, setQuery } from "../features/animeSlice";
import { Link } from "react-router-dom";

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const { results, query, loading } = useSelector(
    (state: RootState) => state.anime
  );

  // Fetch anime when query changes
  useEffect(() => {
    if (query.trim() !== "") dispatch(fetchAnime(query) as any);
  }, [dispatch, query]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      {/* Header */}
      <header className="text-center py-8">
        <h1 className="text-4xl font-extrabold text-blue-500 tracking-wide">
          Anime Search App
        </h1>
        <p className="text-gray-400 mt-2">
          Discover your favorite anime by title 🔍
        </p>
      </header>

      {/* Search Input */}
      <div className="max-w-xl mx-auto px-4 mb-8">
        <input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => dispatch(setQuery(e.target.value))}
          className="w-full bg-[#1e293b] border border-blue-600/50 text-white placeholder-gray-400 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-md"
        />
      </div>

      {/* Loading / Empty State */}
      {loading && (
        <p className="text-center text-gray-400 animate-pulse">Loading...</p>
      )}

      {!loading && results.length === 0 && query && (
        <p className="text-center text-gray-500">No results found 😢</p>
      )}

      {/* Anime Results Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {results.map((anime: any) => (
            <Link
              key={anime.mal_id}
              to={`/anime/${anime.mal_id}`}
              className="group bg-[#1e293b] rounded-xl overflow-hidden border border-blue-600/20 hover:border-blue-500/50 hover:scale-[1.04] transition-all shadow-md hover:shadow-blue-500/20"
            >
              <div className="relative">
                <img
                  src={anime.images.jpg.image_url}
                  alt={anime.title}
                  className="w-full h-56 object-cover group-hover:opacity-90 transition-all"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm sm:text-base font-semibold text-blue-400 line-clamp-2">
                  {anime.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  ⭐ {anime.score || "N/A"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm py-6 border-t border-blue-600/20">
        Made with 💙 using React + Tailwind + Jikan API
      </footer>
    </div>
  );
};

export default HomePage;
