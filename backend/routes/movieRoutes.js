const express = require("express");
const { getMovies } = require("../controllers/moviecontroller");

const router = express.Router();

router.get("/movies", getMovies);   

module.exports = router;


