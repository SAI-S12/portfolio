import { useEffect, useState } from "react";
import "./Main.css";
import photo from "./../../assets/sai-about.jpg";
import resume from "../../assets/sairesume12.pdf";
import { BsGithub, BsLinkedin, BsYoutube } from "react-icons/bs";

// the big title rotates through these, one every 2.6 seconds
const roles = ["Gen AI Developer", "Web Developer", "Mobile Developer"];

const Main = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    // people who turn off motion in their settings just see the first title
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(timer); // stop the timer when leaving the page
  }, []);

  return (
    <div className="page home">
      <div className="home-text">
        <h1 className="home-hello a-up" style={{ "--d": "0.1s" }}>Hello I'm Sai</h1>
        <h1
          className="home-role a-up"
          style={{ "--d": "0.2s" }}
          aria-label="Gen AI, Web and Mobile Developer"
        >
          {/* key makes React redraw the word, which replays its slide-in animation */}
          <span key={roleIndex} className="role-word" aria-hidden="true">
            {roles[roleIndex]}
          </span>
        </h1>
        <p className="home-intro a-up" style={{ "--d": "0.3s" }}>
          I build AI-powered apps, websites and mobile apps, seamlessly
          blending code and creativity as a developer and UI/UX designer to
          create captivating digital experiences.
        </p>
        <div className="home-actions">
          <button className="btn a-up grow" style={{ "--d": "0.45s" }}>
            <a href={resume} download="Sainath_Shivarathri_Resume.pdf">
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
      {/* round photo in a gradient ring, with code badges for the developer look */}
      <div className="home-photo a-float">
        <div className="photo-ring">
          <img src={photo} alt="Sai, Gen AI developer" />
        </div>
        <span className="code-badge" aria-hidden="true">&lt;/&gt;</span>
        <span className="code-chip" aria-hidden="true">
          <b>const</b> role = <em>&quot;Gen AI Dev&quot;</em>;
        </span>
      </div>
    </div>
  );
};

export default Main;
