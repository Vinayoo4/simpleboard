# SALTEDHASH: Hashtager PWA

Hashtager is a lightweight, mobile-first PWA for standalone deployment under the SALTEDHASH brand. It securely extracts keywords from a user's drafted caption and suggests hashtags based on categorized topic dictionaries.

## Tech Stack
- **Frontend:** Vue 3, Vite, Pinia, Vue Router, vite-plugin-pwa
- **Backend:** Express, Node.js, bcrypt for auth
- **Storage:** Local JSON-first storage (no external database required)

## Features
- **Authentication:** Local-first bcrypt-based auth system without 3rd-party dependencies.
- **PWA Ready:** Installable with caching, manifest, and service-worker auto-updates.
- **Rule-based Matching:** Quickly detects keywords for Topics: Dev, Startup, Design, and Lifestyle.
- **Draft Persistence:** Local auto-saving for draft text even if the app closes.

## Quick Start

### 1. Requirements
- Node.js v18+

### 2. Setup
Install all dependencies for both frontend and backend:

```bash
cd frontend && npm install
cd ../backend && npm install
```

### 3. Run Backend (API & JSON Storage)
```bash
cd backend
npx ts-node src/server.ts
```
*(Server runs on port 3001, automatically seeds the hashtag dictionaries into the \`data/\` folder on first run).*

### 4. Run Frontend (PWA App)
```bash
cd frontend
npm run dev &
```
*(Vite Dev Server runs on port 3000 and proxies API requests to port 3001).*

## Production Build

1. **Build the Vue frontend:**
```bash
cd frontend
npm run build
```

2. **Serve the full stack:**
Deploy the built static files (`frontend/dist`) using any static web server (e.g., Nginx) and keep the Express backend (`backend/src/server.ts`) running using a process manager like PM2. Make sure to proxy frontend `/api` requests to the backend server.
