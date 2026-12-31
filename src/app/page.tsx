import Image from "next/image";
import CopyEmail from "./CopyEmail";
import { caseStudies, experience, info, projects, skills } from "./colin.data";

const projectMeta = [
  { category: "MUSIC & TECHNOLOGY", number: "01", tags: ["React", "TypeScript", "Audius API"] },
  { category: "MUSIC & IDENTITY", number: "02", tags: ["React", "TypeScript", "Music"] },
  { category: "ART & COMMERCE", number: "03", tags: ["Web design", "Art"] },
  { category: "MUSIC & CULTURE", number: "04", tags: ["Web design", "Music"] },
];

const capabilities = [
  { number: "01", title: "Frontend", text: "React, TypeScript, JavaScript, and Next.js for applications ranging from scheduling tools to music players." },
  { number: "02", title: "Backend", text: "Node.js, SQL, Prisma, and PostgreSQL, with experience in Python, C#, and PHP." },
  { number: "03", title: "Product work", text: "Working with product and design teams on interfaces, collaboration features, and reporting." },
];

const external = { target: "_blank", rel: "noopener noreferrer" };

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Resume() {
  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="CB. Colin Baillie, home">
          CB<span>.</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="nav-contact" href="#contact" aria-label="Contact">
          <span className="nav-contact-label">Contact</span> <Arrow diagonal />
        </a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> COLIN BAILLIE / SOFTWARE ENGINEER, GREATER BOSTON</div>
            <h1 id="hero-title">Engineer.<br /><em>Producer.</em></h1>
            <p className="hero-description">
              I&apos;m the founding engineer at <a href="#myaura">MyAura</a>. I&apos;ve
              also built web applications for film production, healthcare, and
              finance, and I produce electronic music.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">View my work <Arrow /></a>
              <a className="text-link" href="#experience">Work experience <Arrow diagonal /></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-disc">
              <div className="disc-ring ring-one" />
              <div className="disc-ring ring-two" />
              <div className="disc-ring ring-three" />
              <div className="disc-center"><span>CB</span><small>SOFTWARE<br />&amp; SOUND</small></div>
            </div>
            <span className="art-star">✳</span>
            <span className="art-caption">REACT / TYPESCRIPT<br />MUSIC / FILM</span>
            <span className="art-index">WAKEFIELD, MASSACHUSETTS</span>
          </div>
          <div className="hero-bottom">
            <span>WEB DEVELOPMENT <span className="separator">/</span> MUSIC PRODUCTION</span>
            <a href="#work">SELECTED WORK <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="section-number">01 /</span> SELECTED WORK</p>
              <h2>Selected work<span className="accent">.</span></h2>
            </div>
            <p>Two products I&apos;ve worked on, then music, art, and web projects.</p>
          </div>

          <div className="case-studies">
            {caseStudies.map((study) => (
              <article className={`case-study ${study.image ? "" : "case-study--text"}`} id={study.company.toLowerCase()} key={study.company}>
                <div className="case-copy">
                  <p className="project-category">{study.role}</p>
                  <h3>{study.company}</h3>
                  <dl>
                    {study.points.map((point) => <div key={point.label}><dt>{point.label}</dt><dd>{point.text}</dd></div>)}
                  </dl>
                  <div className="tags">{study.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {study.link && <a className="text-link" href={study.link} {...external}>Visit {study.company} <Arrow diagonal /></a>}
                </div>
                {study.image && (
                  <div className="case-image">
                    <Image src={study.image} alt={`${study.company} sign-in screen`} width={1280} height={800} sizes="(max-width: 800px) 100vw, 55vw" />
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="project-grid">
            {projects.map((project, index) => {
              const meta = projectMeta[index];
              return (
                <a className="project-card" href={project.link} key={project.title} {...(project.link.startsWith("http") ? external : {})}>
                  <div className="project-visual">
                    <Image src={project.image} alt="" fill sizes="(max-width: 560px) 100vw, 50vw" />
                  </div>
                  <div className="project-info">
                    <div><p className="project-category">{meta.category} / {meta.number}</p><h3>{project.title}</h3></div>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="tags">{meta.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </a>
              );
            })}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-inner">
            <div className="about-title">
              <p className="eyebrow"><span className="section-number">02 /</span> ABOUT COLIN</p>
              <h2>About <em>me.</em></h2>
              <div className="about-stamp" aria-hidden="true"><span>✳</span> WAKEFIELD<br />MASSACHUSETTS</div>
            </div>
            <div className="about-copy">
              <p className="about-lead">I&apos;m a Greater Boston software engineer with experience across the frontend and backend.</p>
              <p>Today I&apos;m the founding engineer at MyAura. Before that, I worked on patient record search at 1up Health and film and television scheduling software at Cinapse.</p>
              <p>I&apos;m also an independent music producer and DJ, a film enthusiast, and a dad. My music has earned a Boston Music Awards nomination for Dance/Electronic Artist of the Year.</p>
              <a className="text-link" href="/Colin_Baillie_Resume_2026.pdf" {...external}>Get the full résumé <Arrow diagonal /></a>
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="section-number">03 /</span> WORK HISTORY</p><h2>Experience<span className="accent">.</span></h2></div>
            <p>Roles across social media, healthcare, film production, real estate, and travel. Select a role for details.</p>
          </div>
          <div className="experience-list">
            {experience.map((job) => (
              <details className="experience-item" key={job.company}>
                <summary><span className="experience-date">{job.dates}</span><span className="experience-role"><strong>{job.company}</strong><span>{job.jobTitle}{job.location && ` · ${job.location}`}</span></span><span className="experience-plus" aria-hidden="true">+</span></summary>
                <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}{"website" in job && <li><a href={job.website} {...external}>Visit {job.company} ↗</a></li>}</ul>
              </details>
            ))}
          </div>
          <div className="credentials">
            <div><span>EDUCATION</span><strong>University of Massachusetts Lowell</strong><p>B.S. in Computer Science, 2014</p><p>Malden Catholic High School, 2008</p></div>
            <div><span>BEYOND THE CODE</span><strong>Boston Music Awards nominee</strong><p>Dance/Electronic Artist of the Year, 2023</p></div>
            <div><span>ALSO PROUD OF</span><strong>Eagle Scout</strong><p>Boy Scouts of America, 2008</p></div>
          </div>
        </section>

        <section className="capabilities-section section-wrap" aria-labelledby="capabilities-title">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="section-number">04 /</span> WHAT I DO</p><h2 id="capabilities-title">The toolkit<span className="accent">.</span></h2></div>
            <p>Languages, frameworks, and the kind of work I do with them.</p>
          </div>
          <div className="capabilities-grid">
            {capabilities.map((item) => <article className="capability" key={item.number}><span>{item.number} /</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
          <details className="skills-details">
            <summary>More about my skills <span aria-hidden="true">+</span></summary>
            <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </details>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow"><span className="section-number">05 /</span> CONTACT</p>
            <div className="contact-row"><h2>Get in<br /><em>touch.</em></h2><a className="contact-circle" href={`mailto:${info.email}`} aria-label={`Email ${info.name}`}>↗</a></div>
            <div className="contact-bottom">
              <p>For software projects, music,<br />or anything else, reach me here.</p>
              <div className="contact-links">
                <a href={`tel:${info.cell.replace(/\D/g, "")}`}>{info.cell} <Arrow diagonal /></a>
                <a href={`mailto:${info.email}`}>{info.email} <Arrow diagonal /></a>
                <CopyEmail email={info.email} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer section-wrap"><a className="wordmark" href="#top">CB<span>.</span></a><p>© {new Date().getFullYear()} COLIN BAILLIE <span>·</span> WAKEFIELD, MA</p><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}
