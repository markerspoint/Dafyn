import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 19.5 8 4.5l5 15M4.75 14.25h6.5'/><path d='M20.75 13v6.5'/><path d='M20.75 16.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 19.5 8 4.5l5 15M4.75 14.25h6.5' fill='none' stroke-width='3'/><path d='M20.75 13v6.5' fill='none' stroke-width='3'/><path d='M20.75 16.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0z' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 19.5 8 4.5l5 15M4.75 14.25h6.5' fill='none' stroke-width='3'/><path d='M20.75 13v6.5' fill='none' stroke-width='3'/><path d='M20.75 16.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0z' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 19.5 8 4.5l5 15M4.75 14.25h6.5'/><path d='M20.75 13v6.5'/><path d='M20.75 16.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'/></g>"};

register('font', drawings);

export default drawings;
