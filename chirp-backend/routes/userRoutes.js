const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/userController");

router.post("/:id/follow", auth, c.follow);
router.delete("/:id/follow", auth, c.unfollow);
router.get("/:username", auth, c.getProfile);

module.exports = router;
