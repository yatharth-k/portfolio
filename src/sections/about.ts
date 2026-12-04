import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { prefersReducedMotion } from '../core/motion';

gsap.registerPlugin(ScrollTrigger);

export function initAbout(): () => void {
  const section = document.querySelector<HTMLElement>('#about');
  const lead = section?.querySelector<HTMLElement>('.lead');

  if (!section || !lead || prefersReducedMotion()) {
    return () => undefined;
  }

  const context = gsap.context(() => {
    const words = lead.querySelectorAll<HTMLElement>('.about__word');

    gsap.fromTo(
      words,
      { autoAlpha: 0.16 },
      {
        autoAlpha: 1,
        ease: 'none',
        stagger: 0.04,
        scrollTrigger: {
          trigger: lead,
          start: 'top 78%',
          end: 'bottom 38%',
          scrub: true,
        },
      },
    );
  }, section);

  return () => context.revert();
}
