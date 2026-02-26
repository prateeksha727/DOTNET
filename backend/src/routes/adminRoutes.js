import { Router } from "express";
import { cacheStatus, listSources, upsertSource } from "../controllers/adminController.js";
import { requireAdmin, requireAuth } from "../middleware/auth.js";

const router = Router();
router.get("/sources", requireAuth, requireAdmin, listSources);
router.post("/sources", requireAuth, requireAdmin, upsertSource);
router.get("/cache", requireAuth, requireAdmin, cacheStatus);

export default router;
