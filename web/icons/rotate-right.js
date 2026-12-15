import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/><path d='M11.54 6.66A6.93 6.93 0 1 0 18.28 10.66'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.54 6.66A6.93 6.93 0 1 0 18.28 10.66'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.94 6.18Q16.62 6.66 15.94 7.14L12.44 9.64Q11.77 10.12 11.77 9.29L11.77 4.02Q11.77 3.19 12.44 3.67Z'/><path d='M11.54 6.66A6.93 6.93 0 1 0 18.28 10.66'/></g>"};

register('rotate-right', drawings);

export default drawings;
