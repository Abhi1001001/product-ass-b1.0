<h1 align="center">🚀 Auth Backend API</h1>

<p align="center">
  A secure authentication backend built with Node.js, Express, and MongoDB.
</p>

<hr />

<h2>📌 Features</h2>
<ul>
  <li>🔐 User Registration (Signup)</li>
  <li>🔑 User Login with JWT</li>
  <li>🔒 Password Hashing using bcrypt</li>
  <li>🛡️ Protected Routes (JWT Authentication)</li>
  <li>📦 MongoDB Database Integration</li>
  <li>⚡ RESTful API Structure</li>
</ul>

<hr />

<h2>🛠️ Tech Stack</h2>
<ul>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>MongoDB</li>
  <li>Mongoose</li>
  <li>JWT (jsonwebtoken)</li>
  <li>bcrypt.js</li>
</ul>

<hr />

<h2>📁 Folder Structure</h2>

<pre>
backend/
 ├── controllers/
 │    └── authController.js
 ├── models/
 │    └── userModel.js
 ├── routes/
 │    └── authRoutes.js
 ├── middleware/
 │    └── authMiddleware.js
 ├── config/
 │    └── db.js
 ├── .env
 ├── server.js
 └── package.json
</pre>

<hr />

<h2>⚙️ Installation & Setup</h2>

<h3>1. Clone Repository</h3>
<pre>
git clone https://github.com/your-username/your-backend-repo.git
cd your-backend-repo
</pre>

<h3>2. Install Dependencies</h3>
<pre>
npm install
</pre>

<h3>3. Setup Environment Variables</h3>

<p>Create a <b>.env</b> file and add:</p>

<pre>
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
</pre>

<h3>4. Run Server</h3>
<pre>
npm run dev
</pre>

<p>Server will run on: <b>http://localhost:5000</b></p>

<hr />

<h2>🔗 API Endpoints</h2>

<h3>Auth Routes</h3>

<ul>
  <li><b>POST</b> /api/auth/signup → Register new user</li>
  <li><b>POST</b> /api/auth/login → Authenticate user</li>
</ul>

<hr />

<h2>📥 Request & Response Example</h2>

<h3>Signup</h3>

<pre>
POST /api/auth/signup

{
  "name": "Abhishek",
  "email": "test@example.com",
  "password": "123456"
}
</pre>

<h3>Login</h3>

<pre>
POST /api/auth/login

{
  "email": "test@example.com",
  "password": "123456"
}
</pre>

<h3>Response</h3>

<pre>
{
  "success": true,
  "token": "your_jwt_token"
}
</pre>

<hr />

<h2>🔐 Authentication Flow</h2>

<ol>
  <li>User registers with name, email, password</li>
  <li>Password is hashed using bcrypt</li>
  <li>User logs in with email & password</li>
  <li>Server validates credentials</li>
  <li>JWT token is generated and sent to client</li>
  <li>Client uses token to access protected routes</li>
</ol>

<hr />

<h2>🛡️ Middleware</h2>

<p>Protected routes use JWT verification:</p>

<pre>
Authorization: Bearer &lt;token&gt;
</pre>

<hr />

<h2>🚀 Future Improvements</h2>
<ul>
  <li>🔁 Refresh token system</li>
  <li>📧 Email verification</li>
  <li>🔐 Password reset (OTP / Email)</li>
  <li>📊 Role-based authentication (Admin/User)</li>
</ul>

<hr />

<h2>🐞 Common Issues</h2>

<ul>
  <li><b>MongoDB connection error</b> → Check MONGO_URI</li>
  <li><b>JWT error</b> → Verify JWT_SECRET</li>
  <li><b>req.body undefined</b> → Use express.json() middleware</li>
</ul>

<hr />

<h2>🤝 Contributing</h2>

<p>Contributions are welcome! Feel free to fork and submit pull requests.</p>

<hr />

<h2>📄 License</h2>

<p>This project is licensed under the MIT License.</p>

<hr />

<p align="center">Built with ❤️ using Node.js & Express</p>