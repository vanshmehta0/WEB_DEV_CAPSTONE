const Post = require("../models/Post");
const postEvents = require("../events/postEvents");

const extractTags = (text) => [
  ...new Set((text.match(/#(\w+)/g) || []).map((t) => t.slice(1).toLowerCase())),
];

exports.createPost = async (req, res, next) => {
  try {
    const post = await Post.create({
      author: req.user.id,
      text: req.body.text,
      hashtags: extractTags(req.body.text),
    });
    postEvents.emit("post:new", { postId: post._id, authorId: req.user.id });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

exports.getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "username");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) { next(err); }
};

exports.deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed" });
    }
    await post.deleteOne();
    await Post.deleteMany({ parent: post._id });
    res.json({ message: "Deleted" });
  } catch (err) { next(err); }
};

exports.toggleLike = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    const i = post.likes.findIndex((u) => u.toString() === req.user.id);
    if (i === -1) post.likes.push(req.user.id); else post.likes.splice(i, 1);
    await post.save();
    res.json({ likes: post.likes.length, liked: i === -1 });
  } catch (err) { next(err); }
};

exports.reply = async (req, res, next) => {
  try {
    const reply = await Post.create({
      author: req.user.id,
      text: req.body.text,
      hashtags: extractTags(req.body.text),
      parent: req.params.id,
    });
    res.status(201).json(reply);
  } catch (err) { next(err); }
};

exports.getReplies = async (req, res, next) => {
  try {
    const replies = await Post.find({ parent: req.params.id })
      .sort({ createdAt: 1 }).populate("author", "username");
    res.json(replies);
  } catch (err) { next(err); }
};
