import Image from "next/image";

const projects = [
  {
    name: "Autonomous",
    role: "DevOps Engineer",
    period: "2025 - 2026",
    category: "Deployment Platform",
    points: [
      "Built an automated deployment platform for backend, frontend, and database services.",
      "Developed dashboards for monitoring resources and managing projects.",
      "Implemented alerting for resource limit usage.",
      "Applied CI/CD and containerization practices across the delivery workflow.",
    ],
  },
  {
    name: "CodeCompass",
    role: "Full Stack Developer",
    period: "2025",
    category: "Coding Platform",
    points: [
      "Built a coding platform with real-time compiler support and multi-language execution.",
      "Enabled problem-solving flows, progress tracking, and leaderboards.",
      "Developed an admin dashboard for user and content management.",
      "Focused on interactive, practice-based learning experiences.",
    ],
  },
  {
    name: "Portify",
    role: "Frontend Developer",
    period: "2024 - 2025",
    category: "Portfolio Generator",
    points: [
      "Developed a portfolio generator platform with customizable templates.",
      "Built a responsive and dynamic interface using React.js.",
      "Enabled users to create and manage personal portfolios.",
      "Focused on clean UI/UX and modern web design principles.",
    ],
  },
  {
    name: "BaseLink",
    role: "Backend Developer",
    period: "2024",
    category: "Logistic Management System",
    points: [
      "Developed a backend system for logistics management using Spring Boot.",
      "Designed REST APIs for orders, users, and shipment processes.",
      "Integrated database handling for reliable system performance.",
      "Applied clean architecture principles for maintainable backend services.",
    ],
  },
];

const expertise = [
  "DevOps",
  "Backend",
  "Frontend",
  "Database",
  "Networking",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "CI/CD",
  "Spring Boot",
  "React.js",
  "REST APIs",
];

const education = [
  {
    school: "Royal University of Phnom Penh",
    program: "Bachelor of Information Technology",
    period: "2023 - 2026",
  },
  {
    school: "Institute of Science and Technology Advanced Development",
    program: "Full Stack Web Development",
    period: "2024 - 2026",
  },
  {
    school: "Foundation",
    program: "IT Professional",
    period: "2024 - 2026",
  },
];

const stats = [
  { value: "4", label: "Featured projects" },
  { value: "2024+", label: "Building systems" },
  { value: "2", label: "Languages: Khmer, English" },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Cheng Devith home">
            <Image
              className="brandPhoto"
              src="/profile.jpg"
              alt=""
              width={38}
              height={49}
              priority
            />
            <span>Cheng Devith</span>
          </a>
          <div className="navLinks">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <a className="navCta" href="/cheng-devith-cv.pdf">
              CV
            </a>
          </div>
        </nav>

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">DevOps Engineer / Full Stack Builder</p>
            <h1>Cheng Devith builds reliable delivery systems and practical web platforms.</h1>
            <p className="intro">
              Motivated IT student and DevOps enthusiast with hands-on experience
              in CI/CD pipelines, containerized applications, full-stack systems,
              and teaching technical concepts through practice.
            </p>
            <div className="heroActions">
              <a className="primaryButton" href="#projects">
                View Work
              </a>
              <a className="secondaryButton" href="/cheng-devith-cv.pdf">
                Download CV
              </a>
            </div>
          </div>

          <aside className="profilePanel" aria-label="Profile summary">
            <div className="portrait">
              <Image
                src="/profile.jpg"
                alt="Cheng Devith"
                width={827}
                height={1063}
                priority
              />
            </div>
            <div>
              <p className="panelLabel">Available focus</p>
              <h2>DevOps, backend APIs, and full-stack delivery</h2>
            </div>
            <div className="signalGrid">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="sectionHeader">
          <p className="eyebrow">Selected Work</p>
          <h2>Projects shaped around automation, learning, and scalable systems.</h2>
        </div>
        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.name}>
              <div className="projectMeta">
                <span>{project.category}</span>
                <span>{project.period}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="role">{project.role}</p>
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="splitSection" id="skills">
        <div>
          <p className="eyebrow">Expertise</p>
          <h2>Comfortable across infrastructure, APIs, interfaces, and databases.</h2>
          <div className="skillCloud">
            {expertise.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
        <div className="educationList">
          <p className="eyebrow">Education</p>
          {education.map((item) => (
            <article key={item.school}>
              <span>{item.period}</span>
              <h3>{item.program}</h3>
              <p>{item.school}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contactBand" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something dependable and useful.</h2>
          <p>
            Based in Mean Chey, Phnom Penh. Open to DevOps, backend, and full-stack
            engineering work.
          </p>
        </div>
        <div className="contactLinks">
          <a href="mailto:chengdevith5@gmail.com">chengdevith5@gmail.com</a>
          <a href="tel:+855973883672">0973883672</a>
          <a href="https://github.com/chengdevith" target="_blank" rel="noreferrer">
            github.com/chengdevith
          </a>
        </div>
      </section>
    </main>
  );
}
