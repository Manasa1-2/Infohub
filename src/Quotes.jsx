import React, { useState } from "react";

function Quotes() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  // A few local motivational quotes
  const localQuotes = [
    { text: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
    { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
    { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "Dream bigger. Do bigger.", author: "Unknown" },
    { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
    { text: "Success doesn’t just find you. You have to go out and get it.", author: "Unknown" }
  ];

  const getQuote = () => {
    const random = localQuotes[Math.floor(Math.random() * localQuotes.length)];
    setQuote(random.text);
    setAuthor(random.author);
  };

  return (
    <div>
      <h2>💬 Motivational Quote Generator</h2>
      <button onClick={getQuote}>Get Quote</button>

      {quote && (
        <div style={{ marginTop: "20px" }}>
          <p style={{ fontStyle: "italic" }}>"{quote}"</p>
          <p>— {author}</p>
        </div>
      )}
    </div>
  );
}

export default Quotes;
