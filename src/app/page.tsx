import Header from "./components/header";
import Hero from "./components/hero";
import Experience from "./components/experience";
import Projects from "./components/projects";
import Writing from "./components/writing";
import About from "./components/about";
import GitHubContribution from "./components/githubCalendar";
import Contact from "./components/contact";
import Footer from "./components/footer";
import { HatchDivider } from "./components/section-divider";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto max-w-3xl border-x border-[var(--edge)]">
        <Header />
        <main>
          <Hero />
          <HatchDivider />
          <Experience />
          <HatchDivider />
          <Projects />
          <HatchDivider />
          <Writing />
          <HatchDivider />
          <About />
          <HatchDivider />
          <GitHubContribution />
          <HatchDivider />
          <Contact />
          <HatchDivider />
        </main>
        <Footer />
      </div>
    </div>
  );
}
