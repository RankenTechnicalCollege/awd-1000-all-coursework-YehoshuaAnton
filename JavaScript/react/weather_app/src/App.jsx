import { useState } from 'react';
import axios from "axios";

function App() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");
  const apiKey = import.meta.env.VITE_API_KEY;
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=imperial&appid=${apiKey}`;
  const searchLocation = (e) => {
    if (e.key === "Enter") {
      axios.get(URL).then((r) => {
        setData(r.data);
      });
      setLocation("");
    }
  }
  return (
    <div className="app">
      <div className="search">
        <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="Enter location" onKeyDown={searchLocation} />
      </div>
      <div className="container">
        <div className="top">
          <div className="location">
            {data.name ? <p>{data.name}</p> : null}
          </div>
          <div className="temp">
            {data.main ? <h1>{data.main.temp.toFixed()}&#8457;</h1> : null}
          </div>
          <div className="description">
            {data.weather ? <p>{data.weather[0].main}</p> : null}
          </div>
        </div>
        <div className="bottom">
          <div className="feels">
            <p>Feels Like</p>
            {data.main ? <p className="bold">{data.main.feels_like.toFixed()}&#8457;</p> : null}
          </div>
          <div className="humidity">
            <p>Humidity</p>
            {data.main ? <p className="bold">{data.main.humidity}%</p> : null}
          </div>
          <div className="wind">
            <p>Wind Speed</p>
            {data.wind ? <p className="bold">{data.wind.speed}MPH</p> : null}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
