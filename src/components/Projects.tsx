import { Doodle } from "@/components/Doodle"
import { ProjectCard } from "@/components/ProjectCard"
import { SectionHeading } from "@/components/SectionHeading"
import { projects } from "@/data/projects"

export function Projects() {
  return (
    <section className="block" id="projects">
      <Doodle name="cursor" />
      <Doodle name="star" />
      <div className="wrap">
        <SectionHeading num="01" title="Projects" sub="three things I’m working on" />
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
