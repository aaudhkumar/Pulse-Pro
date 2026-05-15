
export const calculatePercentage = (count, total) => {
  if (!total || total === 0) return 0;
  return parseFloat(((count / total) * 100).toFixed(1));
};

export const getPollLeader = (options = []) => {
  if (options.length === 0) return null;
  return options.reduce((prev, current) => 
    (prev.count > current.count) ? prev : current
  ).id;
};