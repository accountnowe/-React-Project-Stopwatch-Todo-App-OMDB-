import React from "react";

function LapList({ laps, formatTime }) {
  return (
    <div>
      <h3>Laps</h3>
      {laps.length === 0 ? (
        <p>No laps yet</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {laps.map((lap, index) => (
            <li key={index} style={{ margin: "5px 0" }}>
              <strong>Lap {index + 1}:</strong> {formatTime(lap)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LapList;