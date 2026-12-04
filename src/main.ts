import '@fontsource-variable/syne';
import '@fontsource/dm-mono/400.css';
import {
  siDocker,
  siFastapi,
  siGit,
  siHuggingface,
  siLangchain,
  siMilvus,
  siNetlify,
  siMysql,
  siNeo4j,
  siNumpy,
  siPandas,
  siPostgresql,
  siPytest,
  siPython,
  siQdrant,
  siReact,
  siShadcnui,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/sections/home.css';
import './styles/sections/about.css';
import './styles/sections/experience.css';
import './styles/sections/projects.css';
import './styles/sections/skills.css';
import './styles/sections/contact.css';

import { education, experience, profile, projects, skills } from './content';
import { CleanupRegistry } from './core/cleanup';
import { createMotionMedia } from './core/motion';
import { initNavigation } from './core/nav';
import { initPreloader } from './core/preloader';
import { initScroll } from './core/scroll';
import { initHero } from './sections/hero';
import { initAbout } from './sections/about';
import { initExperience } from './sections/experience';
import { initProjects } from './sections/projects';
import { initContact } from './sections/contact';
import { initSkills } from './sections/skills';
import { initCursor } from './core/cursor';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('App root element was not found.');
}

const link = (label: string, href: string | null, className = 'text-link') =>
  href && !/TODO|example\.com/i.test(href)
    ? `<a class="${className}" href="${href}"${/^https?:\/\//i.test(href) ? ' target="_blank" rel="noreferrer"' : ''}>${label}</a>`
    : '';

const splitCharacters = (value: string) =>
  value
    .split(' ')
    .map(
      (word, index) =>
        `${index ? ' ' : ''}<span class="hero__word hero__word--${index + 1}">${Array.from(word)
          .map((character) => `<span class="hero__char" aria-hidden="true">${character}</span>`)
          .join('')}</span>`,
    )
    .join('');

const splitWords = (value: string) =>
  value
    .split(' ')
    .map((word, index) => `${index ? ' ' : ''}<span class="about__word" aria-hidden="true">${word}</span>`)
    .join('');

const projectLinks = (project: (typeof projects)[number]) =>
  [
    project.links.github ? link('GitHub <span aria-hidden="true">↗</span>', project.links.github, 'button button--small project-card__action') : '',
    project.links.live ? link('Live demo <span aria-hidden="true">↗</span>', project.links.live, 'button button--small project-card__action') : '',
  ]
    .filter(Boolean)
    .join('');

const renderProjectVisual = (projectId: string) => {
  if (projectId === 'bci-als') {
    return `<div class="project-visual project-visual--image" aria-hidden="true" data-image-slot="${projectId}"><img class="project-visual__image" src="/images/bci-patent-schematic.png" alt="" /><span>PATENT FILED · BCI SYSTEM</span></div>`;
  }

  if (projectId === 'rfp-intelligence') {
    return `<div class="project-visual project-visual--image" aria-hidden="true" data-image-slot="${projectId}"><img class="project-visual__image" src="/images/rfp-intelligence.png" alt="" /><span>RFP INTELLIGENCE PLATFORM</span></div>`;
  }

  if (projectId === 'coding-platform') {
    return `<div class="project-visual project-visual--image" aria-hidden="true" data-image-slot="${projectId}"><img class="project-visual__image" src="/images/coding-platform.png" alt="" /><span>AI CODING PLATFORM</span></div>`;
  }

  if (projectId === 'matchvault') {
    return `<div class="project-visual project-visual--image" aria-hidden="true" data-image-slot="${projectId}"><img class="project-visual__image" src="/images/matchvault.png" alt="" /><span>LOST &amp; FOUND</span></div>`;
  }

  if (projectId === 'reminder-app') {
    return `<div class="project-visual project-visual--image" aria-hidden="true" data-image-slot="${projectId}"><img class="project-visual__image" src="/images/reminder-app.png" alt="" /><span>SALARY &amp; BILL REMINDER</span></div>`;
  }

  return `<div class="project-visual" aria-hidden="true" data-image-slot="${projectId}"><span>PROJECT IMAGE SLOT · 16:10</span></div>`;
};

