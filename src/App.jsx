import { useState, useEffect, useRef } from "react";

const data = {
  name: "Smriti",
  tagline: "Applied Psychology Undergraduate",
  location: "Shiv Shakti Nagar, Chas, Bokaro, Jharkhand – 827013",
  phone: "9142175875",
  email: "smriti11133@gmail.com",
  summary:
    "Dedicated and compassionate Applied Psychology undergraduate with practical experience in community mental health, counselling support, case observation, rehabilitation services, and awareness programs. Skilled in client communication, documentation, report writing, and working with diverse populations. Strong interest in mental health, child welfare, psychosocial rehabilitation, and evidence-based psychological practices.",
  skills: {
    technical: [
      "Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint",
      "Google Forms", "Psychological Assessment Basics", "Case Observation",
      "Counseling Support", "Report Writing", "Community Outreach",
      "Mental Health Awareness Programs", "Documentation",
      "Interviewing Skills", "Crisis Sensitivity",
    ],
    languages: [
      { lang: "Hindi", level: "Fluent" },
      { lang: "English", level: "Proficient" },
      { lang: "Bengali", level: "Conversational" },
    ],
  },
  experience: [
    {
      org: "Child in Need Institute",
      role: "Psychology Intern",
      period: "April 2025",
      points: [
        "Participated in community fieldwork and awareness programs on child rights, education, health, and social inclusion.",
        "Conducted case observations and assisted with documentation under supervision.",
        "Supported outreach initiatives focused on vulnerable children and families.",
      ],
    },
    {
      org: "Iswar Sankalpa",
      role: "Psychology Intern",
      period: "June 2025 – July 2025",
      points: [
        "Assisted in group sessions for women experiencing psychosocial disabilities.",
        "Observed behavioural and emotional symptoms in clinical settings.",
        "Prepared reports and maintained case records under professional supervision.",
        "Supported rehabilitation and community reintegration activities.",
      ],
    },
  ],
  projects: [
    {
      name: "G-SAFE Project",
      icon: "🏳️‍🌈",
      points: [
        "Supported LGBTQ+ youth through awareness and emotional support initiatives.",
        "Assisted in vocational training programs for women.",
        "Promoted inclusion, empowerment, and community engagement.",
      ],
    },
    {
      name: "Rescue Project",
      icon: "🤝",
      points: [
        "Assisted in the rescue and rehabilitation of abandoned children.",
        "Supported documentation processes and coordination with relevant authorities.",
        "Contributed to child welfare and protection efforts.",
      ],
    },
    {
      name: "Sarbari Shelter Work",
      icon: "🏠",
      points: [
        "Worked with homeless women experiencing psychosocial disabilities.",
        "Facilitated group interactions and emotional support activities.",
        "Prepared case-based observations and progress notes.",
      ],
    },
  ],
  education: [
    {
      institution: "The Neotia University",
      degree: "B.Sc. in Applied Psychology",
      year: "2023 – Present",
    },
    {
      institution: "National Institute of Open Schooling",
      degree: "Higher Secondary Education",
      year: "2023 | 75%",
    },
  ],
};

