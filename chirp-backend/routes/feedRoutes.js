const router = require("express").Router();
const auth = require("../middleware/auth");
router.get("/", auth, require("../controllers/feedController").getFeed);
module.exports = router;
