const User = require("../models/User");
const Post = require("../models/Post");

exports.getUsers = async (req, res, next) => {
  try {
    res.json(await User.find().select("-password -refreshToken"));
  } catch (err) { next(err); }
};

exports.deletePost = async (req, res, next) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    await Post.deleteMany({ parent: req.params.id });
    res.json({ message: "Post removed by admin" });
  } catch (err) { next(err); }
};
