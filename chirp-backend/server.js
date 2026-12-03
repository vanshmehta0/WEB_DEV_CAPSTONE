require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const app = require("./app");
const connectDB = require("./config/db");
const postEvents = require("./events/postEvents");

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// authenticate each socket with the access token
io.use((socket, next) => {
  try {
    socket.user = jwt.verify(socket.handshake.auth.token, process.env.ACCESS_SECRET);
    next();
  } catch (err) { next(new Error("Unauthorized")); }
});

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.user.id);
});

// EventEmitter -> Socket.IO bridge
postEvents.on("post:new", ({ postId, authorId }) => {
  io.emit("post:new", { postId, authorId });
});

connectDB().then(() => {
  server.listen(process.env.PORT, () => console.log("Server on " + process.env.PORT));
});
