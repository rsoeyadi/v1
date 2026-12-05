import { profile as p, concepts } from './content.mjs';
import { imageSources } from '../scripts/responsive-images.mjs';

export const socials = (className = '') => `
  <nav class="socials ${className}" aria-label="Social profiles">
    ${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.name}</a>`).join('')}
  </nav>`;

const tech = j => `<p class="technologies">${j.skills.join(' / ')}</p>`;
const work = (heading = 'Experience') => `
  <section id="experience" class="work-section">
    <h2>${heading}</h2>
    ${p.jobs.map(j => `
      <article class="work-record">
        <div class="work-heading"><h3>${j.role}</h3><p>${j.date}</p></div>
        <p class="work-company">The New York Times, ${j.team}</p>
        <p>${j.text}</p>
        ${tech(j)}
      </article>`).join('')}
  </section>`;
const story = () => `<p>${p.origin}</p><p>${p.bridge}</p><p>${p.masters}</p>`;
const toolbar = slug => `
  <div class="collection-bar">
    <a href="/">All four designs</a>
    <label><span>Viewing</span><select aria-label="Choose a website concept" data-concept-picker>
      ${concepts.map(c => `<option value="/${c.slug}" ${slug === c.slug ? 'selected' : ''}>${c.name}</option>`).join('')}
    </select></label>
  </div>`;
const bottom = () => `<footer id="connect" class="plain-footer">${socials()}<a href="#top">Back to top</a></footer>`;

export function counterpoint() {
  const whiteNotes = [60, 62, 64, 65, 67, 69, 71, 72];
  const blackNotes = [{n:61,p:1},{n:63,p:2},{n:66,p:4},{n:68,p:5},{n:70,p:6}];
  return `
    <header class="recital-header"><a href="#top">Ryan Soeyadi</a><nav aria-label="Main navigation"><a href="#about">Biography</a><a href="#experience">Engineering</a><a href="#piano">Piano</a></nav></header>
    <main id="main">
      <figure class="recital-poster">
        <img ${imageSources('social', '(max-width: 560px) 645px, (max-width: 800px) 810px, calc(100vw - 48px)')} width="4128" height="2752" alt="Ryan Soeyadi standing outside in a suit" fetchpriority="high">
        <h1>Ryan<br> Soeyadi</h1>
        <figcaption><p>Software engineer<br> The New York Times Games</p><p>Pianist<br> The Juilliard School</p></figcaption>
      </figure>
      <div class="recital-program">
        <section id="about" class="recital-biography"><h2>Program notes</h2>${story()}</section>
        <aside class="recital-education"><h2>Education</h2><dl><dt>Columbia University</dt><dd>M.S., Computer Science<br> December 2024</dd><dt>The Juilliard School</dt><dd>Bachelor’s, Piano Performance</dd></dl><img ${imageSources('ryan', '125px')} alt="Portrait of Ryan Soeyadi" width="1000" height="1000" loading="lazy"></aside>
        ${work('Engineering at The Times')}
        <section id="piano" class="recital-piano"><div><h2>At the piano</h2><p>${p.piano}</p><a class="underlined" href="${p.links[2].url}" target="_blank" rel="noopener noreferrer">Listen on YouTube</a></div><div class="piano-instrument"><div class="piano-keys" role="group" aria-label="Playable piano octave">${whiteNotes.map((n,i)=>`<button class="piano-white" type="button" data-note="${n}" aria-label="Play ${['C','D','E','F','G','A','B','high C'][i]}"><span>${['C','D','E','F','G','A','B','C'][i]}</span></button>`).join('')}${blackNotes.map(k=>`<button type="button" class="piano-black" style="--key-position:${k.p}" data-note="${k.n}" aria-label="Play ${({61:'C sharp',63:'D sharp',66:'F sharp',68:'G sharp',70:'A sharp'})[k.n]}"></button>`).join('')}</div><p>Try the keys. My recordings are on YouTube.</p></div></section>
        ${bottom()}
      </div>
    </main>`;
}

const fileIcon = kind => `<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M7 2h24l10 10v38H7z" fill="white" stroke="currentColor" stroke-width="2"/><path d="M31 2v11h10" fill="none" stroke="currentColor" stroke-width="2"/>${kind==='piano'?'<path d="M15 25h18v16H15zM21 25v16M27 25v16M19 25v8M25 25v8M31 25v8" fill="none" stroke="currentColor" stroke-width="2"/>':'<path d="M15 23h18M15 29h18M15 35h14" stroke="currentColor" stroke-width="2"/>'}</svg>`;
const window = (id, title, body, open = false, extra = '') => `
  <section class="desktop-window ${extra}" id="window-${id}" data-window="${id}" aria-labelledby="title-${id}" ${open ? '' : 'hidden'}>
    <div class="window-titlebar" data-window-drag><button type="button" class="window-close" data-close-window="${id}" aria-label="Close ${title}">×</button><h2 id="title-${id}">${title}</h2><span aria-hidden="true"></span></div>
    <div class="window-content" tabindex="0" role="region" aria-label="${title} contents">${body}</div>
  </section>`;

