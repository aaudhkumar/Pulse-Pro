import { voteService } from "../services/vote.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";


export const submitVote = asyncHandler(async (req, res) => {
  const { pollId } = req.params;
  const { answers } = req.body;
  const userId = req.user?.id; 

  
  const ipAddress = req.ip || req.socket?.remoteAddress;
  if (!ipAddress) {
    return res.status(400).json({
      status: "error",
      message: "Cannot determine client address",
    });
  }

  
  await voteService.submitVote(
    pollId,
    answers,
    ipAddress,
    userId,
    req.broadcastEngine,
  );

  
  
  res.status(200).json({
    status: "success",
    message: "Vote recorded successfully",
  });
});
