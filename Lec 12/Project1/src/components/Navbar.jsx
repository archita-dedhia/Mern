import "./Navbar.css";
import { IoSpeedometerOutline } from "react-icons/io5";
import { BsBrightnessHigh } from "react-icons/bs";
import { MdOutlineDarkMode } from "react-icons/md";
import { PiSpeedometerFill } from "react-icons/pi";

function Navbar({darkMode, changeTheme,best})
{
    return <div className={darkMode? "dark-navbar" : "navbar"}>
            <h1><PiSpeedometerFill/>  SpeedoType</h1>
            <div className="nav-right">
                <p className="best-text">Best Score : <span className="best-score">{best}</span></p>
                    <button onClick={changeTheme} className="theme-toggle" >{darkMode?<BsBrightnessHigh/> : <MdOutlineDarkMode/>}</button>
            </div>
           </div>
}

export default Navbar;