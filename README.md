# Smart Crowd Management System

Full-stack application for real-time crowd density monitoring at events and venues.

## Features
- Live crowd density heatmap (color-coded)
- Search events/locations
- Animated alerts for high-density areas
- Smooth zoom transitions on map
- Real-time updates via WebSockets

## Tech Stack
- Frontend: React, Vite, React-Leaflet, Leaflet.heat, Socket.IO Client
- Backend: Node.js, Express, Socket.IO, MongoDB (Mongoose)

## Quick Start

### 1) Prerequisites
- Node.js 18+
- MongoDB running locally or via Docker

To run MongoDB via Docker:

```bash
docker run -d --name mongo -p 27017:27017 mongo:6
```

### 2) Install dependencies

```bash
# In server
cd server
npm install

# In client
cd ../client
npm install
```

### 3) Configure environment

- Server: copy `.env.example` to `.env` (optional, defaults work for local MongoDB)
- Client: copy `.env.example` to `.env.local` (optional)

### 4) Run

Open two terminals:

```bash
# Terminal 1 - backend
cd server
npm run dev

# Terminal 2 - frontend
cd client
npm run dev
```

- Backend runs at `http://localhost:4000`
- Frontend runs at `http://localhost:5173`

### API Notes
- `GET /api/events` list events
- `GET /api/events/:id` get event
- `POST /api/events` create event
- `POST /api/events/:id/areas/:areaId/count` update an area count (emits updates)
- `GET /api/search?q=` search events

### Seeding and Simulation
On first start, the server seeds a sample event and starts a simulation loop that updates area densities every 3 seconds and emits alerts when density exceeds 80%.

## Production
- Build frontend: `cd client && npm run build`
- Serve frontend with a static host or via a reverse proxy to the API. The API is stateless and can be containerized.
