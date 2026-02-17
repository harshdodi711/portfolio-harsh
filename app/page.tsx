import { Hero } from "@/components/sections/Hero";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <Hero />
      <Navigation />
    </main>
  );
}
