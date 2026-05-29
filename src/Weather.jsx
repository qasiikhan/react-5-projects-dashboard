import React, { useState } from 'react';

function Weather() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  // Mock Weather Database taake local system par bina internet issues ke chale
  const mockWeather = {
    mianwali: { temp: "38°C", condition: "☀️ Garam aur Khushk", humidity: "25%", wind: "15 km/h" },
    lahore: { temp: "40°C", condition: "🌤️ Shadeed Garam", humidity: "30%", wind: "12 km/h" },
    islamabad: { temp: "32°C", condition: "🌧️ Teiz Barish", humidity: "65%", wind: "18 km/h" },
    karachi: { temp: "34°C", condition: "☁️ Hawa dar aur Badal", humidity: "75%", wind: "25 km/h" }
  };

  const handleSearch = () => {
    const searchCity = city.trim().toLowerCase();
    if (mockWeather[searchCity]) {
      setWeatherData({ name: city, ...mockWeather[searchCity] });
    } else if (searchCity !== "") {
      // Default fallback agar shahr list mein na ho
      setWeatherData({
        name: city,
        temp: "28°C",
        condition: "⛅ Thora Badal Thori Dhoop",
        humidity: "45%",
        wind: "10 km/h"
      });
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#6f42c1' }}>🌤️ Project 5: Weather Broadcast App</h2>
      <p style={{ color: '#666' }}>Conditional Rendering & Dynamic Input States</p>

      <div style={{ margin: '20px 0' }}>
        <input 
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Shahr ka naam likhein (e.g. Mianwali, Lahore)..."
          style={{ padding: '12px', width: '280px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button onClick={handleSearch} style={{ padding: '12px 24px', fontSize: '16px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
          Check Weather
        </button>
      </div>

      {weatherData && (
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '25px',
          borderRadius: '10px',
          maxWidth: '400px',
          margin: '20px auto',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
          borderTop: '5px solid #6f42c1'
        }}>
          <h3 style={{ textTransform: 'capitalize', color: '#333', margin: '0 0 10px 0' }}>📍 {weatherData.name}</h3>
          <h1 style={{ margin: '10px 0', color: '#6f42c1' }}>{weatherData.temp}</h1>
          <p style={{ fontSize: '18px', fontWeight: '500', color: '#495057' }}>{weatherData.condition}</p>
          
          <hr style={{ border: '0', borderTop: '1px solid #dee2e6', margin: '15px 0' }} />
          
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6c757d' }}>
            <span>💧 Humidity: {weatherData.humidity}</span>
            <span>💨 Wind: {weatherData.wind}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;