import Image from "next/image";
import Link from "next/link";
import AgentLayer from "@/components/site/AgentLayer";
import AgentToggle from "@/components/site/AgentToggle";
import ClientReel from "@/components/site/ClientReel";
import Hero from "@/components/site/Hero";
import Pipeline from "@/components/site/Pipeline";
import { achievements, education, hireloop, jobs, marquee, person, skills, testimonial, voiceAssistant } from "@/content/site";

const Stack = ({ items }: { items: string[] }) => (
  <ul className="stack" aria-label="Built with">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>

      <header className="nav">
        <a href="#top" className="nav-name">
          Harsh Dodiya
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">
            Contact
          </a>
        </nav>
      </header>

      <main>
        <Hero />

        <div className="checker" aria-hidden="true" />
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy}>
              {marquee.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ))}
        </div>

        <section id="work" className="work">
          <div className="wrap section-head">
            <h2 data-build>AI that has to prove it.</h2>
            <p data-build>
              HireLoop screens resumes with a team of agents. Scroll to follow eight candidates through the pipeline.
            </p>
          </div>

          <h3 className="visually-hidden">HireLoop, step by step</h3>
          <Pipeline />

          <div className="wrap">
            <dl className="results">
              {hireloop.results.map(({ value, label }) => (
                <div key={label} data-build>
                  <dd>{value}</dd>
                  <dt>{label}</dt>
                </div>
              ))}
            </dl>
            <p className="results-note">{hireloop.resultsNote}</p>
            <ul className="decisions">
              {hireloop.decisions.map(({ title, detail }) => (
                <li key={title} data-build>
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
            <div className="project-foot" data-build>
              <Stack items={hireloop.stack} />
              <a className="button" href={hireloop.repo} target="_blank" rel="noreferrer">
                Read the HireLoop code
              </a>
            </div>
          </div>

          <div className="wrap voice">
            <div>
              <h3 data-build>An assistant you can talk to.</h3>
              <p data-build>
                Ask questions about your documents by voice or text, alone or in a shared room. Answers stream back word
                by word over WebSockets, with Deepgram listening and Cartesia speaking.
              </p>
              <div className="project-foot" data-build>
                <Stack items={voiceAssistant.stack} />
                <a className="button button-quiet" href={voiceAssistant.repo} target="_blank" rel="noreferrer">
                  Read the assistant code
                </a>
              </div>
            </div>
            <div>
              <div className="wave" aria-hidden="true">
              {Array.from({ length: 32 }, (_, i) => (
                <i key={i} style={{ "--h": (0.25 + 0.75 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21))).toFixed(3), "--i": i } as React.CSSProperties} />
              ))}
            </div>
            <ol className="flow">
              {voiceAssistant.flow.map(({ step, tool }) => (
                <li key={step}>
                  <strong>{step}</strong>
                  {tool}
                </li>
              ))}
            </ol>
            </div>
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="wrap section-head">
            <h2 data-build>Shipped, and in daily use.</h2>
          </div>
          <div className="wrap">
            {jobs.map(({ company, role, period, products }) => (
              <section key={company} className="job">
                <header data-build>
                  <h3>{company}</h3>
                  <p>{role}</p>
                  <p>{period}</p>
                </header>
                <div>
                  {products.map(({ name, what, metric, metricLabel, points, stack, link }) => (
                    <article key={name} className="product">
                      <div className="product-main">
                        <h4 data-build>
                          {name} <span>{what}</span>
                        </h4>
                        <ul data-build>
                          {points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                        <Stack items={stack} />
                        {link && (
                          <a className="link" href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        )}
                      </div>
                      <p className="product-metric" data-build>
                        <strong>{metric}</strong>
                        {metricLabel}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="clients" aria-labelledby="clients-title">
          <div className="wrap section-head">
            <h2 id="clients-title" data-build>
              Sites for real businesses.
            </h2>
            <p data-build>Designed, built and launched for clients and past employers. Open one to see it live.</p>
          </div>
          <ClientReel />
          <figure className="wrap quote">
            <blockquote data-build>“{testimonial.quote}”</blockquote>
            <figcaption>
              <strong>{testimonial.name}</strong>
              {testimonial.role}
            </figcaption>
          </figure>
        </section>

        <section id="about" className="about">
          <div className="wrap about-top">
            <div className="about-photo">
              <Image src="/site/harsh-lake.webp" alt="Harsh standing at a railing above a lake ringed by green hills" width={1085} height={1490} sizes="(max-width: 900px) 100vw, 44vw" />
            </div>
            <div className="about-text">
              <h2 data-build>An engineer who builds with AI.</h2>
              <p data-build>
                Three years of shipping full-stack products shape how I build agents: structured outputs, retries, evaluation
                suites, cost tracking, and a person in charge of the decisions that matter.
              </p>
              <p data-build>
                Day to day that means Python, FastAPI and LangGraph on one side, TypeScript and Next.js on the other,
                and the deployment work that joins them.
              </p>
              <h3>Education</h3>
              <ul className="ledger" data-build>
                {education.map(({ place, what, result, year }) => (
                  <li key={place}>
                    <strong>{place}</strong>
                    <span>
                      {what}, {result}
                    </span>
                    <span>{year}</span>
                  </li>
                ))}
              </ul>
              <h3>Recognition</h3>
              <ul className="ledger ledger-short" data-build>
                {achievements.map(({ what, year }) => (
                  <li key={what}>
                    <span>{what}</span>
                    <span>{year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="wrap skills">
            <h3 className="visually-hidden">Skills</h3>
            {skills.map(({ group, items }) => (
              <div key={group} data-build>
                <h4>{group}</h4>
                <p>{items.join(", ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Have something hard to build?</h2>
            <a className="contact-email" data-gather href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <ul>
              <li>
                <a href={person.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={person.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/blog" prefetch={false}>Blog</Link>
              </li>
              <li>
                <Link href="/" prefetch={false}>Old version</Link>
              </li>
              <li>
                <a href={person.resume} download>
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <div className="grain" aria-hidden="true" />
      <AgentToggle />
      <AgentLayer />
    </>
  );
}
