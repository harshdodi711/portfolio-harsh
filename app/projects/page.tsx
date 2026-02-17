import { Projects } from "@/components/sections/Projects";
import { Navigation } from "@/components/Navigation";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <Projects />
      <Navigation />
    </main>
  );
}
