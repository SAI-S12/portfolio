import React from 'react'
import "./Contact.css"
import { MdEmail } from 'react-icons/md'
import { BiPhone } from 'react-icons/bi'
import { CiLocationOn } from 'react-icons/ci'
import { LiaLinkedin } from 'react-icons/lia'
import { DiGithub } from 'react-icons/di'
import resume from "../../assets/sairesume12.pdf"

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "bc9117d7-4dd1-4ed0-ab12-5833e351dc31");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
      event.target.reset()
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="page contact">
      <div className="c2">
        <div className="c3 a-left">
           <h2 className="page-title"> Contact me</h2>
           <p><MdEmail/>sssainath12@gmail.com</p>
           <p><BiPhone/>+91 9573563580</p>
           <p><CiLocationOn/>Panjagutta,hyderabad </p>
           <p><LiaLinkedin/>LinkedIN</p>
           <p><DiGithub/>GitHub</p>
           <button className="btn grow"><a href={resume} download="resume">Download cv</a></button>
        </div>
        <div className="c4 a-right" style={{"--d":"0.15s"}}>
        <form action="" onSubmit={onSubmit}>
        <div className="c6">
           <div className="cc"><h2>Get in Touch</h2></div>
          <input type="text" name="name" placeholder='Your name' className='a-up' style={{"--d":"0.3s"}}/>
          <input type="text" name="email" placeholder='Your Email' className='a-up' style={{"--d":"0.4s"}} />
          <textarea name="message" id="" placeholder='your message' className='a-up' style={{"--d":"0.5s"}}></textarea>
          <button className="btn a-up grow" style={{"--d":"0.6s"}} type='submit'> submit</button>
          <div className='c12'><p className='c13'>{result}</p></div>
         </div>
        </form>
        </div>
      </div>

    </div>
  )
}

export default Contact