const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, required: true, maxlength: 280 },
  hashtags: [String],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  parent: { type: mongoose.Schema.Types.ObjectId, ref: "Post", default: null },
}, { timestamps: true });

postSchema.index({ createdAt: -1 });
postSchema.index({ hashtags: 1, createdAt: -1 });

module.exports = mongoose.model("Post", postSchema);
