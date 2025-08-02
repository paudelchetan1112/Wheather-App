import React from 'react'
import City from './City';

const Citys = ({weather, data, setData}) => {
  return (<>
    <div className="bg-indigo-200 flex-col flex items-center justify-center p-20">
      <div><h1 className="text-4xl font-bold">Weather and Temperature of the Main cities of Nepal</h1></div>
     
<div>{data.weather&&data.weather.length>0?<><City weather={weather} data={data} setData={setData}/>


          
          </>:<></>}

      </div>
      </div>
   
    </>
 
  );
};

export default Citys
