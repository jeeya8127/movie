const axios = require("axios");

exports.getRecommendations = async (req, res) => {
  const response = await axios.post("http://127.0.0.1:5001/recommend", {
    user_vector: req.body.user_vector
  });
  res.json(response.data);
};
