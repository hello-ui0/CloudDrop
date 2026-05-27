// CloudDrop backend entry point
// Express server with yt-dlp + FFmpeg integration
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import infoRoute from "./routes/info.js";
import downloadRoute from "./routes/download.js";
import historyRoute from "./routes/history.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS — allow whitelisted origins
const allowedOrigins = (process.env.CORS_ORIGIN || "*")
  .split(",")
  .map((s) => s.trim());

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return cb(null, true);
      }
      cb(new Error("Not allowed by CORS"));
    },
  })
);

// Security & logging
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));

// Basic rate limiting on the API
app.use(
  "/api",
  rateLimit({
    windowMs: parseInt(process.env.RATE_WINDOW_MS || "60000", 10),
    max: parseInt(process.env.RATE_MAX || "30", 10),
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Health check
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "CloudDrop API", version: "1.0.0" });
});

// API routes
app.use("/api/info", infoRoute);
app.use("/api/download", downloadRoute);
app.use("/api/history", historyRoute);

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Not found", path: req.path });
});

// Centralized error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🌩️  CloudDrop API running on http://localhost:${PORT}`);
});
