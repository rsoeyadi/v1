import Head from "next/head";
import { about } from "@/app/data/portfolio";
import Experience from "@/app/components/Experience";
import Hero from "@/app/components/Hero";

// The only interaction is handled by the inline theme switcher in _document.
export const config = { unstable_runtimeJS: false };

const socialImage = "https://ryansoeyadi.com/images/social.jpg";

export default function Home() {
  const sections = [
    { id: "about", title: "About", component: <div tabIndex={0}>{about}</div> },
    { id: "experience", title: "Experience", component: <Experience /> },
  ];

  return (
    <div className="md:flex md:justify-between md:gap-4">
      <Head>
        <title>Ryan Soeyadi&apos;s Portfolio</title>
        <meta name="description" content="Ryan Soeyadi&apos;s portfolio website" />
        <meta name="application-name" content="Ryan Soeyadi | Software Engineer" />
        <meta name="generator" content="Next.js" />
        <meta name="keywords" content="Ryan Soeyadi,Soeyadi,Next.js,React,JavaScript,Software Engineer,Pianist,Juilliard Graduate,Web Development,Frontend Development,UI/UX,Musician,Classical Music,Programming,Coding" />
        <meta name="referrer" content="origin-when-cross-origin" />
        <meta name="color-scheme" content="light" />
        <meta name="creator" content="Ryan Soeyadi" />
        <meta name="publisher" content="Ryan Soeyadi" />
        <meta name="robots" content="noindex, follow, nocache" />
        <meta name="googlebot" content="index, nofollow, noimageindex, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />
        <meta name="format-detection" content="telephone=no, address=no, email=no" />
        <meta property="og:image" content={socialImage} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:image" content={socialImage} />
      </Head>
      <Hero />
      <div className="md:w-1/2 py-10">
        {sections.map(({ id, title, component }) => (
          <section id={id} key={id} className="scroll-mt-2.5">
            <div className="mb-10">
              <h1 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight">
                {title}
              </h1>
              {component}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
