import React from "react";
import "./Main.css";
import logo from "./../../assets/image2-removebg.png";
import logo1 from "./../../assets/image2.jpg";
import resume from "../../assets/sairesume12.pdf";
import { BsGithub, BsLinkedin, BsYoutube } from "react-icons/bs";

const Main = ({ isOn }) => {
  return (
    <div className="page home">
      <div className="home-text">
        <h1 className="home-hello a-up" style={{ "--d": "0.1s" }}>Hello I'm Sai</h1>
        <h1 className="home-role a-up" style={{ "--d": "0.2s" }} contentEditable="true">
          Web/Mobile Developer
        </h1>
        <p className="home-intro a-up" style={{ "--d": "0.3s" }}>
          seamlessly blending the world of code and creativity as web
          developer and UI/UX designer , creating captivationg digital
          experience
        </p>
        <div className="home-actions">
          <button className="btn a-up grow" style={{ "--d": "0.45s" }}>
            <a href={resume} download="resume">
              Download cv
            </a>
          </button>
          <div className="socials">
            <a
              href="https://www.linkedin.com/in/sai-s12/"
              className="a-pop grow"
              style={{ "--d": "0.55s" }}
              aria-label="LinkedIn"
            >
              <BsLinkedin />
            </a>
            <a href="https://github.com/SAI-S12" className="a-pop grow" style={{ "--d": "0.65s" }} aria-label="GitHub">
              <BsGithub />
            </a>
            <a href="" className="a-pop grow" style={{ "--d": "0.75s" }} aria-label="YouTube">
              <BsYoutube />
            </a>
          </div>
        </div>
      </div>
      <div className="home-photo a-float">
        <img src={isOn ? logo1 : logo} alt="" />
      </div>
    </div>
  );
};

export default Main;
