# Chirp Frontend (React + Vite)

## Run
1. Start the backend first (port 5000).
2. In this folder:
       npm install
       npm run dev
3. Open http://localhost:5173

The Vite proxy (vite.config.js) forwards /api and /socket.io to the backend, so no CORS setup is needed.

## Features of the design
- Left sidebar on desktop, bottom tab bar on mobile
- Light and dark mode (toggle in the sidebar, remembered in localStorage)
- Avatars, relative timestamps, loading skeletons, empty states
- Split-screen login and register pages
- Admin panel with stat cards and role badges

## Files
src/api.js (Fetch wrapper), src/context/AuthContext.jsx (Context API),
src/components/*, src/pages/*, src/App.jsx, src/index.css
