/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'mario-sky': '#5C94FC',
        'mario-red': '#E52521',
        'overworld-green': '#43B047',
        'coin-gold': '#FBD000',
        'brick-brown': '#CE7700',
        'light-yellow': '#FFF0C6',
        'pure-white': '#FFFFFF',
        'pure-black': '#000000',
      },
      borderRadius: {
        'none': '0px',
        'DEFAULT': '0px',
        'sm': '0px',
        'md': '0px',
        'lg': '0px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '64px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Press Start 2P"', 'sans-serif'],
        'headline': ['"Press Start 2P"', 'sans-serif'],
        'title': ['"Press Start 2P"', 'sans-serif'],
        'body': ['"Press Start 2P"', 'sans-serif'],
        'label': ['"Press Start 2P"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['40px', { lineHeight: '56px', letterSpacing: '0px', fontWeight: '400' }],
        'display-lg-mobile': ['24px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '400' }],
        'headline-lg': ['26px', { lineHeight: '38px', letterSpacing: '0px', fontWeight: '400' }],
        'headline-md': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'title-md': ['14px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['12px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['11px', { lineHeight: '18px', letterSpacing: '0px', fontWeight: '400' }],
        'label-sm': ['10px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '400' }],
      },
      transitionDuration: {
        'arcade-press': '100ms',
        'blink-prompt': '900ms',
      },
      transitionDelay: {
        'arcade-press': '0ms',
        'blink-prompt': '0ms',
      },
      transitionTimingFunction: {
        'arcade-press': 'steps(2, end)',
        'blink-prompt': 'steps(1, end)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