export function playfield() {
  const items = [{id:'intro',label:'About me'},{id:'work',label:'Experience'},{id:'education',label:'Education'},{id:'piano',label:'Piano'}];
  return `
    <noscript><style>.desktop-window[hidden]{display:block!important}.desktop-window{position:static!important;max-width:none!important;width:100%!important;margin-bottom:30px}.window-content{max-height:none}.desktop-files,.window-close,.desktop-inline-buttons,[data-reset-windows],.desktop-dock>p{display:none!important}</style></noscript>
    <main id="main" class="desktop">
      <header class="desktop-menubar"><h1 class="desktop-owner">Ryan Soeyadi</h1><span class="desktop-menu-subtitle">Personal desktop</span><button type="button" data-reset-windows>Reset windows</button></header>
      <div class="desktop-workspace">
        <nav class="desktop-files" aria-label="Open a file">${items.map(i=>`<button type="button" data-open-window="${i.id}" aria-controls="window-${i.id}" aria-expanded="${i.id==='intro'||i.id==='piano'}">${fileIcon(i.id)}<span>${i.label}</span></button>`).join('')}</nav>
        ${window('intro','About me',`<div class="desktop-introduction"><h3 class="desktop-greeting">Hi, I’m Ryan.</h3><p>I’m a software engineer on the Games team at The New York Times. I also have a bachelor’s in Piano Performance from Juilliard.</p><p>${p.origin}</p><p>I studied computer science at Columbia, graduating with a master’s in December 2024.</p><div class="desktop-inline-buttons"><button type="button" data-open-window="work" aria-controls="window-work">Open experience</button><button type="button" data-open-window="education" aria-controls="window-education">Open education</button></div>${socials()}</div>`,true,'window-intro')}
        ${window('work','Experience',work('The New York Times'),false,'window-work')}
        ${window('education','Education',`<h3>From Juilliard to Columbia</h3><p>${p.bridge}</p><p>${p.masters}</p><p>I hold a bachelor’s in Piano Performance from Juilliard.</p>`,false,'window-education')}
        ${window('piano','Piano & other things',`<img ${imageSources('ryan', '(max-width: 560px) 80px, (max-width: 800px) 115px, 95px')} alt="Ryan Soeyadi" width="1000" height="1000" loading="lazy"><p>${p.piano}</p><a href="${p.links[2].url}" target="_blank" rel="noopener noreferrer">Piano recordings on YouTube</a>`,true,'window-piano')}
        <div class="desktop-dock">${socials()}<p>Open a file. Move a window around.</p></div>
      </div>
    </main>`;
}

export function commonplace() {
  return `
    <header class="letter-header"><a href="#top">ryansoeyadi.com</a><a href="${p.links[0].url}" target="_blank" rel="noopener noreferrer">GitHub</a></header>
    <main id="main" class="letter-layout">
      <aside class="letter-index"><nav aria-label="Contents"><a href="#about">A letter</a><a href="#experience">Work</a><a href="#connect">Social Media</a></nav><span>Ryan Soeyadi</span></aside>
      <article class="letter-paper" id="about">
        <div class="letter-opening"><div><p class="letter-addressee">To whoever’s reading,</p><h1>Hello, I’m Ryan.</h1></div><img ${imageSources('ryan', '(max-width: 560px) 72px, 110px')} alt="Ryan Soeyadi" width="1000" height="1000"></div>
        <p>I’m a software engineer on the Games team at The New York Times. I also have a bachelor’s in Piano Performance from Juilliard.</p>
        <p>In March 2020, during my junior year at Juilliard, I wanted to build an iOS app that would connect conservatory students with piano accompanists. I soon realized how much I needed to learn. That idea led me to pursue a formal education in computer science.</p>
        <p>I spent nine months studying on my own and taking introductory CS courses at Columbia through Juilliard’s Barnard–Columbia–Juilliard (BCJ) program. Then I applied to Columbia’s M.S. Bridge program, where I completed undergraduate CS foundations including Java, data structures and algorithms, and discrete math.</p>
        <p>I graduated from Columbia with a master’s in Computer Science in December 2024. My coursework also included systems programming, natural language processing, and computer graphics.</p>
        <section id="experience" class="letter-work"><h2>What I do now</h2>${p.jobs.map(j=>`<article><h3>${j.role}</h3><p class="letter-job-meta">The New York Times, ${j.team}<br> ${j.date}</p><p>${j.text}</p><p class="letter-technologies">${j.skills.join(', ')}</p></article>`).join('')}</section>
        <p>Outside of coding, I’m learning Rachmaninoff preludes, running a few miles, or enjoying coffee from Brandywine Coffee Roasters.</p>
        <p id="connect">You can find me on <a href="${p.links[0].url}" target="_blank" rel="noopener noreferrer">GitHub</a>, <a href="${p.links[1].url}" target="_blank" rel="noopener noreferrer">LinkedIn</a>, and <a href="${p.links[2].url}" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>
        <div class="letter-signoff"><p>Thanks for stopping by,</p><p class="letter-signature">Ryan Soeyadi</p></div>
      </article>
    </main>
    <footer class="letter-footer"><span>Software / Piano / A few miles outside</span><a href="#top">Back to the beginning</a></footer>`;
}

