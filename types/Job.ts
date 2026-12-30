type JobImage = {
  src: string;
  width: number;
  height: number;
};

export type Job = {
  company: string;
  position: string;
  dates: string;
  description: string;
  technologies: string[];
  images: {
    light: JobImage;
    dark?: JobImage;
  };
};
