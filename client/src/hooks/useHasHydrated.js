import { useState, useEffect } from "react";

export const useHasHydrated = () => {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHasHydrated(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return hasHydrated;
};
