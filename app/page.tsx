import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
    </main>
  );
}
