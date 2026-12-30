import { Head, Html, Main, NextScript } from "next/document";

// Apply the existing preference before first paint, without waiting for React.
const themeScript = `
(() => {
  const root = document.documentElement;
  function apply(theme) {
    const dark = theme === 'dark' ||
      (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  }
  try { apply(localStorage.getItem('theme')); } catch {}
  document.addEventListener('click', event => {
    if (!event.target.closest('#theme-toggle')) return;
    const theme = root.classList.contains('dark') ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('theme', theme); } catch {}
  });
  window.addEventListener('storage', event => {
    if (event.key === 'theme' || event.key === null) apply(event.newValue);
  });
})();
`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
