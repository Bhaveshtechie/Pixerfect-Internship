Full-Stack Blog Application

This project is a full-stack blog application combining a React frontend (from Assignment 2) and a Node.js + Express backend with MongoDB (from Assignment 3). Users can create, read, update, and delete blog posts with persistent storage in a database.

Features:-

Frontend (React):
List all blog posts
View single post details
Create, edit, and delete posts
Dark-themed UI with responsive design

Backend (Node.js + Express + MongoDB):
User registration and login
CRUD endpoints for blog posts
Posts linked to users (author)
Optional tags/categories for posts
Pagination support

Folder Structure
Assignment 4/
├─ backend/ # Node.js + Express backend
│ ├─ models/
│ │ ├─ Post.js
│ │ └─ User.js
│ ├─ routes/
│ │ ├─ posts.js
│ │ └─ users.js
│ ├─ .env
│ └─ index.js
└─ frontend/ # React frontend
├─ src/
│ ├─ components/
│ │ └─ PostForm.jsx
│ ├─ pages/
│ │ ├─ Home.jsx
│ │ ├─ PostDetail.jsx
│ │ ├─ CreatePost.jsx
│ │ └─ EditPost.jsx
│ └─ App.jsx
└─ package.json

Prerequisites
Node.js (v18+) and npm
MongoDB Atlas account (or local MongoDB)
Optional: Postman for testing APIs

Backend Setup

Navigate to the backend folder:
cd Assignment 4/backend

Install dependencies:
npm install

Create a .env file in the backend folder with:
MONGO_URI=<your_mongodb_connection_string>
PORT=5000

Example:
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/blogDB?retryWrites=true&w=majority
PORT=5000

Start the backend server:
npm run dev

Verify:
MongoDB Connected Successfully
Server running on port 5000

Test API using Postman:
Register: POST /api/users/register
Login: POST /api/users/login
Create post: POST /api/posts
Fetch posts: GET /api/posts

Frontend Setup

Navigate to the frontend folder:
cd Assignment 4/frontend

Install dependencies:
npm install

Ensure the API base URL in your React app points to your backend:
// example using axios
axios.defaults.baseURL = "http://localhost:5000/api";

Start the React app:
npm run dev

Open your browser:
http://localhost:5173

You should see the blog homepage. Create, edit, view, and delete posts through the UI. All actions will be persisted via the backend API.

Testing Flow (Postman)

1. Register User → POST /api/users/register

2. Login User → POST /api/users/login → Get userId or token

3. Create Post → POST /api/posts (use author: <userId> in body)

4. Fetch Posts → GET /api/posts

5. Fetch Single Post → GET /api/posts/:id

6. Update Post → PUT /api/posts/:id

7. Delete Post → DELETE /api/posts/:id
