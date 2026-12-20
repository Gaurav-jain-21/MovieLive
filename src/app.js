const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const movieRoutes = require("./routes/movie.routes");
const commentRoutes = require("./routes/comment.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URI,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.get("/", (req, res) => {
  res.json({ message: "Movie API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === 11000) {
    if (err.keyPattern?.email) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    return res.status(409).json({
      message: "This movie already exists. Movie title + year must be unique.",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID or field value" });
  }

  res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
