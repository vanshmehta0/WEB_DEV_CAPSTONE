const Post = require("../models/Post");
const Follow = require("../models/Follow");

exports.getFeed = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const follows = await Follow.find({ follower: req.user.id });
    const ids = [...follows.map((f) => f.following), req.user.id];
    const posts = await Post.find({ author: { $in: ids }, parent: null })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("author", "username");
    res.json({ page, posts, following: ids });
  } catch (err) { next(err); }
};
