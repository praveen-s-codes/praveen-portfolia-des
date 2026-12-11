import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SkillIcon from './SkillIcon';
import { IconChevronLeft, IconChevronRight } from './Icons';

/**
 * Interactive 3D circular rotating card carousel built with React and CSS 3D transforms.
 * Uses requestAnimationFrame to update 3D ring and depth shading without per-frame React re-renders.
 */
export default function RotatingCards3D({
  items,
  badgeLabel,
  ariaLabel,
  autoSpeed = 14, // degrees per second
  direction = 1, // 1 clockwise, -1 counter-clockwise
}) {
  const count = items.length;
  const stepDeg = count > 0 ? 360 / count : 0;

  const viewportRef = useRef(null);
  const ringRef = useRef(null);
  const cardRefs = useRef([]);

  // Animation & interaction state kept in refs for 60fps rAF updates without React re-render overhead
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const snapTargetRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const pointerDownRef = useRef(false);
  const axisLockRef = useRef(null);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const dragMovedRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const inViewRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const radius = useMemo(() => {
    // Dynamic radius scaled by item count; responsive CSS scales via --ring-scale
    return count <= 6 ? 225 : 272;
  }, [count]);

  const applyFrameVisuals = useCallback(
    (currentAngle) => {
      const ringEl = ringRef.current;
      if (!ringEl) return;

      ringEl.style.transform = `rotateX(-6deg) rotateY(${currentAngle}deg)`;

      let frontIdx = 0;
      let highestCos = -Infinity;

      for (let i = 0; i < count; i += 1) {
        const cardEl = cardRefs.current[i];
        const totalDeg = currentAngle + i * stepDeg;
        const rad = (totalDeg * Math.PI) / 180;
        const depth = Math.cos(rad); // +1 at front center, -1 at back

        if (depth > highestCos) {
          highestCos = depth;
          frontIdx = i;
        }

        if (cardEl) {
          // Map [-1, 1] -> [0, 1] for lighting, depth opacity, and front glow
          const normalized = (depth + 1) * 0.5;
          const opacity = 0.36 + normalized * 0.64;
          const highlight = Math.max(0, (depth - 0.55) / 0.45);
          cardEl.style.opacity = opacity.toFixed(3);
          cardEl.style.setProperty('--front-glow', highlight.toFixed(3));
        }
      }

      if (frontIdx !== activeIndexRef.current) {
        activeIndexRef.current = frontIdx;
        setActiveIndex(frontIdx);
      }
    },
    [count, stepDeg]
  );

  // Track prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      reducedMotionRef.current = mq.matches;
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  // Pause rAF loop when carousel is scrolled off-screen to preserve scroll performance & battery
  useEffect(() => {
    const target = viewportRef.current;
    if (!target || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Main requestAnimationFrame rotation & momentum loop
  useEffect(() => {
    if (count === 0) return undefined;

    applyFrameVisuals(angleRef.current);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (inViewRef.current) {
        let changed = false;

        if (snapTargetRef.current !== null && !isDraggingRef.current) {
          // Smoothly rotate toward clicked/selected card target
          const diff = snapTargetRef.current - angleRef.current;
          if (Math.abs(diff) < 0.15) {
            angleRef.current = snapTargetRef.current;
            snapTargetRef.current = null;
          } else {
            const ease = 1 - Math.exp(-8 * dt);
            angleRef.current += diff * ease;
          }
          changed = true;
        } else if (!isDraggingRef.current) {
          // Decay drag release inertia smoothly
          if (Math.abs(velocityRef.current) > 0.25) {
            angleRef.current += velocityRef.current * dt;
            velocityRef.current *= Math.exp(-4.5 * dt);
            changed = true;
          } else {
            velocityRef.current = 0;
            // Automatic continuous rotation when not paused and reduced-motion is off
            if (!isHoveredRef.current && !isFocusedRef.current && !reducedMotionRef.current) {
              angleRef.current += direction * autoSpeed * dt;
              changed = true;
            }
          }
        }

        if (changed) {
          applyFrameVisuals(angleRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyFrameVisuals, autoSpeed, count, direction]);

  // Rotate shortest path so card `index` faces front (0 deg)
  const focusCardIndex = useCallback(
    (index) => {
      if (count === 0) return;
      const desiredMod = (-index * stepDeg) % 360;
      const currentMod = angleRef.current % 360;
      let delta = desiredMod - currentMod;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;

      velocityRef.current = 0;
      snapTargetRef.current = angleRef.current + delta;

      if (reducedMotionRef.current) {
        angleRef.current = snapTargetRef.current;
        snapTargetRef.current = null;
        applyFrameVisuals(angleRef.current);
      }
    },
    [applyFrameVisuals, count, stepDeg]
  );

  // Pointer drag handlers (mouse immediate; touch locks axis so vertical page scrolling stays smooth)
  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    snapTargetRef.current = null;
    velocityRef.current = 0;
    pointerDownRef.current = true;
    axisLockRef.current = e.pointerType === 'mouse' ? 'x' : null;
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartAngleRef.current = angleRef.current;
    dragMovedRef.current = false;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();

    if (e.pointerType === 'mouse') {
      isDraggingRef.current = true;
      setIsDragging(true);
      if (e.currentTarget.setPointerCapture) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      }
    }
  };

  const handlePointerMove = (e) => {
    if (!pointerDownRef.current) return;
    const totalDx = e.clientX - dragStartXRef.current;
    const totalDy = e.clientY - dragStartYRef.current;

    if (axisLockRef.current === null) {
      if (Math.abs(totalDx) < 8 && Math.abs(totalDy) < 8) return;
      if (Math.abs(totalDy) > Math.abs(totalDx)) {
        // User is scrolling vertically on mobile — let browser momentum scroll uninterrupted
        axisLockRef.current = 'y';
        pointerDownRef.current = false;
        isDraggingRef.current = false;
        setIsDragging(false);
        return;
      }
      axisLockRef.current = 'x';
      isDraggingRef.current = true;
      setIsDragging(true);
      dragStartXRef.current = e.clientX;
      dragStartAngleRef.current = angleRef.current;
      lastPointerXRef.current = e.clientX;
      lastPointerTimeRef.current = performance.now();
      return;
    }

    if (axisLockRef.current !== 'x' || !isDraggingRef.current) return;
    if (Math.abs(totalDx) > 5) {
      dragMovedRef.current = true;
    }

    const now = performance.now();
    const dt = Math.max((now - lastPointerTimeRef.current) / 1000, 0.008);
    const frameDx = e.clientX - lastPointerXRef.current;
    const sensitivity = 0.36;

    angleRef.current = dragStartAngleRef.current + totalDx * sensitivity;
    velocityRef.current = Math.max(-220, Math.min(220, (frameDx * sensitivity) / dt));

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
    applyFrameVisuals(angleRef.current);
  };

  const handlePointerEnd = () => {
    pointerDownRef.current = false;
    axisLockRef.current = null;
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusCardIndex((activeIndexRef.current - 1 + count) % count);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      focusCardIndex((activeIndexRef.current + 1) % count);
    }
  };

  return (
    <div
      className="carousel-3d"
      role="region"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={viewportRef}
        className={`carousel-3d__viewport ${isDragging ? 'is-dragging' : ''}`}
        style={{ '--ring-radius': `${radius}px` }}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <div className="carousel-3d__scene">
          <div ref={ringRef} className="carousel-3d__ring">
            {items.map((item, idx) => {
              const isFront = idx === activeIndex;
              return (
                <div
                  key={item}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`carousel-3d__card ${isFront ? 'is-front' : ''}`}
                  style={{
                    transform: `rotateY(${idx * stepDeg}deg) translateZ(calc(var(--ring-radius) * var(--ring-scale, 1)))`,
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${item} — click to bring to front`}
                  aria-pressed={isFront}
                  onFocus={() => {
                    isFocusedRef.current = true;
                  }}
                  onBlur={() => {
                    isFocusedRef.current = false;
                  }}
                  onClick={() => {
                    if (!dragMovedRef.current) {
                      focusCardIndex(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      focusCardIndex(idx);
                    }
                  }}
                >
                  <span className="carousel-3d__card-shine" aria-hidden="true" />
                  <div className="carousel-3d__card-top">
                    <span className="carousel-3d__badge">{badgeLabel}</span>
                    <span className="carousel-3d__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="carousel-3d__icon-pedestal">
                    <SkillIcon name={item} />
                  </div>

                  <span className="carousel-3d__card-title">{item}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="carousel-3d__floor-shadow" aria-hidden="true" />
      </div>

      {/* Interactive Controls & Active Indicator */}
      <div className="carousel-3d__controls">
        <button
          type="button"
          className="carousel-3d__ctrl-btn"
          onClick={() => focusCardIndex((activeIndex - 1 + count) % count)}
          aria-label="Previous skill card"
        >
          <IconChevronLeft size={16} />
        </button>

        <div className="carousel-3d__dots" role="tablist" aria-label="Skill cards">
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Focus ${item}`}
                title={item}
                className={`carousel-3d__dot ${isSelected ? 'is-active' : ''}`}
                onClick={() => focusCardIndex(idx)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-3d__ctrl-btn"
          onClick={() => focusCardIndex((activeIndex + 1) % count)}
          aria-label="Next skill card"
        >
          <IconChevronRight size={16} />
        </button>
      </div>

      <p className="carousel-3d__hint" aria-live="polite">
        <span className="carousel-3d__active-name">{items[activeIndex]}</span>
        <span className="carousel-3d__hint-sep" aria-hidden="true">·</span>
        <span>Drag to rotate or hover to pause</span>
      </p>
    </div>
  );
}
