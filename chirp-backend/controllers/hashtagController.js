const Post = require("../models/Post");

exports.getByTag = async (req, res, next) => {
  try {
    const posts = await Post.find({ hashtags: req.params.tag.toLowerCase() })
      .sort({ createdAt: -1 }).populate("author", "username");
    res.json(posts);
  } catch (err) { next(err); }
};

exports.trending = async (req, res, next) => {
  try {
    const result = await Post.aggregate([
      { $match: { createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } } },
      { $unwind: "$hashtags" },
      { $group: { _id: "$hashtags", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);
    res.json(result.map((r) => ({ tag: r._id, count: r.count })));
  } catch (err) { next(err); }
};
