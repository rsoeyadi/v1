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

  return (
    <div
      className="rounded overflow-hidden shadow-md hover:-translate-y-1 hover:scale-105 duration-300 hover:shadow-lg mb-10 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      tabIndex={0}
    >
      {/* Lazy images hidden with display:none wait until their theme is selected. */}
      <div style={{ aspectRatio: `${light.width} / ${light.height}` }}>
        <Image
          src={light}
          alt={`${company} ${position}`}
          loading="lazy"
          unoptimized
          className={`w-full h-full object-cover${dark ? " dark:hidden" : ""}`}
        />
        {dark && (
          <Image
            src={dark}
            alt={`${company} ${position}`}
            loading="lazy"
            unoptimized
            className="hidden dark:block w-full h-full object-cover"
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
