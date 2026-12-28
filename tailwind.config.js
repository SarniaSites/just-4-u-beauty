/** Colours are named by what they do. Mostly white, with one accent taken from the salon's logo. */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        action: '#c4284d', // between the red (#ef3e44) and pink (#e95582) petals in the logo, deepened. Buttons and links only
        deep: '#a11c3d',   // the same, for hover
        ink: '#231f20',    // the "Just 4U Beauty" lettering in the logo. Text and footer
        soft: '#655d5f',   // ink, softened. Second line text
        mist: '#f8f5f5',   // near white with a trace of the logo pink. Alternate sections
        line: '#e8e1e2',   // rules and borders
        paper: '#ffffff',
      },
      fontFamily: { display: ['"Instrument Sans"', 'system-ui', 'sans-serif'], sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'] },
      maxWidth: { site: '80rem' },
    },
  },
};
