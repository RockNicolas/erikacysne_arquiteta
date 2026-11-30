import { Reveal } from "./Reveal";

interface HeadingProps {
  kicker?: string;
  title: string;
  highlight: string;
  className?: string;
}

export function Heading({ kicker, title, highlight, className }: HeadingProps) {
  return (
    <Reveal className={className}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="h2">
        {title} <em>{highlight}</em>
      </h2>
    </Reveal>
  );
}
