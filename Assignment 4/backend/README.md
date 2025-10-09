# 📝 Blog API (Node.js + Express + MongoDB)

A simple RESTful Blog API with **Users** and **Posts**, built with **Node.js, Express, MongoDB**.  
Implements CRUD, pagination, tags, and basic authentication (login check).

---

## 🚀 Features

- User Registration & Login (hashed passwords with bcrypt)
- Create, Read, Update, Delete Blog Posts
- Pagination & Tag filtering on post listing
- Posts linked to User authors
- MongoDB Atlas or Local MongoDB support
- Clean folder structure (models + routes)

---

## 📂 Project Structure

Assignment 3/
├─ index.js # entry
├─ models/
│ ├─ User.js
│ └─ Post.js
├─ routes/
│ ├─ users.js
│ └─ posts.js
├─ .env # environment variables
├─ package.json
└─ README.md

---

## ⚙️ Setup Instructions

### 1. Clone repository

```bash
git clone https://github.com/Bhaveshtechie/Pixerfect-Internship.git
cd "Assignment 3"
```

2. Install dependencies
   npm install

3. Configure environment

Create a .env file in root:

    MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/blogdb
    PORT=5000

For local MongoDB:

    MONGODB_URI=mongodb://127.0.0.1:27017/blogdb
    PORT=5000

4. Run development server
   npm run dev

Server will start at:
👉 http://localhost:5000

API Endpoints

Users
POST /api/users/register → Register new user
POST /api/users/login → Login (verify credentials)
GET /api/users → Get all users

Posts
POST /api/posts → Create a post
GET /api/posts?page=1&limit=10&tag=js → List posts with pagination/filter
GET /api/posts/user/:userId → All posts by a user
GET /api/posts/:id → Single post
PUT /api/posts/:id → Update a post
DELETE /api/posts/:id → Delete a post

Testing with Postman
Install Postman

Start server (npm run dev).

Test endpoints:
Register → /api/users/register
Login → /api/users/login
Create Post → /api/posts
List Posts → /api/posts

Use JSON request body like:

{
"title": "Hello Blog",
"content": "This is my first blog post",
"author": "651234abcd...",
"tags": ["intro","welcome"]
}
