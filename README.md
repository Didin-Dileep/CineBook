# CineBook Review Hub

Discover, Review, and Share Your Favorite Movies and Books.

This repository contains a production-oriented monorepo with:

- `client`: React + Vite + Tailwind CSS UI
- `server`: Node.js + Express + MySQL API
- `database`: SQL schema and seed data

## Tech Stack

- Frontend: React, React Router, Axios, Framer Motion, React Toastify, React Icons
- Backend: Node.js, Express, JWT, bcryptjs, Multer, MySQL
- Database: MySQL with indexed review, media, and user tables

## Setup

1. Copy `.env.example` into `server/.env` and `client/.env`.
2. Create the MySQL database and run `database/schema.sql`.
3. Import `database/seed.sql` for sample content.
4. Install dependencies from the repository root.
5. Run `npm run dev` to start both workspaces.

## Scripts

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`

## Deployment

- Frontend: deploy the `client` workspace to Vercel.
- Backend: deploy the `server` workspace to Render.
- Database: provision a managed MySQL instance and set the server environment variables accordingly.

## Git Commands

```bash
git init
git add .
git commit -m "Initial CineBook scaffold"
git branch -M main
git remote add origin https://github.com/Didin-Dileep/CineBook.git
git push -u origin main
```

## Sample Data

The `database/seed.sql` file includes starter users, movies, books, and reviews.
