const User = require("../models/user");

exports.followUser = async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, {
    $addToSet: { following: req.body.followId }
  });
  res.send("User Followed");
};
