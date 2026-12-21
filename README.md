# Nook — MERN Blog Starter

A beginner-friendly full-stack blog starter using React + Vite, Tailwind CSS v4, React Router, Express, MongoDB/Mongoose and JWT.

## Requirements
- Node.js 20.19+ (or a compatible current LTS)
- MongoDB local installation or MongoDB Atlas
- npm

## 1. Configure the backend
```bash
cd backend
cp .env.example .env
```
Edit `backend/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.

Install and seed:
```bash
npm install
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Configure the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## Demo content
`npm run seed` creates sample articles. It is safe to run more than once; it clears and recreates the sample article collection. It does not delete users.

## Main routes
- `/login`, `/register`
- `/` Home (requires login)
- `/explore`, `/article/:id`
- `/about`
- `/profile`

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (JWT)
- `PUT /api/auth/profile` (JWT)
- `PUT /api/auth/change-password` (JWT)
- `GET /api/articles`
- `GET /api/articles/:id`
- `GET /api/articles/mine` (JWT)
- `POST /api/articles` (JWT)
- `PUT /api/articles/:id` (JWT, creator only)
- `DELETE /api/articles/:id` (JWT, creator only)
- `POST /api/contact`

## Important learning/security notes
- This is a learning starter, not a production-ready deployment.
- For simplicity, the frontend stores the JWT in localStorage. For production, prefer secure, HttpOnly, SameSite cookies and add CSRF protection as appropriate.
- Set a strong unique `JWT_SECRET`; never commit `.env`.
- Add rate limiting, email verification, password reset, server-side logging, stricter validation, moderation and an admin/writer authorization system before public launch.
# The-curio-mern-blog
