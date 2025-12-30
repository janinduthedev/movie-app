import React, { useState } from "react";
import axios from "axios";

function Home() {
  const [query, setQuery] = useState(""); // Search input එක තියාගන්න
  const [movies, setMovies] = useState([]); // API එකෙන් එන movies list එක
  const [loading, setLoading] = useState(false); // Loading වෙද්දී පෙන්නන්න

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    try {
      // අපේ Backend API එකට Request එක යවනවා
      const res = await axios.get(
        `http://localhost:5000/api/search?q=${query}`
      );
      setMovies(res.data);
    } catch (err) {
      console.error("Search failed", err);
    }
    setLoading(false);
  };

  // Movie එකක් Favorite කරන්න (Database එකට යවන්න)
  const addToFavorite = async (movie) => {
    try {
      const movieData = {
        movieId: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
      };
      await axios.post("http://localhost:5000/api/favorites", movieData);
      alert("Added to Favorites! ⭐");
    } catch (err) {
      alert("Already in Favorites or Error!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Header & Search Section */}
      <div className="py-16 px-4 text-center bg-gradient-to-b from-red-900/20 to-gray-950">
        <h1 className="text-5xl font-black text-red-600 tracking-tighter mb-8">
          CINEMA FLIX
        </h1>

        <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
          <input
            type="text"
            placeholder="Search for movies, actors..."
            className="flex-1 bg-gray-800 border-2 border-gray-700 rounded-xl px-6 py-3 outline-none focus:border-red-600 transition-all text-lg"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-red-900/20">
            Search
          </button>
        </form>
      </div>

      {/* Movie Results Grid */}
      <div className="container mx-auto px-4 py-10">
        {loading ? (
          <div className="text-center text-xl text-gray-400">
            Loading movies...
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-red-600 transition-all duration-300"
              >
                {/* Poster Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : "https://via.placeholder.com/500x750?text=No+Poster"
                    }
                    alt={movie.title}
                    className="w-full h-auto group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Hover එකේදී එන Button එක */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => addToFavorite(movie)}
                      className="bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                    >
                      + Add Favorite
                    </button>
                  </div>
                </div>

                {/* Movie Details */}
                <div className="p-4">
                  <h3 className="font-bold text-sm md:text-base truncate">
                    {movie.title}
                  </h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-400 text-xs">
                      {movie.release_date?.split("-")[0]}
                    </span>
                    <span className="text-yellow-500 text-xs font-bold">
                      ★ {movie.vote_average?.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
