import { Router } from "express";
import authRoutes from "./auth.routes.js";
import pollRoutes from "./poll.routes.js";
import { createLimiter } from "../middlewares/rate-limit.js";

const router = Router();

const healthLimiter = createLimiter(60, 1);
router.get("/health", healthLimiter, (req, res) => res.sendStatus(200));

router.use("/auth", authRoutes);
router.use("/polls", pollRoutes);

export default router;
