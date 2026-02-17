import { Blogs } from "@/components/sections/Blogs";
import { Navigation } from "@/components/Navigation";

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <Blogs />
      <Navigation />
    </main>
  );
}