const projectStackIcons: Record<string, SimpleIcon> = {
  FastAPI: siFastapi,
  React: siReact,
  Qdrant: siQdrant,
  'Cross-encoder': siHuggingface,
  Vite: siVite,
  TypeScript: siTypescript,
  'shadcn/ui': siShadcnui,
  'Tailwind CSS': siTailwindcss,
  Netlify: siNetlify,
  Python: siPython,
  SQLite: siSqlite,
  Docker: siDocker,
};

const projectStackCustomMarks: Record<string, string> = {
  'BM25/FTS5': '<svg viewBox="0 0 24 24" aria-hidden="true" class="project-stack__concept"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5M8 9h5M8 12h4"/></svg>',
  RRF: '<svg viewBox="0 0 24 24" aria-hidden="true" class="project-stack__concept"><path d="M4 6h5l6 6h5M4 18h5l6-6M17 9l3 3-3 3M17 3l3 3-3 3"/></svg>',
};

const renderProjectStack = (items: string[]) =>
  `<ul class="tag-list project-stack" aria-label="Project stack">${items
    .map((item) => {
      const icon = projectStackIcons[item];
      const mark =
        projectStackCustomMarks[item] ??
        (icon
          ? `<svg viewBox="0 0 24 24" aria-hidden="true" style="--project-icon:#${icon.hex}"><path d="${icon.path}" /></svg>`
          : '<svg viewBox="0 0 24 24" aria-hidden="true" class="project-stack__concept"><path d="M4 7h6l4 5h6M4 17h6l4-5h6M17 4l3 3-3 3M17 14l3 3-3 3" /></svg>');
      return `<li>${mark}<span>${item}</span></li>`;
    })
    .join('')}</ul>`;

const renderExperience = () =>
  experience
    .map((role, index) => {
      const companyMark = index === 0
        ? '<img class="experience-card__logo" src="/images/synapt-logo.svg" alt="Synapt" />'
        : '<span class="experience-card__monogram" aria-hidden="true">HV</span>';
      return `
        <article class="experience-card" data-experience-card tabindex="0" aria-expanded="false" aria-label="${role.title} at ${role.company}; activate to view role impact.">
          <div class="experience-card__topline">
            <span class="experience-card__number">0${index + 1}</span>
            <p class="experience-card__period">${role.period}</p>
            <span class="experience-card__hover-hint" aria-hidden="true">Click to explore ↗</span>
          </div>
          <div class="experience-card__identity">
            <span class="experience-card__brand">${companyMark}</span>
            <div>
              <h3>${role.title}</h3>
              <p class="experience-card__company">${role.company}</p>
            </div>
          </div>
          <div class="stat-list" aria-label="Role highlights">
            ${role.stats
              .map(
                (stat) => `
                  <div class="stat">
                    <strong data-counter data-value="${stat.value}" data-suffix="${stat.suffix}">${stat.value}${stat.suffix}</strong>
                    <span>${stat.label}</span>
                  </div>
                `,
              )
              .join('')}
          </div>
          <details class="experience-details">
            <summary><span>Explore role impact</span><span>${String(role.bullets.length).padStart(2, '0')} highlights <span class="experience-details__icon" aria-hidden="true">↘</span></span></summary>
            <ul class="detail-list">${role.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}</ul>
          </details>
          <ul class="tag-list" aria-label="Technologies used">
            ${role.tags.map((tag) => `<li>${tag}</li>`).join('')}
          </ul>
        </article>
      `;
    })
    .join('');

