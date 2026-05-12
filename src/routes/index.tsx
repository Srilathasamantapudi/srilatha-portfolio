import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import ScrollProgress from "@/components/ScrollProgress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Srilatha Samantapudi — Full Stack Developer Portfolio" },
      { name: "description", content: "Portfolio of Srilatha Samantapudi — Full Stack Developer, MERN Stack Enthusiast, and Problem Solver crafting modern web experiences." },
      { property: "og:title", content: "Srilatha Samantapudi — Full Stack Developer" },
      { property: "og:description", content: "Elegant, modern portfolio showcasing full stack projects, coding achievements, and technical skills." },
    ],

  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      <footer className="py-10 text-center text-sm text-muted-foreground">
        <p>Designed & built with <span className="text-primary">♥</span> by Srilatha Samantapudi</p>
      </footer>
    </main>
  );
}
