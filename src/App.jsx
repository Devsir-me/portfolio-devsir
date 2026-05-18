// DevSir Portfolio - Dev Nasir
// Enhanced with animations, interactive elements, and mobile responsiveness

import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Skills", "Projects", "Contact"];

const SKILLS = [
  { category: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"] },
  { category: "Database", items: ["MongoDB", "Mongoose", "Atlas", "Redis"] },
  { category: "Tools", items: ["Git", "GitHub", "Render", "VS Code"] },
];

const PROJECTS = [
  {
    title: "CRM System",
    desc: "A full-featured Customer Relationship Management system built with MERN stack. Manage leads, clients, and sales pipeline.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    link: "https://crm.devsir.me",
    color: "#0a0a0a",
  },
  {
    title: "E-Commerce Platform",
    desc: "Complete ecommerce solution with product management, cart, orders, and payment integration built on MERN.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "https://shop.devsir.me",
    color: "#0a0a0a",
  },
  {
    title: "Project Three",
    desc: "Description of your third project goes here. Replace with your actual project details and live link.",
    tags: ["React", "Express", "MongoDB"],
    link: "#",
    color: "#0a0a0a",
  },
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com", icon: "G" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "in" },
  { name: "Email", href: "mailto:hello@devsir.me", icon: "@" },
];

// Hooks
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useTypingText(texts, typingSpeed = 80, deleteSpeed = 40, pauseDuration = 2000) {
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
        const timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, deleteSpeed);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayText, isDeleting, index, texts, started, typingSpeed, deleteSpeed, pauseDuration]);

  return displayText;
}

// Components
function FadeIn({ children, delay = 0, style = {}, className = "" }) {
  const [ref, inView] = useInView(0.1);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      ...style
    }} className={className}>
      {children}
    </div>
  );
}

function AnimatedBackground() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setPosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div style={{
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      pointerEvents: "none",
    }}>
      {/* Gradient orbs */}
      <div style={{
        position: "absolute",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,0,0,0.06) 0%, transparent 70%)",
        top: "20%",
        left: "50%",
        transform: `translate(${-280 + position.x}px, ${-80 + position.y}px)`,
        transition: "transform 0.4s ease-out",
      }} />
      <div style={{
        position: "absolute",
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,0,0,0.04) 0%, transparent 70%)",
        bottom: "10%",
        right: "10%",
        transform: `translate(${position.x * 1.5}px, ${position.y * 1.5}px)`,
        transition: "transform 0.5s ease-out",
      }} />
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);
  const [ref, inView] = useInView(0.15);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      style={{
        perspective: "1000px",
        height: 320,
        cursor: "pointer",
      }}
    >
      <div style={{
        position: "relative",
        width: "100%",
        height: "100%",
        transformStyle: "preserve-3d",
        transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      }}>
        {/* Front */}
        <div style={{
          position: "absolute",
          inset: 0,
          backfaceVisibility: "hidden",
          background: "#fff",
          border: "1px solid #eee",
          padding: 36,
          transition: "box-shadow 0.3s, transform 0.3s",
          ...(flipped && { boxShadow: "0 16px 48px rgba(0,0,0,0.12)", transform: "scale(1.02)" }),
        }}>
          <div style={{ fontSize: "11px", color: "#bbb", letterSpacing: "0.1em", marginBottom: "20px" }}>
            0{index + 1}
          </div>
          <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", fontStyle: "italic", marginBottom: "14px" }}>
            {project.title}
          </h3>
          <p style={{ fontSize: "13px", color: "#777", lineHeight: 1.7, marginBottom: "24px" }}>
            {project.desc}
          </p>
          <div style={{ marginBottom: "24px" }}>
            {project.tags.map(t => (
              <span key={t} style={{
                display: "inline-block",
                padding: "3px 10px",
                background: "#f4f4f2",
                fontSize: "11px",
                letterSpacing: "0.05em",
                color: "#666",
                margin: "3px 3px 0 0",
              }}>
                {t}
              </span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              padding: "8px 20px",
              border: "1.5px solid #111",
              background: "transparent",
              color: "#111",
              fontSize: "12px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              transition: "all 0.2s",
            }}
          >
            View Project →
          </a>
        </div>
        {/* Back */}
        <div style={{
          position: "absolute",
          inset: 0,
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
          background: "#111",
          padding: 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}>
          <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", fontStyle: "italic", color: "#fafaf8", marginBottom: "16px" }}>
            {project.title}
          </h3>
          <p style={{ fontSize: "14px", color: "#888", lineHeight: 1.7, marginBottom: "24px" }}>
            Click to view the live project
          </p>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              padding: "12px 28px",
              background: "#fafaf8",
              color: "#111",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              transition: "opacity 0.2s",
            }}
          >
            Visit Site
          </a>
        </div>
      </div>
    </div>
  );
}

