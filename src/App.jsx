import React, { useState } from "react";
import Weather from "./weather";
import Converter from "./Converter";
import Quotes from "./Quotes";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌐 InfoHub</h1>

      {/* Navigation Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setActiveTab("weather")}>Weather</button>
        <button onClick={() => setActiveTab("converter")}>Currency Converter</button>
        <button onClick={() => setActiveTab("quotes")}>Quotes</button>
      </div>

      {/* Render Components Based on Active Tab */}
      {activeTab === "weather" && <Weather />}
      {activeTab === "converter" && <Converter />}
      {activeTab === "quotes" && <Quotes />}
    </div>
  );
}

export default App;
