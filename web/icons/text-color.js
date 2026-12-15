import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99' fill='none' stroke-width='3'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99' fill='none' stroke-width='3'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.66 15.16 12 3.5l5.34 11.66M8.5 11.03h6.99'/><rect x='3.74' y='17.83' width='16.51' height='2.67' rx='1.34'/></g>"};

register('text-color', drawings);

export default drawings;
