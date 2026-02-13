YouTube Backend API
A production-ready Node.js backend for a YouTube-like platform built with Node.js, Express, MongoDB, and Cloudinary.
This backend supports authentication, video management, playlists, subscriptions, comments, likes, tweets, and analytics.
Designed with scalable architecture, clean code principles, and RESTful API standards.

🚀 Live Features
🔐 JWT Authentication & Authorization
📹 Video Upload, Streaming, and Management
💬 Comments System
❤️ Like / Unlike Videos
📂 Playlist Management
🔔 Channel Subscription System
🐦 Tweet / Post Feature
📊 Dashboard Analytics
☁️ Cloudinary Media Storage
⚡ Async Error Handling Middleware
🧩 Modular & Scalable Architecture


🛠️ Tech Stack
*Backend
  Node.js
  Express.js
*Database
    MongoDB
    Mongoose
*Authentication
  JWT (JSON Web Token)
  bcrypt
*Media Storage
   Cloudinary
   Multer
*Utilities
    dotenv
    cors
    cookie-parser

📁 Project Structure
src/
│
├── controllers/     # Business logic
├── db/              # Database connection
├── middlewares/     # Auth & upload middleware
├── models/          # Mongoose schemas
├── routes/          # API routes
├── utils/           # Error handlers, Cloudinary config
│
public/              # Static files
.env                 # Environment variables
package.json
README.md

⚙️ Installation & Setup

1️⃣ Clone the repository
  git clone https://github.com/Rishiraj029/Backend.git
  cd Backend
2️⃣ Install dependencies
  npm install
3️⃣ Create .env file
  Create a .env file in the root directory and add:

      PORT=8000

      MONGODB_URI=your_mongodb_uri

      ACCESS_TOKEN_SECRET=your_access_token_secret
      ACCESS_TOKEN_EXPIRY=1d

      REFRESH_TOKEN_SECRET=your_refresh_token_secret
      REFRESH_TOKEN_EXPIRY=10d

      CLOUDINARY_CLOUD_NAME=your_cloud_name
      CLOUDINARY_API_KEY=your_api_key
      CLOUDINARY_API_SECRET=your_api_secret

4️⃣ Run the server
 *Development mode:
   npm run dev

 *Production mode:
   npm start


📡 API Endpoints Overview

| Feature      | Endpoint            |
| ------------ | ------------------- |
| User         | `/api/user`         |
| Video        | `/api/video`        |
| Comment      | `/api/comment`      |
| Like         | `/api/like`         |
| Playlist     | `/api/playlist`     |
| Subscription | `/api/subscription` |
| Tweet        | `/api/tweet`        |
| Dashboard    | `/api/dashboard`    |
| Healthcheck  | `/api/healthcheck`  |

🔐 Authentication
Protected routes require JWT token in header:
   Authorization: Bearer your_token_here

🧠 Architecture Highlights
      Clean MVC Architecture
      Separation of Concerns
      Centralized Error Handling
      Async Handler Wrapper
      Scalable Folder Structure
      Production-ready Design

📷 Media Handling
  Videos and images are uploaded and managed using:
  Cloudinary
  Multer
  Provides secure and optimized media storage.


📊 Dashboard Features
  Total users
  Total videos
  Total likes
  Total comments
  Platform analytics

🧪 Example Request
  Upload Video:
  POST /api/video/upload

  Headers:
    Authorization: Bearer token
    Content-Type: multipart/form-data

👨‍💻 Author
 Rishiraj Singh
  GitHub: https://guthub.com/Rishiraj029
  Email:  rishirajsinghrathore029@gmail.com

🤝 Contributing
  Contributions are welcome!

   Steps:
    Fork the repo
    Create new branch
    Commit changes
    Push branch
    Create Pull Request

📄 License
This project is licensed under the MIT License.

⭐ Support
If you like this project:
Star ⭐ the repository
Follow for more projects
Use it in your portfolio

