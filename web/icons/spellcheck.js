import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14 8 3.75 12.5 14M5.1 10.5h5.8'/><path d='M11.75 17.25l3 3 6-6.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14 8 3.75 12.5 14M5.1 10.5h5.8' fill='none' stroke-width='3'/><path d='M11.75 17.25l3 3 6-6.5' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 14 8 3.75 12.5 14M5.1 10.5h5.8' fill='none' stroke-width='3'/><path d='M11.75 17.25l3 3 6-6.5' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 14 8 3.75 12.5 14M5.1 10.5h5.8'/><path d='M11.75 17.25l3 3 6-6.5'/></g>"};

register('spellcheck', drawings);

export default drawings;
