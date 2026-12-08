// src/components/Timer.jsx
import { useEffect, useState } from "react";
import { formatTimer } from "../lib/format";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="timer-display" aria-live="off">
      {formatTimer(seconds)}
    </span>
  );
}