import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Favorites from "./pages/Favourites";

function App() {
  return (
    <Router>
      <nav className="bg-gray-900 p-4 border-b border-gray-800 flex justify-between px-10">
        <Link to="/" className="text-2xl font-black text-red-600">
          CINEMA FLIX
        </Link>
        <div className="space-x-6 pt-1">
          <Link
            to="/"
            className="text-white hover:text-red-500 font-bold transition"
          >
            Home
          </Link>
          <Link
            to="/favorites"
            className="text-white hover:text-red-500 font-bold transition"
          >
            Favorites
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;
