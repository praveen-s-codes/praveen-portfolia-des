import StarBorder from './StarBorder';

/**
 * Portfolio-themed preset wrapper over React Bits <StarBorder />
 * using the restrained Charcoal / Alabaster & Matte Bronze palette.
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
        color: isLight ? '#1D4ED8' : '#C88A5B',
        trailColor: isLight ? '#64748B' : '#6E6B64',
        backgroundColor: isLight ? '#FFFFFF' : '#191917',
        textColor: isLight ? '#0F172A' : '#F2F0EB',
        borderColor: isLight ? 'rgba(15, 23, 42, 0.18)' : 'rgba(242, 240, 235, 0.18)',
        duration: 4.5,
        thickness: 1.25,
        radius: 10,
        glow: isLight ? 0.16 : 0.25,
        sparkle: false,
      }
    : {
        color: isLight ? '#475569' : '#949087',
        trailColor: isLight ? '#1D4ED8' : '#C88A5B',
        backgroundColor: isLight ? '#F1F5F9' : '#111110',
        textColor: isLight ? '#0F172A' : '#CFCBC2',
        borderColor: isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(242, 240, 235, 0.14)',
        duration: 5,
        thickness: 1,
        radius: 10,
        glow: 0.14,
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
