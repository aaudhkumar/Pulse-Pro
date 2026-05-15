import api from "../../../lib/axios";
import { extractPollsList } from "../../../lib/apiNormalize";

export const createPoll = async (pollData) => {
  const response = await api.post("/polls", pollData);
  return response.data;
};

export const getMyPolls = async (config) => {
  const response = await api.get("/polls/my-polls", config);
  return extractPollsList(response.data);
};

export const updatePollStatus = async (pollId, updates) => {
  const response = await api.patch(`/polls/${pollId}`, updates);
  return response.data;
};

export const getPollAnalytics = async (pollId) => {
  const response = await api.get(`/polls/${pollId}/analytics`);
  return response.data;
};

export const publishPoll = async (pollId) => {
  const response = await api.patch(`/polls/${pollId}/publish`);
  return response.data;
};
