// DevSir Portfolio - Dev Nasir
// Minimal & Clean | React | Hero + Skills + Projects + Contact
// Replace placeholder content with your real info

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

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      ...style
    }}>
      {children}
    </div>
  );
}

export default function DevSirPortfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
    <div style={{ fontFamily: "'DM Sans', 'Outfit', sans-serif", background: "#fafaf8", color: "#111", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: #111; color: #fafaf8; }
        a { color: inherit; text-decoration: none; }
        .nav-link { cursor: pointer; font-size: 14px; font-weight: 500; letter-spacing: 0.04em; color: #555; transition: color 0.2s; }
        .nav-link:hover, .nav-link.active { color: #111; }
        .btn-primary { display: inline-block; padding: 13px 32px; background: #111; color: #fafaf8; font-size: 14px; font-weight: 500; letter-spacing: 0.06em; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s; }
        .btn-primary:hover { background: #333; transform: translateY(-1px); }
        .btn-outline { display: inline-block; padding: 12px 28px; border: 1.5px solid #111; background: transparent; color: #111; font-size: 13px; font-weight: 500; letter-spacing: 0.06em; cursor: pointer; transition: all 0.2s; }
        .btn-outline:hover { background: #111; color: #fafaf8; }
        .skill-tag { display: inline-block; padding: 5px 14px; border: 1px solid #ddd; font-size: 12px; letter-spacing: 0.04em; color: #555; margin: 4px; transition: all 0.2s; }
        .skill-tag:hover { border-color: #111; color: #111; }
        .project-card { background: #fff; border: 1px solid #eee; padding: 36px; transition: box-shadow 0.3s, transform 0.3s; cursor: default; }
        .project-card:hover { box-shadow: 0 12px 40px rgba(0,0,0,0.08); transform: translateY(-4px); }
        .project-tag { display: inline-block; padding: 3px 10px; background: #f4f4f2; font-size: 11px; letter-spacing: 0.05em; color: #666; margin: 3px 3px 0 0; }
        input, textarea { width: 100%; padding: 14px 0; border: none; border-bottom: 1.5px solid #ddd; background: transparent; font-family: inherit; font-size: 14px; color: #111; outline: none; transition: border-color 0.2s; resize: none; }
        input:focus, textarea:focus { border-bottom-color: #111; }
        input::placeholder, textarea::placeholder { color: #aaa; }
        .divider { width: 48px; height: 2px; background: #111; margin: 20px 0 40px; }
        .section-label { font-size: 11px; letter-spacing: 0.15em; color: #999; text-transform: uppercase; margin-bottom: 12px; }
        @media (max-width: 768px) {
          .hero-title { font-size: clamp(48px, 12vw, 80px) !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .mobile-menu { display: flex !important; }
          .desktop-nav { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "20px 48px",
        background: scrolled ? "rgba(250,250,248,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #eee" : "none",
        transition: "all 0.3s",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div onClick={() => scrollTo("Home")} style={{ cursor: "pointer" }}>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", fontStyle: "italic" }}>Dev</span>
          <span style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.02em" }}>Sir</span>
          <span style={{ fontSize: "11px", color: "#999", marginLeft: "6px", letterSpacing: "0.1em" }}>/ Dev Nasir</span>
        </div>
        <div className="desktop-nav" style={{ display: "flex", gap: "36px" }}>
          {NAV_LINKS.map(l => (
            <span key={l} className={`nav-link${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <a href="mailto:hello@devsir.me" className="btn-primary" style={{ fontSize: "12px", padding: "10px 22px" }}>Hire Me</a>
          <div className="mobile-menu" style={{ display: "none", flexDirection: "column", gap: "5px", cursor: "pointer", padding: "4px" }} onClick={() => setMenuOpen(!menuOpen)}>
            <span style={{ width: 22, height: 2, background: "#111", display: "block", transition: "transform 0.2s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
            <span style={{ width: 22, height: 2, background: "#111", display: "block", opacity: menuOpen ? 0 : 1, transition: "opacity 0.2s" }} />
            <span style={{ width: 22, height: 2, background: "#111", display: "block", transition: "transform 0.2s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "#fafaf8", zIndex: 99, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "32px" }}>
          {NAV_LINKS.map(l => (
            <span key={l} style={{ fontSize: "28px", fontFamily: "'DM Serif Display', serif", fontStyle: "italic", cursor: "pointer" }} onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "120px 48px 80px" }}>
        <div style={{ maxWidth: 900, width: "100%" }}>
          <div style={{ opacity: 1, animation: "fadeUp 0.8s ease 0.1s both" }}>
            <p className="section-label">Full Stack Developer</p>
          </div>
          <h1 className="hero-title" style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(64px, 10vw, 110px)",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            margin: "16px 0 32px",
            animation: "fadeUp 0.8s ease 0.2s both"
          }}>
            Dev<br />
            <span style={{ fontStyle: "italic", color: "#444" }}>Nasir</span>
          </h1>
          <p style={{
            fontSize: "18px", color: "#666", maxWidth: 480, lineHeight: 1.7,
            marginBottom: "48px", fontWeight: 300,
            animation: "fadeUp 0.8s ease 0.35s both"
          }}>
            I build clean, scalable web applications using the MERN stack — from sleek portfolios to full CRM systems and e-commerce platforms.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.45s both" }}>
            <button className="btn-primary" onClick={() => scrollTo("Projects")}>View Work</button>
            <button className="btn-outline" onClick={() => scrollTo("Contact")}>Get In Touch</button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "48px", marginTop: "80px", flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.55s both" }}>
            {[["MERN", "Stack"], ["3+", "Projects"], ["2026", "Active"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "36px", fontStyle: "italic" }}>{num}</div>
                <div style={{ fontSize: "11px", color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "4px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 48px", background: "#fff", borderTop: "1px solid #eee" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn>
            <p className="section-label">What I Know</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 5vw, 52px)", fontStyle: "italic", lineHeight: 1.1 }}>Skills &<br />Technologies</h2>
            <div className="divider" />
          </FadeIn>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px" }}>
            {SKILLS.map((s, i) => (
              <FadeIn key={s.category} delay={i * 0.1}>
                <div>
                  <h3 style={{ fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#999", marginBottom: "16px" }}>{s.category}</h3>
                  <div>{s.items.map(item => <span key={item} className="skill-tag">{item}</span>)}</div>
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
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 5vw, 52px)", fontStyle: "italic", lineHeight: 1.1 }}>Selected<br />Projects</h2>
            <div className="divider" />
          </FadeIn>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {PROJECTS.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.12}>
                <div className="project-card">
                  <div style={{ fontSize: "11px", color: "#bbb", letterSpacing: "0.1em", marginBottom: "20px" }}>0{i + 1}</div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", fontStyle: "italic", marginBottom: "14px" }}>{p.title}</h3>
                  <p style={{ fontSize: "13px", color: "#777", lineHeight: 1.7, marginBottom: "24px" }}>{p.desc}</p>
                  <div style={{ marginBottom: "24px" }}>{p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}</div>
                  <a href={p.link} target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: "12px", padding: "8px 20px" }}>View Project →</a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 48px", background: "#111", color: "#fafaf8", borderTop: "1px solid #222" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#666", textTransform: "uppercase", marginBottom: "12px" }}>Let's Talk</p>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(36px, 5vw, 52px)", fontStyle: "italic", lineHeight: 1.1, color: "#fafaf8" }}>Get In<br />Touch</h2>
            <div style={{ width: 48, height: 2, background: "#fafaf8", margin: "20px 0 40px" }} />
          </FadeIn>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}>
            <FadeIn>
              <p style={{ fontSize: "15px", color: "#888", lineHeight: 1.8, marginBottom: "40px" }}>
                Have a project in mind? Looking for a developer to build your next web application? I'd love to hear from you.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[["Email", "hello@devsir.me"], ["Location", "Pakistan"], ["Available", "For Freelance"]].map(([label, val]) => (
                  <div key={label}>
                    <div style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#555", textTransform: "uppercase", marginBottom: "4px" }}>{label}</div>
                    <div style={{ fontSize: "14px", color: "#ccc" }}>{val}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              {sent ? (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", flexDirection: "column", gap: "16px" }}>
                  <div style={{ fontSize: "48px", fontFamily: "'DM Serif Display', serif", fontStyle: "italic", color: "#fafaf8" }}>✓</div>
                  <p style={{ color: "#888", fontSize: "14px" }}>Message sent! I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                  {["name", "email", "message"].map(field => (
                    field === "message" ? (
                      <textarea key={field} rows={4} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field]} onChange={e => setFormData(p => ({ ...p, [field]: e.target.value }))}
                        required style={{ color: "#fafaf8", borderBottomColor: "#333" }} />
                    ) : (
                      <input key={field} type={field === "email" ? "email" : "text"} placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                        value={formData[field]} onChange={e => setFormData(p => ({ ...p, [field]: e.target.value }))}
                        required style={{ color: "#fafaf8", borderBottomColor: "#333" }} />
                    )
                  ))}
                  <button type="submit" style={{ alignSelf: "flex-start", padding: "13px 32px", background: "#fafaf8", color: "#111", border: "none", fontSize: "13px", fontWeight: 500, letterSpacing: "0.06em", cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.2s" }}>Send Message</button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "28px 48px", background: "#0a0a0a", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", fontSize: "18px", color: "#fafaf8" }}>DevSir</span>
        <span style={{ fontSize: "12px", color: "#555" }}>© 2026 Dev Nasir — devsir.me</span>
        <div style={{ display: "flex", gap: "20px" }}>
          {["GitHub", "LinkedIn"].map(s => (
            <a key={s} href="#" style={{ fontSize: "12px", color: "#555", letterSpacing: "0.06em", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#fafaf8"} onMouseLeave={e => e.target.style.color = "#555"}>{s}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
