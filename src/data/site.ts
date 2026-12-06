import type { ButtonProps } from "@/components/ui/button"

export type ContactLink = {
  label: string
  /** Leave empty until you have the link. Email example: "mailto:you@example.com" */
  href: string
  variant: ButtonProps["variant"]
}

export const contactLinks: ContactLink[] = [
  { label: "Email", href: "mailto:salunkeprithviraj00@gmail.com", variant: "default" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/prithviraj-salunke-b4a68b272/", variant: "yellow" },
  { label: "X", href: "https://x.com/Prithv111", variant: "mint" },
  { label: "GitHub", href: "https://github.com/Prithviraj5004", variant: "white" },
]

export const facts: { label: string; value: string }[] = [
  { label: "Studying", value: "Computer Engineering" },
  { label: "Interests", value: "Software development, AI/ML, programming, creative technology" },
  { label: "Learning", value: "Python → FastAPI → LLM APIs → AI Integration" },
  { label: "Online as", value: "Prithv111" },
  { label: "Based in", value: "India" },
]

export const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]
