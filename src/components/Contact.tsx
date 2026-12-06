import { Doodle } from "@/components/Doodle"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SectionHeading } from "@/components/SectionHeading"
import { contactLinks } from "@/data/site"

export function Contact() {
  return (
    <section className="block" id="contact">
      <Doodle name="mouse" />
      <Doodle name="braces" />
      <div className="wrap">
        <SectionHeading num="03" title="Contact" sub="say hi" />
        <Card className="contact">
          <h3>Want to collaborate?</h3>
          <p>
           Looking to hire or build something together? My inbox is open.
          </p>
          <div className="actions">
            {contactLinks.map(({ label, href, variant }) => (
              <Button key={label} asChild variant={variant}>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("mailto:")
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {label}
                  </a>
                ) : (
                  <a aria-disabled="true" role="link">
                    {label} <span className="ph">add link</span>
                  </a>
                )}
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
