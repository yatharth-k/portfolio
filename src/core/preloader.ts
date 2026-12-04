import { gsap } from 'gsap';

import { prefersReducedMotion } from './motion';

const SESSION_KEY = 'portfolio-preloader-seen';

const hasSeenPreloader = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
};

const rememberPreloader = () => {
  try {
    sessionStorage.setItem(SESSION_KEY, 'true');
  } catch {
    // Session storage may be unavailable in privacy-restricted contexts.
  }
};

export function initPreloader(): () => void {
  const preloader = document.querySelector<HTMLElement>('.preloader');
  const counter = preloader?.querySelector<HTMLElement>('.preloader__counter');
  const curtain = preloader?.querySelector<HTMLElement>('.preloader__curtain');

  if (!preloader || !counter || !curtain || prefersReducedMotion() || hasSeenPreloader()) {
    preloader?.remove();
    return () => undefined;
  }

  document.documentElement.classList.add('is-loading');
  let current = 0;
  const timeline = gsap.timeline({
    onComplete: () => {
      rememberPreloader();
      document.documentElement.classList.remove('is-loading');
      preloader.remove();
    },
  });

  timeline.to(
    { value: 0 },
    {
      value: 100,
      duration: 1.05,
      ease: 'power2.out',
      onUpdate() {
        current = Math.round((this.targets()[0] as { value: number }).value);
        counter.textContent = String(current).padStart(3, '0');
      },
    },
  );
  timeline.to('.preloader__name', { autoAlpha: 0, yPercent: -30, duration: 0.25 }, '-=0.2');
  timeline.to(curtain, { scaleY: 0, transformOrigin: 'top', duration: 0.55, ease: 'power4.inOut' }, '-=0.05');
  timeline.set(preloader, { autoAlpha: 0 });

  return () => {
    timeline.kill();
    document.documentElement.classList.remove('is-loading');
    preloader.remove();
  };
}
