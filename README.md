URL Shortener API
A powerful URL shortening service built with Node.js and MongoDB that allows users to create short, memorable links and track their performance in real-time.

📌 Overview
This URL Shortener API provides a complete solution for converting long URLs into short, shareable links. Built with scalability and performance in mind, it includes authentication, analytics tracking, and comprehensive URL management features.

✨ Key Features
✂️ URL Shortening - Convert long URLs into concise short links

📊 Analytics Dashboard - Track click counts, unique visitors, and visit patterns

🔐 User Authentication - Secure JWT-based authentication system

📱 Link Management - Create, update, delete, and manage your shortened URLs

👁️ Visit Tracking - Monitor total visits and unique visitor metrics

🚀 RESTful API - Well-structured, scalable API endpoints

⚡ High Performance - Optimized for speed and reliability

🛠️ Technology Stack
Technology	Purpose
Node.js	JavaScript runtime environment
Express.js	Web framework for building REST APIs
MongoDB	NoSQL database for storing URL data
Mongoose	MongoDB ODM for schema modeling
JSON Web Tokens	User authentication and authorization
Custom ID Generator	Generates unique short codes for URLs
📁 Project Structure
text
short-url/
├── controllers/
│   └── url.js              # Business logic and route handlers
├── models/
│   └── url.js              # MongoDB schema and model
├── routes/
│   └── url.js              # API route definitions
├── node_modules/           # Project dependencies
├── connect.js              # MongoDB connection configuration
├── index.js                # Application entry point
├── package.json            # Project metadata and dependencies
└── package-lock.json       # Locked dependency versions
🚦 Prerequisites
Before you begin, ensure you have the following installed:

Node.js (v14.0.0 or higher)

MongoDB (local installation or MongoDB Atlas account)

npm or yarn package manager

Postman or cURL for API testing (optional)

⚙️ Installation & Setup
1. Clone the Repository
bash
git clone https://github.com/yourusername/short-url.git
cd short-url
2. Install Dependencies
bash
npm install
3. Configure Environment Variables
Create a .env file in the root directory:

env
PORT=8001
MONGODB_URI=mongodb://localhost:27017/urlshortener
JWT_SECRET=your_super_secret_jwt_key_here
BASE_URL=http://localhost:8001
4. Start the Server
bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
5. Verify Installation
Your server should be running at: http://localhost:8001

🔗 API Endpoints
URL Management
Method	Endpoint	Description	Auth Required
POST	/url/shorten	Create a shortened URL	✅
GET	/:shortId	Redirect to original URL	❌
GET	/url/analytics/:shortId	Get analytics for a specific URL	✅
DELETE	/url/:shortId	Delete a shortened URL	✅
PUT	/url/:shortId	Update an existing URL	✅
User Authentication (if implemented)
Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Login and receive JWT token
POST	/auth/logout	Logout user
GET	/auth/profile	Get user profile
📊 Analytics Data
The analytics endpoint provides detailed insights:

json
{
  "shortId": "fnlCp2Om",
  "originalUrl": "https://example.com/very-long-url",
  "clicks": 42,
  "uniqueVisitors": 38,
  "createdAt": "2026-08-03T00:33:14.000Z",
  "visits": [
    {
      "timestamp": "2026-08-03T00:33:14.000Z",
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "device": "Desktop"
    }
  ]
}
🧪 Testing Examples
Create a Short URL
bash
curl -X POST http://localhost:8001/url/shorten \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "originalUrl": "https://example.com/very-long-url",
    "customAlias": "mycustomlink"
  }'
Access a Short URL
bash
# Open in browser or use cURL
http://localhost:8001/fnlCp2Om
Get Analytics
bash
curl -X GET http://localhost:8001/url/analytics/fnlCp2Om \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
🔒 Security Features
✅ JWT-based authentication for protected routes

✅ Input validation and sanitization (prevents injection attacks)

✅ MongoDB injection prevention using Mongoose

✅ Password hashing with bcrypt

✅ CORS configuration for controlled cross-origin access

✅ Rate limiting to prevent abuse (recommended)

✅ HTTPS support for production deployments

📦 Core Dependencies
json
{
  "express": "^4.18.2",
  "mongoose": "^7.0.0",
  "jsonwebtoken": "^9.0.0",
  "dotenv": "^16.0.0",
  "cors": "^2.8.5",
  "bcryptjs": "^2.4.3",
  "nanoid": "^4.0.0"
}
🚀 Performance Optimizations
Database Indexing: Proper indexes on frequently queried fields

Caching: Redis integration for frequently accessed URLs

Connection Pooling: Efficient MongoDB connection management

Async/Await: Non-blocking I/O operations

📈 Future Enhancements
□ Redis caching for faster redirects
□ Custom URL aliases
□ QR code generation for short URLs
□ URL expiration dates
□ Detailed analytics with charts
□ Email notifications for link activity
□ Bulk URL shortening
□ Browser extension for quick shortening
🐛 Troubleshooting
Common Issues
MongoDB Connection Error

text
Error: MongoNetworkError
Solution: Ensure MongoDB is running locally or check your connection string
JWT Token Expired

text
Error: JsonWebTokenError
Solution: Refresh your token or re-authenticate
Port Already in Use

text
Error: EADDRINUSE
Solution: Change PORT in .env file or kill the process using the port
🤝 Contributing
We welcome contributions! Here's how you can help:

Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

Development Guidelines
Follow ESLint configuration

Write unit tests for new features

Update documentation accordingly

Ensure all tests pass before submitting PR

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
Express.js - Web framework

MongoDB - Database

JWT - Authentication

URL Shortener Community

📞 Support
For support, email rishikeshdas788@gmail.com or create an issue in the repository.

<div align="center"> Made with ❤️ using Node.js and MongoDB </div>
