import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.5c5.19 1.89 8.26 4.96 8.26 8.5s-3.07 6.61 -8.26 8.5V3.5M3.97 12H17.19M3.5 9.4 5.86 12 3.5 14.6'/><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.5c5.19 1.89 8.26 4.96 8.26 8.5s-3.07 6.61 -8.26 8.5V3.5M3.97 12H17.19M3.5 9.4 5.86 12 3.5 14.6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 3.5c5.19 1.89 8.26 4.96 8.26 8.5s-3.07 6.61 -8.26 8.5V3.5M3.97 12H17.19M3.5 9.4 5.86 12 3.5 14.6'/><path d='M16.72 9.4 20.5 12l-3.78 2.6z'/></g>"};

register('archery', drawings);

export default drawings;
