const express = require("express");

const dotenv = require("dotenv");

const cors = require("cors");

const connectDB = require("./config/db");

const logger = require("./middleware/logger");

const errorHandler = require("./middleware/errorHandler");

dotenv.config();

connectDB();

const app = express();


// Middlewares
app.use(express.json());

app.use(cors());

app.use(logger);


// Routes
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/comments", commentRoutes);


// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Scalable Blog API Running"
  });
});


// Error Middleware
app.use(errorHandler);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log("✓ Middleware: express.json()");
  console.log("✓ Middleware: CORS");
  console.log("✓ Routes: /api/auth, /api/blogs, /api/comments");
});
