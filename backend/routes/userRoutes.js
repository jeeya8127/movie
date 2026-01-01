const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { followUser } = require("../controllers/userController");

router.post("/follow", auth, followUser);

module.exports = router;
