export const site = {
  name: "Faris ImadElden",
  nameAr: "فارس عماد الدين",
  role: "Software engineering student",
  email: "farisemad12@outlook.com",
  github: "https://github.com/Faris-Emad",
  githubHandle: "@Faris-Emad",
  repo: "https://github.com/Faris-Emad/Faris-Emad.github.io",
} as const

export const nav = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
] as const

export const stack = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "C++"] },
  { group: "Web", items: ["HTML & CSS", "React", "Tailwind CSS", "Node.js", "REST APIs"] },
  { group: "Data", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Linux", "Vite"] },
] as const

export type Project = {
  name: string
  year: string
  summary: string
  tags: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: "faris-emad.github.io",
    year: "2026",
    summary:
      "This site. A React and TypeScript single page with a WebGL2 fragment shader for the sky up top: domain-warped noise, Bayer dithering and a halftone print pass, all in one draw call. Built with Vite and deployed by GitHub Actions.",
    tags: ["React", "TypeScript", "Tailwind CSS", "WebGL2", "GitHub Actions"],
    links: [
      { label: "Source", href: "https://github.com/Faris-Emad/Faris-Emad.github.io" },
      { label: "Live", href: "https://faris-emad.github.io/" },
    ],
  },
]
