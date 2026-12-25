import { useEffect } from 'react';

const targets = 'section:not(.hero) h2, .grid > *, .skills li, .line > *, #activity .soft, .contact';

// Gently brings in content as it is scrolled to. Anything already on screen is left alone,
// so the prerendered page never flashes and stays visible without JavaScript.
export default function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target);
        delete target.dataset.wait;
        // `translate` rather than `transform`, so hover lifts keep working.
        target.animate(
          [{ opacity: 0, translate: '0 14px' }, { translate: '0 0' }],
          { duration: 450, delay: Math.min(i * 50, 400), easing: 'ease-out', fill: 'backwards' },
        );
      });
    });
    const waiting = [...document.querySelectorAll(targets)]
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    waiting.forEach((el) => { el.dataset.wait = ''; observer.observe(el); });
    return () => {
      observer.disconnect();
      waiting.forEach((el) => delete el.dataset.wait);
    };
  }, []);
}
