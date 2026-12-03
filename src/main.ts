import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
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

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('App root element was not found.');
}

const link = (label: string, href: string | null, className = 'text-link') =>
  href ? `<a class="${className}" href="${href}">${label}</a>` : '';

const projectLinks = (project: (typeof projects)[number]) =>
  [
    project.links.github ? link('GitHub', project.links.github) : '',
    project.links.live ? link('Live demo', project.links.live) : '',
  ]
    .filter(Boolean)
    .join('');

const renderExperience = () =>
  experience
    .map(
      (role) => `
        <article class="experience-card">
          <div class="experience-card__header">
            <div>
              <p class="eyebrow">${role.period}</p>
              <h3>${role.title}</h3>
              <p class="experience-card__company">${role.company}</p>
            </div>
            <div class="stat-list" aria-label="Highlights">
              ${role.stats
                .map(
                  (stat) => `
                    <div class="stat">
                      <strong>${stat.value}${stat.suffix}</strong>
                      <span>${stat.label}</span>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </div>
          <ul class="detail-list">
            ${role.bullets.map((bullet) => `<li>${bullet}</li>`).join('')}
          </ul>
          <ul class="tag-list" aria-label="Technologies used">
            ${role.tags.map((tag) => `<li>${tag}</li>`).join('')}
          </ul>
        </article>
      `,
    )
    .join('');

const renderProjects = () =>
  projects
    .map(
      (project, index) => `
        <article class="project-card${project.featured ? ' project-card--featured' : ''}">
          <div class="project-card__number">${String(index + 1).padStart(2, '0')}</div>
          <div class="project-card__body">
            <div class="project-card__topline">
              <p class="eyebrow">${project.kind}</p>
              ${project.badge ? `<span class="badge">${project.badge}</span>` : ''}
            </div>
            <h3>${project.title}</h3>
            <p class="project-card__blurb">${project.blurb}</p>
            <ul class="detail-list">
              ${project.details.map((detail) => `<li>${detail}</li>`).join('')}
            </ul>
            <ul class="tag-list" aria-label="Project stack">
              ${project.stack.map((item) => `<li>${item}</li>`).join('')}
            </ul>
            ${projectLinks(project) ? `<div class="project-card__links">${projectLinks(project)}</div>` : ''}
          </div>
        </article>
      `,
    )
    .join('');

const renderSkills = () =>
  Object.entries(skills)
    .map(
      ([category, items]) => `
        <article class="skill-card">
          <h3>${category}</h3>
          <ul class="tag-list">
            ${items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      `,
    )
    .join('');

app.innerHTML = `
  <header class="site-header">
    <div class="shell site-header__inner">
      <a class="site-logo" href="#home" aria-label="${profile.name}, home">YK<span>.</span></a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      ${link('Résumé', profile.links.resume, 'button button--small')}
    </div>
  </header>

  <main id="main-content">
    <section class="hero section" id="home" aria-labelledby="hero-title">
      <div class="shell hero__grid">
        <div class="hero__content">
          <p class="eyebrow">${profile.role} · ${profile.location}</p>
          <h1 id="hero-title">${profile.name}</h1>
          <p class="hero__tagline">${profile.tagline}</p>
          <div class="button-row">
            <a class="button" href="#projects">View projects <span aria-hidden="true">↘</span></a>
            ${link('Download résumé', profile.links.resume, 'button button--ghost')}
          </div>
        </div>
        <div class="hero__signal" aria-hidden="true">
          <span class="signal-line"></span>
          <span class="signal-line"></span>
          <span class="signal-line"></span>
          <span class="signal-label">LLM / RAG / EVAL</span>
        </div>
      </div>
      <div class="shell hero__footer">
        <span>Scroll to explore</span>
        <span class="hero__line"></span>
      </div>
    </section>

    <section class="section section--light" id="about" aria-labelledby="about-title">
      <div class="shell section-grid">
        <div class="section-heading">
          <p class="eyebrow">01 / About</p>
          <h2 id="about-title">Systems that earn trust.</h2>
        </div>
        <div class="about__content">
          <p class="lead">${profile.summary}</p>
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

    <section class="section" id="experience" aria-labelledby="experience-title">
      <div class="shell">
        <div class="section-heading section-heading--wide">
          <p class="eyebrow">02 / Experience</p>
          <h2 id="experience-title">Measured, not merely shipped.</h2>
        </div>
        <div class="experience-list">${renderExperience()}</div>
      </div>
    </section>

    <section class="section section--surface" id="projects" aria-labelledby="projects-title">
      <div class="shell">
        <div class="section-heading section-heading--wide">
          <p class="eyebrow">03 / Selected work</p>
          <h2 id="projects-title">Built for the hard parts.</h2>
          <p class="section-intro">A few systems where retrieval, evaluation, and thoughtful backend engineering meet.</p>
        </div>
        <div class="project-list">${renderProjects()}</div>
      </div>
    </section>

    <section class="section" id="skills" aria-labelledby="skills-title">
      <div class="shell section-grid">
        <div class="section-heading">
          <p class="eyebrow">04 / Toolkit</p>
          <h2 id="skills-title">The useful middle layer.</h2>
        </div>
        <div class="skills-grid">${renderSkills()}</div>
      </div>
    </section>

    <section class="section contact-section" id="contact" aria-labelledby="contact-title">
      <div class="shell contact-section__inner">
        <div>
          <p class="eyebrow">05 / Contact</p>
          <h2 id="contact-title">Let’s talk.</h2>
          <p class="section-intro">Have a retrieval problem, an evaluation question, or a system that needs to become more reliable?</p>
        </div>
        <div class="contact-section__actions">
          <a class="email-link" href="mailto:${profile.email}">${profile.email}</a>
          <div class="button-row">
            ${link('GitHub', profile.links.github, 'button button--ghost')}
            ${link('LinkedIn', profile.links.linkedin, 'button button--ghost')}
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell site-footer__inner">
      <span>© ${new Date().getFullYear()} ${profile.name}</span>
      <span>Built with TypeScript, GSAP and Lenis</span>
      <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </footer>
`;
