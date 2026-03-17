import Navbar from "@/app/components/Navbar";
import Intro from "@/app/components/Intro";
import About from "@/app/components/About";
import Projects from "@/app/components/Projects";

export default function Home() {
  return (
    <main className="relative min-height-screen">
      <Navbar />
      <Intro />
      <About />
      <Projects />
    </main>
  );
}