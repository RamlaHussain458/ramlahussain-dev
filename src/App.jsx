import Nav from './components/Nav.jsx';
import Projects from './components/Projects.jsx';
import Activity from './components/Activity.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import useGitHub from './useGitHub.js';
import Skills from './components/Skills.jsx';
import Medium from './components/Medium.jsx';
import useReveal from './useReveal.js';
import { awsBuilder } from './data.js';

export default function App() {
  const { projects, activity } = useGitHub();
  useReveal();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="hero" id="home">
          <div>
            <p>Hello, I’m</p>
            <h1>Ramla <span>Hussain</span></h1>
            <p className="role">Backend and cloud developer</p>
            <p>Final-year Software Engineering student in Sri Lanka. I enjoy building reliable backends and running them in the cloud.</p>
            <div className="row">
              <a className="btn solid" href="#work">See my projects</a>
              <a className="btn" href="#contact">Contact me</a>
            </div>
          </div>
          <div className="photo">
            <img src="/ramla.jpg" width="440" height="440" alt="Portrait of Ramla Hussain, backend and cloud developer" fetchPriority="high" />
          </div>
        </section>

        <section id="do">
          <h2>What I do</h2>
          <div className="grid">
            <div className="soft"><h3>Backend</h3>REST APIs and modular services with Spring Boot and Jakarta EE.</div>
            <div className="soft"><h3>Cloud and DevOps</h3>Docker, Terraform, CI/CD pipelines and monitoring on AWS.</div>
            <div className="soft"><h3>Web and mobile</h3>Apps with React, React Native and Android.</div>
          </div>
        </section>

        <Projects projects={projects} />

        <Skills />

        <Activity {...activity} />

        <section id="writing">
          <h2>Writing</h2>
          <div className="grid">
            <article className="soft">
              <code>AWS Builder Center, 12 Sep 2026</code>
              <h3>Enforce IMDSv2 on Every EC2 Instance: Here’s Why</h3>
              <p>How IMDSv2 helps block credential theft, and how to enforce it without breaking workloads.</p>
              <a href="https://builder.aws.com/content/3JDJF5gEb0gcbgerE1eD1ZH4TDK/enforce-imdsv2-on-every-ec2-instance-heres-why" target="_blank" rel="noopener noreferrer">Read the article</a>
            </article>
            <Medium />
          </div>
          <p><a className="btn" href={awsBuilder} target="_blank" rel="noopener noreferrer">View all on AWS Builder Center</a></p>
        </section>

        <section id="education">
          <h2>Education</h2>
          <div className="line">
            <div className="soft"><h3>BSc (Hons) Software Engineering</h3>Birmingham City University, graduating 2027</div>
            <div className="soft"><h3>School</h3>Jennath International School, Weligama</div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <a className="btn top" href="#home" aria-label="Back to top">↑</a>
    </>
  );
}
