import React, { useState, useEffect } from "react";
import "./index.css";


const App = () => {
// Cursor Glow Effect
React.useEffect(() => {
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  const moveGlow = (e) => {
    glow.style.transform = `translate(${e.clientX - 175}px, ${e.clientY - 175}px)`;
  };

  window.addEventListener("mousemove", moveGlow);
  return () => window.removeEventListener("mousemove", moveGlow);
}, []);
// Active Nav Highlight on Scroll
const [activeSection, setActiveSection] = useState("home");

useEffect(() => {
  const handleScroll = () => {
    const sections = ["home", "about", "projects", "skills", "contact"];

    for (let sec of sections) {
      const element = document.getElementById(sec);
      if (!element) continue;

      const rect = element.getBoundingClientRect();

      // If section is inside viewport top area
      if (rect.top <= 150 && rect.bottom >= 150) {
        setActiveSection(sec);
      }
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // ------------------ FLOATING MOUSE PARALLAX ------------------
  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;

      document.documentElement.style.setProperty("--move-x", `${x}px`);
      document.documentElement.style.setProperty("--move-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // ------------------ FORM STATES ------------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setStatus("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ------------------ TILT EFFECT ------------------
  const tiltEffect = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;

    el.style.transform = `rotateX(${y}deg) rotateY(${x}deg) scale(1.05)`;
  };

  const resetTilt = (e) => {
    e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  // ------------------ FORM SUBMIT ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("📤 Sending request to backend...");

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill all the fields.");
      console.log("⚠️ Form incomplete");
      return;
    }

    try {
      const res = await fetch("https://portfolio-backend-8ekr.onrender.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      console.log("📥 Response received:", res);

      let data = {};
      try {
        data = await res.json();
        console.log("📄 JSON parsed:", data);
      } catch {
        console.log("⚠️ Could not parse JSON");
      }

      if (res.ok && data.success) {
        console.log("✅ Message saved successfully!");
        setStatus("✅ Your message has been sent!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        console.log("❌ Backend returned error");
        setStatus("❌ Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("🔥 Network error:", err);
      setStatus("❌ Unable to send right now. Please try again later.");
    }
  };

  return (
    <div className="app">

      {/* FLOATING BACKGROUND GRADIENT BLOBS */}
      <div className="floating-bg">
        <div className="bg-blob"></div>
        <div className="bg-blob"></div>
        <div className="bg-blob"></div>
      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-logo">
          Aravind <span>M</span>
        </div>
       <nav className="nav-links">
  <a href="#home" className={activeSection === "home" ? "active" : ""}>Home</a>
  <a href="#about" className={activeSection === "about" ? "active" : ""}>About</a>
  <a href="#projects" className={activeSection === "projects" ? "active" : ""}>Projects</a>
  <a href="#skills" className={activeSection === "skills" ? "active" : ""}>Skills</a>
  <a href="#contact" className={activeSection === "contact" ? "active" : ""}>Contact</a>
</nav>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="section home-section">
        <div className="hero-glass card-3d">
          <div className="hero-left">
            <p className="tag">B.Tech IT • ( Graduate 2025 )</p>
            <h1>
              Hey, I'm <span>Aravind</span>
            </h1>
            <p className="hero-subtitle">
            A dedicated <span>Full-Stack Developer</span> who loves building robust and 
efficient backend systems with <span>Java</span>, while also crafting clean, 
responsive, and user-friendly interfaces using modern web technologies.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn primary-btn">View Projects</a>
              <a href="/2127210801013_Aravind.pdf" className="btn secondary-btn" download>
                Download My Resume
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div
              className="photo-wrapper card-3d"
              onMouseMove={tiltEffect}
              onMouseLeave={resetTilt}
            >
              <img src="/Profile 2.png" alt="Aravind" className="profile-photo" />
            </div>
          </div>
        </div>
      </section>

{/* ABOUT */}
<section id="about" className="section">
  <h2 className="section-title">About Me</h2>
  <p className="section-subtitle">
    A quick glance at my <span>education</span>, <span>experience</span>, and <span>journey</span> so far.
  </p>

  <div className="about-grid">
    
    {/* Education */}
    <div className="about-card">
      <h3>Education</h3>
      <ul>
        <li>
          <strong>B.Tech – Information Technology</strong>
          <p>Sri Venkateswara College of Engineering (SVCE)</p>
          <span className="meta">CGPA – 6.705</span>
        </li>

        <li>
          <strong>Higher Secondary School</strong>
          <p>SRV Matriculation Higher Secondary School</p>
          <span className="meta">Score – 71%</span>
        </li>

        <li>
          <strong>Senior Secondary School</strong>
          <p>Sri Vignesh Vidyalaya Senior Secondary School</p>
          <span className="meta">Score – 59.2%</span>
        </li>
      </ul>
    </div>

    {/* Experience */}
    <div className="about-card">
      <h3>Experience</h3>
      <ul>
        <li>
          <strong>Stethup.ai - WEBSITE DEVELOPMENT INTERN | 02 Apr 2024 - 31 Aug 2024</strong>
          <p>Leveraged Figma for UI/UX innovations and React for scalable front-end solutions, collaborating cross-functionally to boost StethUP's digital footprint.</p>
        </li>
        <li>
          <strong>Java Developer Intern @ Valise Technology | 14 Oct 2025 - Present</strong>
          <p>Currently Working as a backend developer at Valise Technologies on a streaming app project using Java + Springboot. Also helped my team with my Frontend React Skills to enhance the ui</p>
        </li>
      </ul>
    </div>

    {/* Who I Am */}
    <div className="about-card">
      <h3>Who I Am</h3>
      <p className="about-bio">
        I'm a passionate developer who loves building seamless user experiences and scalable systems. I enjoy working across both <span>front-end</span> and <span>back-end</span>, with a strong interest in <span>Backend Development (Java)</span> and <span>Full-Stack Engineering</span>.
I am dedicated to writing <span>clean</span>, <span>efficient</span>, and <span>maintainable code</span>, and I constantly push myself to learn new technologies that help me grow as a developer. Whether it's designing <span>intuitive interfaces</span>, or structuring <span>organized databases</span>, I take pride in creating solutions that are both <span>functional</span> and <span>user-focused</span>.

I believe in <span>continuous learning</span>, <span>teamwork</span>, and delivering work that makes a real <span>impact</span>.
      </p>
    </div>

  </div>
</section>


      {/* PROJECTS */}
<section id="projects" className="section">
  <h2 className="section-title">Projects</h2>
  <p className="section-subtitle">Some of the work I’ve built.</p>

  <div className="project-grid">
    
    {/* Care Clinic */}
    <div className="project-card">
      <h3>Care Clinic – Clinic Management System</h3>
      <p>
        MERN-based clinic system with patient records, token generation,
        and seamless doctor–receptionist workflow.
      </p>
    </div>

    {/* To-Do App */}
    <div className="project-card">
      <h3>To-Do List Website</h3>
      <p>
        Responsive task manager built with HTML, CSS, and JavaScript, featuring
        add/edit/delete functionalities in real time.
      </p>
    </div>

    {/* Simple Calculator */}
    <div className="project-card">
      <h3>Simple Calculator (Python + Tkinter)</h3>
      <p>
        A clean GUI-based Python calculator supporting basic arithmetic,
        with planned upgrades for advanced operations.
      </p>
    </div>

  </div>
</section>
      {/* SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I’m comfortable working with.
        </p>

        <div className="skills-wrapper">
          <div className="skills-column card-3d">
            <h3>Programming</h3>
            <div className="skill-chips">
              <span>Java</span>
              <span>Python</span>
              <span>C</span>
            </div>
          </div>

          <div className="skills-column card-3d">
            <h3>Frontend Development</h3>
            <div className="skill-chips">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
            </div>
          </div>

          <div className="skills-column card-3d">
            <h3>Backend Development</h3>
            <div className="skill-chips">
              <span>SQL</span>
              <span>Node.js (Beginner)</span>
              <span>MongoDB (Beginner)</span>
              <span>SpringBoot (Beginner)</span>
            </div>
          </div>

          <div className="skills-column card-3d">
            <h3>Tools & Design</h3>
            <div className="skill-chips">
              <span>VS Code</span>
              <span>Figma</span>
              <span>Canva</span>
              <span>Github</span>
              <span>UI/UX Design</span>
            </div>
          </div>
        </div>
      </section>
      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <h2 className="section-title">Contact & Queries</h2>
        <p className="section-subtitle">Send your message here 👇</p>

        <div className="contact-container card-3d">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange}/>
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea name="message" rows="4" value={formData.message} onChange={handleChange}></textarea>
            </div>

            <button type="submit" className="btn primary-btn full-width">Send Message</button>
            {status && <p className="status-text">{status}</p>}
          </form>

          <div className="contact-info">
            <h3>Let’s connect</h3>
            <ul>
              <li><strong>Email:</strong> aravind23mk@gmail.com</li>
              <li><strong>Location:</strong> Tiruchirappalli, India</li>
            </ul>
          </div>
        </div>
      </section>

<footer className="footer">
  <p>© {new Date().getFullYear()} Aravind. Built with React.</p>

  <div className="footer-social">
    <a 
      href="https://www.instagram.com/_.im_.arv_23/"
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon"
    >
      <i className="fa-brands fa-instagram"></i>
    </a>

    <a 
      href="https://github.com/Aravind23MK"
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon"
    >
      <i className="fa-brands fa-github"></i>
    </a>

    <a 
      href="https://www.linkedin.com/in/aravind-m-a63353225/"
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon"
    >
      <i className="fa-brands fa-linkedin"></i>
    </a>
  </div>
</footer>


    </div>
  );
};

export default App;
