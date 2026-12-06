type SectionHeadingProps = {
  num: string
  title: string
  sub: string
}

export function SectionHeading({ num, title, sub }: SectionHeadingProps) {
  return (
    <div className="sec-head">
      <span className="num">{num}</span>
      <h2>{title}</h2>
      <span className="sec-sub">{sub}</span>
    </div>
  )
}
