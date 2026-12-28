const s = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ic = {
  phone: s('<path d="M5 3.5h3.6l1.7 4.6-2.2 1.6a12.6 12.6 0 0 0 6.2 6.2l1.6-2.2 4.6 1.7V19a2 2 0 0 1-2.2 2A17.3 17.3 0 0 1 3 5.7 2 2 0 0 1 5 3.5z"/>'),
  chat: s('<path d="M20.5 11.6a8.3 8.3 0 0 1-12.2 7.3L3.5 20.5l1.6-4.7a8.3 8.3 0 1 1 15.4-4.2z"/><path d="M8.6 10.4h6.8M8.6 13.4h4.4"/>'),
  pin: s('<path d="M12 21.5s7-6.4 7-11.7a7 7 0 1 0-14 0c0 5.300 7 11.700 7 11.700z"/><circle cx="12" cy="9.700" r="2.500"/>'),
  menu: s('<path d="M4 8h16M4 16h16"/>'), close: s('<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>'),
  prev: s('<path d="M14.500 5.500L8 12l6.500 6.500"/>'), next: s('<path d="M9.500 5.500L16 12l-6.500 6.500"/>'),
};
// the wing from the logo as four plain outlines, drawn in once
export const outline = (cls = 'wingline') => `<svg class="${cls}" viewBox="150 90 500 650" fill="none" stroke="currentColor" stroke-width="2" data-draw aria-hidden="true"><path pathLength="1" d="M288.400 554.200A222.600 139.400 94.700 0 1 325 110.400A222.600 139.400 94.700 0 1 288.400 554.200Z"/><path pathLength="1" d="M248.400 573.600A274.300 165 125 0 1 563 124.200A274.300 165 125 0 1 248.400 573.600Z"/><path pathLength="1" d="M212.800 475.100A232.600 98.200 26.400 0 1 629.400 681.900A232.600 98.200 26.400 0 1 212.800 475.100Z"/><path pathLength="1" d="M218 484.700A158 52.900 48.900 0 1 425.800 722.900A158 52.900 48.900 0 1 218 484.700Z"/></svg>`;
