import { pollService } from "../services/poll.service.js";
import { analyticsService } from "../services/analytics.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Poll } from "../models/Poll.js";
import { AppError } from "../utils/errors.js";

export const createPoll = asyncHandler(async (req, res) => {
  
  const poll = await pollService.create(req.body, req.user.id);

  res.status(201).json({
    status: "success",
    data: { poll }, 
  });
});


export const getPollBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const poll = await pollService.getBySlug(slug);

  res.status(200).json({ status: "success", data: { poll } });
});


export const getPublicResults = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const poll = await Poll.findOne({ slug }).select("_id settings").lean();
  if (!poll) throw new AppError("Poll not found", 404);
  if (!poll.settings?.isPublished)
    throw new AppError("Results not published", 403);

  const stats = await analyticsService.getRealTimeStats(poll._id);

  res.status(200).json({ status: "success", data: { stats } });
});


export const getUserPolls = asyncHandler(async (req, res) => {
  const polls = await Poll.find({ creatorId: req.user.id })
    .select("title slug settings createdAt updatedAt")
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json({ status: "success", data: { polls } });
});


export const getDetailedAnalytics = asyncHandler(async (req, res) => {
  const { pollId } = req.params;

  const poll = await Poll.findOne({ _id: pollId, creatorId: req.user.id })
    .select("_id")
    .lean();
  if (!poll) throw new AppError("Unauthorized or poll not found", 403);

  const stats = await analyticsService.getRealTimeStats(pollId);

  res.status(200).json({ status: "success", data: { stats } });
});


export const publishResults = asyncHandler(async (req, res) => {
  const { pollId } = req.params;

  const poll = await pollService.publish(pollId, req.user.id);

  res.status(200).json({ status: "success", data: { poll } });
});
