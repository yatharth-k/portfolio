import { gsap } from 'gsap';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { prefersReducedMotion } from './motion';

gsap.registerPlugin(ScrollTrigger);

export type ScrollController = {
  lenis: Lenis | null;
  destroy: () => void;
};

export function initScroll(): ScrollController {
  if (prefersReducedMotion()) {
    return {
      lenis: null,
      destroy: () => undefined,
    };
  }

  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return {
    lenis,
    destroy() {
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    },
  };
}
