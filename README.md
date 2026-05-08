# Full Stack Notes App

This is a practical assignment project: a full-stack Notes application with user authentication, protected routes, MongoDB database, and a Next.js frontend.

## Tech Stack

- Frontend: Next.js, React
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT

## Features

- User registration
- User login
- JWT-based authentication
- Protected notes routes
- Create note
- View logged-in user's notes
- Delete note
- Clean folder structure
- `.env.example` files included

## Folder Structure

```txt
notes-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── noteController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Note.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── noteRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── layout.js
│   │   └── page.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Backend Setup

Go to backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

Run backend:

```bash
npm run dev
```

Backend will run on:

```txt
http://localhost:5000
```

## Frontend Setup

Go to frontend folder:

```bash
cd frontend
npm install
```

Create a `.env.local` file inside the frontend folder and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

Frontend will run on:

```txt
http://localhost:3000
```

## API Routes

### Auth Routes

```txt
POST /api/auth/register
POST /api/auth/login
```

### Notes Routes

These routes need JWT token in Authorization header.

```txt
Authorization: Bearer your_token_here
```

```txt
POST /api/notes
GET /api/notes
PUT /api/notes/:id
DELETE /api/notes/:id
```

## Important Note

Do not upload your real `.env` file on GitHub. Only upload `.env.example`.

## Assignment Checklist

- Register and login endpoints working with JWT
- JWT middleware protecting notes routes
- Notes CRUD endpoints working
- Mongoose User and Note schemas created
- Next.js page fetching and displaying notes
- `.env.example` included
- README included
