import { portrait } from "@/app/data/portfolio";
import SocialLinks from "./SocialLinks";
import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";
import DarkModeButton from "./DarkMode";

export default function Hero() {
  return (
    <>
      <div
        className="
        max-md:grid max-md:place-items-center md:sticky md:top-0 md:flex md:max-h-screen md:w-1/2 md:flex-col md:py-10
      "
      >
        <h1 className="text-3xl sm:text-4xl font-bold">
          <Link href="/" prefetch={false}>Ryan Soeyadi</Link>
        </h1>
        <h2 className="mt-3 text-xl sm:text-xl font-medium">
          Software Engineer
        </h2>{" "}
        <div className="inline-block py-5">
          <DarkModeButton />
        </div>
        <div className="mt-5">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            className="aspect-square rounded-full object-cover"
            width={200}
            height={200}
            unoptimized
            priority
          />
        </div>
        <Navigation />
        <SocialLinks />
      </div>
    </>
  );
}
