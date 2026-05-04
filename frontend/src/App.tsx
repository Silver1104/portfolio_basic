type Experience = {
  role: string
  company: string
  duration: string
  location: string
  details: string
}

type Project = {
  title: string
  stack: string
  date: string
  summary: string
}

const experiences: Experience[] = [
  {
    role: 'MERN Stack Development Intern',
    company: 'Ardent Computech Pvt. Ltd.',
    duration: 'Jun 2024 - Jul 2024',
    location: 'Kolkata, WB',
    details:
      'Built a full-stack customizable tour booking platform and explored customer-data visualization in the admin panel.',
  },
  {
    role: 'Backend Tech Intern',
    company: 'Macflins Mindcare Pvt. Ltd.',
    duration: 'May 2024 - Jul 2024',
    location: 'Kolkata, WB',
    details:
      'Handled backend development for a pre-built website, integrating new product pages and design requirements.',
  },
]

const projects: Project[] = [
  {
    title: 'Intrusion Detection System',
    stack: 'Flask, Python, ML, Cybersecurity',
    date: 'Apr 2026',
    summary:
      'Developed an AI-powered web app for network anomaly detection with feature extraction, model inference, and explainability.',
  },
  {
    title: 'AI Research Brief Generator',
    stack: 'LangChain, FastAPI, Python, NLP',
    date: 'Sep 2025',
    summary:
      'Created a production-ready research assistant using state-driven LLM pipelines and deployed scalable FastAPI endpoints.',
  },
  {
    title: 'Website Survey Analytics Tool',
    stack: 'NLP, Python, Scikit, HTML, CSS',
    date: 'Jan 2024',
    summary:
      'Built a website feedback plugin, trained NLP models for suggestion generation, and designed analytics dashboards.',
  },
  {
    title: 'Food Delivery Web App',
    stack: 'MongoDB, React, Express, Node.js',
    date: 'Apr 2024',
    summary:
      'Implemented an end-to-end MERN application with payment integration and an admin portal for content management.',
  },
]

const skills = {
  languages: ['C++', 'Python', 'Java', 'C', 'JavaScript', 'HTML/CSS', 'R'],
  frameworks: ['React', 'Node.js', 'Express', 'FastAPI', 'Tailwind CSS'],
  tools: ['Git', 'Google Cloud Platform', 'VS Code', 'Visual Studio', 'Postman'],
  libraries: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f4ff] via-[#f5f1ff] to-[#f7f4ff] text-slate-800">
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 mx-auto h-80 max-w-6xl bg-[radial-gradient(circle_at_20%_20%,rgba(167,139,250,0.25),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(196,181,253,0.22),transparent_40%)]" />
      <header className="sticky top-0 z-20 border-b border-violet-200/70 bg-[#faf7ff]/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-semibold tracking-tight text-violet-950">
            Raghav Poddar
          </a>
          <div className="hidden gap-5 text-sm font-medium text-violet-800/90 md:flex">
            <a href="#experience" className="hover:text-brand-600">Experience</a>
            <a href="#projects" className="hover:text-brand-600">Projects</a>
            <a href="#skills" className="hover:text-brand-600">Skills</a>
            <a href="#contact" className="hover:text-brand-600">Contact</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-10">
        <section className="rounded-2xl border border-violet-200/70 bg-white/85 p-8 shadow-[0_14px_35px_-20px_rgba(109,40,217,0.45)] backdrop-blur-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
            Software Engineer Portfolio
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-violet-950 md:text-4xl">
            Building practical AI and full-stack products.
          </h1>
          <p className="mt-4 max-w-3xl text-violet-900/80">
            Computer Science graduate focused on AI/ML and full-stack engineering. I build reliable,
            user-focused applications with simple and maintainable architecture.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <a className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700" href="mailto:raghavpoddar39@gmail.com">
              Email Me
            </a>
            <a className="rounded-lg border border-violet-200 bg-white/80 px-4 py-2 font-medium text-violet-900/85 hover:border-brand-500 hover:text-brand-700" href="https://github.com/Silver1104" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="rounded-lg border border-violet-200 bg-white/80 px-4 py-2 font-medium text-violet-900/85 hover:border-brand-500 hover:text-brand-700" href="https://linkedin.com/in/raghav-poddar-453297225" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-violet-200/70 bg-white/85 p-6 shadow-[0_12px_30px_-22px_rgba(76,29,149,0.5)]">
            <h2 className="text-xl font-semibold text-violet-950">Education</h2>
            <p className="mt-3 text-sm text-violet-900/80">
              <span className="font-medium text-violet-900">Heritage Institute of Technology</span>
              <br />
              B.Tech in CSE (AI + ML), DGPA: 8.9
              <br />
              2021 - 2025, Kolkata
            </p>
          </div>
          <div className="rounded-2xl border border-violet-200/70 bg-white/85 p-6 shadow-[0_12px_30px_-22px_rgba(76,29,149,0.5)]">
            <h2 className="text-xl font-semibold text-violet-950">Achievement</h2>
            <p className="mt-3 text-sm text-violet-900/80">
              <span className="font-medium text-violet-900">EnCode: Code to Innovate</span>
              <br />
              2nd Runner Up, IIT Guwahati (Dec 2023 - Jan 2024)
            </p>
          </div>
        </section>

        <section id="experience">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-violet-950">Experience</h2>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <article key={exp.role} className="rounded-xl border border-violet-200/70 bg-white/90 p-6 shadow-[0_12px_30px_-22px_rgba(76,29,149,0.5)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-violet-950">{exp.role}</h3>
                  <span className="text-sm text-violet-800/70">{exp.duration}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-brand-700">
                  {exp.company} - {exp.location}
                </p>
                <p className="mt-3 text-sm text-violet-900/80">{exp.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight text-violet-950">Projects</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="rounded-xl border border-violet-200/70 bg-white/90 p-6 shadow-[0_12px_30px_-22px_rgba(76,29,149,0.5)]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-violet-950">{project.title}</h3>
                  <span className="text-xs font-medium text-violet-800/70">{project.date}</span>
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-brand-700">
                  {project.stack}
                </p>
                <p className="mt-3 text-sm text-violet-900/80">{project.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="rounded-2xl border border-violet-200/70 bg-white/90 p-6 shadow-[0_12px_30px_-22px_rgba(76,29,149,0.5)]">
          <h2 className="text-2xl font-semibold tracking-tight text-violet-950">Technical Skills</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <SkillGroup title="Languages" items={skills.languages} />
            <SkillGroup title="Frameworks" items={skills.frameworks} />
            <SkillGroup title="Developer Tools" items={skills.tools} />
            <SkillGroup title="Libraries" items={skills.libraries} />
          </div>
        </section>

        <section id="contact" className="rounded-2xl border border-violet-200/70 bg-white/90 p-6 shadow-[0_12px_30px_-22px_rgba(76,29,149,0.5)]">
          <h2 className="text-2xl font-semibold tracking-tight text-violet-950">Contact</h2>
          <p className="mt-2 text-sm text-violet-900/80">
            Open to software engineering, backend, and AI-focused opportunities.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <a className="text-brand-700 hover:text-brand-600" href="tel:+916290399473">
              +91 6290399473
            </a>
            <a className="text-brand-700 hover:text-brand-600" href="mailto:raghavpoddar39@gmail.com">
              raghavpoddar39@gmail.com
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

type SkillGroupProps = {
  title: string
  items: string[]
}

function SkillGroup({ title, items }: SkillGroupProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-violet-800/70">{title}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-violet-200 bg-violet-50/80 px-3 py-1 text-xs font-medium text-violet-900/80"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default App
