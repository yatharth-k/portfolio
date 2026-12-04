import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { prefersReducedMotion } from '../core/motion';

gsap.registerPlugin(ScrollTrigger);

export function initExperience(): () => void {
  const section = document.querySelector<HTMLElement>('#experience');
  const timeline = section?.querySelector<HTMLElement>('.experience-timeline');

  if (!section || !timeline) {
    return () => undefined;
  }

  const cards = timeline.querySelectorAll<HTMLElement>('[data-experience-card]');
  const removeCardHandlers: Array<() => void> = [];

  cards.forEach((card) => {
    const details = card.querySelector<HTMLDetailsElement>('.experience-details');
    if (!details) return;

    const syncExpandedState = () => card.setAttribute('aria-expanded', String(details.open));
    const handleClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('summary')) return;
      details.open = !details.open;
    };
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
      event.preventDefault();
      details.open = !details.open;
    };

    card.addEventListener('click', handleClick);
    card.addEventListener('keydown', handleKeydown);
    details.addEventListener('toggle', syncExpandedState);
    removeCardHandlers.push(() => {
      card.removeEventListener('click', handleClick);
      card.removeEventListener('keydown', handleKeydown);
      details.removeEventListener('toggle', syncExpandedState);
    });
  });

  const cleanupCardHandlers = () => removeCardHandlers.forEach((remove) => remove());
  if (prefersReducedMotion()) return cleanupCardHandlers;

  const context = gsap.context(() => {
    gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 78%',
          once: true,
        },
      },
    );

    const counters = section.querySelectorAll<HTMLElement>('[data-counter]');
    counters.forEach((counter) => {
      const value = Number(counter.dataset.value);
      const suffix = counter.dataset.suffix ?? '';
      const proxy = { value: 0 };

      gsap.to(proxy, {
        value,
        duration: 1.2,
        ease: 'power2.out',
        snap: { value: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 86%',
          once: true,
        },
        onUpdate: () => {
          counter.textContent = `${Math.round(proxy.value)}${suffix}`;
        },
      });
    });
  }, section);

  return () => {
    context.revert();
    cleanupCardHandlers();
  };
}
