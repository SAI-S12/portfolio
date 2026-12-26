import { Link } from 'react-router-dom'
import "./Project.css"
import { CgCode } from 'react-icons/cg'
import { BiBrain, BiMobileAlt, BiBarChartAlt2, BiCheck, BiRightArrowAlt } from 'react-icons/bi'

// the services; change the text here and the cards update
const services = [
  {
    icon: BiBrain,
    title: "Generative AI Development",
    text: "I build AI-powered features and apps with large language models (LLMs): chatbots and assistants, content generation, and smart search over your own documents.",
    includes: ["AI chatbots and assistants", "Text and content generation", "Smart search over documents", "AI features in web and mobile apps"],
    tools: ["LLM APIs", "Prompt engineering", "Node.js", "React"],
    link: { to: "/contact", label: "Discuss an AI idea" },
  },
  {
    icon: CgCode,
    title: "Web Development",
    text: "I build websites and user interfaces, develop the back-end behind them and keep them maintained. I also create simple static websites.",
    includes: ["Websites and user interfaces", "Back-end development", "Static websites", "Maintenance and updates"],
    tools: ["React", "JavaScript", "HTML", "CSS", "Node.js"],
    link: { to: "/services", label: "See my projects" },
  },
  {
    icon: BiMobileAlt,
    title: "Mobile Development",
    text: "I build high-performance mobile apps that combine sleek design with powerful functionality, whether you're launching a new brand or growing an existing product.",
    includes: ["App design and development", "Apps for new or growing products", "Sleek, easy-to-use screens", "Built for performance"],
    tools: ["React Native", "JavaScript"],
    link: { to: "/contact", label: "Discuss an app" },
  },
  {
    icon: BiBarChartAlt2,
    title: "Data Analysis",
    text: "I turn raw data into clear insights that drive smarter decisions. From business metrics to user behaviour, analysis uncovers patterns, improves performance and supports growth.",
    includes: ["Business metrics", "User behaviour analysis", "Patterns and insights", "Data to support decisions"],
    tools: ["SQL"],
    link: { to: "/contact", label: "Discuss your data" },
  },
]

const Project = () => {
  return (
    <div className="page services">
      <h2 className="page-title a-up">Services</h2>
      <p className="services-intro a-up" style={{ "--d": "0.1s" }}>
        What I can build for you, from AI-powered features to the screens and data around them.
      </p>

      <div className="t3">
        {services.map((s, i) => (
          <div key={s.title} className="t4 a-up lift" style={{ "--d": `${0.15 * (i + 1)}s` }}>
            <span className="t4-num">0{i + 1}</span>
            <s.icon className="t8 spin-on-hover" />
            <h3>{s.title}</h3>
            <p>{s.text}</p>

            <ul className="t4-list">
              {s.includes.map((item) => (
                <li key={item}><BiCheck /> {item}</li>
              ))}
            </ul>

            <div className="t4-tools">
              {s.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>

            <Link to={s.link.to} className="t4-link">
              {s.link.label} <BiRightArrowAlt />
            </Link>
          </div>
        ))}
      </div>

      <div className="services-cta a-up" style={{ "--d": "0.6s" }}>
        <div>
          <h3>Have a project in mind?</h3>
          <p>Tell me what you need and I&apos;ll get back to you.</p>
        </div>
        <Link to="/contact" className="btn grow">
          Contact me <BiRightArrowAlt />
        </Link>
      </div>
    </div>
  )
}

export default Project
