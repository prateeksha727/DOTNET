import { Router } from "express";
import { compareProducts, productPriceHistory, searchProducts, suggestProducts } from "../controllers/productController.js";

const router = Router();
router.get("/search", searchProducts);
router.get("/suggest", suggestProducts);
router.post("/compare", compareProducts);
router.get("/:id/price-history", productPriceHistory);

export default router;
