import { focusAreas, profile, skillGroups } from "../data/profile";

export function Profile() {
  return (
    <section className="section profile" id="profile" aria-labelledby="profile-title">
      <div className="section-heading">
        <h2 id="profile-title">Profile</h2>
        <p>
          A CAP student building toward software engineering through coursework,
          projects, and university hackathons.
        </p>
      </div>

      <div className="profile-grid">
        <div className="education">
          <h3>Education</h3>
          <p className="education-title">{profile.degree}</p>
          <p>{profile.university}</p>
          <p>Started September 2024 · Expected graduation {profile.expectedGraduation}</p>
          <p className="education-note">
            Relevant study includes artificial intelligence, web development,
            and databases. After the second year, CAP students choose between
            an artificial intelligence track and a software engineering track.
          </p>
        </div>

        <div className="focus">
          <h3>Current focus</h3>
          <ul>
            {focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="skills" aria-label="Skills">
        {skillGroups.map((group) => (
          <div className="skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.items}</p>
          </div>
        ))}
      </div>

      <div className="languages">
        <span>Arabic — native</span>
        <span>English — intermediate</span>
        <span>University hackathon participant</span>
      </div>
    </section>
  );
}
