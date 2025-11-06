import React, { useState } from "react";

function Converter() {
  const [inr, setInr] = useState("");
  const [usd, setUsd] = useState(null);
  const [eur, setEur] = useState(null);
  const [error, setError] = useState("");

  const convertCurrency = async () => {
    if (!inr || isNaN(inr)) {
      setError("Please enter a valid number");
      return;
    }
    setError("");

    try {
      // Convert to USD
      const usdResponse = await fetch(
        `http://localhost:5000/api/convert?amount=${inr}&to=USD`
      );
      const usdData = await usdResponse.json();

      // Convert to EUR
      const eurResponse = await fetch(
        `http://localhost:5000/api/convert?amount=${inr}&to=EUR`
      );
      const eurData = await eurResponse.json();

      if (usdData.result && eurData.result) {
        setUsd(usdData.result);
        setEur(eurData.result);
      } else {
        setError("Error fetching conversion rates");
      }
    } catch (err) {
      console.error(err);
      setError("Error fetching exchange rates. Try again later.");
    }
  };

  return (
    <div>
      <h2>💰 Currency Converter (INR → USD/EUR)</h2>
      <input
        type="number"
        placeholder="Enter amount in INR"
        value={inr}
        onChange={(e) => setInr(e.target.value)}
      />
      <button onClick={convertCurrency}>Convert</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {usd && eur && (
        <div style={{ marginTop: "10px" }}>
          <p>USD: ${usd}</p>
          <p>EUR: €{eur}</p>
        </div>
      )}
    </div>
  );
}

export default Converter;
