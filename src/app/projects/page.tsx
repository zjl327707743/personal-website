import { ParticleBackground } from "@/components/three/ParticleBackground";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { getProjects } from "@/lib/content";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <ParticleBackground />
      <div className="relative z-10 px-6 pt-32 pb-24">
        <div className="mx-auto max-w-6xl">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-300 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              A collection of projects I&apos;ve built and contributed to.
            </p>
          </div>

          <ProjectsGrid projects={projects} />
        </div>
      </div>
    </>
  );
}
