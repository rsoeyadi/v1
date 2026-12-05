import { PortableTextBlock } from "sanity";

export type Job = {
  _id: string;
  createdAt: Date;
  company: string;
  position: string;
  dates: string[];
  images: { src: string; width: number; height: number }[];
  description: PortableTextBlock[];
  technologies: string[];
};
