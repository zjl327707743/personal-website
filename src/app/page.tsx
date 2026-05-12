import { ParticleBackground } from "@/components/three/ParticleBackground";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { getFeaturedProjects, getProfile } from "@/lib/content";

export default async function Home() {
  const [profile, featuredProjects] = await Promise.all([
    getProfile(),
    getFeaturedProjects(),
  ]);

  return (
    <>
      <ParticleBackground />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills skills={profile.skills} />
      <Projects projects={featuredProjects} />
      <Experience experience={profile.experience} />
      <Contact profile={profile} />
    </>
  );
}
