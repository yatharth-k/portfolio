import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { prefersReducedMotion } from '../core/motion';

gsap.registerPlugin(ScrollTrigger);

export function initHero(): () => void {
  const hero = document.querySelector<HTMLElement>('.hero');
  const title = hero?.querySelector<HTMLElement>('.hero__content h1');
  const tagline = hero?.querySelector<HTMLElement>('.hero__tagline');
  const buttons = hero?.querySelector<HTMLElement>('.button-row');
  const scrollCue = hero?.querySelector<HTMLElement>('.hero__footer');
  const signal = hero?.querySelector<HTMLElement>('.hero__signal');

  if (!hero || !title || !tagline || !buttons || !scrollCue || !signal || prefersReducedMotion()) {
    return () => undefined;
  }

  const context = gsap.context(() => {
    const chars = title.querySelectorAll<HTMLElement>('.hero__char');
    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });

    intro.from(chars, { yPercent: 110, autoAlpha: 0, duration: 0.8, stagger: 0.025 });
    intro.from(tagline, { y: 18, autoAlpha: 0, duration: 0.45 }, '-=0.2');
    intro.from(buttons, { y: 18, autoAlpha: 0, duration: 0.45 }, '-=0.2');
    intro.from(scrollCue, { autoAlpha: 0, duration: 0.4 }, '-=0.1');
    intro.from(signal, { scale: 0.8, autoAlpha: 0, duration: 0.8 }, '-=0.65');

    gsap.to(hero.querySelector('.hero__content'), {
      yPercent: -14,
      autoAlpha: 0.25,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to(signal, {
      yPercent: 12,
      rotate: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

  }, hero);

  return () => {
    context.revert();
  };
}
