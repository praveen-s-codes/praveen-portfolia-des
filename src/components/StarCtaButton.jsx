import StarBorder from './StarBorder';

/**
 * Portfolio-themed preset wrapper over React Bits <StarBorder />
 * matching the 60/30/10 Neon Sunshine Bliss (#0D3B66 · #FAF0CA · #F4D35E) palette.
 */
export default function StarCtaButton({
  theme = 'dark',
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const isLight = theme === 'light';
  const isPrimary = variant === 'primary';

  const presetProps = isPrimary
    ? {
        color: isLight ? '#0D3B66' : '#F4D35E',
        trailColor: isLight ? '#946A05' : '#FAF0CA',
        backgroundColor: isLight ? '#FFFBE8' : '#0A2E52',
        textColor: isLight ? '#0D3B66' : '#FAF0CA',
        borderColor: isLight ? 'rgba(13, 59, 102, 0.28)' : 'rgba(250, 240, 202, 0.24)',
        duration: 4,
        thickness: 1.5,
        radius: 10,
        glow: isLight ? 0.55 : 0.72,
        sparkle: true,
      }
    : {
        color: isLight ? '#946A05' : '#FAF0CA',
        trailColor: isLight ? '#0D3B66' : '#F4D35E',
        backgroundColor: isLight ? '#F3E5B0' : '#0D3B66',
        textColor: isLight ? '#0D3B66' : '#FAF0CA',
        borderColor: isLight ? 'rgba(13, 59, 102, 0.24)' : 'rgba(250, 240, 202, 0.2)',
        duration: 4.5,
        thickness: 1,
        radius: 10,
        glow: 0.45,
        sparkle: false,
      };

  return (
    <StarBorder
      theme={theme}
      hover="lap"
      clickPulse
      {...presetProps}
      {...rest}
      className={`star-cta${className ? ` ${className}` : ''}`}
    >
      {children}
    </StarBorder>
  );
}
