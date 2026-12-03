const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/postController");

router.post("/", auth, c.createPost);
router.get("/:id", auth, c.getPost);
router.delete("/:id", auth, c.deletePost);
router.post("/:id/like", auth, c.toggleLike);
router.post("/:id/reply", auth, c.reply);
router.get("/:id/replies", auth, c.getReplies);

module.exports = router;
