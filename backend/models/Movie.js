import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
    movieId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    poster_path: { type: String },
    release_date: { type: String },
}, { timestamps: true }); 

const Movie = mongoose.model('Movie', movieSchema);
export default Movie; 