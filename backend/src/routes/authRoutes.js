import { Router } from "express";
import { body } from "express-validator";
import { login, oauthCallback, register } from "../controllers/authController.js";

const router = Router();
router.post("/register", body("email").isEmail(), body("password").isLength({ min: 8 }), register);
router.post("/login", login);
router.get("/oauth/:provider/callback", oauthCallback);

export default router;
