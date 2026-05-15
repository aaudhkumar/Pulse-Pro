import { useState, useCallback, useMemo } from "react";
import * as voteApi from "../services/vote.api";
import { usePollStore } from "../../../store/usePollStore";
import { toast } from "react-hot-toast";
import { getApiErrorMessage } from "../../../lib/apiError";
import { questionEntityId } from "../../../lib/apiNormalize";

const votedKey = (pollId) => `pulse_pro_voted_${pollId}`;

const readSessionVoted = (pollId) => {
  if (!pollId) return false;
  try {
    return !!sessionStorage.getItem(votedKey(pollId));
  } catch {
    return false;
  }
};

export const useVoteSubmission = (poll) => {
  const pollId = poll?._id;
  const [selections, setSelections] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [sessionEpoch, setSessionEpoch] = useState(0);

  const votedFromSession = useMemo(() => {
    void sessionEpoch;
    return readSessionVoted(pollId);
  }, [pollId, sessionEpoch]);

  const updateLocalStats = usePollStore((state) => state.incrementStats);

  const handleSelect = useCallback((qId, optId) => {
    setSelections((prev) => ({ ...prev, [qId]: optId }));
  }, []);

  const canSubmit = useMemo(() => {
    if (!poll?.questions?.length) return false;
    return poll.questions
      .filter((q) => q.isMandatory)
      .every((q) => selections[questionEntityId(q)]);
  }, [poll, selections]);

  const submitVote = async () => {
    if (!canSubmit || !poll?._id) return;

    setIsSubmitting(true);

    try {
      const answers = Object.entries(selections).map(([questionId, optionId]) => ({
        questionId,
        optionId,
      }));

      await voteApi.submitVote(poll._id, { answers });

      Object.entries(selections).forEach(([qId, optId]) => {
        updateLocalStats(poll._id, qId, optId);
      });

      try {
        sessionStorage.setItem(votedKey(poll._id), "1");
      } catch 
      {setSessionEpoch((e) => e + 1);
      toast.success("Response recorded");}
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to submit vote"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    selections,
    handleSelect,
    canSubmit,
    submitVote,
    isSubmitting,
    hasVoted: votedFromSession,
  };
};
