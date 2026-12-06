import { ThemeToggle } from "@/components/ThemeToggle"
import { navLinks } from "@/data/site"

export function Navbar() {
  return (
    <header className="site">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="logo">PS</span>
          <span className="name">Prithviraj</span>
        </a>
        <nav className="nav-right" aria-label="Sections">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
