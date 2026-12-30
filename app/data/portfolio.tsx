import type { Job } from "@/types/Job";
import headshot from "@/public/images/ryan-soeyadi.webp";
import passwordLight from "@/public/images/1password-light.avif";
import passwordDark from "@/public/images/1password-dark.avif";
import gamesLight from "@/public/images/nyt-games-light.avif";
import gamesDark from "@/public/images/nyt-games-dark.avif";
import careLight from "@/public/images/nyt-care-light.avif";
import careDark from "@/public/images/nyt-care-dark.avif";

export const portrait = {
  src: headshot,
  alt: "Ryan Soeyadi Headshot",
};

export const about = (
  <>
    <p>
      In March 2020, I was a junior at Juilliard trying to figure out how to
      build an iOS app. I wanted to make it easier for conservatory students to
      find piano accompanists. I completely underestimated what it would take.
    </p>
    <p>
      I started teaching myself to code and took intro CS classes at Columbia
      through the Barnard-Columbia-Juilliard program. Nine months in, I applied
      to Columbia’s M.S. Bridge program.
    </p>
    <p>
      After finishing my bachelor’s in piano performance at Juilliard, I went
      from taking Java and data structures to studying systems programming,
      computer graphics, and more. I finished my master’s in computer science at
      Columbia in December 2024.
    </p>
    <p>
      I’m a <strong>software engineer at 1Password</strong>. When I’m not
      working, you’ll find me learning Rachmaninoff preludes or Grieg{" "}
      <em>Lyric Pieces</em>, running a 5K, or drinking coffee from Brandywine
      Coffee Roasters.
    </p>
  </>
);

// Listed in display order, newest first.
export const jobs: Job[] = [
  {
    company: "1Password",
    position: "Software Engineer",
    dates: "November 2026 - present",
    description: "Full-time · Remote",
    technologies: ["TypeScript", "React", "Rust", "Go", "GraphQL"],
    images: { light: passwordLight, dark: passwordDark },
  },
  {
    company: "The New York Times",
    position: "Software Engineer",
    dates: "November 2023 - November 2026",
    description:
      "I worked on the NYT Games team. I developed features like paywalls, CTAs, UI improvements, onboarding flows, retention experiments, and messaging systems to improve user experience and drive growth.",
    technologies: ["React", "TypeScript", "Redux", "GraphQL"],
    images: { light: gamesLight, dark: gamesDark },
  },
  {
    company: "The New York Times",
    position: "Software Engineering Intern",
    dates: "June 2023 - August 2023",
    description:
      "I worked in Care, where I developed new features for NYT's next generation of their proprietary customer care agent application.",
    technologies: ["React", "TypeScript", "tRPC", "GraphQL", "Next.js 12"],
    images: { light: careLight, dark: careDark },
  },
];
