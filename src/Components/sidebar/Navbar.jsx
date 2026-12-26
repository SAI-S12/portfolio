import React from 'react'
import "./Navbar.css"
import profil from "./../../assets/image2.jpg"
import profil1 from "./../../assets/image2-removebg.png"
import { NavLink, useLocation } from 'react-router-dom'
import { PiSunLight } from 'react-icons/pi'
import { BiMoon } from 'react-icons/bi'

const Navbar = ({isOn,setOn}) => {
  // keep "Projects" highlighted on a project's details page too
  const onProjectDetails = useLocation().pathname.startsWith('/projects/')

  return (
    <div className="sidebar">
      <button className="theme-toggle" onClick={()=>(setOn(!isOn))} aria-label="Switch dark / light mode">
        {isOn ? <PiSunLight/> : <BiMoon/>}
      </button>
       <div className="avatar a-pop">
       <img src={isOn?profil1:profil} alt="" />
       </div>
       <div className="links">
        <NavLink to="/"  className="n1 a-left" style={{"--d":"0.2s"}}><h2>profil</h2></NavLink>
        <NavLink to="/skills"  className="n1 a-left" style={{"--d":"0.3s"}}><h2>About</h2></NavLink>
        <NavLink to="/project"  className= "n1 a-left" style={{"--d":"0.4s"}}><h2>Services</h2></NavLink>
        <NavLink to="/services" className={`n1 a-left${onProjectDetails ? " active" : ""}`} style={{"--d":"0.5s"}}><h2>Projects</h2></NavLink>
        <NavLink to="/contact" className= "n1 a-left" style={{"--d":"0.6s"}}><h2>Contact</h2></NavLink>
       </div>
    </div>
  )
}

export default Navbar
