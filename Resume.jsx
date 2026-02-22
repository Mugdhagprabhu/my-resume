import photo from './mugdha.png';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Jost:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .rw {
    background: linear-gradient(145deg, #1a0a0a 0%, #0d0d0d 50%, #1a0505 100%);
    min-height: 100vh;
    font-family: 'Jost', sans-serif;
    color: #f0e8e8;
    padding: 48px 24px 72px;
  }

  .page {
    max-width: 860px;
    margin: 0 auto;
    background: #111111;
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(150,20,20,0.3);
    overflow: hidden;
    border: 1px solid rgba(160,30,30,0.25);
  }

  /* ── HEADER ── */
  .ph {
    background: linear-gradient(135deg, #0a0a0a 0%, #1a0808 60%, #2a0c0c 100%);
    padding: 40px 48px 36px;
    display: flex;
    align-items: center;
    gap: 32px;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid rgba(160,30,30,0.4);
  }
  .ph::before {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(160,20,20,0.12) 0%, transparent 70%);
    border-radius: 50%;
  }
  .ph::after {
    content: '';
    position: absolute;
    bottom: -60px; left: 15%;
    width: 280px; height: 280px;
    background: radial-gradient(circle, rgba(180,20,20,0.07) 0%, transparent 70%);
    border-radius: 50%;
  }
  .ph-photo {
    width: 108px;
    height: 108px;
    border-radius: 50%;
    border: 2px solid rgba(180,40,40,0.6);
    overflow: hidden;
    flex-shrink: 0;
    box-shadow: 0 0 20px rgba(160,20,20,0.2);
  }
  .ph-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
  }
  .ph-info { flex: 1; z-index: 1; }
  .ph-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.6rem;
    font-weight: 700;
    color: #fff;
    letter-spacing: 1px;
    line-height: 1.1;
  }
  .ph-title {
    font-size: 0.78rem;
    color: #b04040;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-top: 6px;
    margin-bottom: 18px;
  }
  .ph-contacts { display: flex; flex-wrap: wrap; gap: 8px; }
  .ph-contact-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.65);
    background: rgba(255,255,255,0.05);
    padding: 4px 11px;
    border-radius: 20px;
    border: 1px solid rgba(160,40,40,0.3);
  }
  .ph-contact-item a { color: inherit; text-decoration: none; }
  .ph-contact-item a:hover { color: #e05050; }

  /* ── BODY LAYOUT ── */
  .pb {
    display: grid;
    grid-template-columns: 220px 1fr;
    min-height: 600px;
  }

  .sidebar {
    background: #0d0d0d;
    border-right: 1px solid rgba(160,30,30,0.2);
    padding: 30px 22px;
  }

  .main {
    background: #111111;
    padding: 30px 36px;
  }

  /* ── SECTION TITLE ── */
  .sec-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    font-weight: 700;
    color: #cc3333;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    margin-bottom: 14px;
    padding-bottom: 7px;
    border-bottom: 1px solid rgba(160,30,30,0.35);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .sec-title::before {
    content: '';
    width: 3px;
    height: 13px;
    background: #cc3333;
    border-radius: 2px;
    display: inline-block;
    flex-shrink: 0;
  }

  .sec-block { margin-bottom: 30px; }

  /* ── SKILLS ── */
  .skill-cat { margin-bottom: 16px; }
  .skill-cat-name {
    font-size: 0.67rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #884444;
    margin-bottom: 7px;
  }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 5px; }
  .skill-tag {
    background: rgba(160,30,30,0.1);
    border: 1px solid rgba(160,30,30,0.25);
    color: #d08080;
    font-size: 0.71rem;
    padding: 3px 8px;
    border-radius: 4px;
    font-weight: 500;
    transition: background 0.15s, color 0.15s;
  }
  .skill-tag:hover { background: rgba(160,30,30,0.2); color: #e09090; }

  /* ── ABOUT ── */
  .about-text {
    font-size: 0.87rem;
    line-height: 1.78;
    color: #b0a0a0;
    font-weight: 300;
  }

  /* ── PROJECTS ── */
  .project-item {
    margin-bottom: 14px;
    padding: 14px 16px;
    background: rgba(255,255,255,0.03);
    border-radius: 8px;
    border: 1px solid rgba(160,30,30,0.12);
    border-left: 3px solid #8b1a1a;
    transition: box-shadow 0.2s, transform 0.2s, border-color 0.2s;
  }
  .project-item:hover {
    box-shadow: 0 4px 20px rgba(160,20,20,0.18);
    transform: translateX(3px);
    border-left-color: #cc3333;
  }
  .project-name {
    font-size: 0.9rem;
    font-weight: 600;
    color: #f0e0e0;
    margin-bottom: 3px;
  }
  .project-tech {
    font-size: 0.71rem;
    color: #884444;
    font-weight: 500;
    margin-bottom: 7px;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }
  .project-link {
    font-size: 0.77rem;
    color: #cc3333;
    text-decoration: none;
    font-weight: 500;
    border-bottom: 1px solid rgba(160,30,30,0.35);
    padding-bottom: 1px;
    transition: border-color 0.15s, color 0.15s;
  }
  .project-link:hover { border-color: #cc3333; color: #e05050; }

  /* ── SCHOOLING ── */
  .school-item {
    margin-bottom: 14px;
    padding: 14px 16px;
    background: rgba(255,255,255,0.03);
    border-radius: 8px;
    border: 1px solid rgba(160,30,30,0.12);
    border-left: 3px solid #8b1a1a;
    transition: box-shadow 0.2s, transform 0.2s, border-color 0.2s;
  }
  .school-item:hover {
    box-shadow: 0 4px 20px rgba(160,20,20,0.18);
    transform: translateX(3px);
    border-left-color: #cc3333;
  }
  .school-name {
    font-size: 0.9rem;
    font-weight: 600;
    color: #f0e0e0;
    margin-bottom: 2px;
  }
  .school-degree {
    font-size: 0.78rem;
    color: #c08080;
    font-weight: 400;
    margin-bottom: 4px;
  }
  .school-meta {
    display: flex;
    gap: 14px;
    align-items: center;
    flex-wrap: wrap;
  }
  .school-year {
    font-size: 0.71rem;
    color: #884444;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  }
  .school-grade {
    font-size: 0.71rem;
    color: #cc3333;
    font-weight: 600;
    background: rgba(160,30,30,0.12);
    padding: 2px 7px;
    border-radius: 4px;
    border: 1px solid rgba(160,30,30,0.25);
  }

  /* ── ACHIEVEMENTS TABLE ── */
  .ach-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.81rem;
  }
  .ach-table th {
    text-align: left;
    padding: 7px 10px;
    font-size: 0.67rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #cc3333;
    background: rgba(160,30,30,0.08);
    border-bottom: 1px solid rgba(160,30,30,0.3);
  }
  .ach-table td {
    padding: 10px 10px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    color: #b0a0a0;
    line-height: 1.55;
    vertical-align: top;
  }
  .ach-table td strong { color: #d8c8c8; }
  .ach-table tr:last-child td { border-bottom: none; }
  .ach-table tr:hover td { background: rgba(160,20,20,0.05); }
  .year-cell {
    font-weight: 600;
    color: #cc3333;
    white-space: nowrap;
    font-size: 0.79rem;
  }
  .inst-label {
    color: #884444;
    font-size: 0.73rem;
    display: block;
    margin-top: 2px;
  }

  /* ── FOOTER ── */
  .pf {
    background: #0a0a0a;
    border-top: 1px solid rgba(160,30,30,0.2);
    padding: 13px 36px;
    text-align: center;
    font-size: 0.68rem;
    color: #664444;
    letter-spacing: 2px;
    font-weight: 500;
    text-transform: uppercase;
  }

  @media (max-width: 640px) {
    .pb { grid-template-columns: 1fr; }
    .sidebar { border-right: none; border-bottom: 1px solid rgba(160,30,30,0.2); }
    .ph { flex-direction: column; text-align: center; padding: 28px 20px; }
    .ph-contacts { justify-content: center; }
    .ph-name { font-size: 2rem; }
    .rw { padding: 14px 8px 40px; }
    .main { padding: 22px 18px; }
  }
`;

/* ── DATA ── */

const skillsData = [
  { cat: "Programming Languages", items: ["React+JavaScript", "Tailwind CSS", "JavaScript", "HTML", "CSS", "Python"] },
  { cat: "Web Development", items: ["Responsive Design", "Flexbox"] },
  { cat: "Tools & Software", items: ["VS Code", "Git & GitHub", "Figma"] },
  { cat: "Database", items: ["MySQL", "FIREBASE"] },
  { cat: "Soft Skills", items: ["Communication", "Teamwork", "Problem-Solving", "Time Management"] },
];

const projectsData = [
  { name: "COURT:- Turfs and Courts Booking Platform", tech: "React+JavaScript · Tailwind CSS · JavaScript · HTML · CSS · Python", label: "View Project →", href: "https://mugdhagprabhu.github.io/court/" },
  { name: "AIR CANVAS:- Gesture Controlled Virtual Drawing", tech: "HTML · CSS · MediaPipe · JS", label: "View Project →", href: "https://mugdhagprabhu.github.io/air_canvas.html/" },
  { name: "Virtual Exhibition", tech: "React JS", label: "View Project →", href: "https://mugdhagprabhu.github.io/virtual-art-gallery/" },
  { name: "BITE-BY-BLEND", tech: "HTML · CSS · JavaScript", label: "View Project →", href: "https://mugdhagprabhu.github.io/bite-by-vibe/" },
];

const schoolingData = [
  {
    name: "Thadomal Shahani Engineering College",
    degree: "BTech — Computer Science & Engineering",
    year: "2024 – Present",
    grade: "Current CGPA: 7.9 ",
  },
  {
    name: "Sathaye College",
    degree: "HSC (Class XII)",
    year: "2022-2024",
    grade: "83.00%",
  },
  {
    name: "St. Teresa's Convent High School",
    degree: "SSC (Class X)",
    year: "2010-2022",
    grade: "94.8%",
  },
];

const achievementsData = [
  { event: "Inter-School Science Exhibition", inst: "St. Teresa's Convent High School", year: "2019", desc: "Designed and presented a rainwater harvesting model for housing societies." },
  { event: "JP Morgan — The School Challenge", inst: "", year: "2021", desc: "Shortlisted among 30 teams for a water-saving innovation." },
  { event: "Creative Writing Award", inst: "Marathi Children's Magazine", year: "2022", desc: "Featured for winning 2 writing competitions." },
];

/* ── COMPONENTS ── */

function PageHeader() {
  return (
    <header className="ph">
      <div className="ph-photo">
        <img src={photo} alt="Mugdha Prabhu" />
      </div>
      <div className="ph-info">
        <div className="ph-name">Mugdha Prabhu</div>
        <div className="ph-title">BTech SE Computer Science Student</div>
        <div className="ph-contacts">
          <span className="ph-contact-item">📞 +91 97699 79630</span>
          <span className="ph-contact-item">✉ mugdhagprabhu@gmail.com</span>
          <span className="ph-contact-item">
            <a href="https://github.com/Mugdhagprabhu" target="_blank" rel="noreferrer">
              GitHub · Mugdhagprabhu
            </a>
          </span>
        </div>
      </div>
    </header>
  );
}

function SectionTitle({ children }) {
  return <h2 className="sec-title">{children}</h2>;
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sec-block">
        <SectionTitle>Skills</SectionTitle>
        {skillsData.map((s) => (
          <div className="skill-cat" key={s.cat}>
            <div className="skill-cat-name">{s.cat}</div>
            <div className="skill-tags">
              {s.items.map((item) => (
                <span className="skill-tag" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

function About() {
  return (
    <div className="sec-block">
      <SectionTitle>About Me</SectionTitle>
      <p className="about-text">
        Enthusiastic and detail-oriented BTech Computer Science student with a strong foundation in
        programming, web development, and problem-solving. Passionate about building creative,
        user-friendly applications and continuously learning new technologies. Experienced in academic
        projects involving basic web technologies and other technologies like React JS and Tailwind CSS,
        with a growing interest in software development and UI design.
      </p>
    </div>
  );
}

function Schooling() {
  return (
    <div className="sec-block">
      <SectionTitle>Education</SectionTitle>
      {schoolingData.map((s) => (
        <div className="school-item" key={s.name + s.year}>
          <div className="school-name">{s.name}</div>
          <div className="school-degree">{s.degree}</div>
          <div className="school-meta">
            <span className="school-year">{s.year}</span>
            <span className="school-grade">{s.grade}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Projects() {
  return (
    <div className="sec-block">
      <SectionTitle>Projects</SectionTitle>
      {projectsData.map((p) => (
        <div className="project-item" key={p.name}>
          <div className="project-name">{p.name}</div>
          <div className="project-tech">{p.tech}</div>
          <a className="project-link" href={p.href} target="_blank" rel="noreferrer">{p.label}</a>
        </div>
      ))}
    </div>
  );
}

function Achievements() {
  return (
    <div className="sec-block">
      <SectionTitle>Extra-Curricular Achievements</SectionTitle>
      <table className="ach-table">
        <thead>
          <tr>
            <th>Year</th>
            <th>Event &amp; Institution</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {achievementsData.map((row) => (
            <tr key={row.year + row.event}>
              <td className="year-cell">{row.year}</td>
              <td>
                <strong>{row.event}</strong>
                {row.inst && <span className="inst-label">{row.inst}</span>}
              </td>
              <td>{row.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Main() {
  return (
    <main className="main">
      <About />
      <Schooling />
      <Projects />
      <Achievements />
    </main>
  );
}

function PageFooter() {
  return <footer className="pf">Mugdha Prabhu · Computer Science · 2025</footer>;
}

/* ── ROOT ── */
export default function Resume() {
  return (
    <>
      <style>{styles}</style>
      <div className="rw">
        <div className="page">
          <PageHeader />
          <div className="pb">
            <Sidebar />
            <Main />
          </div>
          <PageFooter />
        </div>
      </div>
    </>
  );
}