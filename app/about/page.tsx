import { About } from "@/components/sections/About";
import { Navigation } from "@/components/Navigation";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <About />
      <Navigation />
    </main>
  );
}
