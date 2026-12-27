import { profile } from "../data/profile";

export function Header() {
  return (
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
        {profile.name}
      </a>
      <nav aria-label="Primary navigation">
        <a href="#work">Work</a>
        <a href="#profile">Profile</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="cv-link" href={profile.cv} download>
        Download CV
      </a>
    </header>
  );
}
