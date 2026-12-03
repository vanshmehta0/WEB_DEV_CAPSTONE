const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/hashtagController");

router.get("/trending", auth, c.trending);
router.get("/:tag", auth, c.getByTag);

module.exports = router;
