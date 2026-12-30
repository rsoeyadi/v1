import type { StaticImageData } from "next/image";

export type Job = {
  company: string;
  position: string;
  dates: string;
  description: string;
  technologies: string[];
  images: {
    light: StaticImageData;
    dark?: StaticImageData;
  };
};
