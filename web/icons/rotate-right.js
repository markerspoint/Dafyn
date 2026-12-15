import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.27 4.98Q17 5.5 16.27 6.02L12.48 8.73Q11.75 9.25 11.75 8.35L11.75 2.65Q11.75 1.75 12.48 2.27Z'/><path d='M11.5 5.5A7.5 7.5 0 1 0 18.8 9.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.27 4.98Q17 5.5 16.27 6.02L12.48 8.73Q11.75 9.25 11.75 8.35L11.75 2.65Q11.75 1.75 12.48 2.27Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.5 5.5A7.5 7.5 0 1 0 18.8 9.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.27 4.98Q17 5.5 16.27 6.02L12.48 8.73Q11.75 9.25 11.75 8.35L11.75 2.65Q11.75 1.75 12.48 2.27Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.27 4.98Q17 5.5 16.27 6.02L12.48 8.73Q11.75 9.25 11.75 8.35L11.75 2.65Q11.75 1.75 12.48 2.27Z'/><path d='M11.5 5.5A7.5 7.5 0 1 0 18.8 9.83'/></g>"};

register('rotate-right', drawings);

export default drawings;
