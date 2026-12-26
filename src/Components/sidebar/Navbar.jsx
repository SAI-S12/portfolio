import React from 'react'
import "./Navbar.css"
import photo from "./../../assets/sai-photo.jpg"
import { NavLink, useLocation } from 'react-router-dom'
import { PiSunLight } from 'react-icons/pi'
import { BiMoon, BiHomeAlt, BiUser, BiBriefcaseAlt, BiGridAlt, BiEnvelope } from 'react-icons/bi'

const Navbar = ({isOn,setOn}) => {
  // keep "Projects" highlighted on a project's details page too
  const onProjectDetails = useLocation().pathname.startsWith('/projects/')

  return (
    <div className="sidebar">
      <button className="theme-toggle" onClick={()=>(setOn(!isOn))} aria-label="Switch dark / light mode">
        {isOn ? <PiSunLight/> : <BiMoon/>}
      </button>
       <div className="avatar a-pop">
       <img src={photo} alt="Sai" />
       </div>
       {/* name next to the photo, shown only in the phone top bar */}
       <div className="brand">
         <strong>Sai</strong>
         <span>Gen AI Developer</span>
       </div>
       {/* on phones this menu becomes a tab bar fixed to the bottom of the screen */}
       <nav className="links" aria-label="Main menu">
        <NavLink to="/"  className="n1 a-left" style={{"--d":"0.2s"}}><h2><BiHomeAlt className="n1-icon" aria-hidden="true"/><span>profil</span></h2></NavLink>
        <NavLink to="/skills"  className="n1 a-left" style={{"--d":"0.3s"}}><h2><BiUser className="n1-icon" aria-hidden="true"/><span>About</span></h2></NavLink>
        <NavLink to="/project"  className= "n1 a-left" style={{"--d":"0.4s"}}><h2><BiBriefcaseAlt className="n1-icon" aria-hidden="true"/><span>Services</span></h2></NavLink>
        <NavLink to="/services" className={`n1 a-left${onProjectDetails ? " active" : ""}`} style={{"--d":"0.5s"}}><h2><BiGridAlt className="n1-icon" aria-hidden="true"/><span>Projects</span></h2></NavLink>
        <NavLink to="/contact" className= "n1 a-left" style={{"--d":"0.6s"}}><h2><BiEnvelope className="n1-icon" aria-hidden="true"/><span>Contact</span></h2></NavLink>
       </nav>
    </div>
  )
}

export default Navbar
