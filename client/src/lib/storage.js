

import { logger } from "./logger.js";

const PREFIX = "pulse_pro_";

const memoryStore = new Map();

export const storage = {
  set: (key, value) => {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(`${PREFIX}${key}`, serialized);
    } catch {
      logger.warn("[Storage] Write blocked. Using in-memory fallback.");
      memoryStore.set(key, value);
    }
  },

  get: (key) => {
    try {
      const item = localStorage.getItem(`${PREFIX}${key}`);
      return item ? JSON.parse(item) : null;
    } catch {
      logger.warn("[Storage] Read blocked. Using in-memory fallback.");
      return memoryStore.get(key) ?? null;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(`${PREFIX}${key}`);
    } catch {
      memoryStore.delete(key);
    }
  },

  clear: () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      memoryStore.clear();
    }
  },
};
