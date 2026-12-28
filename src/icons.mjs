const s = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ic = {
  phone: s('<path d="M5 3.5h3.600l1.700 4.600-2.200 1.600a12.600 12.600 0 0 0 6.200 6.200l1.600-2.200 4.600 1.700V19a2 2 0 0 1-2.200 2A17.300 17.300 0 0 1 3 5.700 2 2 0 0 1 5 3.500z"/>'),
  chat: s('<path d="M20.500 11.600a8.300 8.300 0 0 1-12.200 7.300L3.500 20.500l1.600-4.700a8.300 8.300 0 1 1 15.400-4.200z"/>'),
  menu: s('<path d="M4 8h16M4 16h16"/>'), close: s('<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>'),
  prev: s('<path d="M19 12H5M11 6l-6 6 6 6"/>'), next: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
};
