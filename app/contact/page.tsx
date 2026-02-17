import { Contact } from "@/components/sections/Contact";
import { Navigation } from "@/components/Navigation";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <Contact />
      <Navigation />
    </main>
  );
}
