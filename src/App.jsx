// DevSir Portfolio - Professional Edition
// Dark Editorial Aesthetic with Refined Interactions

import { useState, useEffect, useRef } from "react";
import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope } from "react-icons/fa6";
import { FaReact, FaNodeJs, FaDatabase, FaDocker, FaAws, FaGitAlt, FaCode, FaServer, FaToolbox, FaRobot, FaMobile, FaBrain } from "react-icons/fa6";

// ========================================
// Data
// ========================================

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const SKILLS = [
  {
    category: "Frontend",
    icon: FaReact,
    items: ["React.js", "Next.js", "Tailwind CSS", "TypeScript", "HTML5", "CSS3", "JavaScript", "Redux"],
  },
  {
    category: "Backend",
    icon: FaNodeJs,
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Python", "FastAPI", "JWT", "Authentication"],
  },
  {
    category: "Database",
    icon: FaDatabase,
    items: ["MongoDB", "Mongoose", "PostgreSQL", "Redis", "SQL", "NoSQL", "Prisma", "ORM"],
  },
  {
    category: "Tools & DevOps",
    icon: FaToolbox,
    items: ["Git", "GitHub", "Streamlit", "VS Code", "Postman", "Docker", "AWS", "CI/CD", "Vercel", "Netlify", "Nginx", "Linux"],
  },
  {
    category: "AI Agents",
    icon: FaRobot,
    items: ["LangChain", "OpenAI API", "RAG Systems", "Vector Databases", "LLM Integration", "Prompt Engineering", "AI Automation", "Chatbots"],
  },
  {
    category: "Mobile Apps",
    icon: FaMobile,
    items: ["React Native", "Flutter", "Expo", "Firebase", "Mobile UI/UX", "App Store Deployment", "Push Notifications", "Offline Storage"],
  },
];

const PROJECTS = [
  {
    title: "Devsir CRM System",
    desc: "Full-featured Customer Relationship Management system with lead tracking, pipeline management, and analytics dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    link: "https://crm.devsir.me",
    icon: "📊",
  },
  {
    title: "Nexir E-Commerce",
    desc: "Complete e-commerce platform with product management, cart, orders, payment integration, and admin panel.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "https://shop.devsir.me",
    icon: "🛒",
  },
  {
    title: "Essay Elevate Chatbot",
    desc: "AI-powered conversational chatbot helping students improve essay writing through real-time feedback.",
    tags: ["Python", "LLaMA 3", "Streamlit"],
    link: "https://essay.devsir.me",
    icon: "✍",
  },
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/mnasirk97", icon: FaGithub },
  { name: "LinkedIn", href: "https://linkedin.com/in/mnasirk97", icon: FaLinkedin },
  { name: "Twitter", href: "https://twitter.com/mnasirk97", icon: FaXTwitter },
  // { name: "Email", href: "mailto:dev.mnasirk@gmail.com", icon: FaEnvelope },
];

const STATS = [
  { number: "50+", label: "Projects Completed" },
  { number: "3+", label: "Years Experience" },
  { number: "30+", label: "Happy Clients" },
  { number: "99%", label: "Client Satisfaction" },
];

const TYPING_TEXTS = [
  "Full-Stack Developer",
  "MERN Stack Expert",
  "UI/UX Enthusiast",
  "Problem Solver",
];

// ========================================
// Custom Hooks
// ========================================

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function useTypingEffect(texts, speed = 80, deleteSpeed = 40, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!started) return;

    const currentText = texts[index % texts.length];

    if (!isDeleting) {
      if (displayText.length < currentText.length) {
        const timer = setTimeout(
          () => setDisplayText(currentText.slice(0, displayText.length + 1)),
          speed
        );
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setIsDeleting(true), pauseDuration);
        return () => clearTimeout(timer);
      }
    } else {
      if (displayText.length > 0) {
        const timer = setTimeout(
          () => setDisplayText(displayText.slice(0, -1)),
          deleteSpeed
        );
        return () => clearTimeout(timer);
      } else {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayText, isDeleting, index, texts, started, speed, deleteSpeed, pauseDuration]);

  return displayText;
}

function useLiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

function useScrollPosition() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrolled;
}

// ========================================
// Components
// ========================================

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`fade-in ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function Button({ children, variant = "primary", href, className = "" }) {
  const classes = `btn btn-${variant} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes}>{children}</button>;
}

