URL Shortener API
A robust URL shortening service built with Node.js and MongoDB that allows users to create short URLs, track analytics, and manage their links efficiently.

🚀 Features
URL Shortening: Convert long URLs into concise, shareable short links

Analytics Tracking: Monitor click counts and visitor statistics for each shortened URL

User Authentication: Secure API with JWT-based authentication

Link Management: Create, update, and delete shortened URLs

Visit Analytics: Track total visits and unique visitors

RESTful API: Well-structured endpoints for all operations

🛠️ Technology Stack
Backend: Node.js with Express.js

Database: MongoDB with Mongoose ODM

Authentication: JSON Web Tokens (JWT)

ID Generation: Custom short ID generator (similar to URL shortener algorithms)

📁 Project Structure
text
short-url/
├── controllers/
│   └── url.js          # URL route handlers and business logic
├── models/
│   └── url.js          # MongoDB schema for URL documents
├── routes/
│   └── url.js          # API route definitions
├── node_modules/       # Project dependencies
├── connect.js          # MongoDB connection configuration
├── index.js            # Application entry point
├── package.json        # Project metadata and dependencies
└── package-lock.json   # Locked dependency versions
📋 Prerequisites
Node.js (v14 or higher)

MongoDB (local instance or MongoDB Atlas)

npm or yarn package manager

⚙️ Installation
Clone the repository

bash
git clone <repository-url>
cd short-url
Install dependencies

bash
npm install
Configure environment variables
Create a .env file in the root directory:

env
PORT=8001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
BASE_URL=http://localhost:8001
Start the server

bash
npm start
For development with auto-reload:

bash
npm run dev
🔗 API Endpoints
URL Management
Method	Endpoint	Description
POST	/url/shorten	Create a shortened URL
GET	/:shortId	Redirect to original URL
GET	/url/analytics/:shortId	Get analytics for a specific URL
DELETE	/url/:shortId	Delete a shortened URL
Authentication (if implemented)
Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Login and get JWT token
📊 Analytics
The analytics endpoint returns comprehensive data about URL visits:

Total click count

Unique visitors

Timestamp of visits

Device and browser information (if implemented)

Sample Analytics Response
json
{
  "shortId": "fnlCp2Om",
  "originalUrl": "https://example.com/long-url",
  "clicks": 42,
  "uniqueVisitors": 38,
  "visits": [
    {
      "timestamp": "2026-08-03T00:33:14.000Z",
      "ipAddress": "192.168.1.1"
    }
  ]
}
🧪 Testing
Test the API using tools like Postman or cURL:

Create a Short URL
bash
curl -X POST http://localhost:8001/url/shorten \
  -H "Content-Type: application/json" \
  -d '{"originalUrl": "https://example.com/very-long-url"}' \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
Get Analytics
bash
curl -X GET http://localhost:8001/url/analytics/fnlCp2Om \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
🔒 Security Features
JWT-based authentication for protected routes

Input validation and sanitization

MongoDB injection prevention

CORS configuration for cross-origin requests

📦 Dependencies
express: Web framework for Node.js

mongoose: MongoDB ODM

jsonwebtoken: JWT authentication

dotenv: Environment variable management

cors: Cross-origin resource sharing

bcryptjs: Password hashing

🚦 Status Codes
Code	Description
200	Success
201	Created
400	Bad Request
401	Unauthorized
404	Not Found
500	Internal Server Error
🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License
This project is open source and available under the MIT License.

📧 Contact
Project Link: https://github.com/yourusername/short-url

Note: This is a learning project. For production use, consider adding rate limiting, database indexing, and additional security measures.
