import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🌤 Weather API
app.get("/api/weather", async (req, res) => {
  const city = req.query.city;
  const apiKey = "a3aa74ef837cfc2df4a96b1f3807ceb8"; // replace with your own OpenWeather API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

// 💱 Currency Converter API
app.get("/api/convert", async (req, res) => {
  const { amount, to } = req.query;
  const url = `https://open.er-api.com/v6/latest/INR`; // ✅ Reliable and free API

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data || !data.rates || !data.rates[to]) {
      return res.status(400).json({ error: "Invalid currency" });
    }

    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);
    res.json({ result: converted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching exchange rates" });
  }
});


// 💬 Quote API
app.get("/api/quote", async (req, res) => {
  try {
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();
    res.json({ quote: data.content, author: data.author });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch quote" });
  }
});

// ✅ Start server
app.listen(5000, () => {
  console.log("✅ Proxy server running on http://localhost:5000");
});
