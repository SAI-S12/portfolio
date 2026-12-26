import React from 'react'
import "./Contact.css"
import { MdEmail } from 'react-icons/md'
import { BiPhone, BiSend, BiCheckCircle, BiErrorCircle, BiDownload, BiRightArrowAlt } from 'react-icons/bi'
import { CiLocationOn } from 'react-icons/ci'
import { LiaLinkedin } from 'react-icons/lia'
import { DiGithub } from 'react-icons/di'
import resume from "../../assets/sairesume12.pdf"

// the ways to reach Sai; each one with a link opens the right app (mail, phone, LinkedIn...)
const details = [
  { icon: MdEmail, label: "Email", value: "sssainath12@gmail.com", href: "mailto:sssainath12@gmail.com" },
  { icon: BiPhone, label: "Phone", value: "+91 9573563580", href: "tel:+919573563580" },
  { icon: CiLocationOn, label: "Location", value: "Panjagutta, Hyderabad" },
  { icon: LiaLinkedin, label: "LinkedIn", value: "linkedin.com/in/sai-s12", href: "https://www.linkedin.com/in/sai-s12/" },
  { icon: DiGithub, label: "GitHub", value: "github.com/SAI-S12", href: "https://github.com/SAI-S12" },
]

const Contact = () => {
  // status: "idle" | "sending" | "success" | "error"
  const [status, setStatus] = React.useState("idle");
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setResult("");
    const formData = new FormData(event.target);

    formData.append("access_key", "bc9117d7-4dd1-4ed0-ab12-5833e351dc31");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setResult("Thanks! Your message has been sent. I'll get back to you soon.");
        event.target.reset();
      } else {
        console.log("Error", data);
        setStatus("error");
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setResult("Couldn't send the message. Check your internet connection and try again.");
    }
  };

  return (
    <div className="page contact">
      <header className="contact-head a-up">
        <h2 className="page-title">Contact me</h2>
        <p>Have a project, an AI idea or a role in mind? Send me a message, or reach me directly using the details below.</p>
      </header>

      <div className="c2">
        <aside className="c3 a-left" style={{ "--d": "0.1s" }}>
          <h3>Contact details</h3>
          <ul className="c-list">
            {details.map(({ icon: Icon, label, value, href }, i) => {
              const inner = (
                <>
                  <span className="c-icon"><Icon /></span>
                  <span className="c-text">
                    <small>{label}</small>
                    <span>{value}</span>
                  </span>
                  {href && <BiRightArrowAlt className="c-arrow" aria-hidden="true" />}
                </>
              )
              return (
                <li key={label} className="a-up" style={{ "--d": `${0.2 + i * 0.07}s` }}>
                  {href ? (
                    <a
                      className="c-item"
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="c-item">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
          <a className="btn grow c-cv" href={resume} download="Sainath_Shivarathri_Resume.pdf"><BiDownload /> Download CV</a>
        </aside>

        <div className="c4 a-right" style={{ "--d": "0.15s" }}>
          <form onSubmit={onSubmit} className="c6">
            <div className="cc">
              <h3>Send a message</h3>
              <p>All fields are required.</p>
            </div>
            <div className="c-row">
              <label className="c-field">
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label className="c-field">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label className="c-field">
              <span>Message</span>
              <textarea name="message" placeholder="Tell me about your project or idea" required></textarea>
            </label>
            <button className="btn grow c-submit" type="submit" disabled={status === "sending"}>
              {status === "sending" ? <span className="c-spinner" aria-hidden="true" /> : <BiSend />}
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            {result && (
              <p className={`c-result ${status}`} role="status">
                {status === "success" ? <BiCheckCircle /> : <BiErrorCircle />}
                {result}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
