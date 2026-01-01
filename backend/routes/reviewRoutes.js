const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { addReview } = require("../controllers/reviewController");

router.post("/add", auth, addReview);

module.exports = router;
