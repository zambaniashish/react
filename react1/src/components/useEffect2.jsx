import { useEffect, useState } from "react";

function UseEffect2() {
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return; // Don't start a timer if paused

    const timer = setInterval(() => {
      console.log("Running...");
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [isRunning]); // Re-runs whenever isRunning changes

  return (
    <button onClick={() => setIsRunning(!isRunning)}>
      {isRunning ? "Pause" : "Resume"}
    </button>
  );
}

export default UseEffect2