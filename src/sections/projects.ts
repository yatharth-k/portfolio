import { Flip } from 'gsap/Flip';
import { gsap } from 'gsap';

import { prefersReducedMotion } from '../core/motion';
import type { ScrollController } from '../core/scroll';
import { projects } from '../content';

gsap.registerPlugin(Flip);

const focusableSelector =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function initProjects(scroll: ScrollController): () => void {
  const section = document.querySelector<HTMLElement>('#projects');
  const cards = Array.from(section?.querySelectorAll<HTMLElement>('.project-card') ?? []);

  if (!section) {
    return () => undefined;
  }

  let extraCleanup: () => void = () => undefined;
  const context = gsap.context(() => {
    cards.forEach((card, index) => {
      card.style.setProperty('--project-stack-offset', `${index * 0.65}rem`);
      card.style.setProperty('--project-stack-level', String(index + 1));
    });

    const pointerMedia = window.matchMedia('(pointer: fine)');
    const hoverCleanups: Array<() => void> = [];

    if (!prefersReducedMotion() && pointerMedia.matches) {
      cards.forEach((card) => {
        const handleMove = (event: PointerEvent) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          gsap.to(card, { rotateY: x * 4, rotateX: y * -4, duration: 0.35, overwrite: true });
        };
        const reset = () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, overwrite: true });

        card.addEventListener('pointermove', handleMove);
        card.addEventListener('pointerleave', reset);
        hoverCleanups.push(() => {
          card.removeEventListener('pointermove', handleMove);
          card.removeEventListener('pointerleave', reset);
        });
      });
    }

    const closeModal = (modal: HTMLElement, bodyPlaceholder: HTMLElement, visualPlaceholder: HTMLElement, trigger: HTMLElement) => {
      const body = modal.querySelector<HTMLElement>('.project-card__body');
      const visual = modal.querySelector<HTMLElement>('.project-visual');
      if (!body || !visual) return;

      if (visual.classList.contains('project-visual--image')) {
        visual.removeAttribute('tabindex');
        visual.removeAttribute('role');
        visual.removeAttribute('aria-label');
        visual.setAttribute('aria-hidden', 'true');
      }

      const state = Flip.getState(body);
      bodyPlaceholder.replaceWith(body);
      visualPlaceholder.replaceWith(visual);
      modal.remove();
      Flip.from(state, { duration: 0.5, ease: 'power2.inOut', absolute: true, nested: true });
      trigger.focus();
      scroll.lenis?.start();
      document.body.style.overflow = '';
    };

    const openModal = (card: HTMLElement, trigger: HTMLElement) => {
      const project = projects.find((item) => item.id === card.dataset.projectId);
      const body = card.querySelector<HTMLElement>('.project-card__body');
      const visual = card.querySelector<HTMLElement>('.project-visual');
      if (!project || !body || !visual) return;

      const bodyPlaceholder = document.createElement('span');
      const visualPlaceholder = document.createElement('span');
      bodyPlaceholder.className = 'project-card__placeholder';
      visualPlaceholder.className = 'project-card__placeholder';
      body.replaceWith(bodyPlaceholder);
      visual.replaceWith(visualPlaceholder);

      const title = body.querySelector<HTMLElement>('h3');
      if (title) title.id = `project-modal-title-${project.id}`;

      const modal = document.createElement('div');
      modal.className = 'project-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', `project-modal-title-${project.id}`);
      modal.innerHTML = `
        <div class="project-modal__backdrop" data-modal-close></div>
        <div class="project-modal__panel">
          <button class="project-modal__close" type="button" aria-label="Close project details">Close <span aria-hidden="true">×</span></button>
        </div>
      `;
      document.body.append(modal);

      const panel = modal.querySelector<HTMLElement>('.project-modal__panel');
      const close = modal.querySelector<HTMLButtonElement>('.project-modal__close');
      if (!panel || !close) return;

      const state = Flip.getState(body);
      panel.append(visual);
      panel.append(body);
      if (visual.classList.contains('project-visual--image')) {
        visual.tabIndex = 0;
        visual.setAttribute('role', 'region');
        visual.setAttribute('aria-label', 'Scrollable patent schematic; use horizontal scrolling to inspect the full image.');
        visual.removeAttribute('aria-hidden');
      }
      Flip.from(state, { duration: 0.65, ease: 'power2.inOut', absolute: true, nested: true });
      scroll.lenis?.stop();
      document.body.style.overflow = 'hidden';
      close.focus();

      const handleKeydown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeModal(modal, bodyPlaceholder, visualPlaceholder, trigger);
          return;
        }

        if (event.key !== 'Tab') return;
        const focusables = Array.from(modal.querySelectorAll<HTMLElement>(focusableSelector));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      const cleanupModal = () => document.removeEventListener('keydown', handleKeydown);
      const closeAndCleanup = () => {
        cleanupModal();
        closeModal(modal, bodyPlaceholder, visualPlaceholder, trigger);
      };

      modal.addEventListener('click', (event) => {
        if ((event.target as HTMLElement).matches('[data-modal-close]')) closeAndCleanup();
      });
      close.addEventListener('click', closeAndCleanup);
      document.addEventListener('keydown', handleKeydown);
    };

    const triggerCleanups: Array<() => void> = [];
    cards.forEach((card) => {
      const trigger = card.querySelector<HTMLButtonElement>('.project-card__trigger');
      if (!trigger) return;
      const handleTrigger = () => openModal(card, card);
      const handleCardClick = (event: MouseEvent) => {
        const target = event.target;
        if (target instanceof Element && target.closest('a, button')) return;
        openModal(card, card);
      };
      const handleCardKeydown = (event: KeyboardEvent) => {
        if ((event.key === 'Enter' || event.key === ' ') && event.target === card) {
          event.preventDefault();
          openModal(card, card);
        }
      };
      trigger.addEventListener('click', handleTrigger);
      card.addEventListener('click', handleCardClick);
      card.addEventListener('keydown', handleCardKeydown);
      triggerCleanups.push(() => {
        trigger.removeEventListener('click', handleTrigger);
        card.removeEventListener('click', handleCardClick);
        card.removeEventListener('keydown', handleCardKeydown);
      });
    });

    extraCleanup = () => {
      hoverCleanups.forEach((cleanup) => cleanup());
      triggerCleanups.forEach((cleanup) => cleanup());
      cards.forEach((card) => {
        card.style.removeProperty('--project-stack-offset');
        card.style.removeProperty('--project-stack-level');
      });
    };
  }, section);

  return () => {
    extraCleanup();
    context.revert();
  };
}
