import React from 'react'
import "./Skills.css"
import photo from "../../assets/sai-about.jpg"

const Skills = () => {
  return (
    <div className="page about">
      <h2 className="page-title a-up">About me</h2>
      <div className="about-top">
      <div className="b2 a-left">
        <img src={photo} alt="Sai" />
      </div>
        <div className="b4 a-right" style={{ "--d": "0.15s" }}>
          <p>
            I&apos;m Sainath (Sai), a Full Stack Developer from Nizamabad, now working in Hyderabad. I build
            AI-integrated web applications: LLM-based response generation, Retrieval-Augmented Generation (RAG)
            with vector embeddings and similarity search, automated content classification and PDF data
            extraction. On the back end I speed up bulk processing with job queues and AWS serverless services,
            and on the front end I build interfaces for content and assessment workflows. I hold a Bachelor of
            Technology in Civil Engineering.
          </p>
        </div>
      </div>

        {/* work experience, from the resume */}
        <div className="b6 b-exp a-up" style={{ "--d": "0.25s" }}>
          <h3 className='ss'>Experience</h3>
          <div className="exp-head">
            <div>
              <h4>Full Stack Developer <span>· Onesaz</span></h4>
              <p className="exp-team">Company product engineering team</p>
            </div>
            <span className="exp-date">Aug 2025 – Present</span>
          </div>
          <ul>
            <li>Integrated AI models into the back end to generate automated responses for core product features.</li>
            <li>Built AI-driven PDF text extraction that pulls and structures text from PDF documents.</li>
            <li>Implemented RAG workflows: vector embeddings and similarity search to retrieve relevant results.</li>
            <li>Built UI for topic and subtopic generation, question classification and the test/exam creation flow.</li>
            <li>Optimized bulk data processing with BullMQ job queues and AWS Lambda for long-running tasks.</li>
            <li>Built REST APIs with AWS API Gateway, with DynamoDB and S3 for data and file storage.</li>
          </ul>
        </div>

        <div className="b5">
          <div className="b6 tags a-up lift" style={{ "--d": "0.35s" }}>
            <h3 className='ss'>Technologies</h3>
            <p>Java</p>
            <p>JavaScript</p>
            <p>React JS</p>
            <p>Node JS</p>
            <p>React Native</p>
            <p>HTML</p>
            <p>CSS</p>
            <p>AWS Lambda</p>
            <p>API Gateway</p>
            <p>Amazon S3</p>
            <p>DynamoDB</p>
            <p>MongoDB</p>
            <p>SQL</p>
            <p>GitHub</p>
            <p>Power BI</p>
            <p>MS Excel</p>
          </div>
          <div className="b6 tags a-up lift" style={{ "--d": "0.5s" }}>
            <h3 className='ss'>Skills</h3>
            <p>Gen AI development</p>
            <p>AI model integration</p>
            <p>RAG &amp; vector embeddings</p>
            <p>PDF text extraction</p>
            <p>BullMQ job queues</p>
            <p>Full stack web development</p>
            <p>Mobile app development</p>
            <p>Data analysis</p>
            <p>Communication</p>
            <p>Teamwork</p>
          </div>
          <div className="b6 timeline a-up lift" style={{ "--d": "0.65s" }}>
            <h3 className='ss'>education</h3>
            <p>Bachelor of Technology, Civil Engineering <small>Sri Indu Institute of Engineering and Technology</small> <span>2018 – 2022</span></p>
            <p>Diploma, Civil Engineering <small>Dhruva Institute of Engineering and Technology</small> <span>2015 – 2018</span></p>
            <p>Secondary School Certificate (SSC) <small>Telangana State Residential School</small> <span>2014 – 2015</span></p>
          </div>
        </div>
    </div>
  )
}

export default Skills