import './App.css'
import wind_icon from './assets/wind.png'
import humidity_icon from './assets/humidity.png'
import { useEffect, useState } from 'react'
function App(){
  const [input , setInput] = useState('')
  const [cityname , setcityname] = useState('')
  const [weatherdata , setweatherdata] = useState({})
  const API_KEY ="e3d7e6e5f3368e54cb3dc37519cb3b7b"
  useEffect(()=>{
    const fetchData = async() =>{
  const response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`
);
    const data = await response.json()
    setweatherdata({city:data.name,
      humidity:data.main.humidity,
      wind:data.wind.speed,
      temperature:Math.round(data.main.temp),
      weather_pic: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
    })}
    fetchData()
  } , [cityname])
  return(
    <div className="container">
      <div className="title">
        <h2>Weather</h2>
      </div>
      <div className="search_bar">
        <input type="text" placeholder='Search' value={input} onChange={(e)=>{setInput(e.target.value)}}/>
        <button onClick={()=>setcityname(input)}>Search</button>
      </div>
      <div className="temp">
        <img src={weatherdata.weather_pic} alt="" />
        <p className="temperature">{weatherdata.temperature} <sup>o</sup>C </p>
        <p className="city">{weatherdata.city}</p>
      </div>
      <div className="extra_data">
        <div className="humidity">
          <img src={humidity_icon} alt="" />
          <p>Humidity : {weatherdata.humidity}%</p>
        </div>
        <div className="wind">
          <img src={wind_icon} alt="" />
          <p>Wind Speed : {weatherdata.wind}km/h</p>
        </div>
      </div>
    </div>
  )
}
export default App