import { profile } from "../data/profile";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-meta hero-meta-left">
        <span>{profile.location}</span>
        <span>{profile.degree}</span>
      </div>

      <div className="hero-copy">
        <h1 id="hero-title">
          Bara
          <span>Shurab</span>
        </h1>
        <p>
          I build practical web applications and study computer science at
          An-Najah National University, with a focus on software that solves a
          clear problem and is easy for people to use.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#work">
            See selected work
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <figure className="portrait-wrap">
        <img src={profile.portrait} alt={`Portrait of ${profile.name}`} />
        <figcaption>
          {profile.university} · Expected {profile.expectedGraduation}
        </figcaption>
      </figure>

      <div className="hero-meta hero-meta-right">
        <span>React / JavaScript</span>
        <span>Full-stack university project, 2025</span>
      </div>
    </section>
  );
}
