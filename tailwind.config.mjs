import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,md,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        rule: 'var(--rule)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
      },
      fontFamily: {
        sans: ['"Geist Variable"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Geist Variable"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"Geist Mono Variable"', '"JetBrains Mono"', '"SF Mono"', 'Menlo', 'monospace'],
      },
      typography: () => ({
        paper: {
          css: {
            '--tw-prose-body': 'var(--ink)',
            '--tw-prose-headings': 'var(--ink)',
            '--tw-prose-lead': 'var(--muted)',
            '--tw-prose-links': 'var(--accent)',
            '--tw-prose-bold': 'var(--ink)',
            '--tw-prose-counters': 'var(--muted)',
            '--tw-prose-bullets': 'var(--rule)',
            '--tw-prose-hr': 'var(--rule)',
            '--tw-prose-quotes': 'var(--ink)',
            '--tw-prose-quote-borders': 'var(--rule)',
            '--tw-prose-captions': 'var(--muted)',
            '--tw-prose-code': 'var(--ink)',
            '--tw-prose-pre-code': 'var(--ink)',
            '--tw-prose-pre-bg': 'color-mix(in srgb, var(--ink) 6%, transparent)',
            '--tw-prose-th-borders': 'var(--rule)',
            '--tw-prose-td-borders': 'var(--rule)',
          },
        },
      }),
    },
  },
  plugins: [typography],
};
