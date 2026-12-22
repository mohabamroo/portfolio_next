import Image from 'next/image'

const projects = [
  {
    title: "Preventia Care",
    description: "Care teams can monitor patients, exchange secure messages and review AI-assisted diagnoses in one place.",
    preview: "/img/projects/preventia.webp",
    technologies: [
      "Django REST",
      "Angular",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Celery",
      "Redis",
      "CircleCI"
    ],
    period: "2019 - 2021",
    team: "5-10 people"
  },
  {
    title: "Algomed Clinics",
    description: "More than 15,000 patients have used this platform to book primary care appointments in Canada.",
    preview: "/img/projects/algomed.webp",
    technologies: [
      "Django REST",
      "Angular",
      "Next.js",
      "PostgreSQL",
      "Docker",
      "ECS",
      "Sentry",
      "Twilio",
      "Mailjet",
      "Square",
      "Stripe",
      "AWS"
    ],
    period: "2020 - 2023",
    team: "20-30 people",
    featured:
      "https://www.cbc.ca/news/canada/nova-scotia/private-ns-medical-clinic-says-ease-health-care-system-1.6549725"
  },
  {
    title: "ChurchPlan",
    description: "Ten Canadian churches brought their administration and congregation tools together in one app.",
    preview: "/img/projects/churchplan.webp",
    services: "Web, Mobile, Backend, DevOps, Scrum, Product Management",
    technologies: [
      "Node.js",
      "Angular",
      "React Native",
      "MySQL",
      "Kubernetes",
      "DigitalOcean",
      "Firebase",
      "Codepush",
      "Bullmq",
      "Redis",
      "Sentry",
      "Twilio",
      "Mailjet",
      "Worldline"
    ],
    period: "2021 - 2023",
    team: "5-10 people"
  },
  {
    title: "Credify",
    description: "A mobile SDK and API collect financial data for a FastAPI service that builds a profile of spending habits.",
    preview: "/img/projects/credify.webp",
    technologies: [
      "Python",
      "FastAPI",
      "AWS",
      "Docker",
      "PostgreSQL",
      "DynamoDb",
      "Sentry",
      "Github Actions",
      "Terraform",
      "Docusourus",
      "Kafka/MSK"
    ],
    period: "2022 - 2023",
    team: "1-5 people"
  },
  {
    title: "Laivent",
    description: "Event organizers in Egypt can discover and book local artists, from singers to choreographers.",
    preview: "/img/projects/laivent.webp",
    technologies: ["Node.js", "Flutter", "MongoDB", "Docker", "AWS"],
    period: "2021 - 2022",
    team: "1-3 people"
  },
  {
    title: "Check Me",
    description: "Patients can book a blood draw with a partner lab for a visit within two hours.",
    preview: "/img/projects/checkme.webp",
    technologies: [
      "Node.js",
      "React Native",
      "Socket.io",
      "Firebase",
      "Redis",
      "DigitalOcean"
    ],
    period: "2020 - 2021",
    team: "1-5 people"
  },
  {
    title: "Buzzbot",
    description: "Advertisers can create campaigns, choose an audience and track performance live.",
    preview: "/img/projects/buzzbot.webp",
    technologies: [
      "Ruby on rails",
      "React Native",
      "Graphql",
      "Google Maps",
      "Facebook Ads"
    ],
    period: "2019 - 2020",
    team: "1-5 people"
  },
  {
    title: "Remoteplatz",
    description: "Companies can hire software engineers and manage their remote teams.",
    preview: "/img/projects/remoteplatz.webp",
    technologies: [
      "Django REST",
      "Vue.js",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Sentry",
      "Twilio",
      "Sendgrid",
      "Firebase"
    ],
    team: "1-5 people"
  }
];

function Project({ project }: { project: typeof projects[number] }) {
  return <article>
    <div className="screen">
      <Image unoptimized fill src={project.preview} alt={`${project.title} interface`} />
    </div>
    <h3>{project.title}</h3>
    <div className="tags" aria-label={`${project.title} technologies`}>
      {project.technologies.slice(0, 4).map(technology => <span key={technology}>{technology}</span>)}
    </div>
    <p>{project.description}</p>
    <details>
      <summary>Project details<span className="sr-only"> for {project.title}</span></summary>
      <p>{project.period && `${project.period} · `}Team of {project.team}</p>
      <p>{project.technologies.join(' · ')}</p>
      {project.featured && <a href={project.featured}>Read the CBC story</a>}
    </details>
  </article>
}

export default function ProjectsSection() {
  return <section id="projects">
    <h2>Selected work</h2>
    <div className="grid">
      {[1, 0, 2, 3].map(i => <Project key={projects[i].title} project={projects[i]} />)}
    </div>
    <details className="archive">
      <summary>More projects (4)</summary>
      <div className="grid">
        {projects.slice(4).map(project => <Project key={project.title} project={project} />)}
      </div>
    </details>
  </section>
}
