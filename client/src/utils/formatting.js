
export const formatCompactNumber = (number) => {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(number);
};

export const formatTimeAgo = (date) => {
  const formatter = new Intl.RelativeTimeFormat('en', { style: 'short', numeric: 'always' });
  const diff = (new Date(date) - new Date()) / 1000;
  
  const absDiff = Math.abs(diff);
  if (absDiff < 60) return 'Just now';
  if (absDiff < 3600) return formatter.format(Math.round(diff / 60), 'minute');
  if (absDiff < 86400) return formatter.format(Math.round(diff / 3600), 'hour');
  return formatter.format(Math.round(diff / 86400), 'day');
};