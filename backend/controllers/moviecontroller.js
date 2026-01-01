const axios = require("axios");

exports.getMovies = async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_KEY}`
    );
    res.json(response.data.results);
  } catch (error) {
    res.status(500).json({ message: "Movie fetch failed" });
  }
};
