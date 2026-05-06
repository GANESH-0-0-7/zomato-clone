# Zomato Clone

A full-stack Zomato-style food discovery and ordering app built with React, Vite, Bootstrap, Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Axios, Context API, Multer, and dotenv.

## Local URLs

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

## Setup

1. Install dependencies:

```bash
cd backend
npm install
cd ../frontend
npm install
```

2. Create environment files:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

3. Update `backend/.env` with your MongoDB connection string and JWT secret.

4. Seed sample restaurants:

```bash
cd backend
npm run seed
```

5. Start both apps in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

## Demo Accounts

After running the seed command:

- Admin: `admin@zomato.local` / `Admin@123`
- Customer: `customer@zomato.local` / `Customer@123`

## Features

- JWT authentication with protected API routes
- Role-aware admin dashboard
- Restaurant and food CRUD APIs
- Cart and order flow
- Image upload endpoint with Multer
- Responsive Bootstrap UI inspired by modern food delivery apps
- Axios API client with token interceptor
- React Context for auth and cart state

## Folder Structure

```text
zomato-clone/
  backend/
    src/
      config/
      controllers/
      data/
      middleware/
      models/
      routes/
      uploads/
      server.js
      seed.js
  frontend/
    src/
      api/
      components/
      context/
      pages/
      App.jsx
      main.jsx
```