const renderProjects = () =>
  projects
    .map(
      (project, index) => `
        <article class="project-card${project.featured ? ' project-card--featured' : ''}" data-project-id="${project.id}" tabindex="0" aria-haspopup="dialog" aria-label="Open details for ${project.title}">
          ${renderProjectVisual(project.id)}
          <div class="project-card__body">
            <div class="project-card__topline">
              <span class="project-card__number">${String(index + 1).padStart(2, '0')}</span>
              <span class="project-card__rule" aria-hidden="true"></span>
              <p class="eyebrow">${project.featured ? 'Featured work' : project.kind}</p>
              ${project.badge ? `<span class="badge">${project.badge}</span>` : ''}
            </div>
            <h3>${project.title}</h3>
            <p class="project-card__blurb">${project.blurb}</p>
            <ul class="detail-list">
              ${project.details.map((detail) => `<li>${detail}</li>`).join('')}
            </ul>
            ${project.stack.length ? renderProjectStack(project.stack) : ''}
            <div class="project-card__footer">
              ${projectLinks(project) ? `<div class="project-card__links">${projectLinks(project)}</div>` : '<span></span>'}
              <button class="button button--small project-card__trigger" type="button">Click to view <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </article>
      `,
    )
    .join('');

const skillCategoryColumns = [
  ['Languages', 'LLM Evaluation', 'DevOps & Testing'],
  ['LLM & GenAI', 'Backend & Data'],
] as const;

const renderSkillMark = (item: string) => {
  const customIcon = skillSvgOverrides[item];
  if (customIcon) return customIcon;

  const icon = skillIcons[item];
  if (icon) {
    return `<svg class="skill-card__logo" viewBox="0 0 24 24" aria-hidden="true" style="--icon-color: #${icon.hex}"><path d="${icon.path}" /></svg>`;
  }

  return `<svg class="skill-card__concept-icon" viewBox="0 0 24 24" aria-hidden="true"><g>${skillGlyphs[item] ?? '<path d="M5 12h14M12 5v14"/>'}</g></svg>`;
};

const renderSkills = () =>
  skillCategoryColumns
    .map(
      (categories) => `
        <div class="skills-column">
          ${categories
            .map((category) => {
              const items = skills[category];
              const index = Object.keys(skills).indexOf(category);
              return `
                <article class="skill-card">
                  <div class="skill-card__heading">
                    <span class="skill-card__index">${String(index + 1).padStart(2, '0')}</span>
                    <h3>${category}</h3>
                    <span class="skill-card__count">${items.length}</span>
                  </div>
                  <ul class="skill-card__items" aria-label="${category} technologies">
                    ${items.map((item) => `<li>${renderSkillMark(item)}<span>${item}</span></li>`).join('')}
                  </ul>
                </article>
              `;
            })
            .join('')}
        </div>
      `,
    )
    .join('');

const skillIcons: Record<string, SimpleIcon> = {
  Python: siPython,
  LangChain: siLangchain,
  FastAPI: siFastapi,
  MySQL: siMysql,
  Neo4j: siNeo4j,
  Milvus: siMilvus,
  Qdrant: siQdrant,
  Docker: siDocker,
  Git: siGit,
  pytest: siPytest,
  Pandas: siPandas,
  NumPy: siNumpy,
  PostgreSQL: siPostgresql,
} as const;

const skillSvgOverrides: Record<string, string> = {
  Java: '<svg class="skill-card__logo skill-card__logo--multicolor" viewBox="0 0 128 128" aria-hidden="true"><path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/><path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/><path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725.359-.617.468-.617.468-.617z"/><path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z"/><path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 0 2.875 2.381 17.647 3.331z"/></svg>',
  SQL: '<svg class="skill-card__concept-icon" viewBox="0 0 24 24" aria-hidden="true"><g><path d="M12 8a2 2 0 0 1 2 2v4a2 2 0 1 1-4 0v-4a2 2 0 0 1 2-2"/><path d="M17 8v8h4M13 15l1 1M3 15a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1"/></g></svg>',
};

