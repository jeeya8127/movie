const Review = require("../models/review");

exports.addReview = async (req, res) => {
  const review = new Review({
    userId: req.user.id,
    movieId: req.body.movieId,
    rating: req.body.rating,
    reviewText: req.body.reviewText
  });
  await review.save();
  res.send("Review Added");
};
