import { Projects } from "@/components/sections/Projects";
import { Navigation } from "@/components/Navigation";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gradient-luxury-subtle">
      <Navigation />
      <Projects />
    </main>
  );
}
