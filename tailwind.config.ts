import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  safelist: [
    'col-span-1','col-span-2','col-span-3','col-span-4','col-span-5','col-span-6',
    'col-span-7','col-span-8','col-span-9','col-span-10','col-span-11','col-span-12',
    'md:col-span-1','md:col-span-2','md:col-span-3','md:col-span-4','md:col-span-5',
    'md:col-span-6','md:col-span-7','md:col-span-8','md:col-span-9','md:col-span-10',
    'md:col-span-11','md:col-span-12',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg-base)',
        base: 'var(--bg-base)',
        elevated: 'var(--bg-elevated)',
        sunken: 'var(--bg-sunken)',
        surface: 'var(--bg-elevated)',
        surface2: 'var(--bg-sunken)',
        fg: {
          DEFAULT: 'var(--fg-base)',
          muted: 'var(--fg-muted)',
          subtle: 'var(--fg-subtle)',
        },
        muted: 'var(--fg-muted)',
        line: {
          DEFAULT: 'var(--line-default)',
          hairline: 'var(--line-hairline)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      maxWidth: {
        container: '1440px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        DEFAULT: '8px',
        sm: '4px',
        lg: '16px',
        '2xl': '24px',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'in-out-quart': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'hairline-grow': 'hairline-grow 1.2s cubic-bezier(0.22,1,0.36,1) forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'hairline-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
