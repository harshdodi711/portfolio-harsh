import HomeView from "@/modules/home/HomeView";
import { getHomepageTestimonials, getProfile, getProjects } from "@/lib/cms";

export default async function Home() {
  const [profile, projects, testimonials] = await Promise.all([
    getProfile(),
    getProjects(),
    getHomepageTestimonials(),
  ]);

  return (
    <HomeView
      profile={profile}
      featuredProjects={projects.filter((p) => p.featured)}
      testimonials={testimonials}
    />
  );
}
