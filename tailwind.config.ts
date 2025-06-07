import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['DM Serif Display', 'serif'],
        code: ['monospace', 'monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius))',
        sm: 'calc(var(--radius))',
      },
      keyframes: {
        'accordion-down': {
          from: {height: '0'},
          to: {height: 'var(--radix-accordion-content-height)'},
        },
        'accordion-up': {
          from: {height: 'var(--radix-accordion-content-height)'},
          to: {height: '0'},
        },
        // Particle animation keyframes
        'fade-frames': {
          '0%': { opacity: '1' },
          '50%': { opacity: '0.7' },
          '100%': { opacity: '1' },
        },
        'scale-frames': {
          '0%': { transform: 'scale3d(0.4, 0.4, 1)' },
          '50%': { transform: 'scale3d(2.2, 2.2, 1)' },
          '100%': { transform: 'scale3d(0.4, 0.4, 1)' },
        },
        // Simplified for debugging first particle
        'move-frames-1': { from: { transform: 'translate3d(50vw, 50vh, 0)' }, to: { transform: 'translate3d(50vw, -10vh, 0)' } },
        'move-frames-2': { from: { transform: 'translate3d(82vw, 102vh, 0)' }, to: { transform: 'translate3d(6vw, -111vh, 0)' } },
        'move-frames-3': { from: { transform: 'translate3d(20vw, 108vh, 0)' }, to: { transform: 'translate3d(74vw, -133vh, 0)' } },
        'move-frames-4': { from: { transform: 'translate3d(62vw, 103vh, 0)' }, to: { transform: 'translate3d(3vw, -130vh, 0)' } },
        'move-frames-5': { from: { transform: 'translate3d(74vw, 110vh, 0)' }, to: { transform: 'translate3d(46vw, -127vh, 0)' } },
        'move-frames-6': { from: { transform: 'translate3d(25vw, 110vh, 0)' }, to: { transform: 'translate3d(27vw, -120vh, 0)' } },
        'move-frames-7': { from: { transform: 'translate3d(54vw, 104vh, 0)' }, to: { transform: 'translate3d(46vw, -105vh, 0)' } },
        'move-frames-8': { from: { transform: 'translate3d(29vw, 106vh, 0)' }, to: { transform: 'translate3d(84vw, -116vh, 0)' } },
        'move-frames-9': { from: { transform: 'translate3d(36vw, 109vh, 0)' }, to: { transform: 'translate3d(100vw, -115vh, 0)' } },
        'move-frames-10': { from: { transform: 'translate3d(8vw, 102vh, 0)' }, to: { transform: 'translate3d(32vw, -120vh, 0)' } },
        'move-frames-11': { from: { transform: 'translate3d(45vw, 109vh, 0)' }, to: { transform: 'translate3d(51vw, -116vh, 0)' } },
        'move-frames-12': { from: { transform: 'translate3d(69vw, 101vh, 0)' }, to: { transform: 'translate3d(21vw, -123vh, 0)' } },
        'move-frames-13': { from: { transform: 'translate3d(18vw, 110vh, 0)' }, to: { transform: 'translate3d(17vw, -138vh, 0)' } },
        'move-frames-14': { from: { transform: 'translate3d(22vw, 103vh, 0)' }, to: { transform: 'translate3d(30vw, -105vh, 0)' } },
        'move-frames-15': { from: { transform: 'translate3d(39vw, 103vh, 0)' }, to: { transform: 'translate3d(69vw, -113vh, 0)' } },
        'move-frames-16': { from: { transform: 'translate3d(43vw, 109vh, 0)' }, to: { transform: 'translate3d(91vw, -118vh, 0)' } },
        'move-frames-17': { from: { transform: 'translate3d(99vw, 101vh, 0)' }, to: { transform: 'translate3d(29vw, -122vh, 0)' } },
        'move-frames-18': { from: { transform: 'translate3d(84vw, 107vh, 0)' }, to: { transform: 'translate3d(32vw, -131vh, 0)' } },
        'move-frames-19': { from: { transform: 'translate3d(74vw, 107vh, 0)' }, to: { transform: 'translate3d(83vw, -122vh, 0)' } },
        'move-frames-20': { from: { transform: 'translate3d(48vw, 109vh, 0)' }, to: { transform: 'translate3d(71vw, -129vh, 0)' } },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        // Particle animations
        'particle-fade-scale': 'fade-frames 200ms infinite, scale-frames 2s infinite',
        // Simplified for debugging first particle
        'move-particle-1': 'move-frames-1 5s linear 0s infinite',
        'move-particle-2': 'move-frames-2 33721ms linear 29132ms infinite',
        'move-particle-3': 'move-frames-3 33553ms linear 36051ms infinite',
        'move-particle-4': 'move-frames-4 36140ms linear 29358ms infinite',
        'move-particle-5': 'move-frames-5 35435ms linear 27491ms infinite',
        'move-particle-6': 'move-frames-6 34208ms linear 35814ms infinite',
        'move-particle-7': 'move-frames-7 32817ms linear 14875ms infinite',
        'move-particle-8': 'move-frames-8 29266ms linear 24527ms infinite',
        'move-particle-9': 'move-frames-9 29214ms linear 27473ms infinite',
        'move-particle-10': 'move-frames-10 28321ms linear 16060ms infinite',
        'move-particle-11': 'move-frames-11 34868ms linear 30597ms infinite',
        'move-particle-12': 'move-frames-12 33192ms linear 4616ms infinite',
        'move-particle-13': 'move-frames-13 30504ms linear 16997ms infinite',
        'move-particle-14': 'move-frames-14 30556ms linear 25896ms infinite',
        'move-particle-15': 'move-frames-15 36634ms linear 8911ms infinite',
        'move-particle-16': 'move-frames-16 33138ms linear 30503ms infinite',
        'move-particle-17': 'move-frames-17 28244ms linear 16104ms infinite',
        'move-particle-18': 'move-frames-18 35982ms linear 30635ms infinite',
        'move-particle-19': 'move-frames-19 30308ms linear 24575ms infinite',
        'move-particle-20': 'move-frames-20 35319ms linear 35667ms infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
