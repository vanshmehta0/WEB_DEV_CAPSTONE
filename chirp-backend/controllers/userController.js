const User = require("../models/User");
const Post = require("../models/Post");
const Follow = require("../models/Follow");

exports.follow = async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: "Cannot follow yourself" });
    }
    await Follow.create({ follower: req.user.id, following: req.params.id });
    res.status(201).json({ message: "Followed" });
  } catch (err) { next(err); }
};

exports.unfollow = async (req, res, next) => {
  try {
    await Follow.deleteOne({ follower: req.user.id, following: req.params.id });
    res.json({ message: "Unfollowed" });
  } catch (err) { next(err); }
};

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .select("username bio createdAt");
    if (!user) return res.status(404).json({ message: "User not found" });
    const posts = await Post.find({ author: user._id, parent: null })
      .sort({ createdAt: -1 }).populate("author", "username");
    const followers = await Follow.countDocuments({ following: user._id });
    const following = await Follow.countDocuments({ follower: user._id });
    const isFollowing = !!(await Follow.exists({ follower: req.user.id, following: user._id }));
    res.json({ user, followers, following, isFollowing, posts });
  } catch (err) { next(err); }
};
