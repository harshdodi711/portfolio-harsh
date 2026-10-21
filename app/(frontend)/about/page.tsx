import AboutView from "@/modules/about/AboutView";
import {
  getAchievements,
  getEducation,
  getExperience,
  getProfile,
  getSkills,
} from "@/lib/cms";

export default async function AboutPage() {
  const [profile, experience, education, skills, accomplishments] =
    await Promise.all([
      getProfile(),
      getExperience(),
      getEducation(),
      getSkills(),
      getAchievements(),
    ]);

  return (
    <AboutView
      profile={profile}
      experience={experience}
      education={education}
      skills={skills}
      accomplishments={accomplishments}
    />
  );
}
