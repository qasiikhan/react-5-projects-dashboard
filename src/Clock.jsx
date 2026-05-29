import React, { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // Har ek second baad time ko update karne ke liye lifecycle hook
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer); // Memory cleanup
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#28a745' }}>🕒 Project 2: Digital Clock</h2>
      <p style={{ color: '#666' }}>Live Time Sync Block</p>
      
      <div style={{ 
        fontSize: '48px', 
        fontWeight: 'bold', 
        backgroundColor: '#343a40', 
        color: '#28a745', 
        padding: '20px 40px', 
        borderRadius: '10px', 
        display: 'inline-block',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        fontFamily: 'monospace',
        marginTop: '20px'
      }}>
        {time}
      </div>
    </div>
  );
}

export default Clock;