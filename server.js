const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Marketplace API Running...");
});

// Auth Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Service Routes
app.use("/api/services", require("./routes/serviceRoutes"));

// Request Routes
app.use("/api/requests", require("./routes/requestRoutes"));

// Review Routes
app.use("/api/reviews", require("./routes/reviewRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});