import Image from 'next/image'
import ProjectsSection from './components/projects'

const roles = [
  ['2022', 'Team lead', 'Preventia Technologies'],
  ['2021', 'Senior software engineer', 'Thndr'],
  ['2020', 'Full-stack engineer', 'Everestminds'],
  ['2019', 'BSc in Mechatronics Engineering', 'GUC'],
  ['2017', 'Web developer', 'Freelance'],
]
const profiles = [
  ['GitHub', 'https://github.com/mohabamroo'],
  ['LinkedIn', 'https://www.linkedin.com/in/mohab-amr/'],
  ['Medium', 'https://medium.com/@ezio_auditoreOo'],
  ['Facebook', 'https://www.facebook.com/mohab.amr/'],
  ['Contra', 'https://contra.com/mohab_amr_nzna3l55'],
  ['Upwork', 'https://www.upwork.com/freelancers/~017199663769814810'],
  ['Freelancer.com', 'https://www.freelancer.com/u/mohabamr'],
  ['Turing.com', 'https://matching.turing.com/developer-resume-preview/5e3f81933ce6ca4486850f3823775f51d69c89a7c9'],
  ['wellfound', 'https://wellfound.com/u/mohab-amr'],
]

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header id="top">
      <a className="brand" href="#top" aria-label="Mohab Amr home">MA<span>.</span></a>
      <nav aria-label="Main">
        <a href="#projects">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
      </nav>
    </header>
    <main id="main">
      <div className="hero">
        <div>
          <div className="label">Full-stack engineer</div>
          <h1>Mohab Amr<span>.</span></h1>
          <p>I build web and mobile apps, from the screens patients use to book a visit to the APIs that connect their care teams.</p>
          <div className="actions">
            <a className="button" href="#projects">View work <span aria-hidden="true">↓</span></a>
            <a href="/assets/resume.pdf" download>Download CV</a>
          </div>
        </div>
        <div className="portrait"><Image priority unoptimized fill src="/img/profile.jpg" alt="Mohab Amr" /></div>
      </div>
      <section className="credibility" aria-label="At a glance">
        <div><strong>6+</strong><span>years building products</span></div>
        <div><strong>20+</strong><span>projects shipped</span></div>
        <div><strong>15k</strong><span>patients served</span></div>
        <div><strong>3</strong><span>product domains</span></div>
      </section>
      <ProjectsSection />
      <section id="about" className="grid">
        <div>
          <h2>About me</h2>
          <p>I started freelancing while studying mechatronics. Since then, I’ve worked on more than 20 projects with teams building healthcare, finance and entertainment products.</p>
          <h3 id="hobbies">Away from the keyboard</h3>
          <p>I write, edit photos and make time for books, films and anime.</p>
        </div>
        <div><h2>Experience</h2>
          {roles.map(([year, role, place]) => <div className="role" key={year}>
            <time>{year}</time><div><strong>{role}</strong><br />{place}</div>
          </div>)}
        </div>
      </section>
      <section id="services">
        <h2>How I can help</h2>
        <div className="services">
        <div className="service-card"><h3>Web & mobile</h3><p>From early user testing to shipping apps with React, Next.js, Angular and React Native.</p></div>
        <div className="service-card"><h3>Backend</h3><p>REST APIs, data models and service architecture with Node.js, Django and PostgreSQL.</p></div>
        <div className="service-card"><h3>Infrastructure</h3><p>Deployment pipelines with Docker, Kubernetes and Helm on AWS, Google Cloud and DigitalOcean.</p></div>
        </div>
      </section>
    </main>
    <footer id="contact">
      <div className="label">Contact</div>
      <h2>Have a project in mind?</h2>
      <a className="email" href="mailto:mohabamr1@gmail.com">mohabamr1@gmail.com</a>
      <div className="links">{profiles.map(([name, url]) => <a key={name} href={url}>{name}</a>)}</div>
      <a href="#top">Back to top ↑</a>
    </footer>
  </>
}
