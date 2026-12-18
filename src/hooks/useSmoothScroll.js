import { useEffect } from 'react';

const SCROLLABLE_SELECTOR = [
  '.nav__panel',
  '.cert-modal__viewer',
  '.cert-modal__container',
  '[data-smooth-prevent]',
  'textarea',
  'select',
  'iframe',
].join(', ');

/**
 * Adds silky damped inertia for desktop mouse-wheel scrolling while keeping
 * mobile touch momentum, keyboard navigation, and modal inner scrolling native.
 */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    if (mq.matches || coarsePointer.matches) return undefined;

    const root = document.documentElement;
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastWrittenY = window.scrollY;
    let rafId = 0;
    let lastTime = performance.now();
    let activeWheel = false;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      activeWheel = false;
      root.classList.remove('is-wheel-smoothing');
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const limit = maxScroll();
      targetY = Math.max(0, Math.min(limit, targetY));

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        lastWrittenY = targetY;
        window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
        stopLoop();
        return;
      }

      // Exponential smoothing tuned for crisp, responsive deceleration without floaty lag
      const factor = 1 - Math.exp(-12 * dt);
      currentY += diff * factor;
      lastWrittenY = currentY;
      window.scrollTo({ top: currentY, left: 0, behavior: 'instant' });
      rafId = requestAnimationFrame(tick);
    };

    const canConsumeScroll = (el, deltaY) => {
      let node = el;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node.matches?.(SCROLLABLE_SELECTOR)) {
          const style = getComputedStyle(node);
          const canScrollY =
            (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
            node.scrollHeight > node.clientHeight;
          if (!canScrollY) return true;
          if (deltaY < 0 && node.scrollTop > 0) return true;
          if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const onWheel = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || mq.matches) return;
      if (document.body.style.overflow === 'hidden') return;
      if (e.deltaY === 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canConsumeScroll(e.target, e.deltaY)) return;

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      e.preventDefault();

      if (!activeWheel) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastWrittenY = window.scrollY;
      }

      targetY = Math.max(0, Math.min(maxScroll(), targetY + delta));
      activeWheel = true;
      root.classList.add('is-wheel-smoothing');

      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!activeWheel) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastWrittenY = window.scrollY;
      } else if (Math.abs(window.scrollY - lastWrittenY) > 36) {
        // Yield immediately to scrollbar drags, PageUp/Down, or anchor scrollIntoView
        stopLoop();
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastWrittenY = window.scrollY;
      }
    };

    const onInterrupt = () => {
      if (activeWheel) {
        stopLoop();
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onMotionChange = () => {
      if (mq.matches) stopLoop();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('keydown', onInterrupt, { passive: true });
    window.addEventListener('resize', onInterrupt, { passive: true });
    mq.addEventListener('change', onMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('keydown', onInterrupt);
      window.removeEventListener('resize', onInterrupt);
      mq.removeEventListener('change', onMotionChange);
    };
  }, [enabled]);
}
