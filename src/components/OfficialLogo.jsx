/**
 * Exact unmodified official Noble College institutional logo (`noble-college-logo.jpg`, 1024x233).
 * Preserves emblem, laurel leaves, graduation cap, original colours,
 * original aspect ratio, and lettering cleanly across white and deep-maroon surfaces.
 */
export default function OfficialLogo({ onDark = false, className = '', size = 'nav' }) {
  return (
    <span
      className={`official-logo-wrap official-logo--${size}${onDark ? ' is-on-dark' : ''}${className ? ` ${className}` : ''}`}
    >
      <img
        src="/assets/images/noble-college-logo.jpg"
        alt="Noble College of Arts and Science for Women"
        width={1024}
        height={233}
        className="official-logo-img"
        decoding="async"
      />
    </span>
  );
}
