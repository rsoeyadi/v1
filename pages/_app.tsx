import type { AppProps } from "next/app";
import localFont from "next/font/local";
import "@/app/globals.css";

const inter = localFont({
  src: "../app/fonts/inter-common.woff2",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${inter.className} mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-24 py-12 md:py-20 lg:py-0 dark:text-slate-300`}
    >
      <Component {...pageProps} />
    </div>
  );
}
