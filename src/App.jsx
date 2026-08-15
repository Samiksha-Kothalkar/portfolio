import React, { useState } from "react";

import {
  Menu,
  X,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  Code2,
  Briefcase,
  Award,
  ExternalLink,
  ChevronRight,
  Database,
  Server,
  Palette,
  Smartphone,
  Globe,
  Send,
  CheckCircle2,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // ================= PROJECTS =================

  const projects = [
    {
      title: "Weather Application",
      category: "Final Project",
      description:
        "A responsive weather application that provides weather information through a clean and user-friendly interface.",
      features: [
        "Weather search",
        "Current weather information",
        "Location-based weather",
        "Temperature",
        "Weather conditions",
        "Responsive UI",
        "API integration",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML",
        "CSS",
        "Weather API",
      ],
      featured: true,
      icon: "☁️",
    },

    {
      title: "Hospital Management System",
      category: "Full Stack Concept",
      description:
        "A full-stack hospital platform designed to organize doctors, patients, prescriptions, laboratory information, administration and billing.",
      features: [
        "Patient registration",
        "Doctor profiles",
        "Doctor availability",
        "Medical history",
        "Digital prescription",
        "Lab test booking",
        "Admin dashboard",
        "Billing",
      ],
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MySQL",
        "MongoDB",
      ],
      icon: "🏥",
    },

    {
      title: "AI-Based E-Commerce Recommendation",
      category: "Project Concept",
      description:
        "An e-commerce platform concept that helps users discover products based on their interests, preferences and browsing behaviour.",
      features: [
        "Product browsing",
        "Product categories",
        "Search",
        "Product details",
        "Recommendation section",
        "Personalized suggestions",
        "Shopping cart",
      ],
      technologies: [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      icon: "🛍️",
    },

    {
      title: "Skill Exchange Platform",
      category: "Full Stack Concept",
      description:
        "A platform where users can connect with other people to exchange skills and learn from each other.",
      features: [
        "User profiles",
        "Skills offered",
        "Skills wanted",
        "Search skills",
        "Connect with users",
        "Skill exchange requests",
        "User dashboard",
      ],
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      icon: "🤝",
    },

    {
      title: "Student Management App",
      category: "React Project",
      description:
        "A React-based student management application created as part of my learning journey with React.",
      features: [
        "Student listing",
        "Add student",
        "Edit student",
        "Delete student",
        "Student details",
        "Search and filter",
        "React components",
        "State management",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML",
        "CSS",
      ],
      icon: "🎓",
    },

    {
      title: "To-Do Application",
      category: "JavaScript Project",
      description:
        "A simple productivity application created while learning JavaScript and DOM manipulation.",
      features: [
        "Add task",
        "Delete task",
        "Mark task complete",
        "Task management",
        "Interactive UI",
      ],
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
      ],
      icon: "✅",
    },
  ];

  // ================= SKILLS =================

  const skills = [
    {
      title: "Programming",
      icon: <Code2 size={24} />,
      items: [
        "C",
        "C++",
        "Java",
        "JavaScript",
      ],
    },

    {
      title: "Frontend",
      icon: <Globe size={24} />,
      items: [
        "HTML5",
        "CSS3",
        "Bootstrap",
        "JavaScript",
        "React.js",
      ],
    },

    {
      title: "Backend",
      icon: <Server size={24} />,
      items: [
        "Node.js",
        "Express.js",
        "PHP Fundamentals",
      ],
    },

    {
      title: "Databases",
      icon: <Database size={24} />,
      items: [
        "MySQL",
        "MongoDB",
      ],
    },

    {
      title: "Tools",
      icon: <Palette size={24} />,
      items: [
        "Git",
        "GitHub",
        "VS Code",
        "Figma",
      ],
    },

    {
      title: "Other",
      icon: <Smartphone size={24} />,
      items: [
        "DOM",
        "REST APIs",
        "CRUD",
        "Responsive Design",
      ],
    },
  ];

  // ================= FRONTEND PROJECTS =================

  const practiceProjects = [
    "Responsive Card Website",
    "Blinkit-inspired UI",
    "Flipkart-inspired Landing Page",
    "Reliance Digital-style Shop UI",
    "Coca-Cola Landing Page",
    "Courtyard Marriott Hinjawadi Landing Page",
    "Panda LMS UI",
    "Current Month Admission Dashboard UI",
    "Today's Follow-up Dashboard UI",
  ];

  // ================= CERTIFICATIONS =================

  const certifications = [
    {
      title: "C Programming",
      organization: "VJTech Academy",
    },

    {
      title: "C++ Programming",
      organization: "VJTech Academy",
    },

    {
      title: "Java",
      organization: "VJTech Academy",
    },

    {
      title: "HTML",
      organization: "VJTech Academy",
    },
  ];

  // ================= JOURNEY =================

  const journey = [
    "HTML & CSS",
    "Bootstrap",
    "JavaScript",
    "DOM & ES6",
    "Git & GitHub",
    "React.js",
    "React Hooks & Router",
    "API Integration",
    "Backend Development",
    "MySQL & MongoDB",
    "Full Stack Projects",
    "Deployment & Portfolio",
  ];

  // ================= NAVIGATION =================

  const scrollToSection = (id) => {
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="portfolio">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="navbar">

        <div className="nav-container">

          <div
            className="logo"
            onClick={() => scrollToSection("home")}
          >
            Samiksha<span>.</span>
          </div>

          <nav
            className={
              menuOpen
                ? "nav-menu active"
                : "nav-menu"
            }
          >

            <button
              onClick={() =>
                scrollToSection("home")
              }
            >
              Home
            </button>

            <button
              onClick={() =>
                scrollToSection("about")
              }
            >
              About
            </button>

            <button
              onClick={() =>
                scrollToSection("education")
              }
            >
              Education
            </button>

            <button
              onClick={() =>
                scrollToSection("skills")
              }
            >
              Skills
            </button>

            <button
              onClick={() =>
                scrollToSection("experience")
              }
            >
              Experience
            </button>

            <button
              onClick={() =>
                scrollToSection("projects")
              }
            >
              Projects
            </button>

            <button
              onClick={() =>
                scrollToSection("certifications")
              }
            >
              Certifications
            </button>

            <button
              onClick={() =>
                scrollToSection("contact")
              }
            >
              Contact
            </button>

          </nav>

          <button
            className="menu-btn"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

        </div>

      </header>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        id="home"
        className="hero section"
      >

        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              <span></span>
              Available for learning & opportunities
            </div>

            <p className="hero-small-title">
              HELLO, I'M
            </p>

            <h1>
              Samiksha
              <span> Kothalkar</span>
            </h1>

            <h2>
              Aspiring Full Stack Developer
            </h2>

            <p className="hero-description">
              I’m a passionate Computer Science student
              who enjoys building modern, responsive and
              user-friendly web applications. I’m
              continuously improving my skills in frontend
              and backend development while working on
              real-world projects.
            </p>

            <div className="hero-buttons">

              <button
                className="primary-btn"
                onClick={() =>
                  scrollToSection("projects")
                }
              >
                View My Projects
                <ArrowRight size={18} />
              </button>

              <button
                className="secondary-btn"
                onClick={() =>
                  scrollToSection("contact")
                }
              >
                Contact Me
              </button>

              <a
                href="/resume.pdf"
                className="resume-btn"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={18} />
                Resume
              </a>

            </div>

            <div className="hero-socials">

              <a
                href="https://github.com/Samiksha-Kothalkar"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="www.linkedin.com/in/samiksha-kothalkar-4bb032354"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={21} />
              </a>

              <a
                href="mailto:samikshakothalkar20@gmail.com"
                aria-label="Email"
              >
                <Mail size={21} />
              </a>

            </div>

          </div>


          {/* HERO VISUAL */}

          <div className="hero-visual">

            <div className="hero-glow"></div>

            <div className="code-window">

              <div className="window-header">

                <span></span>
                <span></span>
                <span></span>

              </div>

              <div className="code-content">

                <p>
                  <span className="purple">
                    const
                  </span>{" "}
                  developer = {"{"}
                </p>

                <p className="indent">
                  name:{" "}
                  <span className="green">
                    "Samiksha"
                  </span>,
                </p>

                <p className="indent">
                  role:{" "}
                  <span className="green">
                    "Full Stack Developer"
                  </span>,
                </p>

                <p className="indent">
                  passion:{" "}
                  <span className="green">
                    "Building Web Apps"
                  </span>,
                </p>

                <p className="indent">
                  learning:{" "}
                  <span className="green">
                    "MERN Stack"
                  </span>
                </p>

                <p>
                  {"};"}
                </p>

                <p className="code-cursor">
                  _
                </p>

              </div>

            </div>

            <div className="floating-card card-one">
              <Code2 size={20} />
              <span>React.js</span>
            </div>

            <div className="floating-card card-two">
              <Database size={20} />
              <span>MongoDB</span>
            </div>

            <div className="floating-card card-three">
              <Globe size={20} />
              <span>Full Stack</span>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section
        id="about"
        className="section about-section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              GET TO KNOW ME
            </p>

            <h2>
              About <span>Me</span>
            </h2>

          </div>

          <div className="about-grid">

            <div className="about-text">

              <p>
                I am a Diploma in Computer Science
                student at Marathwada Institute of
                Technology Polytechnic,
                Chhatrapati Sambhajinagar.
              </p>

              <p>
                I am interested in Full Stack Development
                and enjoy learning how frontend interfaces,
                backend systems, APIs and databases work
                together.
              </p>

              <p>
                My learning journey includes HTML, CSS,
                JavaScript, React.js, Node.js,
                Express.js, MySQL and MongoDB.
              </p>

              <p>
                I enjoy converting ideas into functional
                web applications and improving my skills
                through practical projects.
              </p>

            </div>


            {/* QUICK FACTS */}

            <div className="quick-facts">

              <h3>
                Quick Facts
              </h3>

              <div className="fact">

                <GraduationCap />

                <div>

                  <small>
                    Education
                  </small>

                  <strong>
                    Diploma in Computer Science
                  </strong>

                </div>

              </div>


              <div className="fact">

                <Code2 />

                <div>

                  <small>
                    Role
                  </small>

                  <strong>
                    Aspiring Full Stack Developer
                  </strong>

                </div>

              </div>


              <div className="fact">

                <Briefcase />

                <div>

                  <small>
                    Experience
                  </small>

                  <strong>
                    3-Month Full Stack Internship
                  </strong>

                </div>

              </div>


              <div className="fact">

                <Award />

                <div>

                  <small>
                    SSC
                  </small>

                  <strong>
                    91.80%
                  </strong>

                </div>

              </div>


              <div className="fact">

                <Database />

                <div>

                  <small>
                    Currently Learning
                  </small>

                  <strong>
                    MERN Stack
                  </strong>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          EDUCATION
      ===================================================== */}

      <section
        id="education"
        className="section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              MY ACADEMIC BACKGROUND
            </p>

            <h2>
              Education <span>Journey</span>
            </h2>

          </div>


          <div className="timeline">

            <div className="timeline-item">

              <div className="timeline-dot">
                <GraduationCap size={20} />
              </div>

              <div className="timeline-card">

                <span className="timeline-date">
                  CURRENT
                </span>

                <h3>
                  Diploma in Computer Science
                </h3>

                <h4>
                  Marathwada Institute of
                  Technology Polytechnic
                </h4>

                <p>
                  Building a strong foundation in
                  programming, databases, computer
                  science fundamentals and full stack
                  web development.
                </p>

                <div className="tag-list">

                  <span>
                    Computer Science
                  </span>

                  <span>
                    Web Development
                  </span>

                  <span>
                    Databases
                  </span>

                  <span>
                    Programming
                  </span>

                </div>

              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-dot">
                <Award size={20} />
              </div>

              <div className="timeline-card">

                <span className="timeline-date">
                  SSC
                </span>

                <h3>
                  Secondary School Certificate
                </h3>

                <h4>
                  Academic Achievement
                </h4>

                <p>
                  Successfully completed SSC with
                  a strong academic performance.
                </p>

                <div className="percentage">
                  91.80%
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          SKILLS
      ===================================================== */}

      <section
        id="skills"
        className="section skills-section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              WHAT I WORK WITH
            </p>

            <h2>
              Technical <span>Skills</span>
            </h2>

            <p className="heading-description">
              Technologies and tools I am learning and
              using throughout my development journey.
            </p>

          </div>


          <div className="skills-grid">

            {skills.map((skill, index) => (

              <div
                className="skill-card"
                key={index}
              >

                <div className="skill-icon">
                  {skill.icon}
                </div>

                <h3>
                  {skill.title}
                </h3>

                <div className="skill-tags">

                  {skill.items.map((item) => (

                    <span key={item}>
                      {item}
                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          EXPERIENCE
      ===================================================== */}

      <section
        id="experience"
        className="section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              MY PRACTICAL EXPERIENCE
            </p>

            <h2>
              Internship <span>Experience</span>
            </h2>

          </div>


          <div className="experience-card">

            <div className="experience-header">

              <div>

                <span className="experience-label">
                  3 MONTHS
                </span>

                <h3>
                  Full Stack Development
                  Internship
                </h3>

                <p>
                  Practical learning and project
                  development
                </p>

              </div>

              <div className="experience-icon">
                <Briefcase size={30} />
              </div>

            </div>


            <div className="experience-content">

              <div className="experience-column">

                <h4>
                  Frontend
                </h4>

                <ul>

                  <li>HTML</li>
                  <li>CSS</li>
                  <li>Bootstrap</li>
                  <li>JavaScript</li>
                  <li>DOM Manipulation</li>
                  <li>Responsive Design</li>
                  <li>React.js</li>
                  <li>Components & JSX</li>
                  <li>Props & State</li>
                  <li>Hooks</li>
                  <li>React Router</li>
                  <li>API Integration</li>

                </ul>

              </div>


              <div className="experience-column">

                <h4>
                  Backend
                </h4>

                <ul>

                  <li>
                    PHP Fundamentals
                  </li>

                  <li>
                    MySQL
                  </li>

                  <li>
                    CRUD Operations
                  </li>

                  <li>
                    Backend Concepts
                  </li>

                  <li>
                    Authentication Concepts
                  </li>

                  <li>
                    Security Concepts
                  </li>

                </ul>

              </div>


              <div className="experience-column">

                <h4>
                  Development Tools
                </h4>

                <ul>

                  <li>Git</li>
                  <li>GitHub</li>
                  <li>VS Code</li>

                </ul>

              </div>


              <div className="experience-column">

                <h4>
                  Practical Work
                </h4>

                <ul>

                  <li>
                    To-Do Application
                  </li>

                  <li>
                    Student Management App
                  </li>

                  <li>
                    UI Implementation
                  </li>

                  <li>
                    Database Integration
                  </li>

                  <li>
                    API Integration
                  </li>

                  <li>
                    Testing & Bug Fixing
                  </li>

                  <li>
                    Deployment Concepts
                  </li>

                  <li>
                    Portfolio Preparation
                  </li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PROJECTS
      ===================================================== */}

      <section
        id="projects"
        className="section projects-section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              WHAT I'VE BUILT
            </p>

            <h2>
              Featured <span>Projects</span>
            </h2>

            <p className="heading-description">
              A collection of projects and concepts from
              my development and learning journey.
            </p>

          </div>


          <div className="projects-grid">

            {projects.map(
              (project, index) => (

                <article
                  className={
                    project.featured
                      ? "project-card featured-project"
                      : "project-card"
                  }
                  key={index}
                >

                  <div className="project-image">

                    <div className="project-icon">
                      {project.icon}
                    </div>

                    {project.featured && (

                      <span className="featured-badge">
                        ⭐ Featured Project
                      </span>

                    )}

                  </div>


                  <div className="project-content">

                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>
                      {project.title}
                    </h3>

                    <p>
                      {project.description}
                    </p>


                    <h4>
                      Key Features
                    </h4>

                    <div className="feature-list">

                      {project.features
                        .slice(0, 6)
                        .map((feature) => (

                          <span key={feature}>

                            <CheckCircle2
                              size={14}
                            />

                            {feature}

                          </span>

                        ))}

                    </div>


                    <div className="project-tech">

                      {project.technologies.map(
                        (technology) => (

                          <span key={technology}>
                            {technology}
                          </span>

                        )
                      )}

                    </div>


                    <div className="project-buttons">

                      <button
                        className="project-link disabled-link"
                        title="GitHub link will be added later"
                      >

                        <FaGithub size={17} />

                        GitHub

                      </button>


                      <button
                        className="project-link disabled-link"
                        title="Live demo will be added later"
                      >

                        <ExternalLink
                          size={17}
                        />

                        Live Demo

                      </button>

                    </div>

                  </div>

                </article>

              )
            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          FRONTEND PRACTICE
      ===================================================== */}

      <section className="section practice-section">

        <div className="container">

          <div className="section-heading">

            <p>
              UI DEVELOPMENT PRACTICE
            </p>

            <h2>
              Frontend <span>Practice Projects</span>
            </h2>

            <p className="heading-description">
              Small UI and frontend projects created
              while learning web development and
              responsive design.
            </p>

          </div>


          <div className="practice-grid">

            {practiceProjects.map(
              (project, index) => (

                <div
                  className="practice-card"
                  key={index}
                >

                  <span className="practice-number">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <div>

                    <h3>
                      {project}
                    </h3>

                    <p>
                      Frontend / UI Practice
                    </p>

                  </div>

                  <ChevronRight size={20} />

                </div>

              )
            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          CERTIFICATIONS
      ===================================================== */}

      <section
        id="certifications"
        className="section certifications-section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              MY ACHIEVEMENTS
            </p>

            <h2>
              Certifications <span>& Training</span>
            </h2>

          </div>


          <div className="certification-grid">

            {certifications.map(
              (certificate, index) => (

                <div
                  className="certificate-card"
                  key={index}
                >

                  <div className="certificate-icon">
                    <Award size={26} />
                  </div>

                  <div>

                    <span>
                      Certificate
                    </span>

                    <h3>
                      {certificate.title}
                    </h3>

                    <p>
                      {certificate.organization}
                    </p>

                  </div>

                  <button
                    className="certificate-btn"
                    title="Certificate link will be added later"
                  >
                    View Certificate
                  </button>

                </div>

              )
            )}

          </div>


          <div className="learning-box">

            <div className="learning-icon">
              <Code2 size={28} />
            </div>

            <div>

              <span>
                CURRENTLY LEARNING
              </span>

              <h3>
                Full Stack Development
              </h3>

              <p>
                Currently pursuing Full Stack Development
                training with a focus on modern web
                technologies and practical project
                development.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DEVELOPMENT JOURNEY
      ===================================================== */}

      <section className="section journey-section">

        <div className="container">

          <div className="section-heading">

            <p>
              MY LEARNING PATH
            </p>

            <h2>
              My Development <span>Journey</span>
            </h2>

          </div>


          <div className="journey">

            {journey.map(
              (item, index) => (

                <div
                  className="journey-item"
                  key={index}
                >

                  <div className="journey-number">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </div>

                  <div className="journey-content">

                    <h3>
                      {item}
                    </h3>

                  </div>

                  {index !== journey.length - 1 && (

                    <div className="journey-line"></div>

                  )}

                </div>

              )
            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          GITHUB
      ===================================================== */}

      <section className="github-section">

        <div className="container">

          <div className="github-box">

            <div className="github-icon">
              <FaGithub size={48} />
            </div>

            <div>

              <span>
                OPEN SOURCE & CODE
              </span>

              <h2>
                Let's build something together.
              </h2>

              <p>
                Explore my projects, learning experiments
                and development journey on GitHub.
              </p>

            </div>

            <a
              href="https://github.com/Samiksha-Kothalkar"
              target="_blank"
              rel="noreferrer"
              className="github-button"
            >

              Visit GitHub

              <ArrowRight size={18} />

            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        id="contact"
        className="section contact-section"
      >

        <div className="container">

          <div className="section-heading">

            <p>
              LET'S CONNECT
            </p>

            <h2>
              Contact <span>Me</span>
            </h2>

            <p className="heading-description">
              I'm always open to learning,
              collaboration and new opportunities.
            </p>

          </div>


          <div className="contact-grid">

            {/* CONTACT INFORMATION */}

            <div className="contact-info">

              <h3>
                Let's talk about your next idea.
              </h3>

              <p>
                Whether you want to discuss a project,
                internship opportunity, collaboration
                or simply connect, feel free to reach out.
              </p>


              <div className="contact-details">

                <a
                  href="mailto:samikshakothalkar20@gmail.com"
                >

                  <div className="contact-icon">
                    <Mail size={20} />
                  </div>

                  <div>

                    <small>
                      Email
                    </small>

                    <span>
                      samikshakothalkar20@gmail.com
                    </span>

                  </div>

                </a>


                <a
                  href="https://github.com/Samiksha-Kothalkar"
                  target="_blank"
                  rel="noreferrer"
                >

                  <div className="contact-icon">
                    <FaGithub size={20} />
                  </div>

                  <div>

                    <small>
                      GitHub
                    </small>

                    <span>
                      Samiksha-Kothalkar
                    </span>

                  </div>

                </a>


                <a
                  href="www.linkedin.com/in/samiksha-kothalkar-4bb032354"
                  target="_blank"
                  rel="noreferrer"
                >

                  <div className="contact-icon">
                    <FaLinkedin size={20} />
                  </div>

                  <div>

                    <small>
                      LinkedIn
                    </small>

                    <span>
                      www.linkedin.com/in/samiksha-kothalkar-4bb032354
                    </span>

                  </div>

                </a>


                <div className="contact-location">

                  <div className="contact-icon">
                    <MapPin size={20} />
                  </div>

                  <div>

                    <small>
                      Location
                    </small>

                    <span>
                      Chhatrapati Sambhajinagar,
                      Maharashtra, India
                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* CONTACT FORM */}

            <form
              className="contact-form"
              onSubmit={(e) =>
                e.preventDefault()
              }
            >

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your name"
                  />

                </div>


                <div className="form-group">

                  <label>
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="your@email.com"
                  />

                </div>

              </div>


              <div className="form-group">

                <label>
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Project discussion"
                />

              </div>


              <div className="form-group">

                <label>
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                ></textarea>

              </div>


              <button
                type="submit"
                className="send-btn"
              >

                Send Message

                <Send size={18} />

              </button>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="container">

          <div className="footer-content">

            <div>

              <div className="footer-logo">
                Samiksha<span>.</span>
              </div>

              <p>
                Aspiring Full Stack Developer
              </p>

            </div>


            <div className="footer-socials">

              <a
                href="https://github.com/Samiksha-Kothalkar"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>


              <a
                href="www.linkedin.com/in/samiksha-kothalkar-4bb032354"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>


              <a
                href="mailto:samikshakothalkar20@gmail.com"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>

            </div>

          </div>


          <div className="footer-bottom">

            <p>
              Designed & built with React by
              Samiksha Kothalkar.
            </p>

            <p>
              © {new Date().getFullYear()}
              {" "}
              Samiksha Kothalkar
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;