const skillGlyphs: Record<string, string> = {
  Cypher: '<path d="M5 6h14M5 12h8M5 18h14"/><circle cx="17" cy="12" r="2"/><path d="m16 12 1 1 2-3"/>',
  'LLM APIs': '<path d="M5 5h8l3 3v11H5zM13 5v4h4M8 13h5M8 16h5"/><path d="m17 13 2 2-2 2"/>',
  'Prompt Engineering': '<path d="M5 5h14M5 9h11M5 13h8M5 17h6"/><path d="m16 14 3 6 1-3 3-1z"/>',
  RAG: '<path d="M5 4h10l4 4v12H5zM15 4v5h4M8 13h7M8 16h5"/><path d="m16 15 2 2 4-5"/>',
  GraphRAG: '<circle cx="6" cy="7" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="6" cy="17" r="2"/><path d="m8 7 8-1M7 9l-1 6m2 2 3 1m2-1 4-9"/>',
  'AI Agents': '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 4v3m-4 5h.01M16 12h.01M9 16h6"/><circle cx="12" cy="3" r="1"/>',
  'Multi-Agent Systems': '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m7 7 3 3m7-3-3 3m-7 7 3-3m7 3-3-3"/>',
  'Tool Calling': '<path d="m14 6 4 4m-9 9 10-10a3 3 0 0 0-4-4L5 15v4z"/><circle cx="17" cy="7" r="1"/>',
  MCP: '<path d="M8 7v4a4 4 0 0 0 8 0V7M6 7h4m4 0h4M12 15v5m-3 0h6"/><circle cx="6" cy="6" r="1.5"/><circle cx="18" cy="6" r="1.5"/>',
  'Hybrid Search (BM25 + Vector)': '<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5M8 8h4m-4 4h3"/><path d="M17 5h3M17 8h3"/>',
  Embeddings: '<circle cx="6" cy="7" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="18" cy="8" r="1"/><circle cx="8" cy="14" r="1"/><circle cx="15" cy="13" r="1"/><circle cx="5" cy="19" r="1"/><circle cx="19" cy="18" r="1"/><path d="m7 7 4-1m2 0 4 1m-9 8 1-5m2 5 2-2m3 1 2 3"/>',
  Reranking: '<path d="M5 6h9M5 12h6M5 18h3"/><path d="m16 5 3 3-3 3m-2 1 2 2-2 2m-3 1 1 1-1 1"/>',
  RRF: '<path d="M4 6h6l3 6h7M4 18h6l3-6"/><path d="m17 9 3 3-3 3"/><circle cx="5" cy="6" r="1"/><circle cx="5" cy="18" r="1"/>',
  DeepEval: '<path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',
  RAGAS: '<path d="M5 19V9m5 10V5m5 14v-7m5 7V7M3 20h18"/><circle cx="10" cy="5" r="1"/>',
  'LLM-as-a-Judge': '<path d="m8 5 8 8m-3-11 5 5M7 6l4-4m1 13-6 6m-3 1h10"/><path d="M15 17h6m-3-3v6"/>',
  'Agent Evaluation': '<rect x="4" y="5" width="13" height="13" rx="3"/><path d="M8 10h.01M13 10h.01m-5 4h5m1-8V3"/><path d="m15 17 2 2 4-5"/>',
  'Azure DevOps': '<path d="M4 8 12 4l8 4v8l-8 4-8-4z"/><path d="m8 12 3 3 5-6"/>',
  'CI/CD': '<path d="M5 5v6a4 4 0 0 0 4 4h6a4 4 0 0 1 4 4v1"/><path d="m15 17 4 4 4-4M5 5h.01M19 20h.01"/>',
  Playwright: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M7 6h.01M10 6h.01m2 7 4 7 1-3 3-1z"/>',
  'Unit & Integration Testing': '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><path d="m14 16 2 2 4-5"/>',
  'Regression Testing': '<path d="M4 8V4m0 0h4M4 4l5 5a7 7 0 1 1-1 9"/><path d="M12 10v4l3 2"/>',
  'Test Automation': '<circle cx="12" cy="12" r="3"/><path d="M19 13.5a7 7 0 0 0 0-3l2-1.5-2-3.5-2.4 1a7 7 0 0 0-2.6-1.5L13.5 2h-4L9 5a7 7 0 0 0-2.6 1.5L4 5.5 2 9l2 1.5a7 7 0 0 0 0 3L2 15l2 3.5 2.4-1A7 7 0 0 0 9 19l.5 3h4l.5-3a7 7 0 0 0 2.6-1.5l2.4 1 2-3.5z"/>',
};

