const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const c = require("../controllers/adminController");

router.use(auth, role("admin"));
router.get("/users", c.getUsers);
router.delete("/posts/:id", c.deletePost);

module.exports = router;
