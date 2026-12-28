/** Colours are named by what they do. All of them come from the wing in the salon's logo. */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        action: '#d7263d', // the red petals (#ef3e44), deepened so white text is readable. Book, send, selected
        pink: '#ffc9d5',   // the pink petal (#e95582), lightened. Hero and big colour blocks
        blush: '#fff0f3',  // the same pink, much lighter. Quiet cards
        rose: '#e95582',   // the pink petal as it is. Small accents
        ink: '#2a0d17',    // the dark overlap in the middle of the wing (#470407), nearly black. Text
        soft: '#73535e',   // ink, softened. Second line text
        paper: '#ffffff',
      },
      fontFamily: { display: ['"Funnel Display"', 'system-ui', 'sans-serif'], sans: ['"Funnel Sans"', 'system-ui', 'sans-serif'] },
      maxWidth: { site: '86rem' },
      borderRadius: { card: '28px' },
    },
  },
};
