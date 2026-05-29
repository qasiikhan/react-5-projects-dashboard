import React, { useState, useEffect } from 'react';

function Quote() {
  const [quote, setQuote] = useState("Loading...");
  const [author, setAuthor] = useState("");

  // Internet (API) se naya quote mangwane ka function
  const fetchQuote = async () => {
    try {
      setQuote("Naya aqwal-e-zareen dhoond raha hu...");
      setAuthor("");
      const response = await fetch("https://api.allorigins.win/get?url=" + encodeURIComponent("https://zenquotes.io/api/random"));
      const data = await response.json();
      const contents = JSON.parse(data.contents);
      
      setQuote(contents[0].q);
      setAuthor(contents[0].a);
    } catch (error) {
      setQuote("Internet ka thoda masla hai, dobara try karein!");
      setAuthor("System");
    }
  };

  // Jab page pehli dafa load ho toh automatic ek quote chal jaye
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#17a2b8' }}>💡 Project 3: Random Quote Generator</h2>
      <p style={{ color: '#666' }}>Live Public API Integration (ZenQuotes API)</p>

      <div style={{
        backgroundColor: '#e9ecef',
        padding: '30px',
        borderRadius: '8px',
        margin: '20px auto',
        maxWidth: '500px',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
        borderLeft: '5px solid #17a2b8'
      }}>
        <p style={{ fontSize: '20px', fontStyle: 'italic', fontWeight: '500', lineHeight: '1.6' }}>
          "{quote}"
        </p>
        {author && <h4 style={{ textAlign: 'right', color: '#495057', marginTop: '10px' }}>— {author}</h4>}
      </div>

      <button onClick={fetchQuote} style={{ padding: '12px 24px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px' }}>
        🔄 Next Quote
      </button>
    </div>
  );
}

export default Quote;