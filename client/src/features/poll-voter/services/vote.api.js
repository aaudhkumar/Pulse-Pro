import api from "../../../lib/axios";
import { normalizeAnalyticsPayload } from "../../../lib/apiNormalize";

export const fetchPublicPoll = async (slug) => {
  const cacheBuster = `t=${Date.now()}`;
  const { data } = await api.get(
    `/polls/s/${encodeURIComponent(slug)}?${cacheBuster}`,
  );
  return data?.data?.poll ?? data?.poll ?? data;
};

export const submitVote = async (pollId, payload) => {
  const { data } = await api.post(`/polls/${pollId}/vote`, payload);
  return data;
};

export const fetchPublicResults = async (slug) => {
  const { data } = await api.get(
    `/polls/s/${encodeURIComponent(slug)}/results`,
  );
  return normalizeAnalyticsPayload(data);
};
