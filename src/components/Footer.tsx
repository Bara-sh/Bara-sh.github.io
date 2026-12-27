import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer>
      <span>{profile.fullName}</span>
      <span>{profile.location}</span>
      <a href="#top">Back to top</a>
    </footer>
  );
}
