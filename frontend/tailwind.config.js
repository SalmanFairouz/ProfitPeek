// Theme colours that switch between light and dark. Values are defined in src/index.css.
const themeColors = Object.fromEntries(
  [
    'canvas', 'surface', 'raised', 'raised-line', 'field', 'fill-1', 'fill-2', 'fill-3', 'fill-4',
    'line-soft', 'line', 'line-strong', 'line-stronger', 'line-field', 'ink', 'ink-soft', 'ink-muted',
    'ink-subtle', 'ink-faint', 'primary', 'primary-hover', 'brand-ink', 'brand-soft', 'focus',
    'hero-from', 'hero-to', 'logo-tile', 'highlight', 'highlight-hover', 'on-highlight',
    'focus-highlight', 'positive', 'positive-strong', 'positive-soft', 'positive-line', 'caution',
    'caution-soft', 'danger', 'danger-strong', 'danger-soft', 'danger-line', 'danger-field',
    'danger-focus', 'danger-outline', 'danger-solid', 'danger-solid-hover', 'toast', 'toast-line',
  ].map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`]),
);

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ...themeColors,
        'scrim-modal': 'var(--scrim-modal)',
        'scrim-drawer': 'var(--scrim-drawer)',
        'focus-ring': 'var(--focus-ring)',
        brand: {
          50: '#E9F1F1',
          100: '#CFE1E1',
          200: '#A9CBC9',
          300: '#7BA5A4',
          500: '#166E82',
          700: '#0F4C5C',
          800: '#0B3A47',
          900: '#0B323D',
          950: '#06232B',
        },
        accent: {
          400: '#3BD79E',
          500: '#17C98A',
          600: '#12B87D',
        },
      },
      opacity: {
        disabled: 'var(--disabled-opacity)',
      },
      backgroundImage: {
        stripes: 'repeating-linear-gradient(135deg, rgb(var(--fill-1)) 0 8px, rgb(var(--fill-2)) 8px 16px)',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
        toast: { from: { opacity: '0', transform: 'translateX(24px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        rise: 'rise 0.32s ease both',
        toast: 'toast 0.22s ease both',
      },
    },
  },
  plugins: [],
};
