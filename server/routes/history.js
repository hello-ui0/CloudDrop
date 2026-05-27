// GET /api/history — recent successful server-side downloads
import express from "express";
import { getHistory } from "../utils/history.js";

const router = express.Router();

router.get("/", (_req, res) => {
  res.json({ items: getHistory() });
});

export default router;
