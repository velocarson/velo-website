import type { CSSProperties } from "react";
import { content } from "@/app/content";

export default function HeroHeadline() {
  const { headline, headlineAccent } = content.hero;
  const words = headline.split(" ");
  const accentStart = headline.slice(0, headline.indexOf(headlineAccent)).split(" ").length - 1;
  const accentEnd = accentStart + headlineAccent.split(" ").length;
  return <h1 id="hero-title" aria-label={headline}>
    {words.map((word, index) => <span
      aria-hidden="true"
      className={`hero-type-word${index >= accentStart && index < accentEnd ? " hero-headline-accent" : ""}`}
      style={{ "--type-delay": `${.15 + index * .045}s` } as CSSProperties}
      key={index}
    >{word}{" "}</span>)}
  </h1>;
}
