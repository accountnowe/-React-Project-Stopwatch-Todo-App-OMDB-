import React, { useState, useRef } from "react";
import LapList from "./LapList";

function Stopwatch() {
  const [time, setTime] = useState(0); // in ms
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const timerRef = useRef(null);

 
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}:${String(milliseconds).padStart(2, "0")}`;
  };

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
  };

  const handleStop = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning) {
      setLaps([...laps, time]);
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: "2rem" }}>{formatTime(time)}</h2>

      <div style={{ margin: "20px" }}>
        <button onClick={handleStart} style={btnStyle} disabled={isRunning}>
          Start
        </button>
        <button onClick={handleStop} style={btnStyle} disabled={!isRunning}>
          Stop
        </button>
        <button onClick={handleReset} style={btnStyle}>
          Reset
        </button>
        <button onClick={handleLap} style={btnStyle} disabled={!isRunning}>
          Lap
        </button>
      </div>

      <LapList laps={laps} formatTime={formatTime} />
    </div>
  );
}

const btnStyle = {
  margin: "5px",
  padding: "10px 20px",
  fontSize: "16px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Stopwatch;