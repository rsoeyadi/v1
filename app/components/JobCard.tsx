import Image from "next/image";
import type { Job } from "@/types/Job";

export default function JobCard({
  company,
  position,
  description,
  images,
  dates,
  technologies,
}: Job) {
  const { light, dark } = images;
  // Match the page gutters, the gap between columns, and the 1280px layout cap.
  const sizes = "(min-width: 1024px) calc(min(640px, 50vw) - 6.5rem), (min-width: 860px) calc(50vw - 3.5rem), calc(100vw - 3rem)";

  return (
    <div
      className="rounded overflow-hidden shadow-md hover:-translate-y-1 hover:scale-105 duration-300 hover:shadow-lg mb-10 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      tabIndex={0}
    >
      <div className="grid">
        <Image
          {...light}
          sizes={sizes}
          quality={78}
          alt={`${company} ${position}`}
          className={`col-start-1 row-start-1 h-auto w-full${dark ? " transition-opacity duration-300 dark:opacity-0" : ""}`}
        />
        {dark && (
          <Image
            {...dark}
            sizes={sizes}
            quality={78}
            alt=""
            aria-hidden
            className="col-start-1 row-start-1 h-auto w-full opacity-0 transition-opacity duration-300 dark:opacity-100"
          />
        )}
      </div>

      <div className="px-6 py-4">
        <div className="font-bold text-lg mb-2">{company}</div>
        <div className="text-sm font-bold mb-2">{position}</div>
        <p className="text-sm font-bold mb-2">{dates}</p>
        <p>{description}</p>
      </div>
      {technologies.length > 0 && (
        <div className="px-6 pt-4 pb-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2"
            >
              {technology}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
