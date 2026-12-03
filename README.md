# Gadgor Connect — MERN-style website (without database)

A modular React + Vite frontend and Express backend. No MongoDB or database is used.
The inquiry form calls the Express API, which validates the request and returns a WhatsApp
Click-to-Chat URL. The visitor then sends the message in WhatsApp.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
1. Open this project folder in VS Code.
2. Run `npm run install:all`
3. Run `npm run dev`
4. Frontend: http://localhost:5173
5. Backend health: http://localhost:5000/api/health

## Structure
- `client/src/sections/<Section>/` contains each page section in its own folder.
- Each section has its own `index.jsx` and `style.css`.
- `client/src/data/` contains editable packages and business details.
- `server/src/modules/inquiries/` contains the WhatsApp inquiry API.
- `server/src/config/` contains server configuration.

## Customize
- Change packages in `client/src/data/packages.js`. Current prices are intentionally not invented.
- Update service descriptions in `client/src/data/siteData.js`.
- Replace images in `client/public/images/`.
- Change the contact number in both `client/src/data/siteData.js` and `server/.env` (or `server/src/config/env.js`).
- Each section can be restyled or replaced independently inside its own folder.

## Production
Build frontend with `npm run build`. Serve `client/dist` from a static host and deploy the Express API
to a Node hosting provider. Set `VITE_API_URL` in the client environment to the deployed API URL.
For a single-server deployment, configure the host to serve the frontend build and API from the same origin.

## Privacy / data
There is no database and no inquiry storage. The backend only validates the form and generates
a WhatsApp URL. The visitor must press Send in WhatsApp to deliver the inquiry.
