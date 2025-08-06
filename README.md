This is the backend API for the Personal Notes & Bookmark Manager, a full-stack MERN application that allows users to securely create, manage, and filter their private notes and bookmarks.
Built with Node.js, Express, and MongoDB, the backend provides secure authentication, complete CRUD functionality for notes and bookmarks, and powerful search/filtering options.

Features:
1.✅ User Authentication using JWT
2.✅ Password hashing with bcrypt
3.✅ CRUD for:
  📝 Notes (title, content, tags)
  🔗 Bookmarks (title, URL, tags)
4.✅ Search & Filter by:
  Type (notes / bookmarks)
  Text (title)
  Tags
5.✅ Secure user data isolation (users only access their own data)
6.✅ Centralized error handling & validation

Folder Structure:
server/
   middleware/        # Auth middleware
   models/            # Mongoose schemas
   routes/            # Express API routes
   .env               # Environment variables
   server.js          # Entry point

Tech Stack: 
  Node.js / Express.js
  MongoDB / Mongoose
  JWT for authentication
  bcryptjs for password hashing
  dotenv, cors