export function callingCard() {
  return `
    <main id="main">
      <h1 class="visually-hidden">Ryan Soeyadi</h1>
      <section class="card-table">
        <header class="card-table-header"><a href="#top">ryansoeyadi.com</a><nav aria-label="Main navigation"><a href="#about">Background</a><a href="#experience">Experience</a></nav></header>
        <div class="card-presentation">
          <div class="card-object-wrap"><div class="card-object" data-business-card>
            <div class="card-face card-front" data-card-face="front"><span class="card-tiny">ryansoeyadi.com</span><div><p class="card-name">Ryan Soeyadi</p><p>Software Engineer</p></div><div class="card-front-bottom"><p>The New York Times<br> Games</p><span>Also, a pianist.</span></div></div>
            <div class="card-face card-back" data-card-face="back" aria-hidden="true" inert><p>Ryan Soeyadi</p>${socials()}<span>Software engineering<br> Piano performance</span></div>
          </div><button type="button" class="turn-card" data-flip-card aria-pressed="false">Turn the card over</button></div>
          <div class="card-intro"><p>I’m a software engineer at The New York Times Games and a Juilliard-trained pianist.</p><p>I earned my master’s in Computer Science at Columbia in December 2024.</p><a class="contact-download" href="/ryan-soeyadi.vcf" download>Save my contact card</a></div>
        </div>
        <p class="card-table-note"><a href="#about">Background and experience below</a></p>
      </section>
      <article class="card-resume">
        <section id="about"><div class="resume-title"><h2>Background</h2><span>Ryan Soeyadi</span></div>${story()}</section>
        ${work()}
        <section class="card-personal"><h2>Outside work</h2><p>${p.piano}</p></section>
        ${bottom()}
      </article>
    </main>`;
}

export function gallery() {
  return `
    <header class="gallery-header"><a href="/">Ryan Soeyadi</a><a href="/portfolio">Original portfolio</a></header>
    <main id="main" class="gallery-main">
      <div class="gallery-intro"><h1>Portfolio studies</h1><p>A poster, a desktop, a letter, and a business card. Open a version to explore it.</p></div>
      <div class="concept-grid">${concepts.map((c,index)=>`<article class="concept-card"><a class="concept-preview" href="/${c.slug}" aria-label="Open ${c.name}"><img ${imageSources('previews/' + c.slug, '(max-width: 560px) calc(100vw - 44px), (max-width: 640px) calc(100vw - 70px), (max-width: 1310px) calc(50vw - 50px), 605px')} alt="" width="1440" height="1000" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></a><div class="concept-info"><h2><a href="/${c.slug}">${c.name}</a></h2><p>${c.description}</p><a href="/${c.slug}" class="concept-open">Open ${c.name}</a></div></article>`).join('')}</div>
      <footer class="gallery-footer"><span>Ryan Soeyadi / Portfolio explorations</span><span>Updated September 30, 2026</span></footer>
    </main>`;
}

export function document(body, slug = 'gallery') {
  const title = concepts.find(c => c.slug === slug)?.name;
  return `<!doctype html><html lang="en"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Ryan Soeyadi — software engineer at The New York Times Games and Juilliard-trained pianist.">
    <title>${title ? `${title} | Ryan Soeyadi` : 'Ryan Soeyadi | Portfolio collection'}</title>
    <meta property="og:title" content="Ryan Soeyadi | Software engineer &amp; pianist">
    <meta property="og:image" content="https://ryansoeyadi.com/images/social.jpg">
    <meta name="twitter:card" content="summary"><meta name="twitter:image" content="https://ryansoeyadi.com/images/social.jpg">
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/styles.css">${slug === 'gallery' ? '' : '<script src="/assets/interactions.js" type="module"></script>'}
  </head><body class="theme-${slug}" id="top"><a class="skip-link" href="#main">Skip to content</a>${slug === 'gallery' ? '' : toolbar(slug)}${body}</body></html>`;
}
