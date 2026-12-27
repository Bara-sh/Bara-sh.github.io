import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Profile } from "./components/Profile";
import { Work } from "./components/Work";

export default function App() {
  return (
    <div className="site">
      <Header />
      <main id="top">
        <Hero />
        <section className="statement" aria-label="Introduction">
          <p>
            My work sits between clean interfaces and the logic behind them:
            planning the structure, connecting the data, and making the final
            experience feel straightforward.
          </p>
        </section>
        <Work />
        <Profile />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
