import React, { useState } from 'react';
import Todo from './Todo';
import Clock from './Clock';
import Quote from './Quote';
import Calculator from './Calculator';
import Weather from './Weather'; // 5th Project import kiya

function App() {
  const [activeProject, setActiveProject] = useState("todo");

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f1f3f5', minHeight: '100vh', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #dee2e6', paddingBottom: '20px' }}>
        <h1 style={{ color: '#343a40', margin: 0 }}>🎓 SE 6th Semester — Web Engineering</h1>
        <p style={{ color: '#6c757d', fontSize: '18px', fontWeight: 'bold' }}>Group 4: 5 Mini React Projects Dashboard</p>
        
        {/* Navigation Tabs */}
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setActiveProject("todo")} 
            style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: activeProject === "todo" ? "#007bff" : "#fff", color: activeProject === "todo" ? "#fff" : "#333", border: '1px solid #ccc', borderRadius: '5px' }}
          >
            📝 Todo List
          </button>
          
          <button 
            onClick={() => setActiveProject("clock")} 
            style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: activeProject === "clock" ? "#28a745" : "#fff", color: activeProject === "clock" ? "#fff" : "#333", border: '1px solid #ccc', borderRadius: '5px' }}
          >
            🕒 Digital Clock
          </button>

          <button 
            onClick={() => setActiveProject("quote")} 
            style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: activeProject === "quote" ? "#17a2b8" : "#fff", color: activeProject === "quote" ? "#fff" : "#333", border: '1px solid #ccc', borderRadius: '5px' }}
          >
            💡 Quote Generator
          </button>

          <button 
            onClick={() => setActiveProject("calculator")} 
            style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: activeProject === "calculator" ? "#fd7e14" : "#fff", color: activeProject === "calculator" ? "#fff" : "#333", border: '1px solid #ccc', borderRadius: '5px' }}
          >
            🧮 Calculator
          </button>

          {/* Final 5th Button */}
          <button 
            onClick={() => setActiveProject("weather")} 
            style={{ padding: '10px 20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: activeProject === "weather" ? "#6f42c1" : "#fff", color: activeProject === "weather" ? "#fff" : "#333", border: '1px solid #ccc', borderRadius: '5px' }}
          >
            🌤️ Weather App
          </button>
        </div>
      </header>

      {/* Dynamic Content Router */}
      <main style={{ backgroundColor: '#fff', maxWidth: '800px', margin: '0 auto', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        {activeProject === "todo" && <Todo />}
        {activeProject === "clock" && <Clock />}
        {activeProject === "quote" && <Quote />} 
        {activeProject === "calculator" && <Calculator />} 
        {activeProject === "weather" && <Weather />} 
      </main>
    </div>
  );
}

export default App;