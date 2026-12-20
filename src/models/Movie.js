const mongoose = require("mongoose");
const normalizeTitle = (title) =>
  title.trim().replace(/\s+/g, " ").toLowerCase();

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 160,
  },
  normalizeTitle: {
    type: String,
    required: true,
  },
  releaseYear: {
    type: Number,
    required: true,
    min: 1888,
    max: 2200,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000,
  },
  genre: {
    type: [String],
    default: [],
  },
  posterUrl: {
    type: String,
    default: "",
  },
  videoUrl: {
    type: String,
    required: true,
    select: false, // Guests cannot get this from ordinary movie queries
  },
  durationMinutes: {
    type: Number,
    min: 1,
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});
