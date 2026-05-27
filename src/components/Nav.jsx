import React from "react";
import './nav.scss'
import MacDate from './Date.jsx'

const Nav = () => { // this component is currently empty but it will be used to create the top navigation bar of the mac os interface
    return(
        <nav>
              <div className="left">
                   <div className="apple-icon">
                      <img src="./Navicon/apple.svg" alt="" />
                   </div>
                   <div className="nav-item">
                    <p>KRISHNAJITH N</p>
                   </div>
                    <div className="nav-item">
                    <p>File</p>
                   </div>
                    <div className="nav-item">
                    <p>Window</p>
                   </div>
                    <div className="nav-item">
                    <p>Terminal</p>
                   </div>
              </div>
              <div className="right">
                    <div className="nav-icon">
                        <img src="./Navicon/wifi.svg" alt="" />
                        <MacDate />
                    </div>
              </div>
            </nav>
    )
}

export default Nav;
