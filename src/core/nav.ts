import { prefersReducedMotion } from './motion';
import type { ScrollController } from './scroll';

const getHashTarget = (href: string): HTMLElement | null => {
  if (!href.startsWith('#') || href.length < 2) {
    return null;
  }

  return document.querySelector<HTMLElement>(href);
};

export function initNavigation(scroll: ScrollController): () => void {
  const header = document.querySelector<HTMLElement>('.site-header');
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a'));
  const sections = navLinks
    .map((navLink) => getHashTarget(navLink.hash))
    .filter((section): section is HTMLElement => section !== null);

  if (!header) {
    return () => undefined;
  }

  const handleLinkClick = (event: MouseEvent) => {
    const anchor = event.currentTarget as HTMLAnchorElement;
    const target = getHashTarget(anchor.hash);

    if (!target) {
      return;
    }

    event.preventDefault();
    const offset = -header.offsetHeight;

    if (scroll.lenis) {
      scroll.lenis.scrollTo(target, { offset });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }

    history.pushState(null, '', anchor.hash);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        navLinks.forEach((navLink) => {
          if (navLink.hash === `#${entry.target.id}`) {
            navLink.setAttribute('aria-current', 'location');
          } else {
            navLink.removeAttribute('aria-current');
          }
        });
      }
    },
    { rootMargin: `-${header.offsetHeight}px 0px -55%`, threshold: 0 },
  );

  navLinks.forEach((navLink) => navLink.addEventListener('click', handleLinkClick));
  sections.forEach((section) => observer.observe(section));

  return () => {
    navLinks.forEach((navLink) => navLink.removeEventListener('click', handleLinkClick));
    sections.forEach((section) => observer.unobserve(section));
    observer.disconnect();
  };
}
