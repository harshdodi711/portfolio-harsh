import { Education } from "@/components/sections/Education";
import { Accomplishments } from "@/components/sections/Accomplishments";
import { Navigation } from "@/components/Navigation";

export default function EducationPage() {
  return (
    <main className="min-h-screen bg-gradient-luxury-subtle">
      <Navigation />
      <Education />
      <Accomplishments />
    </main>
  );
}
