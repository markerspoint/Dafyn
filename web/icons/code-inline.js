import { register } from '../element.js';

const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 7 3 12l4.5 5M16.5 7 21 12l-4.5 5'/><path d='M13.5 5 10.5 19'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 7 3 12l4.5 5M16.5 7 21 12l-4.5 5' fill='none' stroke-width='3'/><path d='M13.5 5 10.5 19' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 7 3 12l4.5 5M16.5 7 21 12l-4.5 5' fill='none' stroke-width='3'/><path d='M13.5 5 10.5 19' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 7 3 12l4.5 5M16.5 7 21 12l-4.5 5'/><path d='M13.5 5 10.5 19'/></g>"};

register('code-inline', drawings);

export default drawings;
