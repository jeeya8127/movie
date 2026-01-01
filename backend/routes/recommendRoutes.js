const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getRecommendations } = require("../controllers/recommendController");

router.post("/", auth, getRecommendations);

module.exports = router;
