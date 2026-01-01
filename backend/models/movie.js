const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: String,
  genres: [String],
  description: String
});

module.exports = mongoose.model("Movie", movieSchema);