function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrollPosition();

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          Dev<span>Sir</span>
        </a>

        <ul className={`nav-links ${mobileOpen ? "open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

const TECH_ORBIT = [
  { label: "React", angle: 0, color: "#61DAFB" },
  { label: "Node.js", angle: 30, color: "#8CC84B" },
  { label: "MongoDB", angle: 60, color: "#4DB33D" },
  { label: "Express", angle: 90, color: "#d4a574" },
  { label: "TypeScript", angle: 120, color: "#3178C6" },
  { label: "Next.js", angle: 150, color: "#f5f5f5" },
  { label: "Python", angle: 180, color: "#3776AB" },
  { label: "PostgreSQL", angle: 210, color: "#336791" },
  { label: "Docker", angle: 240, color: "#2496ED" },
  { label: "Tailwind", angle: 270, color: "#06B6D4" },
  { label: "AWS", angle: 300, color: "#FF9900" },
  { label: "GraphQL", angle: 330, color: "#E10098" },
];

// const TECH_ORBIT = [
//   { label: "React", angle: 0, color: "#61DAFB" },
//   { label: "Node.js", angle: 60, color: "#8CC84B" },
//   { label: "MongoDB", angle: 120, color: "#4DB33D" },
//   { label: "Express", angle: 180, color: "#d4a574" },
//   { label: "TypeScript", angle: 240, color: "#3178C6" },
//   { label: "Next.js", angle: 300, color: "#f5f5f5" },
// ];

function HeroVisual() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let frame;
    let last = 0;
    const animate = (ts) => {
      if (ts - last > 16) {
        setRotation((r) => (r + 0.25) % 360);
        last = ts;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const ORBIT_RADIUS = 130;

  return (
    <div className="hero-visual">
      {/* Decorative outer ring */}
      <div className="hero-ring hero-ring-outer"></div>
      <div className="hero-ring hero-ring-mid"></div>

      {/* Code Card */}
      <div className="hero-code-card">
        <div className="hero-code-header">
          <span className="hero-code-dot" style={{ background: "#ff5f57" }}></span>
          <span className="hero-code-dot" style={{ background: "#febc2e" }}></span>
          <span className="hero-code-dot" style={{ background: "#28c840" }}></span>
          <span className="hero-code-filename">dev.js</span>
        </div>
        <div className="hero-code-body">
          <div className="hero-code-line">
            <span className="code-kw">const</span>{" "}
            <span className="code-var">devSir</span>{" = {"}
          </div>
          <div className="hero-code-line indent">
            <span className="code-key">stack</span>:{" "}
            <span className="code-str">"Full-Stack"</span>,
            {/* <span className="code-str">"MERN"</span>, */}
          </div>
          <div className="hero-code-line indent">
            <span className="code-key">passion</span>:{" "}
            <span className="code-num">Infinity</span>,
          </div>
          <div className="hero-code-line indent">
            <span className="code-key">available</span>:{" "}
            <span className="code-bool">true</span>,
          </div>
          <div className="hero-code-line">
            {"};"}
          </div>
          <div className="hero-code-line" style={{ marginTop: "0.5rem" }}>
            <span className="code-fn">devSir</span>
            <span className="code-kw">.build(</span>
            <span className="code-str">"future"</span>
            <span className="code-kw">);</span>
          </div>
        </div>
      </div>

      {/* Orbiting tech badges */}
      <div className="hero-orbit-container">
        {TECH_ORBIT.map((tech, i) => {
          const angleDeg = (tech.angle + rotation) % 360;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = Math.cos(angleRad) * ORBIT_RADIUS;
          const y = Math.sin(angleRad) * ORBIT_RADIUS;
          return (
            <div
              key={tech.label}
              className="hero-orbit-badge"
              style={{
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                borderColor: tech.color + "55",
                color: tech.color,
              }}
            >
              {tech.label}
            </div>
          );
        })}
      </div>

      {/* Status pill */}
      <div className="hero-visual-status">
        <span className="hero-visual-status-dot"></span>
        Crafting since 2022
      </div>
    </div>
  );
}

function Hero() {
  const typedText = useTypingEffect(TYPING_TEXTS);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-layout">
          <div className="hero-content">
            <FadeIn>
              <div className="hero-label">
                <span className="hero-label-dot"></span>
                Available for work
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="hero-title">
                Building digital
                <br />
                experiences that
                <br />
                <span className="hero-title-accent">matter.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="hero-subtitle">
                I'm a passionate full-stack developer crafting robust web
                applications with the MERN stack. I transform complex problems
                into elegant, user-friendly solutions.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="hero-typed-text">
                {typedText}
                <span className="cursor-blink">|</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="hero-actions">
                <Button href="#projects" variant="primary">
                  View Projects
                </Button>
                <Button href="#contact" variant="secondary">
                  Get in Touch
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="hero-stats">
                {STATS.map((stat, i) => (
                  <div key={i} className="hero-stat">
                    <div className="hero-stat-number">{stat.number}</div>
                    <div className="hero-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {/* Visual — absolutely centered in the hero, independent of content height */}
      <div className="hero-visual-wrapper">
        <HeroVisual />
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <FadeIn>
            <div className="section-label">Expertise</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title">Skills & Technologies</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="section-subtitle">
              A comprehensive toolkit built over years of real-world projects
              and continuous learning.
            </p>
          </FadeIn>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <FadeIn key={skill.category} delay={i * 0.1}>
              <div className="skill-card">
                <div className="skill-icon"><skill.icon /></div>
                <h3 className="skill-category">{skill.category}</h3>
                <div className="skill-items">
                  {skill.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <FadeIn>
            <div className="section-label">Work</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="section-title">Featured Projects</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="section-subtitle">
              A selection of projects that showcase my problem-solving abilities
              and attention to detail.
            </p>
          </FadeIn>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.15}>
              <article className="project-card">
                <div className="project-image">
                  <span className="project-image-icon">{project.icon}</span>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Project
                    <span className="project-link-arrow">→</span>
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoGrid() {
  const time = useLiveClock();

  return (
    <section className="bento-section">
      <div className="container">
        <FadeIn>
          <div className="bento-grid">
            {/* Status Card - Full Width */}
            <div className="bento-card full-width">
              <div className="bento-status">
                <div className="bento-status-indicator"></div>
                <div>
                  <div className="bento-value">
                    Available for{" "}
                    <span className="bento-value-accent">freelance</span>
                  </div>
                  <div className="bento-subtext">
                    Open to new opportunities and collaborations
                  </div>
                </div>
                <div className="bento-location">PKT · UTC+5</div>
              </div>
            </div>

            {/* Clock Card */}
            <div className="bento-card">
              <div className="bento-label">Local Time</div>
              <div className="bento-value">{time || "--:--:--"}</div>
            </div>

            {/* Projects Card */}
            <div className="bento-card">
              <div className="bento-label">Projects</div>
              <div className="bento-value">
                50<span className="bento-value-accent">+</span>
              </div>
              <div className="bento-subtext">Completed</div>
            </div>

            {/* Experience Card */}
            <div className="bento-card">
              <div className="bento-label">Experience</div>
              <div className="bento-value">
                3<span className="bento-value-accent">+</span>
              </div>
              <div className="bento-subtext">Years</div>
            </div>

            {/* Response Time Card */}
            <div className="bento-card">
              <div className="bento-label">Response</div>
              <div className="bento-value">&lt;24h</div>
              <div className="bento-subtext">Avg. response</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-content">
          <FadeIn>
            <div className="section-label">Contact</div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="contact-title">Let's Work Together</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="contact-subtitle">
              Have a project in mind or want to collaborate? I'd love to hear
              from you.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <a href="mailto:hello@devsir.me" className="contact-email">
              hello@devsir.me
            </a>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="social-links">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={link.name}
                >
                  <link.icon />
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          © {new Date().getFullYear()} DevSir. All rights reserved.
        </p>
        {/* <p className="footer-text">
          © {new Date().getFullYear()} DevSir. Made with <span>♥</span> and
          lots of coffee.
        </p> */}
      </div>
    </footer>
  );
}

function BackgroundEffects() {
  return (
    <div className="background-effects">
      <div className="bg-gradient bg-gradient-1"></div>
      <div className="bg-gradient bg-gradient-2"></div>
      <div className="bg-grid"></div>
    </div>
  );
}

// ========================================
// Main App
// ========================================

function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener("mousemove", handleMouseMove);

    // Add cursor-active class to body
    document.body.classList.add("cursor-active");

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.body.classList.remove("cursor-active");
    };
  }, []);

  return (
    <div className="app">
      {/* Custom Cursor */}
      <div
        className="cursor-dot"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          transform: "translate(-50%, -50%)",
        }}
      ></div>
      <div
        className="cursor-outline"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          transform: "translate(-50%, -50%)",
        }}
      ></div>

      <BackgroundEffects />
      <Navigation />

      <main className="main-content">
        <Hero />
        <Skills />
        <Projects />
        <BentoGrid />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;