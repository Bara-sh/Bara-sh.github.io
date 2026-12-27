import { profile } from "../data/profile";

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Have a project, internship, or idea worth discussing?</h2>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          github.com/Bara-sh
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn profile
        </a>
      </div>
    </section>
  );
}
