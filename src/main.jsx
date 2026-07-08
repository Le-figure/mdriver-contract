import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <h1>Mdriver Operations</h1>
      <p>Dashboard is ready.</p>
      <button>New Ride</button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
