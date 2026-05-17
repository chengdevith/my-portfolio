import Image from "next/image";
import SmoothScroll from "./SmoothScroll";
import ThemeToggle from "./ThemeToggle";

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
  "Go",
  "Python",
  "FastAPI",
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
      <SmoothScroll />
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
            <ThemeToggle />
          </div>
        </nav>

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">DevOps Engineer / Full Stack Builder</p>
            <h1> Builds reliable delivery systems and practical web platforms.</h1>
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
          <a href="mailto:chengdevith5@gmail.com" aria-label="Email Cheng Devith" title="Email">
            @
          </a>
          <a href="tel:+855973883672" aria-label="Call Cheng Devith" title="Phone">
            #
          </a>
          <a
            href="https://github.com/chengdevith"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.93.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.31 9.31 0 0 1 12 6.97c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.14 10.14 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/cheng-devith-6505453b6/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            in
          </a>
        </div>
      </section>
    </main>
  );
}
