import { createContext, useCallback, useContext, useState } from "react";
import { useProgress } from "../hooks/useProgress";

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { progress, addAttempt, reset } = useProgress();
  const [resetEpoch, setResetEpoch] = useState(0);

  const resetAll = useCallback(() => {
    reset();
    setResetEpoch((n) => n + 1);
  }, [reset]);

  return (
    <ProgressContext.Provider
      value={{ progress, addAttempt, reset: resetAll, resetEpoch }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgressContext() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgressContext вне ProgressProvider");
  }
  return ctx;
}