import React from 'react'

const City = ({weather,data,setData}) => {
  return (
    <div>
            <div className="w-5xl min-h-44 bg-gray-500 mx-auto mt-5 flex flex-col items-center rounded-3xl ">
    <div className="text-3xl font-bold">{data.main.name}</div><div>
  
          <strong>Temperature:</strong> {(data.main.temp-273.15).toFixed(2)}<sup>o</sup>C</div>
          <div>
          <strong>Weather:</strong> {data.weather[0].description}</div>
          <div>
          <strong>Humidity:</strong> {data.main.humidity}</div>
          <div><strong>Feels_like:</strong> {(((data.main.feels_like)-273).toFixed(2))}</div>
       
</div> 
    </div>
  )
}

export default City
