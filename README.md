# Portfolio Website

[ryansoeyadi.com](https://ryansoeyadi.com/) is built with Next.js, TypeScript, React, and Tailwind CSS.

## Editing the homepage

Edit [app/data/portfolio.tsx](app/data/portfolio.tsx) to update the portrait, About paragraphs, or work experience. Jobs and technology pills appear in array order. Each job has a light image and an optional dark image.

Import optimized images from [public/images](public/images) in the portfolio data file. Next.js gives each import a versioned URL and reads the dimensions automatically. The portrait renders at 200 × 200 pixels. Use matching aspect ratios for each pair of job images.

## Page performance

Next.js generates the homepage as static HTML with the Pages Router. Production disables the client runtime via `unstable_runtimeJS` in [pages/index.tsx](pages/index.tsx). The inline script in [pages/_document.tsx](pages/_document.tsx) restores the saved theme and handles the toggle. React event handlers on this page would require re-enabling hydration.

After a Next.js upgrade, check the production build with `yarn start`. Verify the homepage loads without external JavaScript and the theme toggle still works after refreshing. Development mode loads the Next.js runtime for live updates.

## Development

Run `yarn install --frozen-lockfile` and `yarn dev` to preview the site. Check changes with `yarn lint` and `yarn build`.

## Contact

[LinkedIn](https://www.linkedin.com/in/ryan-soeyadi/)
