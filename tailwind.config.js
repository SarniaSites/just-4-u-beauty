/** Colours are named by what they do. Sources are the salon's own logo and Facebook banner. */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        action: '#b5333d',  // the frame round the banner. Book, call, send and links only
        claret: '#860f16',  // where the two big petals overlap in the logo. Full-width band, button hover
        wine: '#3a060b',    // the dark heart of the logo (#470407), a touch deeper. Hero shade, closing band, footer
        pink: '#e95582',    // the lower petal in the logo. Outline wing and small petals on dark
        ink: '#231f20',     // the "Just 4U Beauty" script in the logo. Text
        rose: '#f5dfe0',    // the pale pink in the banner (#e6b9bc), lightened. Price list
        blush: '#fcf3f3',   // the same pink, lighter still. Second background
        paper: '#ffffff',   // the logo's own ground
      },
      fontFamily: { display: ['Unna', 'Georgia', 'serif'], sans: ['"Work Sans"', 'system-ui', 'sans-serif'] },
      maxWidth: { site: '82rem' },
    },
  },
};
