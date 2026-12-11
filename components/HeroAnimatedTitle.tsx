"use client";

import { Fragment, useEffect, useState, type CSSProperties } from "react";

const ROTATE_MS = 7000;

type HeroAnimatedTitleProps = {
  titles: string[];
};

export function HeroAnimatedTitle({ titles }: HeroAnimatedTitleProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (
      titles.length <= 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const interval = window.setInterval(
      () => setActive((index) => (index + 1) % titles.length),
      ROTATE_MS,
    );
    return () => window.clearInterval(interval);
  }, [titles.length]);

  return (
    <h1 className="hero-title">
      {titles.map((title, titleIndex) => {
        let wordIndex = 0;
        return (
          <span
            key={title}
            className={`hero-title-line${titleIndex === active ? " is-active" : ""}`}
            aria-hidden={titleIndex !== active}
          >
            {title.split("\n").map((line, lineIndex) => (
              <Fragment key={line}>
                {lineIndex > 0 ? <br /> : null}
                {line.split(" ").map((word) => {
                  const index = wordIndex++;
                  return (
                    <Fragment key={index}>
                      <span className="hero-word" style={{ "--i": index } as CSSProperties}>
                        {word}
                      </span>{" "}
                    </Fragment>
                  );
                })}
              </Fragment>
            ))}
          </span>
        );
      })}
    </h1>
  );
}
