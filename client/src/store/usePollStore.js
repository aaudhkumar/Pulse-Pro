import { create } from "zustand";

const pollIndexKeys = (poll) => {
  const keys = new Set();
  if (poll?._id != null) keys.add(String(poll._id));
  if (poll?.id != null) keys.add(String(poll.id));
  if (poll?.slug != null) keys.add(String(poll.slug));
  return [...keys];
};

const questionMatches = (question, questionId) => {
  const qid = question?._id ?? question?.id;
  return String(qid) === String(questionId);
};

const optionMatches = (option, optionId) => {
  const oid = option?.optionId ?? option?._id ?? option?.id;
  return String(oid) === String(optionId);
};

export const usePollStore = create((set) => ({
  polls: {},

  setPoll: (poll) =>
    set((state) => {
      const next = { ...state.polls };
      for (const key of pollIndexKeys(poll)) {
        next[key] = poll;
      }
      return { polls: next };
    }),

  incrementStats: (pollId, questionId, optionId) =>
    set((state) => {
      const poll = state.polls[pollId];
      if (!poll) return state;

      const questions = poll.questions.map((question) => {
        if (!questionMatches(question, questionId)) return question;

        const options = question.options.map((option) => {
          if (!optionMatches(option, optionId)) return option;
          return {
            ...option,
            count: (option.count || 0) + 1,
          };
        });

        return { ...question, options };
      });

      const updated = { ...poll, questions };
      const next = { ...state.polls };
      for (const key of pollIndexKeys(poll)) {
        next[key] = updated;
      }
      return { polls: next };
    }),
}));