function ScrollToTopButton({ visible }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      onClick={scrollToTop}
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: "#111",
        color: "#fafaf8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.3s ease",
        zIndex: 90,
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      <span style={{ fontSize: "18px", marginTop: "-2px" }}>↑</span>
    </div>
  );
}

export default function DevSirPortfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const typingTexts = [
    "I build clean, scalable web applications using the MERN stack — from sleek portfolios to full CRM systems and e-commerce platforms.",
    "I create intuitive user experiences with React and modern JavaScript.",
    "Let's build something amazing together.",
  ];

  const displayText = useTypingText(typingTexts, 60, 35, 2500);

  // Page load animation
  useEffect(() => {
    setTimeout(() => setPageLoaded(true), 100);
  }, []);

  // Scroll handlers
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);
      setShowScrollTop(scrollY > 600);

      // Update active section
      const sections = NAV_LINKS.map(l => document.getElementById(l.toLowerCase()));
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120) {
            setActive(NAV_LINKS[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div style={{
      fontFamily: "'DM Sans', sans-serif",
      background: "#fafaf8",
      color: "#111",
      minHeight: "100vh",
      opacity: pageLoaded ? 1 : 0,
      transition: "opacity 0.5s ease",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: #111; color: #fafaf8; }
        a { color: inherit; text-decoration: none; }
        .nav-link { cursor: pointer; font-size: 14px; font-weight: 500; letter-spacing: 0.04em; color: #555; transition: color 0.2s; position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 100%; height: 2px; background: #111; transform: scaleX(0); transition: transform 0.2s; }
        .nav-link:hover::after, .nav-link.active::after { transform: scaleX(1); }
        .nav-link:hover, .nav-link.active { color: #111; }
        .btn-primary { display: inline-block; padding: 13px 32px; background: #111; color: #fafaf8; font-size: 14px; font-weight: 500; letter-spacing: 0.06em; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s; }
        .btn-primary:hover { background: #333; transform: translateY(-1px); }
        .btn-outline { display: inline-block; padding: 12px 28px; border: 1.5px solid #111; background: transparent; color: #111; font-size: 13px; font-weight: 500; letter-spacing: 0.06em; cursor: pointer; transition: all 0.2s; }
        .btn-outline:hover { background: #111; color: #fafaf8; }
        .skill-tag { display: inline-block; padding: 5px 14px; border: 1px solid #ddd; font-size: 12px; letter-spacing: 0.04em; color: #555; margin: 4px; transition: all 0.2s; }
        .skill-tag:hover { border-color: #111; color: #111; }
        .social-link { width: 40px; height: 40px; border: 1px solid #ddd; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #666; transition: all 0.2s; }
        .social-link:hover { border-color: #111; color: #111; background: transparent; }
        input, textarea { width: 100%; padding: 14px 0; border: none; border-bottom: 1.5px solid #ddd; background: transparent; font-family: inherit; font-size: 14px; color: #111; outline: none; transition: border-color 0.2s; resize: none; }
        input:focus, textarea:focus { border-bottom-color: #111; }
        input::placeholder, textarea::placeholder { color: #aaa; }
        .divider { width: 48px; height: 2px; background: #111; margin: 20px 0 40px; }
        .section-label { font-size: 11px; letter-spacing: 0.15em; color: #999; textTransform: "uppercase", margin-bottom: 12px; }
        @media (max-width: 768px) {
          .hero-title { font-size: clamp(48px, 14vw, 72px) !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .mobile-menu { display: flex !important; }
          .desktop-nav { display: none !important; }
          nav { padding: 16px 20px !important; }
          section { padding: 80px 20px 60px !important; }
          footer { padding: 20px !important; flex-direction: column; gap: 16px; text-align: center; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "20px 48px",
        background: scrolled ? "rgba(250,250,248,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #eee" : "none",
        transition: "all 0.3s",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div onClick={() => scrollTo("Home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", fontStyle: "italic" }}>Dev</span>
          <span style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.02em" }}>Sir</span>
          {/* Available dot */}
          <span style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#22c55e",
            marginLeft: "2px",
            boxShadow: "0 0 0 2px rgba(34,197,94,0.2)",
          }} title="Available for work" />
          <span style={{ fontSize: "11px", color: "#999", letterSpacing: "0.1em", display: "none" }}>/ Dev Nasir</span>
        </div>
        <div className="desktop-nav" style={{ display: "flex", gap: "36px" }}>
          {NAV_LINKS.map(l => (
            <span key={l} className={`nav-link${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <a href="mailto:hello@devsir.me" className="btn-primary" style={{ fontSize: "12px", padding: "10px 22px" }}>Hire Me</a>
          <div
            className="mobile-menu"
            style={{
              display: "none",
              flexDirection: "column",
              gap: "5px",
              cursor: "pointer",
              padding: "4px",
            }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span style={{
              width: 22,
              height: 2,
              background: "#111",
              display: "block",
              transition: "transform 0.2s",
              transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none"
            }} />
            <span style={{
              width: 22,
              height: 2,
              background: "#111",
              display: "block",
              opacity: menuOpen ? 0 : 1,
              transition: "opacity 0.2s"
            }} />
            <span style={{
              width: 22,
              height: 2,
              background: "#111",
              display: "block",
              transition: "transform 0.2s",
              transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none"
            }} />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "#fafaf8",
          zIndex: 99,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "32px",
        }}>
          {NAV_LINKS.map(l => (
            <span
              key={l}
              style={{
                fontSize: "28px",
                fontFamily: "'DM Serif Display', serif",
                fontStyle: "italic",
                cursor: "pointer",
              }}
              onClick={() => scrollTo(l)}
            >
              {l}
            </span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 48px 80px",
        position: "relative",
        overflow: "hidden",
      }}>
        <AnimatedBackground />
        <div style={{ maxWidth: 900, width: "100%", position: "relative", zIndex: 1 }}>
          <FadeIn delay={0.1}>
            <p className="section-label">Full Stack Developer</p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="hero-title" style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(56px, 10vw, 110px)",
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              margin: "16px 0 32px",
            }}>
              Dev<br />
              <span style={{ fontStyle: "italic", color: "#444" }}>Nasir</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.35}>
            <p style={{
              fontSize: "18px",
              color: "#666",
              maxWidth: 500,
              lineHeight: 1.7,
              marginBottom: "16px",
              fontWeight: 300,
              minHeight: "54px",
            }}>
              {displayText}
              <span style={{
                display: "inline-block",
                width: "2px",
                height: "1.2em",
                background: "#111",
                marginLeft: "2px",
                animation: "blink 1s step-end infinite",
                verticalAlign: "text-bottom",
              }} />
            </p>
          </FadeIn>
          <FadeIn delay={0.45}>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}>
              <button className="btn-primary" onClick={() => scrollTo("Projects")}>View Work</button>
              <button className="btn-outline" onClick={() => scrollTo("Contact")}>Get In Touch</button>
            </div>
          </FadeIn>

          {/* Social Links */}
          <FadeIn delay={0.5}>
            <div style={{ display: "flex", gap: "12px", marginBottom: "48px" }}>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.55}>
            <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
              {[["MERN", "Stack"], ["3+", "Projects"], ["2026", "Active"]].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "36px", fontStyle: "italic" }}>{num}</div>
                  <div style={{ fontSize: "11px", color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "4px" }}>{label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
        <style>{`
          @keyframes blink { 50% { opacity: 0; } }
        `}</style>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 48px", background: "#fff", borderTop: "1px solid #eee" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label">What I Know</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontStyle: "italic",
              lineHeight: 1.1,
            }}>
              Skills &<br />Technologies
            </h2>
            <div className="divider" />
          </FadeIn>
          <div className="skills-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "40px",
          }}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.category} delay={i * 0.1}>
                <div>
                  <h3 style={{
                    fontSize: "12px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#999",
                    marginBottom: "16px",
                  }}>
                    {s.category}
                  </h3>
                  <div>
                    {s.items.map(item => (
                      <span key={item} className="skill-tag">{item}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 48px", background: "#fafaf8", borderTop: "1px solid #eee" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label">What I've Built</p>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontStyle: "italic",
              lineHeight: 1.1,
            }}>
              Selected<br />Projects
            </h2>
            <div className="divider" />
          </FadeIn>
          <div className="projects-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.12}>
                <ProjectCard project={p} index={i} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{
        padding: "100px 48px",
        background: "#111",
        color: "#fafaf8",
        borderTop: "1px solid #222",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn>
            <p style={{
              fontSize: "11px",
              letterSpacing: "0.15em",
              color: "#666",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}>
              Let's Talk
            </p>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontStyle: "italic",
              lineHeight: 1.1,
              color: "#fafaf8",
            }}>
              Get In<br />Touch
            </h2>
            <div style={{
              width: 48,
              height: 2,
              background: "#fafaf8",
              margin: "20px 0 40px",
            }} />
          </FadeIn>
          <div className="contact-grid" style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
          }}>
            <FadeIn>
              <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.8, marginBottom: "40px" }}>
                Have a project in mind? Looking for a developer to build your next web application? I'd love to hear from you.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[["Email", "hello@devsir.me"], ["Location", "Pakistan"], ["Available", "For Freelance"]].map(([label, val]) => (
                  <div key={label}>
                    <div style={{
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                      color: "#555",
                      textTransform: "uppercase",
                      marginBottom: "4px",
                    }}>
                      {label}
                    </div>
                    <div style={{ fontSize: "14px", color: "#ccc" }}>{val}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              {sent ? (
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  flexDirection: "column",
                  gap: "16px",
                }}>
                  <div style={{
                    fontSize: "48px",
                    fontFamily: "'DM Serif Display', serif",
                    fontStyle: "italic",
                    color: "#fafaf8",
                  }}>
                    ✓
                  </div>
                  <p style={{ color: "#888", fontSize: "14px" }}>Message sent! I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                  {["name", "email", "message"].map(field => (
                    field === "message" ? (
                      <textarea
                        key={field}
                        rows={4}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field]}
                        onChange={e => setFormData(p => ({ ...p, [field]: e.target.value }))}
                        required
                        style={{ color: "#fafaf8", borderBottomColor: "#333" }}
                      />
                    ) : (
                      <input
                        key={field}
                        type={field === "email" ? "email" : "text"}
                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field]}
                        onChange={e => setFormData(p => ({ ...p, [field]: e.target.value }))}
                        required
                        style={{ color: "#fafaf8", borderBottomColor: "#333" }}
                      />
                    )
                  ))}
                  <button
                    type="submit"
                    style={{
                      alignSelf: "flex-start",
                      padding: "13px 32px",
                      background: "#fafaf8",
                      color: "#111",
                      border: "none",
                      fontSize: "13px",
                      fontWeight: 500,
                      letterSpacing: "0.06em",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      transition: "opacity 0.2s",
                    }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "28px 48px",
        background: "#0a0a0a",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px",
      }}>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", fontSize: "18px", color: "#fafaf8" }}>
          DevSir
        </span>
        <span style={{ fontSize: "12px", color: "#555" }}>© 2026 Dev Nasir — devsir.me</span>
        <div style={{ display: "flex", gap: "20px" }}>
          {["GitHub", "LinkedIn"].map(s => (
            <a
              key={s}
              href="#"
              style={{
                fontSize: "12px",
                color: "#555",
                letterSpacing: "0.06em",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => e.target.style.color = "#fafaf8"}
              onMouseLeave={e => e.target.style.color = "#555"}
            >
              {s}
            </a>
          ))}
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <ScrollToTopButton visible={showScrollTop} />
    </div>
  );
}