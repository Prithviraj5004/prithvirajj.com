import { Doodle } from "@/components/Doodle"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "@/components/SectionHeading"
import { facts } from "@/data/site"

export function About() {
  return (
    <section className="block" id="about">
      <Doodle name="code" />
      <Doodle name="plus" />
      <div className="wrap">
        <SectionHeading num="02" title="About" sub="the short version" />
        <div className="about-grid">
          <Card className="prose">
            <p>
             Hey I'm Prithviraj, 21 year old engineer who loves building products and gather information about new technologies.
            </p>
            <p>
             I'm still early on this path and will be learning and figuring out how things actually work.
             I like to discover new things and stuff.


            </p>
            <p>I'm open to full-time, internship, and contract opportunities.</p>
          </Card>
          <Card asChild className="facts">
            <dl>
              {facts.map((fact) => (
                <div className="row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </section>
  )
}
