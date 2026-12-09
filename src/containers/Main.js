import React, {useEffect} from "react";
import {
  profile,
  facts,
  pipeline,
  focus,
  projects,
  moreWork,
  stack,
  experience,
  education,
  certifications
} from "../portfolio";
import {useLocalStorage} from "../hooks/useLocalStorage";

const resumeUrl = `${process.env.PUBLIC_URL}/${profile.resumeFile}`;

const nav = [
  {href: "#work", label: "Work"},
  {href: "#stack", label: "Stack"},
  {href: "#experience", label: "Experience"},
  {href: "#contact", label: "Contact"}
];

const systemPrefersDark = () => {
  const query =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)");
  return Boolean(query && query.matches);
};

const Header = ({theme, onToggle}) => (
  <header className="site-header">
    <div className="wrap site-header__inner">
      <a className="brand" href="#top">
        <span className="brand__mark" aria-hidden="true">
          ND
        </span>
        <span className="brand__name">{profile.shortName}</span>
      </a>
      <nav className="site-nav" aria-label="Sections">
        {nav.map(item => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="theme-toggle"
        onClick={onToggle}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      >
        {theme === "dark" ? "Light" : "Dark"}
      </button>
    </div>
  </header>
);

const Hero = () => (
  <section className="hero" id="top">
    <div className="wrap">
      <p className="eyebrow">
        {profile.role} · {profile.field} · {profile.location}
      </p>
      <h1>{profile.headline}</h1>
      <p className="lede">{profile.intro}</p>
      <div className="actions">
        <a className="btn btn--primary" href={resumeUrl} download>
          Download CV
        </a>
        <a className="btn" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <a className="btn btn--quiet" href={profile.github}>
          GitHub
        </a>
      </div>
      <dl className="facts">
        {facts.map(fact => (
          <div key={fact.label}>
            <dt>{fact.value}</dt>
            <dd>{fact.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const Pipeline = () => (
  <section className="pipeline" aria-labelledby="pipeline-title">
    <div className="wrap">
      <h2 id="pipeline-title" className="pipeline__title">
        Where my code sits: from the facility record to the national report
      </h2>
      <ol className="pipeline__track">
        {pipeline.map((node, index) => (
          <li key={node.title} className="pipeline__node">
            <span className="pipeline__step">
              {String(index + 1).padStart(2, "0")} {node.step}
            </span>
            <strong>{node.title}</strong>
            <span className="pipeline__detail">{node.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Focus = () => (
  <section className="section" aria-labelledby="focus-title">
    <div className="wrap">
      <h2 id="focus-title" className="section__title">
        What I work on
      </h2>
      <div className="focus-grid">
        {focus.map(item => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Chips = ({items, primary = []}) => (
  <ul className="chips">
    {primary.map(item => (
      <li key={item} className="chip chip--primary">
        {item}
      </li>
    ))}
    {items.map(item => (
      <li key={item} className="chip">
        {item}
      </li>
    ))}
  </ul>
);

const Work = () => (
  <section className="section" id="work" aria-labelledby="work-title">
    <div className="wrap">
      <h2 id="work-title" className="section__title">
        Selected work
      </h2>
      <div className="projects">
        {projects.map(project => (
          <article key={project.name} className="project">
            <header className="project__head">
              <p className="project__kind">{project.kind}</p>
              <h3>{project.name}</h3>
              <p className="project__context">{project.context}</p>
            </header>
            <div className="project__body">
              <p className="project__summary">{project.summary}</p>
              <ul className="points">
                {project.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={project.stack} />
            </div>
          </article>
        ))}
      </div>
      <h3 className="subhead">Other platforms</h3>
      <dl className="more-work">
        {moreWork.map(item => (
          <div key={item.name}>
            <dt>{item.name}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const Stack = () => (
  <section className="section" id="stack" aria-labelledby="stack-title">
    <div className="wrap">
      <h2 id="stack-title" className="section__title">
        Stack
      </h2>
      <dl className="stack">
        {stack.map(row => (
          <div key={row.group} className="stack__row">
            <dt>{row.group}</dt>
            <dd>
              <Chips items={row.items} primary={row.primary} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const Experience = () => (
  <section className="section" id="experience" aria-labelledby="exp-title">
    <div className="wrap">
      <h2 id="exp-title" className="section__title">
        Experience
      </h2>
      <ol className="timeline">
        {experience.map(job => (
          <li key={job.role + job.date} className="job">
            <p className="job__date">{job.date}</p>
            <div>
              <h3>{job.role}</h3>
              <p className="job__company">{job.company}</p>
              <ul className="points">
                {job.points.map(point => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="two-col">
        <div>
          <h3 className="subhead">Education</h3>
          <ul className="plain">
            {education.map(item => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>
                  {item.place}, {item.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="subhead">Certifications</h3>
          <ul className="plain plain--tight">
            {certifications.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="contact" id="contact" aria-labelledby="contact-title">
    <div className="wrap">
      <h2 id="contact-title">
        {profile.available
          ? "Open to backend and health information systems roles."
          : "Get in touch."}
      </h2>
      <p className="lede">
        If you run an EMR, a DHIS2 instance or a reporting pipeline that needs
        an engineer who knows the programme side as well, write to me.
      </p>
      <ul className="contact__list">
        <li>
          <span>Email</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <span>Phone</span>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            {profile.phone}
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={profile.github}>{profile.github.replace("https://", "")}</a>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href={profile.linkedin}>linkedin.com/in/nzeh-daniel-6128a9128</a>
        </li>
      </ul>
    </div>
  </section>
);

const Main = () => {
  const [storedTheme, setStoredTheme] = useLocalStorage("theme", null);
  const theme = storedTheme || (systemPrefersDark() ? "dark" : "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <Header
        theme={theme}
        onToggle={() => setStoredTheme(theme === "dark" ? "light" : "dark")}
      />
      <main>
        <Hero />
        <Pipeline />
        <Focus />
        <Work />
        <Stack />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
};

export default Main;
