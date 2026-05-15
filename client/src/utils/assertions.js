
export const assertExists = (value, identifier = 'Variable') => {
  if (value === null || value === undefined || value === '') {
    throw new Error(`[Integrity Violation]: ${identifier} is required but missing.`);
  }
};

export const isValidObjectId = (id) => {
  const regex = /^[0-9a-fA-Y]{24}$/i;
  return regex.test(id);
};

export const assertNonEmptyArray = (arr, identifier = 'Array') => {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error(`[Integrity Violation]: ${identifier} must be a non-empty array.`);
  }
};

export const isDevelopment = import.meta.env.MODE === 'development';