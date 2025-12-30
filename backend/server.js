import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';

// Import Movie model
import Movie from './models/Movie.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("🍃 MongoDB Connected Successfully!"))
    .catch(err => console.error("❌ Connection Error:", err));

// 1. Search Route
app.get('/api/search', async (req, res) => {
    const { q } = req.query;
    try {
        const response = await axios.get(
            `https://api.themoviedb.org/3/search/movie?api_key=${process.env.TMDB_API_KEY}&query=${q}`
        );
        res.json(response.data.results);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch from TMDB" });
    }
});

// 2. Add to Favorites Route
app.post('/api/favorites', async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        await newMovie.save();
        res.status(201).json({ message: "Added to favorites!" });
    } catch (error) {
        res.status(400).json({ error: "Could not save movie" });
    }
});

// 3. Get Favorites Route
app.get('/api/favorites', async (req, res) => {
    try {
        const favorites = await Movie.find();
        res.json(favorites);
    } catch (error) {
        res.status(500).json({ error: "Failed to get favorites" });
    }
});


// 4. Route: Delete a Favorite Movie from mongoDB by ID
app.delete('/api/favorites/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Movie.findByIdAndDelete(id); // MongoDB ID එකෙන් අයින් කරනවා
        res.json({ message: "Movie removed from favorites" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting movie" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));