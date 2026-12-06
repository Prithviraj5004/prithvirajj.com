import type { CSSProperties } from "react"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/data/projects"

export function ProjectCard({ project }: { project: Project }) {
  const { index, title, description, status, tags, color, href } = project
  return (
    <article className="proj" style={{ "--c": `var(--${color})` } as CSSProperties}>
      <div className="top">
        <span className="idx">{index}</span>
        <Badge>{status}</Badge>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {href ? (
        <a className="plink" href={href} target="_blank" rel="noopener noreferrer">
          <span>View project</span>
          <span>↗</span>
        </a>
      ) : (
        <span className="plink soon">Link coming soon</span>
      )}
    </article>
  )
}
