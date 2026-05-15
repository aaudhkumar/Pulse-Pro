import api from "../../../lib/axios";
import { normalizeAnalyticsPayload } from "../../../lib/apiNormalize";

export const fetchInitialStats = async (pollId, isPrivate = false) => {
  const endpoint = isPrivate
    ? `/polls/${pollId}/analytics`
    : `/polls/s/${encodeURIComponent(pollId)}/results`;

  const response = await api.get(endpoint);
  
  const payload =
    response?.data?.data?.stats ?? response?.data?.data ?? response?.data;
  return normalizeAnalyticsPayload(payload);
};

export const fetchVoterDemographics = async (pollId) => {
  const response = await api.get(`/polls/${pollId}/demographics`);
  return response.data;
};
