import React from 'react'
import { Link } from 'react-router-dom'
const NavigationBar = () => {
  return (
    <div>
      <nav className=" flex justify-around p-3 bg-indigo-900 items-center">
        <div className="logo h-10">
        <img className="w-10" src="https://cdn.iconscout.com/icon/free/png-256/free-weather-icon-download-in-svg-png-gif-file-formats--cloud-app-for-ios-store-apps-apple-watch-pack-user-interface-icons-1100758.png" alt="logo" />
        </div>
        <div className="search flex items-center">
            <i class="fas fa-search text-white mx-2"></i>
<input className=" border text-white border-gray-100 rounded " type="search" placeholder="search city" />
      
       </div>
        <div>
        <ul className="flex gap-20 text-white">
            <li><Link to="/">Home</Link></li>
            <li>
              <Link to="/Weather">Weather</Link>
            </li>
            <li>
          <Link to="/About">About</Link>
            </li>
              <li>
          <Link to="/Citys">City</Link>
            </li>
        </ul>
        </div>
      </nav>
    </div>
  )
}

export default NavigationBar
