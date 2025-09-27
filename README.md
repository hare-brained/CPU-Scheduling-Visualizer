# CPU Scheduler Simulator (MySQL)

This archive contains a full-stack CPU scheduling simulator:

- Backend: Node.js + Express + Sequelize (MySQL)
- Frontend: React + Vite + TailwindCSS

## Quick start

### Backend
1. `cd backend`
2. Copy `.env.example` to `.env` and fill with your MySQL credentials.
3. `npm install`
4. Create the database in MySQL (name = DB_NAME from .env), e.g. `CREATE DATABASE cpu_scheduler;`
5. `npm run dev` (or `npm start`)

The backend runs by default on `http://localhost:4000`.

### Frontend
1. `cd frontend`
2. `npm install`
3. Optionally create a `.env` with `VITE_API_URL=http://localhost:4000/api`
4. `npm run dev`

Open the frontend (Vite will show address, typically http://localhost:5173).

