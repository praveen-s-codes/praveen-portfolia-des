import StarBorder from './StarBorder';

/**
 * Portfolio-themed preset wrapper over React Bits <StarBorder />
 * matching the 60/30/10 Dark Slate & Warm Sand palette across themes.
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
        color: '#DD6E42',
        trailColor: isLight ? '#4F6D7A' : '#E8DAB2',
        backgroundColor: isLight ? '#FAF5E7' : '#18252C',
        textColor: isLight ? '#263A43' : '#E8DAB2',
        borderColor: isLight ? 'rgba(79, 109, 122, 0.36)' : 'rgba(79, 109, 122, 0.55)',
        duration: 4,
        thickness: 1.5,
        radius: 10,
        glow: 0.7,
        sparkle: true,
      }
    : {
        color: isLight ? '#4F6D7A' : '#E8DAB2',
        trailColor: isLight ? '#DD6E42' : '#4F6D7A',
        backgroundColor: isLight ? '#EFE4C4' : '#1D2C34',
        textColor: isLight ? '#263A43' : '#E8DAB2',
        borderColor: isLight ? 'rgba(79, 109, 122, 0.30)' : 'rgba(79, 109, 122, 0.42)',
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
