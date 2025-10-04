import express from "express";
import dotenv from "dotenv";
import reservationRoutes from "./routes/reservationRoutes.js";

const app = express();
dotenv.config({ path: "./config/config.env" });

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ CORS middleware
app.use((req, res, next) => {
  const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:3000";
  res.header("Access-Control-Allow-Origin", allowedOrigin);
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

// Routes
app.use("/api/v1/reservation", reservationRoutes);

export default app;
