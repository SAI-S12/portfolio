import React from "react";
import { Link } from "react-router-dom";
import "./Service.css";
import { BsArrowUpCircle } from "react-icons/bs";
import pic1 from "./../../assets/p1.jpg";
import pic2 from "./../../assets/p2.jpg";
import pic6 from "./../../assets/p6.jpg";
import projects from "./projects";

const Service = () => {
  return (
    <div className="page projects">
      <div className="s2">
        <h2 className="page-title a-up"> projects</h2>
        <div className="s4">
          {projects.map((project, i) => (
            <div
              key={project.slug}
              className="s5 a-zoom lift zoom-img"
              style={{ "--d": `${0.15 * (i + 1)}s` }}
            >
              <Link to={`/projects/${project.slug}`} className="s5-img">
                <img src={project.cover} alt={`${project.title} home page`} />
              </Link>
              <div className="s6">
                <h3>
                  <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
                <div className="s6-actions">
                  <Link to={`/projects/${project.slug}`} className="s6-primary">
                    View details
                  </Link>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    Visit site
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Service;
