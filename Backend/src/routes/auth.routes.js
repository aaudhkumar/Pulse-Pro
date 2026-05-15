import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { loginSchema, registerSchema } from "../shared/schemas.js";
import { createLimiter } from "../middlewares/rate-limit.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();


const authLimiter = createLimiter(10, 15);


router.post(
  "/register",
  authLimiter,
  validate(registerSchema),
  authController.register,
);


router.post("/login", authLimiter, validate(loginSchema), authController.login);

router.post("/logout", authenticate, authController.logout);

export default router;
