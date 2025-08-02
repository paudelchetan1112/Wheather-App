import React from 'react'
import NavigationBar from './NavigationBar'
import Home from './Home'
import Weather from './Weather'
import About from './About'
import { BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Citys from './Citys'
import { useState,useEffect } from 'react'
const App = () => {
    const [city, setCity] = useState("");
  const [data, setData] = useState({});

  const weather = async () => {
    let countrycode = 977;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city},${countrycode}&appid=5249ec55f99e749cfeba6b4c22e13146`
      );
      const json = await response.json();
      setData(json);
      console.log(json);
    } catch (error) {
      console.error("Failed to fetch weather data", error);
    }
  };
  useEffect(()=>{
weather();
  },[])

  return (
    <div>
      <Router>
         <NavigationBar/>
         <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/Weather" element={<Weather weather={weather} city={city} setCity={setCity} data={data} setData={setData}/>}/>
          <Route path="/About" element={ <About/>}/>

     <Route path="/Citys" element={ <Citys weather={weather} city={city} setCity={setCity} data={data} setData={setData}/>}/>
   
    </Routes>
      </Router>
    
     
    </div>
  )
}

export default App
