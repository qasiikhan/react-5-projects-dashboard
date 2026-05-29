import React, { useState } from 'react';

function Calculator() {
  const [display, setDisplay] = useState("");

  const handleInput = (value) => {
    setDisplay(display + value);
  };

  const calculateResult = () => {
    try {
      // Eval function input string ko mathematics mein solve karta hai
      setDisplay(eval(display).toString());
    } catch (error) {
      setDisplay("Error");
    }
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  // Buttons ka layout design karne ke liye array
  const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"];

  return (
    <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#fd7e14' }}>🧮 Project 4: Simple Calculator</h2>
      <p style={{ color: '#666' }}>State Management & Logic Math Operation</p>

      <div style={{ 
        maxWidth: '300px', 
        margin: '20px auto', 
        backgroundColor: '#343a40', 
        padding: '20px', 
        borderRadius: '12px', 
        boxShadow: '0 8px 16px rgba(0,0,0,0.2)' 
      }}>
        {/* Screen/Display */}
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '15px', 
          fontSize: '24px', 
          textAlign: 'right', 
          borderRadius: '6px', 
          marginBottom: '15px', 
          minHeight: '35px',
          overflowX: 'auto',
          fontFamily: 'monospace'
        }}>
          {display || "0"}
        </div>

        {/* Buttons Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={() => btn === "=" ? calculateResult() : handleInput(btn)}
              style={{
                padding: '15px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                backgroundColor: btn === "=" ? '#fd7e14' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px'
              }}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Clear Button */}
        <button 
          onClick={clearDisplay} 
          style={{ width: '100%', marginTop: '10px', padding: '12px', fontSize: '16px', fontWeight: 'bold', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default Calculator;