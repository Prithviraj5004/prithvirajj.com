export type Project = {
  id: string
  index: string
  title: string
  description: string
  status: string
  tags: string[]
  color: "pink" | "yellow" | "mint"
  /** Add a URL when the project is ready to link. */
  href?: string
}

export const projects: Project[] = [
  {
    id: "ascii-horizon",
    index: "01",
    title: "Ascii Horizon Black Hole",
    description:
      "A black hole made of text. It follows your mouse, eats the letters in its path, and grows or shrinks as you scroll. Try it out and see the Magic. ",
    status: "Live on the web.",
    tags: ["Astronomy", "Text", "Animation"],
    color: "pink",
    href:"https://prithviraj5004.github.io/Ascii-Horizon/"
  },
  {
    id: "terminal-file-converter",
    index: "02",
    title: "Terminal File Converter",
    description:
      "A command-line tool that converts files locally, so no internet connection is required. It supports multiple file formats and is free.",
    status: "Comming Soon!",
    tags: ["Local", "CLI", "Free"],
    color: "yellow",
  },
  {
    id: "portfolio-v2",
    index: "03",
    title: "My Own Portfolio Website",
    description: "A ground-up redesign of prithvirajj.com, built and rebuilt in public. Simple UI and smooth animations.",
    status: "Live on the web.",
    tags: ["React", "Typescript", "Tailwind"],
    color: "mint",
    href: "https://prithvirajj.com",
  },
]