const navItems = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Lora', Georgia, serif", background: "#faf8f5", color: "#2c2c2c", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }

        .nav-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #5a5a5a;
          cursor: pointer;
          padding: 4px 0;
          border-bottom: 2px solid transparent;
          transition: color 0.2s, border-color 0.2s;
          background: none; border-top: none; border-left: none; border-right: none;
        }
        .nav-link:hover, .nav-link.active { color: #8b4a6b; border-bottom-color: #8b4a6b; }

        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.18;
          pointer-events: none;
        }

        .skill-tag {
          display: inline-block;
          background: #f0e8ed;
          color: #7a3a5a;
          border-radius: 20px;
          padding: 5px 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          margin: 4px;
          transition: background 0.2s, transform 0.2s;
        }
        .skill-tag:hover { background: #8b4a6b; color: #fff; transform: translateY(-2px); }

        .timeline-dot {
          width: 12px; height: 12px;
          background: #8b4a6b;
          border-radius: 50%;
          border: 3px solid #faf8f5;
          box-shadow: 0 0 0 2px #8b4a6b;
          flex-shrink: 0;
          margin-top: 5px;
        }

        .card {
          background: #fff;
          border-radius: 16px;
          padding: 28px 32px;
          box-shadow: 0 2px 20px rgba(139,74,107,0.07);
          transition: box-shadow 0.3s, transform 0.3s;
        }
        .card:hover { box-shadow: 0 8px 32px rgba(139,74,107,0.13); transform: translateY(-3px); }

        .project-card {
          background: linear-gradient(135deg, #fff 80%, #f8f0f5);
          border-left: 4px solid #8b4a6b;
          border-radius: 12px;
          padding: 24px 28px;
          box-shadow: 0 2px 16px rgba(139,74,107,0.07);
          transition: box-shadow 0.3s, transform 0.3s;
        }
        .project-card:hover { box-shadow: 0 8px 28px rgba(139,74,107,0.13); transform: translateY(-3px); }

        .contact-link {
          display: flex; align-items: center; gap: 12px;
          font-family: 'DM Sans', sans-serif;
          color: #5a5a5a;
          text-decoration: none;
          font-size: 0.95rem;
          transition: color 0.2s;
        }
        .contact-link:hover { color: #8b4a6b; }

        .section-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8b4a6b;
          margin-bottom: 8px;
        }
        .section-title {
          font-family: 'Lora', serif;
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 700;
          color: #1e1e1e;
          line-height: 1.15;
        }
        .divider {
          width: 48px; height: 3px;
          background: linear-gradient(90deg, #8b4a6b, #c47fa0);
          border-radius: 2px;
          margin: 16px 0 36px;
        }

        section { padding: 80px 0; }

        @media (max-width: 640px) {
          section { padding: 56px 0; }
          .card, .project-card { padding: 20px; }
        }

        .hamburger { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
          .hamburger span { display: block; width: 22px; height: 2px; background: #2c2c2c; border-radius: 2px; transition: 0.3s; }
          .mobile-menu {
            position: fixed; top: 60px; left: 0; right: 0;
            background: rgba(250,248,245,0.98);
            backdrop-filter: blur(12px);
            padding: 20px 24px 28px;
            display: flex; flex-direction: column; gap: 16px;
            border-bottom: 1px solid #ede4ea;
            z-index: 998;
            box-shadow: 0 8px 24px rgba(0,0,0,0.07);
          }
          .mobile-menu .nav-link { font-size: 1rem; padding: 8px 0; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        background: scrolled ? "rgba(250,248,245,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #ede4ea" : "none",
        transition: "all 0.3s",
        padding: "0 24px",
        height: "60px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontFamily: "'Lora', serif", fontWeight: 700, fontSize: "1.1rem", color: "#1e1e1e", letterSpacing: "-0.01em" }}>
          Smriti <span style={{ color: "#8b4a6b" }}></span>
        </span>
        <div className="desktop-nav" style={{ display: "flex", gap: "28px", alignItems: "center" }}>
          {navItems.map(item => (
            <button key={item} className={`nav-link ${activeNav === item ? "active" : ""}`} onClick={() => scrollTo(item)}>{item}</button>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <button key={item} className={`nav-link ${activeNav === item ? "active" : ""}`} onClick={() => scrollTo(item)}>{item}</button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "80px 0" }}>
        <div className="hero-blob" style={{ width: 500, height: 500, background: "#c47fa0", top: -120, right: -100 }} />
        <div className="hero-blob" style={{ width: 350, height: 350, background: "#8b4a6b", bottom: -80, left: -80 }} />
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px", position: "relative" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#8b4a6b", fontWeight: 600, marginBottom: 16, opacity: 0, animation: "fadeUp 0.7s 0.2s forwards" }}>
            Psychology · Community · Care
          </div>
          <h1 style={{
            fontFamily: "'Lora', serif", fontSize: "clamp(3rem, 8vw, 5.5rem)",
            fontWeight: 700, lineHeight: 1.05, color: "#1e1e1e",
            opacity: 0, animation: "fadeUp 0.7s 0.35s forwards",
          }}>
            Smriti<br />
            <span style={{ color: "#8b4a6b", fontStyle: "italic" }}></span>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", color: "#6a6a6a",
            marginTop: 20, maxWidth: 560, lineHeight: 1.7,
            opacity: 0, animation: "fadeUp 0.7s 0.5s forwards",
          }}>
            {data.summary}
          </p>
          <div style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap", opacity: 0, animation: "fadeUp 0.7s 0.65s forwards" }}>
            <button
              onClick={() => scrollTo("Contact")}
              style={{
                background: "#8b4a6b", color: "#fff", border: "none", borderRadius: 8,
                padding: "13px 28px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem",
                fontWeight: 500, cursor: "pointer", letterSpacing: "0.03em",
                transition: "background 0.2s, transform 0.2s",
              }}
              onMouseEnter={e => { e.target.style.background = "#6d3754"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.background = "#8b4a6b"; e.target.style.transform = "translateY(0)"; }}
            >Get in Touch</button>
            <button
              onClick={() => scrollTo("Experience")}
              style={{
                background: "transparent", color: "#8b4a6b", border: "2px solid #8b4a6b",
                borderRadius: 8, padding: "13px 28px", fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem", fontWeight: 500, cursor: "pointer", letterSpacing: "0.03em",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.background = "#8b4a6b"; e.target.style.color = "#fff"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#8b4a6b"; }}
            >View My Work</button>
          </div>
          <div style={{ display: "flex", gap: 32, marginTop: 56, flexWrap: "wrap", opacity: 0, animation: "fadeUp 0.7s 0.8s forwards" }}>
            {[["Community Outreach", "3+"], ["Internships", "2"], ["Projects", "3"]].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontFamily: "'Lora', serif", fontSize: "2rem", fontWeight: 700, color: "#8b4a6b" }}>{val}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#888", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }`}</style>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ background: "#f4eff2" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px" }}>
          <FadeIn>
            <div className="section-label">Where I've Worked</div>
            <h2 className="section-title">Professional Experience</h2>
            <div className="divider" />
          </FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {data.experience.map((exp, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ display: "flex", gap: 20 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div className="timeline-dot" />
                    {i < data.experience.length - 1 && <div style={{ width: 2, flex: 1, background: "#e0cfd8", marginTop: 8 }} />}
                  </div>
                  <div className="card" style={{ flex: 1, marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                      <div>
                        <h3 style={{ fontFamily: "'Lora', serif", fontSize: "1.2rem", fontWeight: 700, color: "#1e1e1e" }}>{exp.role}</h3>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "#8b4a6b", fontSize: "0.95rem", marginTop: 2 }}>{exp.org}</div>
                      </div>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", background: "#f0e8ed", color: "#7a3a5a", padding: "4px 12px", borderRadius: 20, fontWeight: 500, whiteSpace: "nowrap" }}>{exp.period}</span>
                    </div>
                    <ul style={{ marginTop: 14, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
                      {exp.points.map((p, j) => (
                        <li key={j} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#5a5a5a", lineHeight: 1.6 }}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px" }}>
          <FadeIn>
            <div className="section-label">Field Contributions</div>
            <h2 className="section-title">Project Experience</h2>
            <div className="divider" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {data.projects.map((proj, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="project-card">
                  <div style={{ fontSize: "2rem", marginBottom: 10 }}>{proj.icon}</div>
                  <h3 style={{ fontFamily: "'Lora', serif", fontSize: "1.15rem", fontWeight: 700, color: "#1e1e1e", marginBottom: 14 }}>{proj.name}</h3>
                  <ul style={{ paddingLeft: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                    {proj.points.map((p, j) => (
                      <li key={j} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.87rem", color: "#5a5a5a", lineHeight: 1.6 }}>{p}</li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ background: "#f4eff2" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px" }}>
          <FadeIn>
            <div className="section-label">Capabilities</div>
            <h2 className="section-title">Skills & Languages</h2>
            <div className="divider" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            <FadeIn delay={0.1}>
              <div className="card">
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: 16, color: "#1e1e1e" }}>Technical Skills</h3>
                <div style={{ lineHeight: 1 }}>
                  {data.skills.technical.map((s, i) => (
                    <span key={i} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="card">
                <h3 style={{ fontFamily: "'Lora', serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: 20, color: "#1e1e1e" }}>Languages</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {data.skills.languages.map((l, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9rem", color: "#2c2c2c" }}>{l.lang}</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#8b4a6b", fontWeight: 500 }}>{l.level}</span>
                      </div>
                      <div style={{ height: 6, background: "#ede4ea", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{
                          height: "100%", borderRadius: 3,
                          background: "linear-gradient(90deg, #8b4a6b, #c47fa0)",
                          width: l.level === "Fluent" ? "95%" : l.level === "Proficient" ? "75%" : "45%",
                          transition: "width 1.2s ease",
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px" }}>
          <FadeIn>
            <div className="section-label">Academic Background</div>
            <h2 className="section-title">Education</h2>
            <div className="divider" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {data.education.map((edu, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="card" style={{ borderTop: "3px solid #8b4a6b" }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8b4a6b", marginBottom: 10 }}>{edu.year}</div>
                  <h3 style={{ fontFamily: "'Lora', serif", fontSize: "1.1rem", fontWeight: 700, color: "#1e1e1e", marginBottom: 6 }}>{edu.degree}</h3>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#777" }}>{edu.institution}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "linear-gradient(135deg, #2c1a24 0%, #4a2a3a 100%)", color: "#fff" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 32px", textAlign: "center" }}>
          <FadeIn>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#c47fa0", fontWeight: 600, marginBottom: 12 }}>Let's Connect</div>
            <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, marginBottom: 12 }}>Get in Touch</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#c9a8b8", fontSize: "1rem", lineHeight: 1.7, marginBottom: 40 }}>
              Open to internship opportunities, collaborative research, and conversations around mental health and community wellbeing.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
              <a href={`tel:${data.phone}`} className="contact-link" style={{ color: "#e8d5e0" }}>
                <span style={{ width: 40, height: 40, background: "rgba(196,127,160,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>📞</span>
                {data.phone}
              </a>
              <a href={`mailto:${data.email}`} className="contact-link" style={{ color: "#e8d5e0" }}>
                <span style={{ width: 40, height: 40, background: "rgba(196,127,160,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>✉️</span>
                {data.email}
              </a>
              <div className="contact-link" style={{ color: "#e8d5e0", cursor: "default" }}>
                <span style={{ width: 40, height: 40, background: "rgba(196,127,160,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>📍</span>
                <span style={{ fontSize: "0.88rem" }}>{data.location}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <div style={{ background: "#1e1016", textAlign: "center", padding: "20px 24px" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#6a4a58" }}>
          © 2025 Smriti · Applied Psychology Portfolio
        </p>
      </div>
    </div>
  );
}