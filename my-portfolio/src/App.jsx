import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "Tourism Information Website",
      description:
        "A website providing useful information about tourist destinations, helping users explore different places and travel information.",
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "Web",
      link: "#",
    },
    {
      title: "FitBook",
      description:
        "A fitness trainer booking platform that allows users to explore trainers, filter them based on preferences and choose suitable fitness programs.",
      technologies: ["React", "JavaScript", "CSS"],
      category: "React",
      link: "#",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className={darkMode ? "portfolio dark" : "portfolio"}>

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          BADAM HASIKA
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀" : "☾"}
        </button>

      </nav>


      {/* HERO */}
      <section id="home" className="hero">

        <div className="hero-text">

          <p className="small-title">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>Badam Hasika</h1>

          <h2>
            Student <span>|</span> Aspiring Developer
          </h2>

          <p className="intro">
            A motivated B.Tech student with an interest in web development,
            programming and database technologies. I enjoy learning new
            technologies and building practical projects.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn primary">
              View Projects
            </a>

            <a href="/resume.pdf" download className="btn secondary">
              Download Resume
            </a>

          </div>

        </div>


        {/* PROFILE PHOTO */}
        <div className="profile-container">

          <div className="profile-photo">

            <img
              src="/profile.jpeg"
              alt="Badam Hasika"
            />

          </div>

          <p>BADAM HASIKA</p>

          <span>B.Tech Student</span>

        </div>

      </section>


      {/* ABOUT */}
      <section id="about" className="section">

        <p className="section-label">
          ABOUT ME
        </p>

        <h2 className="section-title">
          Career Objective
        </h2>

        <div className="about-box">

          <p>
            To obtain a responsible position where I can utilize my skills,
            gain practical experience, and contribute to the organization's
            success.
          </p>

        </div>

      </section>


      {/* EDUCATION */}
      <section id="education" className="section grey-section">

        <p className="section-label">
          EDUCATION
        </p>

        <h2 className="section-title">
          My Education
        </h2>

        <div className="education-list">

          <div className="education-card">
            <div className="education-year">
              2025 - 2029
            </div>

            <div>
              <h3>Bachelor Degree</h3>
              <p>KLH University</p>
            </div>
          </div>


          <div className="education-card">
            <div className="education-year">
              2023 - 2025
            </div>

            <div>
              <h3>Intermediate</h3>
              <p>Valley Oak Junior College</p>
            </div>
          </div>


          <div className="education-card">
            <div className="education-year">
              Completed
            </div>

            <div>
              <h3>School</h3>
              <p>Sri Chaitanya High School</p>
            </div>
          </div>

        </div>

      </section>


      {/* SKILLS */}
      <section id="skills" className="section">

        <p className="section-label">
          TECHNICAL SKILLS
        </p>

        <h2 className="section-title">
          Technologies I Know
        </h2>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-number">01</div>
            <h3>HTML & CSS</h3>
            <p>Web Structure and Styling</p>
          </div>

          <div className="skill-card">
            <div className="skill-number">02</div>
            <h3>Java</h3>
            <p>Basic Programming</p>
          </div>

          <div className="skill-card">
            <div className="skill-number">03</div>
            <h3>Python</h3>
            <p>Basic Programming</p>
          </div>

          <div className="skill-card">
            <div className="skill-number">04</div>
            <h3>Database</h3>
            <p>Database Fundamentals</p>
          </div>

          <div className="skill-card">
            <div className="skill-number">05</div>
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-number">06</div>
            <h3>Git & GitHub</h3>
            <p>Version Control</p>
          </div>

        </div>

      </section>


      {/* PROJECTS */}
      <section id="projects" className="section grey-section">

        <p className="section-label">
          MY WORK
        </p>

        <h2 className="section-title">
          Projects
        </h2>


        {/* PROJECT FILTER */}
        <div className="filter-buttons">

          <button
            className={filter === "All" ? "active-filter" : ""}
            onClick={() => setFilter("All")}
          >
            All
          </button>

          <button
            className={filter === "Web" ? "active-filter" : ""}
            onClick={() => setFilter("Web")}
          >
            Web
          </button>

          <button
            className={filter === "React" ? "active-filter" : ""}
            onClick={() => setFilter("React")}
          >
            React
          </button>

        </div>


        <div className="projects-grid">

          {filteredProjects.map((project, index) => (

            <div className="project-card" key={project.title}>

              <div className="project-number">
                PROJECT {String(index + 1).padStart(2, "0")}
              </div>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <div className="tags">

                {project.technologies.map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}

              </div>

              <a
                href={project.link}
                className="project-link"
              >
              
              </a>

            </div>

          ))}

        </div>

      </section>


     {/* CERTIFICATIONS */}
<section id="certifications" className="section">

  <p className="section-label">CERTIFICATIONS</p>

  <h2 className="section-title">
    My Certifications
  </h2>

  <div className="certifications-grid">

    {/* CERTIFICATION 01 */}
    <a
      href="/reactjs-certificate.png"
      target="_blank"
      rel="noopener noreferrer"
      className="certificate-card"
    >

      <div className="certificate-icon">
        ✓
      </div>

      <div>
        <h3>ReactJS for Beginners</h3>

        <p>
          Simplilearn SkillUp
        </p>

  

        <span className="certificate-view">
          View Certificate →
        </span>
      </div>

    </a>


    {/* CERTIFICATION 02 */}
    <a
      href="/freecodecamp-certificate.png"
      target="_blank"
      rel="noopener noreferrer"
      className="certificate-card"
    >

      <div className="certificate-icon">
        ✓
      </div>

      <div>
        <h3>Legacy Responsive Web Design V8</h3>

        <p>
          freeCodeCamp
        </p>

        <p>
          Developer Certification
        </p>

        <span className="certificate-view">
          View Certificate →
        </span>
      </div>

    </a>

  </div>

</section>


      {/* STRENGTHS */}
      <section className="section grey-section">

        <p className="section-label">
          MY STRENGTHS
        </p>

        <h2 className="section-title">
          What I Bring
        </h2>

        <div className="strengths-grid">

          <div className="strength-card">
            <h3>Quick Learner</h3>
            <p>
              I adapt quickly to new concepts and technologies.
            </p>
          </div>

          <div className="strength-card">
            <h3>Good Communication</h3>
            <p>
              I can communicate ideas clearly and work effectively
              with others.
            </p>
          </div>

          <div className="strength-card">
            <h3>Self-Motivated</h3>
            <p>
              I stay motivated to learn, improve and complete my goals.
            </p>
          </div>

        </div>

      </section>


      {/* PERSONAL DETAILS */}
      <section className="section">

        <p className="section-label">
          PERSONAL DETAILS
        </p>

        <h2 className="section-title">
          More About Me
        </h2>

        <div className="personal-details">

          <div>
            <strong>Name</strong>
            <span>Badam Hasika</span>
          </div>

          <div>
            <strong>Languages Known</strong>
            <span>English, Telugu, Hindi</span>
          </div>

          <div>
            <strong>Hobbies</strong>
            <span>Reading, Coding, Internet Browsing</span>
          </div>

          <div>
            <strong>Place</strong>
            <span>Nagar Kurnool</span>
          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section id="contact" className="contact-section">

        <p className="section-label">
          GET IN TOUCH
        </p>

        <h2>
          Let's Connect
        </h2>

        <p>
          Feel free to contact me for opportunities, projects or
          collaborations.
        </p>


        {/* PROFESSIONAL LINKS */}
        <div className="social-links">

<a
  href="https://github.com/Hasika683"
  target="_blank"
  rel="noopener noreferrer"
  className="github-link"
>
  GitHub →
</a>


        </div>


        {/* CONTACT FORM */}
      

         


        <div className="contact-info">

          <a href="mailto:hasika683@gmail.com">
            hasika683@gmail.com
          </a>

          <a href="tel:+917569251049">
            +91 7569251049
          </a>

          <span>
            Nagar Kurnool
          </span>

        </div>

      </section>


      {/* DECLARATION */}
      <section className="declaration">

        <p className="section-label">
          DECLARATION
        </p>

        <p>
          I hereby declare that the information given above is true
          to the best of my knowledge.
        </p>

      </section>


    </div>
  );
}

export default App;