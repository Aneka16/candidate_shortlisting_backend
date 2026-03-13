const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

console.log("Recipe URL:", process.env.RECIPE_API_URL);

// Initialize app FIRST
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const translateRoutes = require("./routes/translate");

// Route Mounting
app.use("/api/auth", authRoutes);
app.use("/api/translate", translateRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
