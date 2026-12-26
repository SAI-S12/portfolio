import { Link, Navigate, useParams } from "react-router-dom";
import { BiArrowBack, BiCheckCircle, BiLinkExternal, BiRightArrowAlt } from "react-icons/bi";
import projects from "../Services/projects";
import "./ProjectDetail.css";

// a screenshot shown inside a small browser window, with the site's address in the top bar
const BrowserFrame = ({ src, alt, url }) => (
  <div className="frame">
    <div className="frame-bar">
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
      <span className="frame-url">{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
    </div>
    <img src={src} alt={alt} />
  </div>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);

  // unknown address, e.g. /projects/abc: go back to the list
  if (index === -1) return <Navigate to="/services" replace />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    // key makes the page re-animate when you go to the next project
    <div className="page detail" key={project.slug}>
      <Link to="/services" className="back a-left">
        <BiArrowBack /> Back to projects
      </Link>

      <header className="detail-head">
        <div className="a-up">
          <span className="detail-type">{project.type}</span>
          <h1>{project.title}</h1>
          <p className="detail-summary">{project.summary}</p>
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn a-up grow"
          style={{ "--d": "0.15s" }}
        >
          Visit live site <BiLinkExternal />
        </a>
      </header>

      <div className="a-zoom" style={{ "--d": "0.2s" }}>
        <BrowserFrame src={project.cover} alt={`${project.title} home page`} url={project.link} />
      </div>

      <div className="detail-body">
        <div className="detail-main a-up" style={{ "--d": "0.3s" }}>
          <h2>Overview</h2>
          {project.overview.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <h2>Key features</h2>
          <ul className="features">
            {project.features.map((feature) => (
              <li key={feature}>
                <BiCheckCircle /> {feature}
              </li>
            ))}
          </ul>
        </div>

        <aside className="detail-side a-up" style={{ "--d": "0.4s" }}>
          <div className="side-block">
            <h3>Project type</h3>
            <p>{project.type}</p>
          </div>
          <div className="side-block">
            <h3>Built with</h3>
            <div className="chips">
              {project.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div className="side-block">
            <h3>Pages &amp; sections</h3>
            <div className="chips muted">
              {project.pages.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
          <div className="side-block">
            <h3>Live link</h3>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="side-link">
              {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")} <BiLinkExternal />
            </a>
          </div>
        </aside>
      </div>

      <h2 className="gallery-title">Screenshots</h2>
      <div className="gallery">
        {project.gallery.map((shot, i) => (
          <figure key={shot.caption} className="a-up" style={{ "--d": `${0.1 * i}s` }}>
            <BrowserFrame src={shot.src} alt={shot.caption} url={project.link} />
            <figcaption>{shot.caption}</figcaption>
          </figure>
        ))}
      </div>

      <Link to={`/projects/${next.slug}`} className="next lift">
        <img src={next.cover} alt="" />
        <div>
          <span>Next project</span>
          <h3>{next.title}</h3>
        </div>
        <BiRightArrowAlt className="next-arrow" />
      </Link>
    </div>
  );
};

export default ProjectDetail;
