import SkillIcon from './SkillIcon';

/**
 * Smooth GPU-composited infinite horizontal loop-line marquee for skills and tools.
 * Duplicates items cleanly across two equal-width tracks for seamless looping with pause on hover.
 */
export default function SkillLoop({
  items,
  badgeLabel,
  ariaLabel,
  direction = 'left',
  duration = 28,
}) {
  if (!items || items.length === 0) return null;

  // Repeat items inside each half so even wide desktop viewports remain completely filled before the -50% wrap
  const halfTrack = items.length <= 6 ? [...items, ...items] : items;

  const renderHalf = (isClone) => (
    <ul
      className={`skill-loop__group${isClone ? ' skill-loop__group--clone' : ' skill-loop__group--primary'}`}
      data-loop-clone={isClone ? 'true' : undefined}
      aria-hidden={isClone ? 'true' : undefined}
    >
      {halfTrack.map((item, idx) => {
        const isRepeatedWithinPrimary = !isClone && idx >= items.length;
        return (
          <li
            key={`${isClone ? 'clone' : 'main'}-${idx}-${item}`}
            className="skill-loop__item"
            data-loop-clone={isRepeatedWithinPrimary ? 'true' : undefined}
            aria-hidden={isRepeatedWithinPrimary ? 'true' : undefined}
          >
            <div className="skill-loop__pill">
              <span className="skill-loop__icon-box" aria-hidden="true">
                <SkillIcon name={item} />
              </span>
              <span className="skill-loop__text">
                <span className="skill-loop__name">{item}</span>
                <span className="skill-loop__meta">{badgeLabel}</span>
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="skill-loop" role="region" aria-label={ariaLabel}>
      <div className="skill-loop__rail" aria-hidden="true" />
      <div className="skill-loop__viewport">
        <div
          className={`skill-loop__track skill-loop__track--${direction === 'right' ? 'right' : 'left'}`}
          style={{ '--loop-duration': `${duration}s` }}
        >
          {renderHalf(false)}
          {renderHalf(true)}
        </div>
      </div>
    </div>
  );
}
