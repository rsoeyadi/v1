import { jobs } from "@/app/data/portfolio";
import JobCard from "./JobCard";

export default function Experience() {
  return (
    <div>
      {jobs.map((job) => (
        <JobCard key={`${job.company}-${job.dates}`} {...job} />
      ))}
    </div>
  );
}
