import React, { useEffect, useState } from 'react';

const Weather = ({weather, city, setCity, data, setData}) => {

  return (
    <div className="bg-indigo-200 flex-col flex items-center justify-center p-20">
      <div className="h-24 flex justify-center items-center">
        <h1 className="text-4xl font-bold text-center">Weather</h1>
      </div>

      <div className="w-5xl min-h-90 bg-gray-500 flex flex-col items-center rounded-3xl ">
        <input
          type="text"
          className="border rounded h-10 w-96 my-4"
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter City Name"
        />
        <button
          onClick={weather}
          className="w-64 p-4 border bg-purple-900 flex rounded-xl cursor-pointer hover:bg-purple-800 hover:border-white items-center justify-center border-black h-10"
        >
          Check Weather
        </button>
        <div>{data.weather&&data.weather.length>0?<><div>
          <strong>Temperature:</strong> {(data.main.temp-273.15).toFixed(2)}<sup>o</sup>C</div>
          <div>
          <strong>Weather:</strong> {data.weather[0].description}</div>
          <div>
          <strong>Humidity:</strong> {data.main.humidity}</div>
          <div><strong>Feels_like:</strong> {(((data.main.feels_like)-273).toFixed(2))}</div>

          
          </>:<></>
}</div>
      </div>
   
    
    </div>
  );
};

export default Weather;
