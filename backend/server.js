const express = require("express");
const { Pool } = require("pg");
require("dotenv").config();
const cookieParser = require('cookie-parser');
const cors = require('cors');
const app = express();
app.use(express.json());



app.use(cors({
  origin: 'http://localhost:3000', // Your React app's URL
  credentials: true
}))
app.use(cookieParser());

require('./Connection/conn');


const AuthRoutes = require('./Routes/user');
const VideoRoutes = require('./Routes/video');
const CommentRoutes = require('./Routes/comment');

app.use('/auth', AuthRoutes);
app.use('/api', VideoRoutes);
app.use('/comment_api',CommentRoutes);


// Test route
app.get("/hello", (req, res) => {
  res.send("🚀 Express + PostgreSQL is running!");
});



// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});



