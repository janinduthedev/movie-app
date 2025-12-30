import React, { useEffect, useState } from "react";
import axios from "axios";

function Favorites() {
  const [favMovies, setFavMovies] = useState([]);

  const fetchFavs = async () => {
    const res = await axios.get("http://localhost:5000/api/favorites");
    setFavMovies(res.data);
  };

  useEffect(() => {
    fetchFavs();
  }, []);

  // Delete Function එක
  const deleteFavorite = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/favorites/${id}`);
      //refresh the list after deletion
      setFavMovies(favMovies.filter((movie) => movie._id !== id));
      alert("Removed from Favorites!");
    } catch (err) {
      alert("Error deleting movie");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-3xl font-bold text-red-600 mb-8">
        My Favorite Movies ⭐
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {favMovies.map((movie) => (
          <div
            key={movie._id}
            className="relative group bg-gray-900 rounded-xl overflow-hidden border border-gray-800"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
            <div className="p-3">
              <h3 className="font-bold truncate text-sm">{movie.title}</h3>

              {/* Delete Button */}
              <button
                onClick={() => deleteFavorite(movie._id)}
                className="mt-2 w-full bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white py-1 rounded text-xs font-bold transition-all"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {favMovies.length === 0 && (
        <p className="text-gray-500 text-center mt-10">
          No favorites added yet.
        </p>
      )}
    </div>
  );
}

export default Favorites;
