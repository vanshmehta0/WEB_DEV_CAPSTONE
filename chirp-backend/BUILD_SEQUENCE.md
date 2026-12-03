# Chirp Backend: Build Sequence

Create the files in this order. Each step only depends on the steps before it.

1. `package.json`, `.env`   then run: npm install
2. `config/db.js`
3. `models/User.js`, `models/Post.js`, `models/Follow.js`
4. `events/postEvents.js`
5. `middleware/auth.js`, `middleware/role.js`, `middleware/errorHandler.js`
6. `controllers/authController.js`
7. `controllers/postController.js`
8. `controllers/userController.js`
9. `controllers/feedController.js`
10. `controllers/hashtagController.js`
11. `controllers/adminController.js`
12. `routes/authRoutes.js`, `routes/postRoutes.js`, `routes/userRoutes.js`,
    `routes/feedRoutes.js`, `routes/hashtagRoutes.js`, `routes/adminRoutes.js`
13. `app.js`
14. `server.js`

Run: `npm run dev`  (uses node --watch)

## Postman test order
1. Register two users and log in as both.
2. Create a post with `#nodejs #nodejs #mongo` (duplicate tag counts once).
3. Follow the other user, then GET /api/feed.
4. GET /api/hashtags/trending.
5. GET /api/admin/users as a normal user (expect 403).
6. To make an admin, set `role` to `admin` for a user in MongoDB Compass or Atlas.

## Frontend badge (socket.io-client)
    import { io } from "socket.io-client";
    const socket = io("http://localhost:5000", { auth: { token: accessToken } });
    socket.on("post:new", ({ authorId }) => {
      if (followingIds.includes(authorId)) setNewCount((n) => n + 1);
    });
