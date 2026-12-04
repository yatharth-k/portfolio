import { gsap } from 'gsap';

import { prefersReducedMotion } from './motion';

export function initCursor(): () => void {
  if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) {
    return () => undefined;
  }

  const dot = document.createElement('span');
  const ring = document.createElement('span');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);
  document.body.classList.add('has-custom-cursor');

  const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
  const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
  const xRing = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
  const yRing = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

  const handlePointerMove = (event: PointerEvent) => {
    xDot(event.clientX);
    yDot(event.clientY);
    xRing(event.clientX);
    yRing(event.clientY);
  };

  const interactive = Array.from(
    document.querySelectorAll<HTMLElement>('a, button, .project-card'),
  );
  const magnetic = Array.from(document.querySelectorAll<HTMLElement>('.button'));
  const cleanups: Array<() => void> = [];

  interactive.forEach((element) => {
    const enter = () => {
      ring.classList.add('cursor-ring--active');
      ring.dataset.label = element.classList.contains('project-card') ? 'View' : 'Open';
    };
    const leave = () => {
      ring.classList.remove('cursor-ring--active');
      delete ring.dataset.label;
    };
    element.addEventListener('pointerenter', enter);
    element.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      element.removeEventListener('pointerenter', enter);
      element.removeEventListener('pointerleave', leave);
    });
  });

  magnetic.forEach((button) => {
    const move = (event: PointerEvent) => {
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - (bounds.left + bounds.width / 2)) * 0.22;
      const y = (event.clientY - (bounds.top + bounds.height / 2)) * 0.22;
      gsap.to(button, { x, y, duration: 0.35, ease: 'power3.out', overwrite: true });
    };
    const leave = () => gsap.to(button, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.4)' });
    button.addEventListener('pointermove', move);
    button.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      button.removeEventListener('pointermove', move);
      button.removeEventListener('pointerleave', leave);
    });
  });

  document.addEventListener('pointermove', handlePointerMove, { passive: true });

  return () => {
    document.removeEventListener('pointermove', handlePointerMove);
    cleanups.forEach((cleanup) => cleanup());
    dot.remove();
    ring.remove();
    document.body.classList.remove('has-custom-cursor');
  };
}
