import { Doodle } from "@/components/Doodle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const now = [
  { tag: "Learning", color: "yellow", text: "Python → FastAPI → LLM " },
  { tag: "Making", color: "mint", text: "A Tool that converts file locally" },
  { tag: "Posting", color: "orange", text: "The journey on X and LinkedIn" },
]

export function Hero() {
  return (
    <section className="wrap hero">
      <Doodle name="laptop" />
      <div className="hero-grid">
        <div className="rise">
          <Badge>Curious Builder · India</Badge>
          <h2>
            HI, I'M <span className="hl">PRITHVIRAJ</span> SALUNKE
          </h2>
          <p className="lead">
            I’m interested in software development, AI/ML, programming and creative technology.
            Right now I’m learning in public and building things one small project at a time.
          </p>
          <div className="actions">
            <Button asChild variant="outline">
              <a href="#projects">See projects ↓</a>
            </Button>
            <Button asChild variant="white">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button asChild variant="mint">
              <a href="#contact">Open for Roles.</a>
            </Button>
          </div>
        </div>

        <Card asChild className="now rise d2">
          <aside aria-label="What I’m up to">
            <span className="sticker">figuring out as I go</span>
            <p className="label">Right now</p>
            <ul>
              {now.map((item) => (
                <li key={item.tag}>
                  <span className="tag" style={{ background: `var(--${item.color})` }}>
                    {item.tag}
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </aside>
        </Card>
      </div>
    </section>
  )
}
