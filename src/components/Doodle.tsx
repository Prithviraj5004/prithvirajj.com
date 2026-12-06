import type { ReactNode } from "react"

export type DoodleName = "laptop" | "mouse" | "code" | "cursor" | "braces" | "star" | "plus"

// Hand-drawn sticker icons. Colours come from the theme tokens in index.css.
const shapes: Record<DoodleName, ReactNode> = {
  laptop: (
    <>
      <rect x="12" y="10" width="40" height="30" rx="3" fill="var(--sky)" />
      <path d="M6 40h52v6a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="var(--paper)" />
      <path d="M24 19l-6 6 6 6M40 19l6 6-6 6M35 18l-6 14" />
    </>
  ),
  mouse: (
    <>
      <rect x="20" y="8" width="24" height="46" rx="12" fill="var(--pink)" />
      <path d="M20 28h24M32 8v20" />
      <rect x="30" y="14" width="4" height="8" rx="2" fill="var(--paper)" />
    </>
  ),
  code: (
    <>
      <rect x="6" y="10" width="52" height="44" rx="4" fill="var(--paper)" />
      <path d="M6 14a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v10H6z" fill="var(--yellow)" />
      <circle cx="14" cy="17" r="1.8" fill="#111111" stroke="none" />
      <circle cx="21" cy="17" r="1.8" fill="#111111" stroke="none" />
      <circle cx="28" cy="17" r="1.8" fill="#111111" stroke="none" />
      <path d="M24 34l-6 6 6 6M40 34l6 6-6 6M35 32l-6 16" />
    </>
  ),
  cursor: <path d="M16 8v42l11-10 7 15 8-4-7-15h15z" fill="var(--paper)" />,
  braces: (
    <>
      <rect x="6" y="14" width="52" height="36" rx="6" fill="var(--mint)" />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fontFamily="Space Mono, monospace"
        fontSize="22"
        fontWeight="700"
        fill="#111111"
        stroke="none"
      >
        {"{ }"}
      </text>
    </>
  ),
  star: <path d="M32 6l6 20 20 6-20 6-6 20-6-20-20-6 20-6z" fill="var(--yellow)" />,
  plus: <path d="M26 8h12v18h18v12H38v18H26V38H8V26h18z" fill="var(--cobaltblue)" />,
}

export function Doodle({ name }: { name: DoodleName }) {
  return (
    <svg
      className={`doodle ${name}`}
      viewBox="0 0 64 64"
      fill="none"
      stroke="#111111"
      strokeWidth={3.5}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name]}
    </svg>
  )
}
