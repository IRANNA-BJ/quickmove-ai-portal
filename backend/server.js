const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

// Connect MongoDB
connectDB();

const app = express();

/* ==========================
   Middleware
========================== */

// CORS — use env variable for frontend URL
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "http://localhost:5173",
  "http://localhost:3000",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (Postman, curl, etc.)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true); // Allow all in dev — restrict in production
    },
    credentials: true,
  })
);

app.use(express.json());

/* ==========================
   Import Routes
========================== */

const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const documentRoutes = require("./routes/documentRoutes");
const apartmentRoutes = require("./routes/apartmentRoutes");

/* ==========================
   Static Folder
========================== */

app.use("/uploads", express.static("uploads"));

/* ==========================
   API Routes
========================== */

app.use("/api/auth", authRoutes);

app.use("/api/customers", customerRoutes);

app.use("/api/notifications", notificationRoutes);

app.use("/api/documents", documentRoutes);

app.use("/api/apartments", apartmentRoutes);

/* ==========================
   Home Route
========================== */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "QuickMove AI Backend Running Successfully 🚀",
    version: "2.0.0",
    environment: process.env.NODE_ENV || "development",
  });
});

/* ==========================
   404 Route
========================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

/* ==========================
   Global Error Handler
========================== */

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

/* ==========================
   Start Server
========================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`====================================`);
  console.log(`🚀 QuickMove AI Backend v2.0 Started`);
  console.log(`📡 Server : http://localhost:${PORT}`);
  console.log(`🌿 Env    : ${process.env.NODE_ENV || "development"}`);
  console.log(`====================================`);
});