app.innerHTML = `
  <div class="preloader" aria-hidden="true">
    <div class="preloader__inner">
      <span class="preloader__counter">000</span>
      <span class="preloader__name">${profile.name}</span>
    </div>
    <div class="preloader__curtain"></div>
  </div>

  <header class="site-header">
    <div class="shell site-header__inner">
      <a class="site-logo" href="#home" aria-label="${profile.name}, home"><span aria-hidden="true">›</span> ${profile.name.replaceAll(' ', '.').toUpperCase()}</a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#home">Home</a>
        <a href="#skills">Stack</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>

  <main id="main-content">
    <section class="hero section" id="home" aria-labelledby="hero-title">
      <div class="shell hero__grid">
        <div class="hero__signal" data-image-slot="hero-portrait">
          <img class="hero__portrait" src="/images/yatharth-portrait.jpg" alt="Portrait of Yatharth Kherodia" />
          <span class="hero__portrait-shade" aria-hidden="true"></span>
          <span class="signal-label" aria-hidden="true">Yatharth Kherodia · AI Engineer</span>
        </div>
        <div class="hero__content">
          <p class="eyebrow">${profile.role} · ${profile.location}</p>
          <p class="hero__intro">Hi, I’m Yatharth —</p>
          <h1 id="hero-title" aria-label="I build reliable AI systems.">${splitCharacters('I build reliable AI systems.')}</h1>
          <p class="hero__tagline">${profile.tagline}</p>
          <blockquote class="hero__quote">
            <p>“Measured, not merely shipped.”</p>
            <cite>Build what proves useful</cite>
          </blockquote>
          <div class="button-row">
            <a class="button" href="#projects">See my work <span aria-hidden="true">↘</span></a>
            <a class="button button--ghost" href="#contact">Get in touch</a>
            ${link('Résumé', profile.links.resume, 'button button--resume')}
          </div>
        </div>
        <div class="hero__metrics" aria-label="Selected professional impact">
          <div class="hero__metric"><strong>92%</strong><span>evaluation pass rate</span><small>SynaptAI · 2,000 test cases</small></div>
          <div class="hero__metric"><strong>25</strong><span>evaluation metrics</span><small>SynaptAI · GraphRAG</small></div>
          <div class="hero__metric"><strong>12%</strong><span>predictive accuracy gain</span><small>Hvantage · Data science</small></div>
        </div>
      </div>
      <div class="shell hero__footer">
        <span>Scroll to explore</span>
        <span class="hero__line"></span>
      </div>
    </section>

    <section class="section" id="about" aria-labelledby="about-title">
      <div class="shell section-grid">
        <div class="section-heading">
          <p class="eyebrow">01 — About</p>
          <h2 id="about-title">Systems that earn trust.</h2>
        </div>
        <div class="about__content">
          <p class="lead" aria-label="${profile.summary}">${splitWords(profile.summary)}</p>
          <div class="about__facts">
            <div><span class="eyebrow">Based in</span><strong>${profile.location}</strong></div>
            <div><span class="eyebrow">Focus</span><strong>${profile.heroRoles.join(' · ')}</strong></div>
          </div>
          <article class="education-card">
            <div>
              <p class="eyebrow">Education</p>
              <h3>${education.school}</h3>
              <p>${education.degree}</p>
            </div>
            <div class="education-card__meta">
              <span>${education.graduated}</span>
              <span>CGPA ${education.cgpa}</span>
              <span>${education.honors.join(' · ')}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="skills" aria-labelledby="skills-title">
      <div class="shell">
        <div class="section-heading section-heading--wide stack-heading">
          <div>
            <p class="eyebrow">02 — Toolkit</p>
            <h2 id="skills-title">The Stack <em>Matrix</em></h2>
          </div>
          <p class="section-intro">${Object.values(skills).reduce((count, items) => count + items.length, 0)} technologies I reach for, organized by where they live in the build.</p>
        </div>
        <div class="skills-grid">${renderSkills()}</div>
      </div>
    </section>

    <section class="section" id="experience" aria-labelledby="experience-title">
      <div class="shell">
        <div class="experience-section-heading">
          <div>
            <p class="eyebrow">03 — Experience</p>
            <h2 id="experience-title">Measured, not merely shipped.</h2>
          </div>
          <div class="experience-section-heading__aside">
            <span class="eyebrow">Career timeline · 2025—2026</span>
            <p>From reliable data pipelines to evaluation systems built to earn trust.</p>
          </div>
        </div>
        <div class="experience-timeline">
          <div class="experience-list">${renderExperience()}</div>
        </div>
      </div>
    </section>

    <section class="section section--surface" id="projects" aria-labelledby="projects-title">
      <div class="shell">
        <div class="section-heading section-heading--wide projects-heading">
          <div>
            <p class="eyebrow">04 — Selected work</p>
            <h2 id="projects-title">Things I’ve <em>built.</em></h2>
          </div>
          <p class="section-intro">A few systems where retrieval, evaluation, and thoughtful backend engineering meet.</p>
        </div>
        <div class="projects-viewport">
          <div class="project-list">${renderProjects()}</div>
        </div>
      </div>
    </section>

    <section class="section contact-section" id="contact" aria-labelledby="contact-title">
      <div class="shell contact-section__inner">
        <p class="eyebrow">05 — Contact</p>
        <h2 id="contact-title">Let’s build <em>something.</em></h2>
        <p class="section-intro">Open to AI engineering roles, collaborations, and side projects building useful, reliable systems.</p>
        <nav class="contact-socials" aria-label="Contact links">
          <a class="contact-social" href="https://github.com/yatharth-k" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
            <span>GitHub</span>
          </a>
          <a class="contact-social" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(profile.email)}" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 7.1L20.5 7h-17L12 12.1Zm0 2.4L3 8v9h18V8l-9 6.5Z"/></svg>
            <span>Gmail</span>
          </a>
          <a class="contact-social" href="${profile.links.resume}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 2h8l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 2v4h4l-4-4ZM8 12v1.8h8V12H8Zm0 4v1.8h8V16H8Z"/></svg>
            <span>Resume</span>
          </a>
        </nav>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell site-footer__inner">
      <span>© ${new Date().getFullYear()} ${profile.name}. All rights reserved.</span>
    </div>
  </footer>
`;

const cleanup = new CleanupRegistry();
const motionMedia = createMotionMedia();
const scroll = initScroll();

cleanup.add(() => motionMedia.revert());
cleanup.add(scroll.destroy);
cleanup.add(initNavigation(scroll));
cleanup.add(initPreloader());
cleanup.add(initHero());
cleanup.add(initAbout());
cleanup.add(initExperience());
cleanup.add(initProjects(scroll));
cleanup.add(initSkills());
cleanup.add(initContact());
cleanup.add(initCursor());

if (import.meta.hot) {
  import.meta.hot.dispose(() => cleanup.run());
}
