

export const extractPollsList = (raw) => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw.polls)) return raw.polls;
  if (Array.isArray(raw.data?.polls)) return raw.data.polls;
  if (Array.isArray(raw.data)) return raw.data;
  return [];
};

export const unwrapCreatedPoll = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  return raw.data?.poll ?? raw.data ?? raw.poll ?? raw;
};

const normalizeOption = (o) => {
  const id = o.id ?? o._id ?? o.optionId;
  return {
    ...o,
    id,
    optionId: o.optionId ?? id,
    text: o.text ?? "",
    count: Number(o.count ?? o.votes ?? 0),
  };
};

const normalizeQuestion = (q) => {
  const id = q.id ?? q._id;
  return {
    ...q,
    id,
    _id: q._id ?? id,
    text: q.text ?? "",
    options: (q.options ?? q.results ?? []).map(normalizeOption),
  };
};

export const normalizeAnalyticsPayload = (data) => {
  if (!data || typeof data !== "object") return data;
  return {
    ...data,
    title: data.title ?? "",
    slug: data.slug ?? data.publicSlug ?? "",
    totalVotes: Number(
      data.totalVotes ?? data.totalResponses ?? data.total ?? 0,
    ),
    questions: (data.questions ?? []).map(normalizeQuestion),
  };
};

export const questionEntityId = (q) => q?._id ?? q?.id ?? null;

export const optionEntityId = (o) => o?.optionId ?? o?._id ?? o?.id ?? null;
