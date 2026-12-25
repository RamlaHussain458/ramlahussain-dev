
import { useEffect } from 'react';

const targets = [
  'section:not(.hero) h2',
  '.grid > *',
  '.skills li',
  '.line > *',
  '#activity .soft',
  '.contact h2',
  '.contact > p',
  '.contact form',
  '.contact form .field',
];

export default function useReveal() {
  useEffect(() => {
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) return;

    const elements = [...document.querySelectorAll(targets.join(','))];

    const waiting = elements.filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );

    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }) => {
          observer.unobserve(target);
          delete target.dataset.wait;

          target.animate(
            [
              { opacity: 0, translate: '0 12px' },
              { opacity: 1, translate: '0 0' },
            ],
            {
              duration: 500,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'backwards',
            }
          );
        });
    }, {
      threshold: 0.12,
    });

    waiting.forEach((el) => {
      el.dataset.wait = '';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((el) => delete el.dataset.wait);
    };
  }, []);
}
