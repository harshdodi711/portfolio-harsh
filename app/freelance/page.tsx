import { Freelance } from "@/components/sections/Freelance";
import { Navigation } from "@/components/Navigation";

export default function FreelancePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <Freelance />
      <Navigation />
    </main>
  );
}
