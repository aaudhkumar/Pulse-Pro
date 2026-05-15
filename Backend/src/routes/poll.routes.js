import { Router } from "express";
import * as pollController from "../controllers/poll.controller.js";
import * as voteController from "../controllers/vote.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.js";
import { pollSchema, voteSchema } from "../shared/schemas.js";
import { createLimiter } from "../middlewares/rate-limit.js";

const validateObjectIdParam = (paramName) => (req, res, next) => {
  const val = req.params?.[paramName];
  if (typeof val !== "string" || !/^[0-9a-fA-F]{24}$/.test(val)) {
    return res.status(400).json({ status: "error", message: "Invalid id" });
  }
  next();
};

const router = Router();


const voteLimiter = createLimiter(5, 1);



router.get("/s/:slug", pollController.getPollBySlug);


router.post(
  "/:pollId/vote",
  voteLimiter,
  validateObjectIdParam("pollId"),
  validate(voteSchema),
  voteController.submitVote,
);


router.get("/s/:slug/results", pollController.getPublicResults);


router.use(authenticate);

router.post("/", validate(pollSchema), pollController.createPoll);
router.get("/my-polls", pollController.getUserPolls);
router.get(
  "/:pollId/analytics",
  validateObjectIdParam("pollId"),
  pollController.getDetailedAnalytics,
); 
router.patch(
  "/:pollId/publish",
  validateObjectIdParam("pollId"),
  pollController.publishResults,
); 

export default router;
