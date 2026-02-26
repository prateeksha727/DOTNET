import { Router } from "express";
import { addWatchlist, createAlert, getWatchlist } from "../controllers/userController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/watchlist", requireAuth, getWatchlist);
router.post("/watchlist", requireAuth, addWatchlist);
router.post("/alerts", requireAuth, createAlert);

export default router;
