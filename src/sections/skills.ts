export function initSkills(): () => void {
  const marquee = document.querySelector<HTMLElement>('.skills-marquee');

  if (!marquee) {
    return () => undefined;
  }

  const pause = () => marquee.classList.add('is-paused');
  const resume = () => marquee.classList.remove('is-paused');
  marquee.addEventListener('pointerenter', pause);
  marquee.addEventListener('pointerleave', resume);

  return () => {
    marquee.removeEventListener('pointerenter', pause);
    marquee.removeEventListener('pointerleave', resume);
  };
}
