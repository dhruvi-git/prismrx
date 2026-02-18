# PrismRX — Local Run Instructions

I prepared this project so you can run it locally in three ways: native Node (recommended for development), Docker (recommended for consistent environment), or build & serve.

## 1) Quick: Run with Docker (no Node/npm required)
Requirements: Docker installed.
From the project directory (where package.json is), run:
```bash
docker build -t prismrx.
docker run -p 5173:5173 prismrx
```
Or with docker-compose:
```bash
docker-compose up --build
```
Then open: http://localhost:5173

## 2) Native Node (development)
Requirements: Node.js 18+ and npm
```bash
cd /mnt/data/prismrx
npm install
npm run dev
```
Vite dev server usually runs at http://localhost:5173

## 3) Build & Serve (production)
```bash
npm run build
npm run preview
```
Or use the Docker image (already configured to serve `dist` on port 5173).

## Notes & troubleshooting
- If `npm ci` fails inside Docker due to lockfile mismatch, try `docker-compose build --no-cache` or use native `npm install`.
- If ports are busy, change mapping `5173:5173` to an open port.
- This project is a Vite + React + TypeScript app. If you want a single-file executable, ask and I can prepare a small Electron wrapper.


## New additions (added automatically)
- A lightweight Express backend in `/backend` (endpoints: `/api/health`, `/api/history` GET/POST). It uses lowdb (file-based JSON) for simple persistence and is ready to be extended.
- An Electron wrapper in `/electron` to run the app as a desktop application. In development, set ELECTRON_DEV=1 to point Electron to the vite dev server. In production, Electron will load `dist/index.html`.
- `docker-compose.yml` updated to run both frontend and backend together.
- `setup-all.sh` installs dependencies for frontend, backend, and electron.

### How to run everything locally (recommended order)
1. From project root, run backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend will be at http://localhost:4000
2. Run frontend (dev):
   ```bash
   cd ..
   npm install
   npm run dev
   ```
   Vite usually on http://localhost:5173
3. Run electron (dev window pointing to dev server):
   ```bash
   ELECTRON_DEV=1 cd electron
   npm install
   npm start
   ```

### Docker (everything with one command)
```bash
docker-compose up --build
```
This builds frontend and backend images and exposes ports 5173 (frontend) and 4000 (backend).

