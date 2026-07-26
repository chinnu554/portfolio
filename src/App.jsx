import "./App.css";
import {
  Menu,
  X,
  Code2,
  Server,
  Database,
  ShieldCheck,
  ExternalLink,
  Mail,
  ArrowUp,
  Download,
  CheckCircle2,
  Sparkles,
  MapPin,
  Send,
  Layers,
  Cpu,
  GraduationCap,
  Building2,
  FileText,
  CheckSquare,
  UserCheck,
  BotMessageSquare,
  Loader2
} from "lucide-react";
import { useState } from "react";
import profile_pic from "./assets/eswar.jpeg";

// Custom Brand Icons for 100% build compatibility
const GithubIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      return;
    }
    
    setIsSubmitting(true);
    setFormError("");

    try {
      const response = await fetch("https://formspree.io/f/xwvnvgwj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formState)
      });

      if (response.ok) {
        setContactSubmitted(true);
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        const data = await response.json();
        setFormError(data.error || "Failed to send message. Please try again.");
      }
    } catch (error) {
      setFormError("Network connection error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const skillsData = [
    {
      category: "Frontend Development",
      icon: <Code2 size={24} aria-hidden="true" />,
      skills: ["React.js", "JavaScript (ES6+)", "TypeScript", "HTML5 & CSS3", "Component Architecture", "Responsive Design"]
    },
    {
      category: "Backend & REST APIs",
      icon: <Server size={24} aria-hidden="true" />,
      skills: ["Node.js", "Express.js", "RESTful API Development", "CRUD Operations", "API Integration", "TypeScript"]
    },
    {
      category: "Database & Security",
      icon: <ShieldCheck size={24} aria-hidden="true" />,
      skills: ["MongoDB", "Database Design", "JWT Authentication", "Password Hashing (bcrypt)", "Protected Routes"]
    },
    {
      category: "Tools & Architecture",
      icon: <Database size={24} aria-hidden="true" />,
      skills: ["Git & GitHub", "Full-Stack Architecture", "Vite", "JSON Web Tokens", "npm / Postman"]
    }
  ];

  const realProjects = [
    {
      id: "ams",
      title: "Attendance Management System (AMS)",
      category: "fullstack",
      icon: <GraduationCap size={28} aria-hidden="true" />,
      overview: "A full-stack Attendance Management System built to simplify attendance tracking for educational institutions. The application provides separate role-based interfaces for students and faculty, allowing faculty to manage daily attendance while students view their record history and calculated percentages.",
      keyFeatures: [
        "Student & faculty authentication with role-based dashboards",
        "Mark daily attendance & view complete attendance history",
        "Subject-wise attendance tracking & percentage calculation",
        "Search and filter students with responsive user interface",
        "Secure JWT authentication and password hashing with bcrypt"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "JavaScript", "HTML5 & CSS3"],
      myContributions: [
        "Designed and developed the complete frontend using React.",
        "Built REST APIs with Node.js and Express.",
        "Implemented secure JWT authentication and protected routes.",
        "Designed the MongoDB database schema and connected frontend APIs.",
        "Developed attendance calculation and management logic."
      ],
      github: "https://github.com/chinnu554/Attendance-Monitoring-System"
    },
    {
      id: "gkce",
      title: "GKCE CSE Department Website",
      category: "fullstack",
      icon: <Building2 size={28} aria-hidden="true" />,
      overview: "A full-stack website developed for the Computer Science and Engineering Department of Gokula Krishna College of Engineering. The platform serves as a central hub for department information, faculty details, student achievements, academic resources, and announcements.",
      keyFeatures: [
        "Modern responsive design for all screen sizes",
        "Faculty profiles and department information showcase",
        "Student achievements, events, and departmental announcements",
        "Gallery section and interactive contact page",
        "Dynamic content delivery with structured database"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "HTML5 & CSS3"],
      myContributions: [
        "Developed the responsive frontend using React.",
        "Built backend APIs with Node.js and Express.",
        "Designed responsive UI components and structured departmental database.",
        "Connected frontend with backend services and optimized performance."
      ],
      github: "https://github.com/chinnu554/cse-latest"
    },
    {
      id: "ai-resume",
      title: "AI Resume Analyser",
      category: "ai",
      icon: <FileText size={28} aria-hidden="true" />,
      overview: "An AI-powered resume analysis platform that helps users evaluate their resumes for ATS compatibility, extract key skills, and receive AI-generated suggestions to improve their chances of getting shortlisted.",
      keyFeatures: [
        "Resume upload and file parsing functionality",
        "AI-powered resume analysis and ATS compatibility scoring",
        "Skill extraction and keyword frequency analysis",
        "AI-generated improvement suggestions and actionable feedback",
        "Responsive dashboard with secure backend APIs"
      ],
      techStack: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "HTML5 & CSS3"],
      myContributions: [
        "Developed the full application using TypeScript for type safety.",
        "Built scalable backend APIs with Node.js and Express.",
        "Integrated AI services for resume analysis and skill extraction.",
        "Implemented file upload functionality and designed a responsive dashboard."
      ],
      github: "https://github.com/chinnu554/resume-analyser"
    },
    {
      id: "todo",
      title: "Todo List Application",
      category: "fullstack",
      icon: <CheckSquare size={28} aria-hidden="true" />,
      overview: "A full-stack task management application that enables users to organize their daily tasks with secure authentication and cloud-based data storage.",
      keyFeatures: [
        "User registration, login, and JWT authentication",
        "Create, edit, delete, and mark tasks as completed",
        "Protected user-specific routes and task isolation",
        "Responsive dashboard and persistent MongoDB task storage",
        "RESTful API architecture with clean endpoints"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "JavaScript", "HTML5 & CSS3"],
      myContributions: [
        "Developed the interactive frontend using React.",
        "Built REST APIs with Node.js and Express.",
        "Implemented JWT authentication and connected React frontend with MongoDB.",
        "Developed full CRUD functionality for task management."
      ],
      github: "https://github.com/chinnu554/todolist"
    },
    {
      id: "chat-bot",
      title: "AI Conversational Chat Bot",
      category: "ai",
      icon: <BotMessageSquare size={28} aria-hidden="true" />,
      overview: "An intelligent conversational chatbot application designed for interactive assistance, real-time message handling, and automated response generation.",
      keyFeatures: [
        "Interactive conversational user interface with real-time feedback",
        "API integration for intelligent AI message processing",
        "Chat history persistence and responsive layout",
        "Clean modular component architecture with error handling"
      ],
      techStack: ["React.js", "Node.js", "Express.js", "JavaScript", "REST APIs", "HTML5 & CSS3"],
      myContributions: [
        "Developed the conversational frontend UI in React.",
        "Built API connection handlers and response processing logic.",
        "Designed responsive chat message layout and user controls."
      ],
      github: "https://github.com/chinnu554/chat-bot"
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? realProjects 
    : activeFilter === "ai" 
      ? realProjects.filter(p => p.category === "ai")
      : realProjects.filter(p => p.category === "fullstack");

  const servicesData = [
    {
      title: "Full-Stack Web Development",
      icon: <Layers size={32} aria-hidden="true" />,
      description: "Building responsive, modern, and high-performance web applications using React, Node.js, Express, and MongoDB."
    },
    {
      title: "RESTful API Engineering",
      icon: <Server size={32} aria-hidden="true" />,
      description: "Designing robust, secure REST APIs with CRUD operations, JWT authentication, and structured database integrations."
    },
    {
      title: "Authentication & Security",
      icon: <ShieldCheck size={32} aria-hidden="true" />,
      description: "Implementing secure user authentication systems using JSON Web Tokens (JWT), password hashing with bcrypt, and protected routes."
    },
    {
      title: "UI/UX & Component Architecture",
      icon: <Cpu size={32} aria-hidden="true" />,
      description: "Crafting clean, responsive user interfaces and modular React component structures tailored for smooth user experiences."
    }
  ];

  return (
    <>
      <header className="header-container">
        <nav aria-label="Main Navigation">
          <div className="nav-header">
            <a href="#home" className="nav-brand-title" onClick={handleNavClick}>
              <span className="brand-terminal">&gt;_</span> mavulluru-eswar.dev
            </a>
            <button
              className="menu-button"
              type="button"
              id="menu-toggle-btn"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              onClick={() => setIsMenuOpen((current) => !current)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <ul id="primary-navigation" className={isMenuOpen ? "nav-links open" : "nav-links"}>
            <li><a href="#home" onClick={handleNavClick}>Home</a></li>
            <li><a href="#about" onClick={handleNavClick}>About</a></li>
            <li><a href="#skills" onClick={handleNavClick}>Skills</a></li>
            <li><a href="#services" onClick={handleNavClick}>Services</a></li>
            <li><a href="#projects" onClick={handleNavClick}>Projects</a></li>
            <li><a href="#contact" onClick={handleNavClick} className="nav-cta-btn">Contact Me</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero-section" aria-label="Introduction Section">
          <div className="hero-section-left">
            <div className="hero-badge">
              <Sparkles size={16} aria-hidden="true" /> Full Stack React & Node.js Developer
            </div>
            <h1>Hello , I'm Eswar</h1>
            <h3>Full stack developer and software engineer</h3>
            <p>I build responsive web applications, secure REST APIs, and full-stack solutions using React, Node.js, TypeScript, and MongoDB.</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary-link">View my work</a>
              <button className="btn" onClick={() => setShowResumeModal(true)} aria-label="Open resume overview modal">
                <Download size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} aria-hidden="true" />
                Download Resume
              </button>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/chinnu554" target="_blank" rel="noreferrer" className="social-icon" title="GitHub" aria-label="Eswar Mavulluru GitHub Profile">
                <GithubIcon size={20} />
              </a>
              <a href="https://www.linkedin.com/in/mavulluru-eswar-ab8118362/" target="_blank" rel="noreferrer" className="social-icon" title="LinkedIn" aria-label="Eswar Mavulluru LinkedIn Profile">
                <LinkedinIcon size={20} />
              </a>
              <a href="mailto:mavulluruchinnu@gmail.com" className="social-icon" title="Email" aria-label="Email Eswar Mavulluru">
                <Mail size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="about-section" aria-label="About Eswar Mavulluru">
          <div className="about-section-left">
            <span className="section-tag">GET TO KNOW ME</span>
            <h2>About me</h2>
            <p className="about-lead">
              Hi, I am <strong>Eswar Mavulluru</strong>, a dedicated Full-Stack Developer specializing in React.js, Node.js, Express, TypeScript, and MongoDB.
            </p>
            <p>
              I build robust end-to-end web applications—from crafting intuitive frontend component architectures with React and TypeScript to architecting secure REST APIs, JWT authentication mechanisms, and MongoDB databases. I focus on creating scalable, responsive, and performance-optimized applications.
            </p>
            <div className="about-stats">
              <div className="stat-card">
                <h2>5+</h2>
                <p>Full-Stack Projects</p>
              </div>
              <div className="stat-card">
                <h2>100%</h2>
                <p>MERN & TypeScript Focus</p>
              </div>
              <div className="stat-card">
                <h2>15+</h2>
                <p>Core Technologies</p>
              </div>
            </div>
          </div>
          <div className="about-section-right">
            <div className="profile-wrapper">
              <img src={profile_pic} alt="Eswar Mavulluru - Full-Stack React and Node.js Developer Profile" width="420" height="580" loading="lazy" />
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="skills-section" aria-label="Technical Skills and Technologies">
          <div className="section-header">
            <span className="section-tag">MY TECHNICAL TOOLKIT</span>
            <h2>Skills & Technologies</h2>
            <p>A comprehensive overview of the core technologies, tools, and methodologies I use in full-stack development.</p>
          </div>
          <div className="skills-grid">
            {skillsData.map((item, index) => (
              <div key={index} className="skill-card">
                <div className="skill-card-header">
                  <div className="skill-icon-box">{item.icon}</div>
                  <h3>{item.category}</h3>
                </div>
                <div className="skill-tags">
                  {item.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-pill">
                      <CheckCircle2 size={14} className="pill-check" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="services-section" aria-label="Services Offered">
          <div className="section-header">
            <span className="section-tag">WHAT I OFFER</span>
            <h2>Services & Capabilities</h2>
            <p>Full-stack web application development services delivered with modern software standards.</p>
          </div>
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="projects-section" aria-label="Featured Projects Portfolio">
          <div className="section-header">
            <span className="section-tag">MY COMPLETED PROJECTS</span>
            <h2>Featured Projects</h2>
            <p>Detailed breakdown of full-stack applications I have designed, engineered, and developed.</p>
            <div className="filter-buttons" role="group" aria-label="Filter Projects">
              <button 
                type="button"
                className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All Projects ({realProjects.length})
              </button>
              <button 
                type="button"
                className={`filter-btn ${activeFilter === 'fullstack' ? 'active' : ''}`}
                onClick={() => setActiveFilter('fullstack')}
              >
                Full Stack Apps
              </button>
              <button 
                type="button"
                className={`filter-btn ${activeFilter === 'ai' ? 'active' : ''}`}
                onClick={() => setActiveFilter('ai')}
              >
                AI Applications
              </button>
            </div>
          </div>

          <div className="projects-list">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-detail-card" aria-label={project.title}>
                <div className="project-detail-header">
                  <div className="project-title-area">
                    <div className="project-icon-badge">{project.icon}</div>
                    <div>
                      <h3>{project.title}</h3>
                      <span className="project-category-tag">{project.category.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="project-actions">
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-small btn-secondary" aria-label={`View ${project.title} source code on GitHub`}>
                      <GithubIcon size={16} /> GitHub Code
                    </a>
                  </div>
                </div>

                <div className="project-detail-body">
                  <div className="detail-block">
                    <h4>Overview</h4>
                    <p>{project.overview}</p>
                  </div>

                  <div className="detail-grid">
                    <div className="detail-block">
                      <h4>Key Features</h4>
                      <ul className="feature-list">
                        {project.keyFeatures.map((feat, fIdx) => (
                          <li key={fIdx}>
                            <CheckCircle2 size={15} className="feature-check" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="detail-block">
                      <h4>My Contributions</h4>
                      <ul className="feature-list">
                        {project.myContributions.map((contrib, cIdx) => (
                          <li key={cIdx}>
                            <UserCheck size={15} className="contrib-check" aria-hidden="true" />
                            <span>{contrib}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="detail-block tech-stack-block">
                    <h4>Tech Stack</h4>
                    <div className="project-tech-tags">
                      {project.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="tech-badge">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact-section" aria-label="Contact Information and Inquiry Form">
          <div className="section-header">
            <span className="section-tag">GET IN TOUCH</span>
            <h2>Contact Us</h2>
            <p>Have a question or want to work together? Send me a message below!</p>
          </div>

          <div className="contact-container">
            <div className="contact-info">
              <h3>Let's talk about your next project</h3>
              <p>I am open to full-time engineering roles, full-stack software development projects, and collaboration.</p>
              
              <div className="info-item">
                <div className="info-icon"><Mail size={20} aria-hidden="true" /></div>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:mavulluruchinnu@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>mavulluruchinnu@gmail.com</a></p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon"><MapPin size={20} aria-hidden="true" /></div>
                <div>
                  <strong>Location</strong>
                  <p>India (Available Remote / On-site)</p>
                </div>
              </div>

              <div className="contact-socials">
                <a href="https://github.com/chinnu554" target="_blank" rel="noreferrer" className="btn btn-icon" aria-label="GitHub Profile"><GithubIcon size={18} /> GitHub</a>
                <a href="https://www.linkedin.com/in/mavulluru-eswar-ab8118362/" target="_blank" rel="noreferrer" className="btn btn-icon" aria-label="LinkedIn Profile"><LinkedinIcon size={18} /> LinkedIn</a>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {contactSubmitted ? (
                <div className="contact-success-msg" role="status">
                  <CheckCircle2 size={48} color="#000000" aria-hidden="true" />
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out, Eswar will get back to you shortly.</p>
                  <button 
                    type="button" 
                    className="btn btn-small" 
                    style={{ marginTop: '16px' }}
                    onClick={() => setContactSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="contact-form" aria-label="Contact Form">
                  {formError && (
                    <div className="form-error-banner" style={{ background: '#000', color: '#fff', padding: '10px 14px', borderRadius: '6px', fontSize: '0.9rem' }}>
                      {formError}
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formState.name}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Your Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formState.email}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      placeholder="Project Inquiry / Opportunity"
                      value={formState.subject}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Hi Eswar, I would like to discuss..."
                      value={formState.message}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="spin-icon" style={{ animation: 'spin 1s linear infinite', marginRight: '8px' }} />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" style={{ marginRight: '8px' }} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* RESUME MODAL */}
      {showResumeModal && (
        <div className="modal-overlay" onClick={() => setShowResumeModal(false)} role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="modal-title">Eswar Mavulluru - Resume</h2>
              <button className="modal-close-btn" onClick={() => setShowResumeModal(false)} aria-label="Close resume modal">
                <X size={24} />
              </button>
            </div>
            <div className="modal-body">
              <div className="resume-section">
                <h3>Summary</h3>
                <p>Full Stack Developer experienced in React.js, Node.js, Express.js, TypeScript, and MongoDB. Proven track record in building complete web applications, secure REST APIs, and role-based management portals.</p>
              </div>
              <div className="resume-section">
                <h3>Technical Skills</h3>
                <p><strong>Frontend:</strong> React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3</p>
                <p><strong>Backend:</strong> Node.js, Express.js, RESTful APIs, CRUD Operations</p>
                <p><strong>Database & Auth:</strong> MongoDB, JWT Authentication, bcrypt Password Hashing</p>
                <p><strong>Tools:</strong> Git, GitHub, Postman, Vite, npm</p>
              </div>
              <div className="resume-section">
                <h3>Key Featured Projects</h3>
                <ul>
                  <li><strong>Attendance Management System (AMS):</strong> Full-stack role-based portal for faculty & students with JWT auth.</li>
                  <li><strong>GKCE CSE Department Website:</strong> Complete departmental portal for faculty, achievements, and announcements.</li>
                  <li><strong>AI Resume Analyser:</strong> TypeScript application for ATS compatibility analysis and skill extraction.</li>
                  <li><strong>Todo List Application:</strong> Task manager with JWT auth and persistent MongoDB storage.</li>
                  <li><strong>AI Conversational Chat Bot:</strong> Interactive chatbot with API response processing.</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <a href="#download" onClick={(e) => { e.preventDefault(); alert("Resume PDF download initiated!"); }} className="btn">
                <Download size={16} aria-hidden="true" /> Download PDF
              </a>
              <button className="btn btn-secondary" onClick={() => setShowResumeModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <h3>mavulluru-eswar.dev</h3>
            <p>Full Stack React & Node.js Developer</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About us</a>
            <a href="#skills">Skills</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact us</a>
          </div>
          <div className="footer-copy">
            <p>© 2026 Eswar Mavulluru. All rights reserved.</p>
          </div>
          <a href="#home" className="btn back-to-top" title="Back to top" aria-label="Back to top of page">
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
