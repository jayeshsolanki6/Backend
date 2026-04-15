import { Router } from "express";
import { login, logout, signup } from "../controllers/user.controller.js";
import { validateSession } from "../middleware/session.middleware.js"

const router = Router();

router.post("/signup", signup)
router.post("/login", login)
router.post("/logout", validateSession, logout)

export default router;