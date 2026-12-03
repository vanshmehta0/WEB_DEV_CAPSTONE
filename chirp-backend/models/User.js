const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, minlength: 3, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  bio: { type: String, maxlength: 160, default: "" },
  refreshToken: { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
